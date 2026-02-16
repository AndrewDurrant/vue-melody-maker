# Vue Melody Maker - Project Plan

## Project Overview

Rebuild Chrome Music Lab's Melody Maker as a modern Vue 3 application with enhanced audio control features. This step sequencer allows users to create melodic patterns on an 8×14 grid and includes oscillator type selection and filter controls.

**Core Features:**
- 8-step × 14-pitch grid sequencer
- Play/pause controls
- Adjustable BPM (70-200)
- **New:** Oscillator type selection (sine, square, sawtooth, triangle)
- **New:** Filter controls (frequency, resonance, filter type)

**Scope:** Core sequencer functionality only. AI/harmony features deferred to future phases.

## Web Audio API Primer

Since this is your first Web Audio API project, here are the key concepts we'll use:

### AudioContext
The main controller for all Web Audio operations. Think of it as the "audio engine" that manages timing and connects audio nodes.

```javascript
const audioContext = new AudioContext()
```

**Important:** Browsers require user interaction (click/tap) before creating an AudioContext due to autoplay policies.

### OscillatorNode
Generates periodic waveforms (sound waves). Four basic types:
- **sine**: Pure tone, smooth (fundamental frequency only)
- **square**: Hollow, clarinet-like (odd harmonics)
- **sawtooth**: Bright, buzzy (all harmonics)
- **triangle**: Softer than square (odd harmonics, lower amplitude)

```javascript
const oscillator = audioContext.createOscillator()
oscillator.type = 'sine'
oscillator.frequency.setValueAtTime(440, audioContext.currentTime) // A4 note
```

### GainNode
Controls volume/amplitude. Essential for envelopes (ADSR: Attack, Decay, Sustain, Release).

```javascript
const gainNode = audioContext.createGain()
gainNode.gain.setValueAtTime(0, audioContext.currentTime) // Start silent
gainNode.gain.linearRampToValueAtTime(1, audioContext.currentTime + 0.01) // Attack
```

### BiquadFilterNode
Shapes the frequency content. Types include lowpass, highpass, bandpass, etc.

```javascript
const filter = audioContext.createBiquadFilter()
filter.type = 'lowpass'
filter.frequency.value = 1000 // Cutoff frequency in Hz
filter.Q.value = 1 // Resonance (emphasis at cutoff)
```

### Audio Node Graph
Nodes connect like a signal chain:
```
Oscillator → Filter → Gain → Destination (speakers)
```

### Precise Timing
Use `audioContext.currentTime` for scheduling, NOT `setTimeout`. The audio clock is more accurate.

```javascript
const now = audioContext.currentTime
oscillator.start(now)
oscillator.stop(now + 0.5) // Play for 500ms
```

## Architecture Design

### Component Structure

```
src/
├── components/
│   ├── MelodyMaker.vue          # Main container component
│   ├── SequencerGrid.vue         # 8×14 interactive grid
│   ├── ControlPanel.vue          # Play/pause, BPM, clear
│   ├── AudioControls.vue         # NEW: Oscillator & filter settings
│   └── GridCell.vue              # Individual grid cell/tile
├── composables/
│   ├── useAudioEngine.ts         # Web Audio API management
│   ├── useSequencer.ts           # Timing/step sequencing logic
│   └── useSynth.ts               # Note synthesis & playback
├── stores/
│   ├── sequencerStore.ts         # Grid state, BPM, playing status
│   └── audioSettingsStore.ts    # Oscillator type, filter settings
├── utils/
│   ├── noteHelpers.ts            # Pitch calculations, note names
│   └── audioHelpers.ts           # ADSR envelope helpers
└── types/
    └── audio.ts                  # TypeScript types for audio
```

### State Management (Pinia)

**sequencerStore.ts:**
- `grid`: 2D array (8 columns × 14 rows) - `boolean[][]` or `Set<string>` with "x,y" keys
- `isPlaying`: boolean
- `bpm`: number (70-200)
- `currentStep`: number (0-7, the active column)
- `activeCells`: Map of active notes per column

