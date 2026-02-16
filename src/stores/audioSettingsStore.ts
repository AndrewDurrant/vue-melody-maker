import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { OscillatorType, FilterType } from '@/types/audio'

/**
 * Audio Settings Store
 *
 * Manages global audio settings including oscillator type and filter parameters.
 * These settings are shared across all synth instances and can be changed in real-time.
 */
export const useAudioSettingsStore = defineStore('audioSettings', () => {
  // Oscillator settings
  const oscillatorType = ref<OscillatorType>('sine')

  // Filter settings
  const filterType = ref<FilterType>('lowpass')
  const filterFrequency = ref<number>(2000) // Hz (20-20000)
  const filterResonance = ref<number>(1) // Q factor (0-30)
  const filterEnabled = ref<boolean>(false) // Filter bypass toggle

  /**
   * Sets the oscillator waveform type
   * - sine: Pure tone (only fundamental frequency)
   * - square: Hollow, clarinet-like (odd harmonics)
   * - sawtooth: Bright, buzzy (all harmonics)
   * - triangle: Softer than square (odd harmonics, lower amplitude)
   */
  function setOscillatorType(type: OscillatorType) {
    oscillatorType.value = type
  }

  /**
   * Sets the filter type
   * - lowpass: Allows frequencies below cutoff (makes sound darker/muffled)
   * - highpass: Allows frequencies above cutoff (makes sound thinner/tinny)
   * - bandpass: Allows frequencies around cutoff (telephone-like effect)
   * - notch: Blocks frequencies around cutoff (removes specific frequency band)
   */
  function setFilterType(type: FilterType) {
    filterType.value = type
  }

  /**
   * Sets the filter cutoff frequency
   * @param frequency - Cutoff frequency in Hz (20-20000)
   */
  function setFilterFrequency(frequency: number) {
    // Clamp to valid range
    filterFrequency.value = Math.max(20, Math.min(20000, frequency))
  }

  /**
   * Sets the filter resonance (Q factor)
   * Higher values emphasize frequencies near the cutoff
   * @param resonance - Q factor (0-30)
   */
  function setFilterResonance(resonance: number) {
    // Clamp to valid range
    filterResonance.value = Math.max(0, Math.min(30, resonance))
  }

  /**
   * Toggles the filter on/off
   */
  function toggleFilter(enabled?: boolean) {
    filterEnabled.value = enabled ?? !filterEnabled.value
  }

  /**
   * Resets all audio settings to defaults
   */
  function resetToDefaults() {
    oscillatorType.value = 'sine'
    filterType.value = 'lowpass'
    filterFrequency.value = 2000
    filterResonance.value = 1
    filterEnabled.value = false
  }

  return {
    // State
    oscillatorType,
    filterType,
    filterFrequency,
    filterResonance,
    filterEnabled,

    // Actions
    setOscillatorType,
    setFilterType,
    setFilterFrequency,
    setFilterResonance,
    toggleFilter,
    resetToDefaults,
  }
})
