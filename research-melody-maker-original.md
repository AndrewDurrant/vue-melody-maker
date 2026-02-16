# Original Chrome Music Lab Melody Maker - Technical Analysis

Research completed: 2026-01-30

## Overview

Chrome Music Lab's Melody Maker is a web-based step sequencer built with Tone.js and RequireJS, using Canvas for rendering.

## 1. Grid System

### Dimensions
- **8 columns × 14 rows**
- 8 columns = 8 steps in the sequence
- 14 rows = 14 pitches spanning two octaves (C3 to B4)

### Rendering
- **HTML5 Canvas** with two layers:
  - Background canvas: static grid lines
  - Main canvas: interactive tiles and AI elements
- Uses `requestAnimationFrame()` for continuous rendering
- Only redraws when `_needsUpdate` flag is true (performance optimization)
- TWEEN.js library for smooth animations

### Note Representation
- Each of the 14 pitches has a unique color:
  - C: magenta (#BF4FA8)
  - C#: purple (#8064c6)
  - D: blue (#4D61D8)
  - D#: pink (#ed3883)
  - E: teal (#45B5A1)
  - F: green (#95C631)
  - F#: gold (#f6be37)
  - G: yellow (#EDD929)
  - G#: green
  - A: orange (#F7943D)
  - A#: teal
  - B: red (#E33159)

### Interaction
- Supports mouse and touch events
- **Drag detection**: tracks `mouseDrag` state
- Hover method detects movement across grid by comparing tile positions
- Tiles show semi-transparent white overlay (rgba(255, 255, 255, 0.4)) when hovered or in active column
- **One note per column**: adding a tile removes existing tile in that column

## 2. Audio Synthesis

Built with **Tone.js** library using two synthesizer voices:

### Melody Synth
```javascript
{
  polyphony: 3,
  volume: -4,
  oscillator: {
    type: 'triangle17' // triangle wave with 17 harmonic partials
  },
  envelope: {
    attack: 0.01,
    decay: 0.1,
    sustain: 0.2,
    release: 1.7
  }
}
```

### Harmony Synth
```javascript
{
  polyphony: 2,
  volume: -8,
  oscillator: {
    type: 'triangle11' // triangle wave with 11 harmonic partials
  },
  envelope: {
    attack: 0.01,
    decay: 0.1,
    sustain: 0.2,
    release: 1.7
  }
}
```

### Playback
- Note duration: **eighth-note (8n)**
- Randomized velocity: 0.4-0.8 range for natural variation
- `play()` method for sequenced notes
- `tap()` method for manual triggering when transport is stopped
- Converts grid row indices to pitch names using Config.pitches array

## 3. Sequencer

### Timing
- Built on Tone.js **Sequence** object
- 8 steps (matching grid width)
- Each step = **eighth-note (8n)** interval
- Started with `.start(0)`

### Tempo Control
- BPM range: **70-200 BPM**
- Controlled by slider component
- Updates `Transport.bpm.value` in real-time
- Users can drag slider or type BPM directly

### Loop Behavior
- Iterates through columns 0-7
- Each column represents a sequential step
- Continuous automatic looping
- Active column highlighted as it plays
- Callback executes for each step to query grid and trigger notes

## 4. Architecture

### Module System
- **AMD (RequireJS)** for module loading
- Each component is a discrete module

### Core Components

**Main.js** - Entry point
- Initializes Grid, Bottom (controls), Sequencer, Player
- Detects iOS/Android for Web Audio context initialization
- Uses StartAudioContext wrapper to handle mobile restrictions
- Binds event listeners between components
- Communicates readiness via postMessage to parent window

**Grid.js** - Visual sequencer
- Renders canvas-based grid
- Handles user input (clicks/taps/drags)
- Maintains tile positions
- Receives directional commands from Bottom panel

**Grid/AI.js** - Generative layer
- Automatic tile movement
- Wraps at grid boundaries with modulo operations
- Animates movement over 200ms with quintic easing
- Renders at 50% opacity
- Changes color based on active column

**Bottom.js** - Control panel
- Play button: starts/stops Tone.js Transport
- Harmony button: cycles AI directions ('none', 'right')
- Slider: BPM control (70-200)
- Uses callback pattern (`onDirection`) for loose coupling

**Orientation.js** - Mobile optimization
- Detects landscape rotation
- Stops playback on orientation change
- Supports legacy and modern Screen Orientation API

**Player.js** - Audio synthesis
- Manages melody and harmony synths
- Converts grid indices to MIDI pitches
- Handles note triggering with envelopes

**Sequencer.js** - Timing engine
- Tone.js Sequence wrapper
- Eighth-note stepping through grid columns
- Triggers playback callback at each step

### Communication Patterns
- **Event-based**: Bottom panel uses callbacks to notify Grid
- **Callback injection**: Components expose callback properties
- **Shared config**: Config.js for grid dimensions and note mappings
- **Shared state**: Transport object managed by Bottom, accessed by Slider

### Build System
- **Webpack** for bundling
- **SASS** for styling
- Dependencies: tween.js, startaudiocontext
- Output: `build/Main.js`

## Key Takeaways for Vue Implementation

1. **Canvas rendering** can be replaced with SVG or HTML/CSS grid for better Vue integration
2. **Tone.js** is still a good choice, or we can use raw Web Audio API
3. **Reactive state** in Vue/Pinia replaces the callback pattern
4. **Component composition** maps well to Vue components:
   - Grid component (visual sequencer)
   - Controls component (play, tempo, settings)
   - Audio service/composable (synthesis and sequencing)
5. **Mobile audio context** initialization still required
6. Grid dimensions: 8×14 is a good starting point
7. Note colors provide visual feedback
8. ADSR envelope crucial for musicality
