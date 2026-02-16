import type { ADSREnvelope } from '@/types/audio'

/**
 * Default ADSR envelope settings
 * Based on the original Chrome Music Lab Melody Maker
 */
export const DEFAULT_ENVELOPE: ADSREnvelope = {
  attack: 0.01, // 10ms - quick fade in to prevent clicks
  decay: 0.1, // 100ms - drop to sustain level
  sustain: 0.2, // 20% of max volume
  release: 1.7, // 1.7s - long fade out for musical tail
}

/**
 * Applies an ADSR envelope to a GainNode
 *
 * ADSR (Attack, Decay, Sustain, Release) controls the volume shape over time:
 * - Attack: How quickly the sound reaches full volume
 * - Decay: How quickly it drops to the sustain level
 * - Sustain: The volume level held while the note plays
 * - Release: How long the fade out takes after the note ends
 *
 * @param gainNode - The GainNode to apply the envelope to
 * @param audioContext - The AudioContext for timing
 * @param startTime - When to start the envelope (in AudioContext time)
 * @param duration - How long the note should play (in seconds)
 * @param envelope - ADSR envelope parameters
 * @param peakGain - Maximum volume (0-1), defaults to 0.3 to prevent clipping
 */
export function applyADSREnvelope(
  gainNode: GainNode,
  audioContext: AudioContext,
  startTime: number,
  duration: number,
  envelope: ADSREnvelope = DEFAULT_ENVELOPE,
  peakGain: number = 0.3,
): void {
  const { attack, decay, sustain, release } = envelope

  // Calculate key timing points
  const attackEnd = startTime + attack
  const decayEnd = attackEnd + decay
  const noteEnd = startTime + duration
  const releaseEnd = noteEnd + release

  // Calculate volume levels
  const sustainGain = peakGain * sustain

  // Clear any existing automation
  gainNode.gain.cancelScheduledValues(startTime)

  // Start silent
  gainNode.gain.setValueAtTime(0, startTime)

  // Attack: Ramp up to peak volume
  gainNode.gain.linearRampToValueAtTime(peakGain, attackEnd)

  // Decay: Ramp down to sustain level
  gainNode.gain.linearRampToValueAtTime(sustainGain, decayEnd)

  // Sustain: Hold at sustain level until note ends
  gainNode.gain.setValueAtTime(sustainGain, noteEnd)

  // Release: Fade out to silence
  gainNode.gain.linearRampToValueAtTime(0, releaseEnd)
}

/**
 * Calculates the total duration a note will be audible
 * (note duration + release time)
 *
 * @param duration - The note duration
 * @param envelope - ADSR envelope parameters
 * @returns Total time the note will be audible
 */
export function calculateTotalDuration(
  duration: number,
  envelope: ADSREnvelope = DEFAULT_ENVELOPE,
): number {
  return duration + envelope.release
}

/**
 * Validates ADSR envelope parameters
 *
 * @param envelope - ADSR envelope to validate
 * @returns true if valid, throws error otherwise
 */
export function validateEnvelope(envelope: ADSREnvelope): boolean {
  if (envelope.attack < 0 || envelope.attack > 2) {
    throw new Error('Attack must be between 0 and 2 seconds')
  }
  if (envelope.decay < 0 || envelope.decay > 2) {
    throw new Error('Decay must be between 0 and 2 seconds')
  }
  if (envelope.sustain < 0 || envelope.sustain > 1) {
    throw new Error('Sustain must be between 0 and 1')
  }
  if (envelope.release < 0 || envelope.release > 5) {
    throw new Error('Release must be between 0 and 5 seconds')
  }
  return true
}

/**
 * Creates a custom envelope with validation
 *
 * @param params - Partial envelope parameters (missing values use defaults)
 * @returns Validated ADSR envelope
 */
export function createEnvelope(params: Partial<ADSREnvelope>): ADSREnvelope {
  const envelope: ADSREnvelope = {
    ...DEFAULT_ENVELOPE,
    ...params,
  }
  validateEnvelope(envelope)
  return envelope
}