**audioSettingsStore.ts:**
- `oscillatorType`: 'sine' | 'square' | 'sawtwave' | 'triangle'
- `filterType`: 'lowpass' | 'highpass' | 'bandpass' | 'notch'
- `filterFrequency`: number (20-20000 Hz)
- `filterResonance`: number (0-30)

### Composables (Business Logic)

**useAudioEngine.ts:**
- Creates and manages AudioContext
- Handles browser autoplay policies (requires user interaction)
- Creates master gain node and filter node
- Provides methods: `initAudioContext()`, `getContext()`, `resume()`, `suspend()`

**useSynth.ts:**
- Plays individual notes with current oscillator/filter settings
- Implements ADSR envelope:
  - Attack: 0.01s (fade in)
  - Decay: 0.1s (drop to sustain level)
  - Sustain: 0.2 level (hold while note plays)
  - Release: 1.7s (fade out)
- `playNote(pitch: number, duration: number)` method
- Converts row index to frequency (C3=130.81Hz to B4=493.88Hz)

**useSequencer.ts:**
- Manages step sequencing loop
- Uses `setInterval` for simplicity (or `requestAnimationFrame` for precision)
- Calculates step duration from BPM: `(60 / bpm) / 2` seconds per eighth note
- On each step:
  1. Update `currentStep` in store
  2. Query grid for active notes in current column
  3. Trigger playback for each active note
  4. Loop back to step 0 after step 7

### Grid Representation

**Option 1: 2D Boolean Array**
```typescript
const grid = ref<boolean[][]>(
  Array(8).fill(null).map(() => Array(14).fill(false))
)
```
Access: `grid[col][row]`

**Option 2: Set of Coordinate Strings** (Recommended)
```typescript
const activeCells = ref<Set<string>>(new Set())
```
Toggle: `activeCells.add('3,7')` or `activeCells.delete('3,7')`

Benefit: More efficient for sparse grids, easier to iterate active notes only.

### Note/Pitch Mapping

Map 14 rows to musical pitches (C3 to B4):
```typescript
const PITCHES = [
  { note: 'C3', frequency: 130.81, color: '#BF4FA8' },
  { note: 'C#3', frequency: 138.59, color: '#8064c6' },
  { note: 'D3', frequency: 146.83, color: '#4D61D8' },
  // ... 14 total
  { note: 'B4', frequency: 493.88, color: '#E33159' }
]
```

Row index → `PITCHES[13 - rowIndex]` (invert so top row = highest pitch)

## Implementation Phases

### Phase 1: Project Setup & Audio Foundation
**Goal:** Initialize audio context and play a single test tone.

**Files to create:**
- `src/composables/useAudioEngine.ts`
- `src/utils/noteHelpers.ts`
- `src/types/audio.ts`

**Tasks:**
1. Define TypeScript types for audio settings
2. Create `useAudioEngine` composable with AudioContext initialization
3. Add user interaction trigger (button click to initialize audio)
4. Test: Click button → hear a 440Hz sine wave for 1 second

**Learning focus:** AudioContext, OscillatorNode, GainNode basics

---

### Phase 2: Synth with ADSR & Oscillator Types
**Goal:** Play notes with envelope and switchable oscillator types.

**Files to create:**
- `src/composables/useSynth.ts`
- `src/utils/audioHelpers.ts`
- `src/stores/audioSettingsStore.ts`

**Tasks:**
1. Implement ADSR envelope using GainNode automation
2. Add oscillator type switching (sine/square/sawtooth/triangle)
3. Create pitch/frequency helper functions
4. Test: Play notes with different oscillator types, hear envelope shape

**Learning focus:** AudioParam automation (`setValueAtTime`, `linearRampToValueAtTime`)

---

### Phase 3: Filter Controls
**Goal:** Add filter to the audio signal chain.

**Files to modify:**
- `src/composables/useSynth.ts`
- `src/stores/audioSettingsStore.ts`

**Files to create:**
- `src/components/AudioControls.vue`

