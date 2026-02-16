import type { Pitch } from '@/types/audio'

/**
 * Musical pitches for the 14-row grid (C3 to C#4)
 * Row 0 (top) = C#4, Row 13 (bottom) = C3
 * Each pitch has a frequency (in Hz) and a unique color for visual identification
 *
 * Colors are based on the original Chrome Music Lab Melody Maker
 */
export const PITCHES: Pitch[] = [
  { note: 'C#4', frequency: 277.18, color: '#8064c6' }, // Purple
  { note: 'C4', frequency: 261.63, color: '#BF4FA8' }, // Magenta
  { note: 'B3', frequency: 246.94, color: '#E33159' }, // Red
  { note: 'A#3', frequency: 233.08, color: '#45B5A1' }, // Teal
  { note: 'A3', frequency: 220.0, color: '#F7943D' }, // Orange
  { note: 'G#3', frequency: 207.65, color: '#95C631' }, // Green
  { note: 'G3', frequency: 196.0, color: '#EDD929' }, // Yellow
  { note: 'F#3', frequency: 185.0, color: '#f6be37' }, // Gold
  { note: 'F3', frequency: 174.61, color: '#95C631' }, // Green
  { note: 'E3', frequency: 164.81, color: '#45B5A1' }, // Teal
  { note: 'D#3', frequency: 155.56, color: '#ed3883' }, // Pink
  { note: 'D3', frequency: 146.83, color: '#4D61D8' }, // Blue
  { note: 'C#3', frequency: 138.59, color: '#8064c6' }, // Purple
  { note: 'C3', frequency: 130.81, color: '#BF4FA8' }, // Magenta
]

/**
 * Number of rows in the sequencer grid
 * (Currently using first 14 pitches: C3 to B4)
 */
export const GRID_ROWS = 14

/**
 * Number of columns (steps) in the sequencer grid
 */
export const GRID_COLS = 8

/**
 * Converts a row index to a frequency
 * Row 0 (top) = highest pitch (B4), Row 13 (bottom) = lowest pitch (C3)
 *
 * @param rowIndex - Grid row index (0-13)
 * @returns Frequency in Hz
 */
export function rowToFrequency(rowIndex: number): number {
  if (rowIndex < 0 || rowIndex >= GRID_ROWS) {
    throw new Error(`Row index ${rowIndex} out of range (0-${GRID_ROWS - 1})`)
  }
  return PITCHES[rowIndex].frequency
}

/**
 * Converts a row index to a pitch object
 *
 * @param rowIndex - Grid row index (0-13)
 * @returns Pitch object with note name, frequency, and color
 */
export function rowToPitch(rowIndex: number): Pitch {
  if (rowIndex < 0 || rowIndex >= GRID_ROWS) {
    throw new Error(`Row index ${rowIndex} out of range (0-${GRID_ROWS - 1})`)
  }
  return PITCHES[rowIndex]
}

/**
 * Gets the color for a specific row
 *
 * @param rowIndex - Grid row index (0-13)
 * @returns Hex color string
 */
export function rowToColor(rowIndex: number): string {
  if (rowIndex < 0 || rowIndex >= GRID_ROWS) {
    throw new Error(`Row index ${rowIndex} out of range (0-${GRID_ROWS - 1})`)
  }
  return PITCHES[rowIndex].color
}

/**
 * Gets the note name for a specific row
 *
 * @param rowIndex - Grid row index (0-13)
 * @returns Note name (e.g., 'A4', 'C3')
 */
export function rowToNoteName(rowIndex: number): string {
  if (rowIndex < 0 || rowIndex >= GRID_ROWS) {
    throw new Error(`Row index ${rowIndex} out of range (0-${GRID_ROWS - 1})`)
  }
  return PITCHES[rowIndex].note
}
