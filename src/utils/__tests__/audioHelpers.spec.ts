import { describe, it, expect } from 'vitest'
import {
  DEFAULT_ENVELOPE,
  calculateTotalDuration,
  validateEnvelope,
  createEnvelope,
} from '../audioHelpers'
import type { ADSREnvelope } from '@/types/audio'

describe('audioHelpers', () => {
  describe('DEFAULT_ENVELOPE', () => {
    it('should have correct default values', () => {
      expect(DEFAULT_ENVELOPE.attack).toBe(0.01)
      expect(DEFAULT_ENVELOPE.decay).toBe(0.1)
      expect(DEFAULT_ENVELOPE.sustain).toBe(0.2)
      expect(DEFAULT_ENVELOPE.release).toBe(1.7)
    })
  })

  describe('calculateTotalDuration', () => {
    it('should add release time to duration', () => {
      const duration = 0.5
      const total = calculateTotalDuration(duration)
      expect(total).toBe(0.5 + 1.7) // duration + default release
    })

    it('should work with custom envelope', () => {
      const duration = 1.0
      const envelope: ADSREnvelope = {
        attack: 0.1,
        decay: 0.2,
        sustain: 0.5,
        release: 2.0,
      }
      const total = calculateTotalDuration(duration, envelope)
      expect(total).toBe(3.0) // 1.0 + 2.0
    })
  })

  describe('validateEnvelope', () => {
    it('should accept valid envelope', () => {
      const envelope: ADSREnvelope = {
        attack: 0.05,
        decay: 0.1,
        sustain: 0.3,
        release: 1.0,
      }
      expect(validateEnvelope(envelope)).toBe(true)
    })

    it('should reject negative attack', () => {
      const envelope: ADSREnvelope = {
        attack: -0.1,
        decay: 0.1,
        sustain: 0.3,
        release: 1.0,
      }
      expect(() => validateEnvelope(envelope)).toThrow('Attack must be between 0 and 2 seconds')
    })

    it('should reject attack > 2', () => {
      const envelope: ADSREnvelope = {
        attack: 3.0,
        decay: 0.1,
        sustain: 0.3,
        release: 1.0,
      }
      expect(() => validateEnvelope(envelope)).toThrow('Attack must be between 0 and 2 seconds')
    })

    it('should reject sustain > 1', () => {
      const envelope: ADSREnvelope = {
        attack: 0.1,
        decay: 0.1,
        sustain: 1.5,
        release: 1.0,
      }
      expect(() => validateEnvelope(envelope)).toThrow('Sustain must be between 0 and 1')
    })

    it('should reject release > 5', () => {
      const envelope: ADSREnvelope = {
        attack: 0.1,
        decay: 0.1,
        sustain: 0.3,
        release: 6.0,
      }
      expect(() => validateEnvelope(envelope)).toThrow('Release must be between 0 and 5 seconds')
    })
  })

  describe('createEnvelope', () => {
    it('should merge with defaults', () => {
      const custom = createEnvelope({ attack: 0.05 })
      expect(custom.attack).toBe(0.05)
      expect(custom.decay).toBe(DEFAULT_ENVELOPE.decay)
      expect(custom.sustain).toBe(DEFAULT_ENVELOPE.sustain)
      expect(custom.release).toBe(DEFAULT_ENVELOPE.release)
    })

    it('should validate custom values', () => {
      expect(() => createEnvelope({ attack: -1 })).toThrow()
    })

    it('should allow overriding all values', () => {
      const custom = createEnvelope({
        attack: 0.2,
        decay: 0.3,
        sustain: 0.5,
        release: 2.0,
      })
      expect(custom.attack).toBe(0.2)
      expect(custom.decay).toBe(0.3)
      expect(custom.sustain).toBe(0.5)
      expect(custom.release).toBe(2.0)
    })
  })
})