**Tasks:**
1. Create BiquadFilterNode in audio chain (Oscillator → Filter → Gain → Destination)
2. Add filter settings to store (type, frequency, Q)
3. Build UI controls for filter parameters
4. Test: Adjust filter cutoff and hear frequency content change

**Learning focus:** BiquadFilterNode, signal chain routing

---

### Phase 4: Grid UI & State
**Goal:** Build interactive 8×14 grid without audio.

**Files to create:**
- `src/stores/sequencerStore.ts`
- `src/components/SequencerGrid.vue`
- `src/components/GridCell.vue`

**Tasks:**
1. Create sequencer store with grid state (Set<string> approach)
2. Build grid component with 8 columns × 14 rows
3. Implement click/touch to toggle cells
4. Add visual feedback (color per pitch, hover states)
5. Test: Click cells, see them toggle on/off with colors

**Learning focus:** Vue reactive state, component composition

---

### Phase 5: Sequencer Timing
**Goal:** Loop through grid steps and highlight active column.

**Files to create:**
- `src/composables/useSequencer.ts`
- `src/components/ControlPanel.vue`

**Tasks:**
1. Create sequencer composable with interval-based looping
2. Calculate step duration from BPM
3. Update `currentStep` each interval
4. Add play/pause controls
5. Add BPM slider (70-200)
6. Highlight active column in grid
7. Test: Start sequencer, see column advance at correct tempo

**Learning focus:** Timing loops, BPM calculations

---

### Phase 6: Integration & Playback
**Goal:** Connect grid state to audio playback.

**Files to modify:**
- `src/composables/useSequencer.ts`
- `src/components/MelodyMaker.vue` (main container)

**Tasks:**
1. In sequencer loop, query active cells for current step
2. For each active cell, call `playNote(pitch, duration)`
3. Create main MelodyMaker component assembling all subcomponents
4. Test: Place notes on grid, press play, hear melody sequence

**Learning focus:** Integrating timing with audio synthesis

---

### Phase 7: Polish & Mobile Support
**Goal:** Improve UX and ensure mobile compatibility.

**Tasks:**
1. Add clear/reset grid button
2. Improve touch/drag interaction (place multiple notes in one gesture)
3. Handle AudioContext suspension on mobile (resume on user interaction)
4. Add visual feedback for audio initialization status
5. Responsive styling for different screen sizes
6. Test: Play on mobile device, interact with touch

---

## Critical Files & Responsibilities

| File | Purpose |
|------|---------|
| `src/composables/useAudioEngine.ts` | AudioContext lifecycle, master nodes |
| `src/composables/useSynth.ts` | Note playback, ADSR, oscillator/filter chain |
| `src/composables/useSequencer.ts` | Step timing loop, BPM calculations |
| `src/stores/sequencerStore.ts` | Grid state, playback state, current step |
| `src/stores/audioSettingsStore.ts` | Oscillator type, filter parameters |
| `src/components/SequencerGrid.vue` | 8×14 grid UI, cell interaction |
| `src/components/GridCell.vue` | Individual cell rendering, click handling |
| `src/components/ControlPanel.vue` | Play/pause, BPM, clear |
| `src/components/AudioControls.vue` | Oscillator & filter settings UI |
| `src/components/MelodyMaker.vue` | Main container, coordinates all components |
| `src/utils/noteHelpers.ts` | Pitch constants, row→frequency conversion |
| `src/utils/audioHelpers.ts` | ADSR helper functions |
| `src/types/audio.ts` | TypeScript types for audio settings |

## Technical Decisions

### Why Composables Over Services?
Composables provide reactive state access and integrate seamlessly with Vue's composition API. Each composable can use Pinia stores and other composables.

