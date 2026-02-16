import { ref, readonly } from 'vue'
import type { AudioEngineState } from '@/types/audio'

/**
 * Module-level singleton for AudioContext
 * This ensures only one AudioContext exists across the entire application
 */
let audioContext: AudioContext | null = null
let masterGain: GainNode | null = null

const state = ref<AudioEngineState>({
  isInitialized: false,
  isSuspended: true,
  error: null,
})

/**
 * Composable for managing the Web Audio API AudioContext
 *
 * This handles:
 * - AudioContext initialization (requires user interaction due to browser autoplay policies)
 * - Master gain node for volume control
 * - AudioContext state management (suspended/running)
 *
 * Web Audio API Concept: AudioContext
 * ------------------------------------
 * The AudioContext is the main controller for all Web Audio operations.
 * Think of it as the "audio engine" that manages timing and connects audio nodes.
 *
 * Important: Browsers require user interaction (click/tap) before creating
 * an AudioContext due to autoplay policies. This is especially strict on mobile.
 */
export function useAudioEngine() {
  /**
   * Initializes the AudioContext and master gain node
   * Must be called in response to a user interaction (click, tap, etc.)
   *
   * @returns true if initialization was successful
   */
  function initAudioContext(): boolean {
    console.log('[AudioEngine] initAudioContext called, current state:', {
      audioContext: !!audioContext,
      masterGain: !!masterGain,
      state: state.value,
    })

    // Already initialized, just resume if needed
    if (audioContext) {
      console.log('[AudioEngine] Already initialized, resuming...')
      resumeAudioContext()
      return true
    }

    try {
      // Create the AudioContext
      // The 'webkitAudioContext' fallback is for older Safari versions
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext

      if (!AudioContextClass) {
        throw new Error('Web Audio API is not supported in this browser')
      }

      audioContext = new AudioContextClass()
      console.log('[AudioEngine] Created AudioContext:', audioContext)

      // Create master gain node for overall volume control
      // All audio will route through this before reaching the speakers
      masterGain = audioContext.createGain()
      masterGain.gain.value = 0.7 // Set to 70% to prevent clipping when multiple notes play
      masterGain.connect(audioContext.destination)
      console.log('[AudioEngine] Created master gain node:', masterGain)

      state.value.isInitialized = true
      state.value.isSuspended = audioContext.state === 'suspended'
      state.value.error = null

      console.log('[AudioEngine] AudioContext state:', audioContext.state)

      // Monitor AudioContext state changes
      audioContext.addEventListener('statechange', () => {
        if (audioContext) {
          console.log('[AudioEngine] State changed to:', audioContext.state)
          state.value.isSuspended = audioContext.state === 'suspended'
        }
      })

      return true
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      state.value.error = errorMessage
      console.error('Failed to initialize AudioContext:', error)
      return false
    }
  }

  /**
   * Resumes the AudioContext if it's suspended
   * Necessary on mobile devices and after page visibility changes
   */
  async function resumeAudioContext(): Promise<void> {
    if (!audioContext) {
      console.warn('Cannot resume: AudioContext not initialized')
      return
    }

    if (audioContext.state === 'suspended') {
      console.log('[AudioEngine] Resuming suspended AudioContext...')
      try {
        await audioContext.resume()
        state.value.isSuspended = false
        console.log('[AudioEngine] AudioContext resumed successfully')
      } catch (error) {
        console.error('Failed to resume AudioContext:', error)
      }
    }
  }

  /**
   * Suspends the AudioContext to save resources
   */
  async function suspendAudioContext(): Promise<void> {
    if (!audioContext) {
      return
    }

    if (audioContext.state === 'running') {
      try {
        await audioContext.suspend()
        state.value.isSuspended = true
      } catch (error) {
        console.error('Failed to suspend AudioContext:', error)
      }
    }
  }

  /**
   * Gets the AudioContext instance
   * @returns AudioContext or null if not initialized
   */
  function getContext(): AudioContext | null {
    return audioContext
  }

  /**
   * Gets the master gain node
   * All audio should connect to this node before reaching the destination
   * @returns GainNode or null if not initialized
   */
  function getMasterGain(): GainNode | null {
    return masterGain
  }

  /**
   * Plays a test tone at 440Hz (A4) for 1 second
   * Useful for verifying that audio is working
   */
  function playTestTone(): void {
    if (!audioContext || !masterGain) {
      console.error('Cannot play test tone: AudioContext not initialized')
      return
    }

    // Ensure context is running
    if (audioContext.state === 'suspended') {
      resumeAudioContext()
    }

    const now = audioContext.currentTime

    // Create oscillator (tone generator)
    const oscillator = audioContext.createOscillator()
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(440, now) // A4 note

    // Create gain node for volume control
    const gainNode = audioContext.createGain()
    gainNode.gain.setValueAtTime(0, now) // Start silent
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.01) // Quick fade in (10ms attack)
    gainNode.gain.linearRampToValueAtTime(0, now + 0.99) // Fade out over 990ms

    // Connect the audio graph: Oscillator -> Gain -> Master Gain -> Destination
    oscillator.connect(gainNode)
    gainNode.connect(masterGain)

    // Schedule playback
    oscillator.start(now)
    oscillator.stop(now + 1) // Play for 1 second

    // Clean up after playback
    oscillator.addEventListener('ended', () => {
      oscillator.disconnect()
      gainNode.disconnect()
    })
  }

  return {
    state: readonly(state),
    initAudioContext,
    resumeAudioContext,
    suspendAudioContext,
    getContext,
    getMasterGain,
    playTestTone,
  }
}
