import { describe, it, expect } from 'vitest'
import {
  rowToFrequency,
  rowToPitch,
  rowToColor,
  rowToNoteName,
  GRID_ROWS,
  GRID_COLS,
} from '../noteHelpers'

describe('noteHelpers', () => {
  describe('constants', () => {
    it('should define correct grid dimensions', () => {
      expect(GRID_ROWS).toBe(14)
      expect(GRID_COLS).toBe(8)
    })
  })

  describe('rowToFrequency', () => {
    it('converts row 0 (top) to C#4 (277.18 Hz)', () => {
      expect(rowToFrequency(0)).toBeCloseTo(277.18, 1)
    })

    it('converts row 13 (bottom) to C3 (130.81 Hz)', () => {
      expect(rowToFrequency(13)).toBeCloseTo(130.81, 1)
    })

    it('converts middle row 6 to G3 (196 Hz)', () => {
      expect(rowToFrequency(6)).toBeCloseTo(196, 1)
    })

    it('throws error for negative row index', () => {
      expect(() => rowToFrequency(-1)).toThrow('Row index -1 out of range')
    })

    it('throws error for row index >= GRID_ROWS', () => {
      expect(() => rowToFrequency(14)).toThrow('Row index 14 out of range')
    })
  })

  describe('rowToPitch', () => {
    it('returns complete pitch object for row 0', () => {
      const pitch = rowToPitch(0)
      expect(pitch.note).toBe('C#4')
      expect(pitch.frequency).toBeCloseTo(277.18, 1)
      expect(pitch.color).toBe('#8064c6')
    })

    it('returns complete pitch object for row 13', () => {
      const pitch = rowToPitch(13)
      expect(pitch.note).toBe('C3')
      expect(pitch.frequency).toBeCloseTo(130.81, 1)
      expect(pitch.color).toBe('#BF4FA8')
    })

    it('throws error for out of range row', () => {
      expect(() => rowToPitch(20)).toThrow('out of range')
    })
  })

  describe('rowToColor', () => {
    it('returns correct color for row 0', () => {
      expect(rowToColor(0)).toBe('#8064c6')
    })

    it('returns correct color for row 13', () => {
      expect(rowToColor(13)).toBe('#BF4FA8')
    })

    it('throws error for invalid row', () => {
      expect(() => rowToColor(100)).toThrow('out of range')
    })
  })

  describe('rowToNoteName', () => {
    it('returns correct note name for row 0', () => {
      expect(rowToNoteName(0)).toBe('C#4')
    })

    it('returns correct note name for row 13', () => {
      expect(rowToNoteName(13)).toBe('C3')
    })

    it('returns correct note name for middle row', () => {
      expect(rowToNoteName(6)).toBe('G3')
    })

    it('throws error for invalid row', () => {
      expect(() => rowToNoteName(-5)).toThrow('out of range')
    })
  })
})
