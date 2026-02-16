// TypeScript types for Web Audio API implementation

/**
 * Oscillator waveform types supported by the Web Audio API
 * - sine: Pure tone (only fundamental frequency)
 * - square: Hollow, clarinet-like sound (odd harmonics)
 * - sawtooth: Bright, buzzy sound (all harmonics)
 * - triangle: Softer than square (odd harmonics, lower amplitude)
 */
export type OscillatorType = 'sine' | 'square' | 'sawtooth' | 'triangle'

/**
 * BiquadFilter types for shaping frequency content
 * - lowpass: Allows frequencies below cutoff
 * - highpass: Allows frequencies above cutoff
 * - bandpass: Allows frequencies around cutoff
 * - notch: Blocks frequencies around cutoff
 */
export type FilterType = 'lowpass' | 'highpass' | 'bandpass' | 'notch'

/**
 * ADSR envelope parameters
 * Controls the volume shape over time for each note
 */
export interface ADSREnvelope {
  /** Attack time in seconds - how quickly the sound reaches full volume */
  attack: number
  /** Decay time in seconds - how quickly it drops to sustain level */
  decay: number
  /** Sustain level (0-1) - the volume level held during the note */
  sustain: number
  /** Release time in seconds - how long the fade out takes after note ends */
  release: number
}

/**
 * Represents a musical pitch with its properties
 */
export interface Pitch {
  /** Note name (e.g., 'C3', 'A4') */
  note: string
  /** Frequency in Hz */
  frequency: number
  /** Color for visual representation */
  color: string
}

/**
 * Audio settings state
 */
export interface AudioSettings {
  oscillatorType: OscillatorType
  filterType: FilterType
  /** Filter cutoff frequency in Hz (20-20000) */
  filterFrequency: number
  /** Filter resonance/Q factor (0-30) */
  filterResonance: number
}

/**
 * Audio engine state
 */
export interface AudioEngineState {
  /** Whether the AudioContext has been initialized */
  isInitialized: boolean
  /** Whether audio is currently suspended (common on mobile) */
  isSuspended: boolean
  /** Error message if initialization failed */
  error: string | null
}
