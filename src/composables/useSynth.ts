import { useAudioEngine } from './useAudioEngine'
import { useAudioSettingsStore } from '@/stores/audioSettingsStore'
import { applyADSREnvelope, DEFAULT_ENVELOPE } from '@/utils/audioHelpers'
import { rowToFrequency } from '@/utils/noteHelpers'
import type { ADSREnvelope } from '@/types/audio'

/**
 * Composable for synthesizing notes with ADSR envelopes and filters
 *
 * This handles:
 * - Creating oscillators with the selected waveform type
 * - Applying ADSR envelope shaping for musical notes
 * - Optional filtering of the audio signal
 * - Proper cleanup of audio nodes after playback
 *
 * Web Audio API Concepts Used:
 * - OscillatorNode: Generates the tone
 * - GainNode: Controls volume with ADSR automation
 * - BiquadFilterNode: Shapes frequency content (optional)
 */
export function useSynth() {
  const audioEngine = useAudioEngine()
  const audioSettings = useAudioSettingsStore()

  /**
   * Plays a note with the current audio settings
   *
   * @param frequency - Frequency in Hz
   * @param duration - Note duration in seconds
   * @param envelope - Optional custom ADSR envelope
   */
  function playNote(
    frequency: number,
    duration: number = 0.5,
    envelope: ADSREnvelope = DEFAULT_ENVELOPE,
  ): void {
    console.log('[useSynth] playNote called with frequency:', frequency)

    const audioContext = audioEngine.getContext()
    const masterGain = audioEngine.getMasterGain()

    console.log('[useSynth] audioContext:', audioContext)
    console.log('[useSynth] masterGain:', masterGain)
    console.log('[useSynth] audioEngine.state:', audioEngine.state.value)

    if (!audioContext || !masterGain) {
      console.error('Cannot play note: AudioContext not initialized')
      return
    }

    // Ensure audio context is running
    if (audioContext.state === 'suspended') {
      console.log('[useSynth] Audio context suspended, resuming...')
      audioEngine.resumeAudioContext()
    }

    const now = audioContext.currentTime
    console.log('[useSynth] Playing note at time:', now, 'with oscillator type:', audioSettings.oscillatorType)

    // Create oscillator (tone generator)
    const oscillator = audioContext.createOscillator()
    oscillator.type = audioSettings.oscillatorType
    oscillator.frequency.setValueAtTime(frequency, now)

    // Create gain node for ADSR envelope
    const gainNode = audioContext.createGain()

    // Apply ADSR envelope automation
    applyADSREnvelope(gainNode, audioContext, now, duration, envelope)

    // Connect audio graph
    // If filter is enabled: Oscillator → Filter → Gain → Master Gain
    // If filter disabled: Oscillator → Gain → Master Gain
    let filterNode: BiquadFilterNode | null = null

    if (audioSettings.filterEnabled) {
      filterNode = audioContext.createBiquadFilter()
      filterNode.type = audioSettings.filterType
      filterNode.frequency.setValueAtTime(audioSettings.filterFrequency, now)
      filterNode.Q.setValueAtTime(audioSettings.filterResonance, now)

      oscillator.connect(filterNode)
      filterNode.connect(gainNode)
    } else {
      oscillator.connect(gainNode)
    }

    gainNode.connect(masterGain)

    // Schedule playback
    oscillator.start(now)
    oscillator.stop(now + duration + envelope.release)

    // Clean up nodes after playback completes
    oscillator.addEventListener('ended', () => {
      oscillator.disconnect()
      gainNode.disconnect()
      if (filterNode) {
        filterNode.disconnect()
      }
    })
  }

  /**
   * Plays a note by grid row index
   * Convenience method that converts row index to frequency
   *
   * @param rowIndex - Grid row index (0-13)
   * @param duration - Note duration in seconds
   * @param envelope - Optional custom ADSR envelope
   */
  function playNoteByRow(
    rowIndex: number,
    duration: number = 0.5,
    envelope: ADSREnvelope = DEFAULT_ENVELOPE,
  ): void {
    try {
      const frequency = rowToFrequency(rowIndex)
      playNote(frequency, duration, envelope)
    } catch (error) {
      console.error('Failed to play note:', error)
    }
  }

  /**
   * Plays a specific frequency for testing
   * Useful for testing different pitches directly
   *
   * @param frequency - Frequency in Hz
   * @param duration - Note duration in seconds
   */
  function playTestFrequency(frequency: number, duration: number = 0.5): void {
    playNote(frequency, duration)
  }

  /**
   * Plays multiple notes simultaneously (chord)
   *
   * @param frequencies - Array of frequencies to play
   * @param duration - Note duration in seconds
   */
  function playChord(frequencies: number[], duration: number = 0.5): void {
    frequencies.forEach((freq) => playNote(freq, duration))
  }

  return {
    playNote,
    playNoteByRow,
    playTestFrequency,
    playChord,
  }
}