### Why Set<string> for Grid State?
Sparse grids are common (users won't fill all 112 cells). A Set is more memory-efficient and faster to iterate than a 2D array when checking active notes per column.

### Web Audio API vs Tone.js?
**Raw Web Audio API** for this project because:
1. Educational value - learn the fundamentals
2. No additional dependencies
3. Simple enough for our needs (8 simultaneous notes max)
4. Filter controls map directly to Web Audio nodes

### Timing: setInterval vs requestAnimationFrame?
**setInterval** for simplicity initially. Can upgrade to `requestAnimationFrame` with frame counting for sub-millisecond precision if needed.

## Verification & Testing

### Manual Testing Checklist

1. **Audio Initialization**
   - Click/tap to initialize audio context
   - Hear test tone confirming audio works
   - Verify works on mobile (iOS Safari requires interaction)

2. **Oscillator Types**
   - Switch between sine/square/sawtooth/triangle
   - Place note on grid, play, hear timbre difference
   - Each type should sound distinctly different

3. **Filter Controls**
   - Adjust filter frequency (low values = muffled, high values = bright)
   - Adjust resonance (higher Q = more emphasis at cutoff)
   - Switch filter types (lowpass/highpass/bandpass)
   - Verify changes are audible

4. **Grid Interaction**
   - Click cells to toggle on/off
   - Verify only one note per column (clicking same column replaces note)
   - Drag across cells to place multiple notes
   - Color should match pitch (each row has unique color)

5. **Sequencer Playback**
   - Press play, sequencer should advance through steps
   - Active column should be visually highlighted
   - Notes should play when their column is active
   - Verify timing is consistent at different BPMs
   - Test BPM range: 70 (slow) to 200 (fast)

6. **Envelope Shape**
   - Notes should have smooth attack (no click at start)
   - Notes should fade out gracefully (release tail)
   - Multiple simultaneous notes should not clip/distort

7. **Edge Cases**
   - Empty grid: plays silence
   - All cells filled: plays 14 notes simultaneously (check for distortion)
   - Rapid BPM changes while playing
   - Pause/resume maintains correct step position

### Unit Tests (Vitest)

**Priority test areas:**
- `noteHelpers.ts`: Row index → frequency conversion
- `audioHelpers.ts`: ADSR timing calculations
- `sequencerStore.ts`: Grid toggle logic, clearing state
- BPM → step duration calculation

**Example test:**
```typescript
import { describe, it, expect } from 'vitest'
import { rowToFrequency } from '@/utils/noteHelpers'

describe('noteHelpers', () => {
  it('converts row 0 (top) to B4 (493.88 Hz)', () => {
    expect(rowToFrequency(0)).toBeCloseTo(493.88, 1)
  })

  it('converts row 13 (bottom) to C3 (130.81 Hz)', () => {
    expect(rowToFrequency(13)).toBeCloseTo(130.81, 1)
  })
})
```

### Performance Benchmarks

- Grid rendering: Should stay above 30 FPS with all cells active
- Audio: No clicks, pops, or glitches during playback
- CPU: Idle when paused, reasonable when playing (<10% on modern desktop)

## Future Enhancements (Out of Scope)

These features can be added after the core implementation is complete:

- AI/generative harmony (like original Melody Maker)
- Save/load patterns (LocalStorage or JSON export)
- Additional scales (currently chromatic C3-B4)
- More octaves (expand beyond 14 rows)
- Additional effects (reverb, delay)
- Note length control (currently fixed eighth notes)
- Velocity/volume per note
- Multiple patterns with A/B switching
- MIDI input/output support

## Success Criteria

The project is complete when:

1. User can place notes on 8×14 grid
2. Sequencer plays notes in time at adjustable BPM
3. Oscillator type can be switched with audible difference
4. Filter controls modify sound in real-time
5. Works on desktop and mobile browsers
6. Code is well-structured with clear separation of concerns
7. Basic unit tests pass
8. Documentation explains Web Audio concepts used

## Resources for Learning

As you implement, refer to these resources:

- **MDN Web Audio API Guide**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
- **OscillatorNode**: https://developer.mozilla.org/en-US/docs/Web/API/OscillatorNode
- **BiquadFilterNode**: https://developer.mozilla.org/en-US/docs/Web/API/BiquadFilterNode
- **AudioParam automation**: https://developer.mozilla.org/en-US/docs/Web/API/AudioParam
- **Web Audio API Book** (free online): https://webaudioapi.com/book/

Each implementation phase includes a "Learning focus" to guide your exploration of these concepts.
