<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAudioEngine } from '@/composables/useAudioEngine'
import { useSynth } from '@/composables/useSynth'
import { useAudioSettingsStore } from '@/stores/audioSettingsStore'
import { PITCHES } from '@/utils/noteHelpers'
import type { OscillatorType } from '@/types/audio'

const audioEngine = useAudioEngine()
const synth = useSynth()
const audioSettings = useAudioSettingsStore()

const showLearningGoals = ref(true)
const showExpectedBehavior = ref(true)

const oscillatorTypes: Array<{ value: OscillatorType; label: string; description: string }> = [
  { value: 'sine', label: 'Sine', description: 'Pure tone, smooth' },
  { value: 'square', label: 'Square', description: 'Hollow, clarinet-like' },
  { value: 'sawtooth', label: 'Sawtooth', description: 'Bright, buzzy' },
  { value: 'triangle', label: 'Triangle', description: 'Softer than square' },
]

// Test notes (C major scale)
const testNotes = computed(() => [
  PITCHES[13], // C3
  PITCHES[11], // D3
  PITCHES[9], // E3
  PITCHES[8], // F3
  PITCHES[6], // G3
  PITCHES[4], // A3
  PITCHES[2], // B3
  PITCHES[1], // C4
])

function handleInitAudio() {
  console.log('[Phase2] handleInitAudio called')
  const success = audioEngine.initAudioContext()
  console.log('[Phase2] initAudioContext returned:', success)
  console.log('[Phase2] audioEngine.state after init:', audioEngine.state.value)
  if (success) {
    console.log('AudioContext initialized for Phase 2!')
  } else {
    console.error('Failed to initialize AudioContext!')
  }
}

function playTestNote(frequency: number) {
  console.log('[Phase2] playTestNote called with frequency:', frequency)
  console.log('[Phase2] audioEngine.state:', audioEngine.state.value)

  if (!audioEngine.state.value.isInitialized) {
    console.log('[Phase2] Audio not initialized, initializing...')
    handleInitAudio()
  }

  console.log('[Phase2] Calling synth.playTestFrequency...')
  synth.playTestFrequency(frequency, 0.5)
}

function handleOscillatorChange(type: OscillatorType) {
  audioSettings.setOscillatorType(type)
}
</script>

<template>
  <main class="phase-container">
    <div class="phase-header">
      <h1>Phase 2: Synth with ADSR & Oscillator Types</h1>
      <p class="phase-goal">
        Play notes with envelope shaping and switchable oscillator waveforms
      </p>
    </div>

    <div class="content-grid">
      <!-- Oscillator Type Selector -->
      <section class="controls-card">
        <h2>Oscillator Type</h2>
        <div class="oscillator-grid">
          <button
            v-for="osc in oscillatorTypes"
            :key="osc.value"
            @click="handleOscillatorChange(osc.value)"
            :class="['osc-btn', { active: audioSettings.oscillatorType === osc.value }]"
          >
            <span class="osc-label">{{ osc.label }}</span>
            <span class="osc-desc">{{ osc.description }}</span>
          </button>
        </div>
      </section>

      <!-- Current Settings Display -->
      <section class="status-card">
        <h2>Current Settings</h2>
        <div class="settings-display">
          <div class="setting-item">
            <span class="setting-label">Audio Initialized:</span>
            <span :class="['setting-value', audioEngine.state.value.isInitialized ? 'yes' : 'no']">
              {{ audioEngine.state.value.isInitialized ? '✓ Yes' : '✗ No' }}
            </span>
          </div>
          <div class="setting-item">
            <span class="setting-label">Oscillator:</span>
            <span class="setting-value">{{ audioSettings.oscillatorType }}</span>
          </div>
          <div class="setting-item">
            <span class="setting-label">Envelope:</span>
            <span class="setting-value">A:10ms D:100ms S:0.2 R:1.7s</span>
          </div>
        </div>
      </section>
    </div>

    <!-- Test Notes (Piano-like interface) -->
    <section class="piano-section">
      <h2>Test Notes (C Major Scale)</h2>
      <div class="piano-keys">
        <button
          v-for="(pitch, index) in testNotes"
          :key="pitch.note"
          @click="playTestNote(pitch.frequency)"
          class="piano-key"
          :style="{ backgroundColor: pitch.color }"
        >
          <span class="note-name">{{ pitch.note }}</span>
          <span class="frequency">{{ Math.round(pitch.frequency) }}Hz</span>
        </button>
      </div>
      <p class="piano-hint">Click keys to hear different oscillator types with ADSR envelope</p>
    </section>

    <!-- Learning Goals - Collapsible -->
    <section class="doc-section">
      <button @click="showLearningGoals = !showLearningGoals" class="doc-header">
        <span class="doc-title">📚 Learning Goals</span>
        <span class="toggle-icon">{{ showLearningGoals ? '▼' : '▶' }}</span>
      </button>
      <div v-show="showLearningGoals" class="doc-content">
        <div class="concept">
          <h4>ADSR Envelope</h4>
          <p>
            Controls the volume shape over time, making notes sound more musical rather than
            abrupt.
          </p>
          <ul>
            <li><strong>Attack (10ms):</strong> Quick fade in to prevent clicks</li>
            <li><strong>Decay (100ms):</strong> Drop from peak to sustain level</li>
            <li><strong>Sustain (0.2):</strong> Volume level held during the note (20% of peak)</li>
            <li><strong>Release (1.7s):</strong> Long fade out after note ends</li>
          </ul>
          <div class="code-example">
            <code>gainNode.gain.linearRampToValueAtTime(peakGain, attackEnd)</code><br />
            <code>gainNode.gain.linearRampToValueAtTime(sustainGain, decayEnd)</code>
          </div>
        </div>

        <div class="concept">
          <h4>AudioParam Automation</h4>
          <p>
            The Web Audio API lets you schedule parameter changes with sample-accurate timing:
          </p>
          <ul>
            <li>
              <code>setValueAtTime(value, time)</code> - Set to exact value at exact time
            </li>
            <li>
              <code>linearRampToValueAtTime(value, time)</code> - Smoothly ramp to value
            </li>
            <li>
              <code>exponentialRampToValueAtTime(value, time)</code> - Exponential curve (more
              natural for pitch/frequency)
            </li>
          </ul>
        </div>

        <div class="concept">
          <h4>Oscillator Waveforms</h4>
          <p>Different waveforms create different timbres (sound colors):</p>
          <ul>
            <li>
              <strong>Sine:</strong> Only fundamental frequency. Pure, flute-like tone. No
              harmonics.
            </li>
            <li>
              <strong>Square:</strong> Odd harmonics (1st, 3rd, 5th...). Hollow, clarinet-like
              sound.
            </li>
            <li>
              <strong>Sawtooth:</strong> All harmonics (1st, 2nd, 3rd...). Bright, buzzy, good for
              leads.
            </li>
            <li>
              <strong>Triangle:</strong> Odd harmonics at lower amplitude. Softer than square,
              mellower.
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Expected Behavior - Collapsible -->
    <section class="doc-section">
      <button @click="showExpectedBehavior = !showExpectedBehavior" class="doc-header">
        <span class="doc-title">✓ Expected Behavior</span>
        <span class="toggle-icon">{{ showExpectedBehavior ? '▼' : '▶' }}</span>
      </button>
      <div v-show="showExpectedBehavior" class="doc-content">
        <ol class="checklist">
          <li>Click any piano key to initialize audio and play a note (if not already initialized)</li>
          <li>
            Switch between oscillator types and play the same note - you should hear a clear
            difference:
            <ul>
              <li><strong>Sine:</strong> Smooth, pure tone</li>
              <li><strong>Square:</strong> Hollow, video-game-like</li>
              <li><strong>Sawtooth:</strong> Bright, buzzy, almost harsh</li>
              <li><strong>Triangle:</strong> Softer, rounder than square</li>
            </ul>
          </li>
          <li>
            Each note should have a smooth envelope shape:
            <ul>
              <li>Quick fade in (no click at start)</li>
              <li>Slight volume drop after initial attack</li>
              <li>Long fade out tail (~1.7 seconds after releasing)</li>
            </ul>
          </li>
          <li>Play multiple keys rapidly - they should overlap smoothly without clipping</li>
          <li>The C major scale should sound in tune ascending from C3 to C4</li>
        </ol>
      </div>
    </section>

    <!-- Files Created -->
    <section class="doc-section">
      <details>
        <summary class="doc-title">📁 Files Created in Phase 2</summary>
        <div class="doc-content">
          <ul class="file-list">
            <li>
              <code>src/utils/audioHelpers.ts</code> - ADSR envelope helper functions and
              validation
            </li>
            <li>
              <code>src/stores/audioSettingsStore.ts</code> - Pinia store for oscillator/filter
              settings
            </li>
            <li>
              <code>src/composables/useSynth.ts</code> - Note playback with ADSR and oscillator
              types
            </li>
          </ul>
        </div>
      </details>
    </section>
  </main>
</template>

<style scoped>
.phase-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.phase-header {
  text-align: center;
  margin-bottom: 2rem;
}

.phase-header h1 {
  color: #2c3e50;
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.phase-goal {
  color: #666;
  font-size: 1.1rem;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.controls-card,
.status-card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

h2 {
  color: #34495e;
  font-size: 1.25rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
}

.oscillator-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}

.osc-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  background: #f8f9fa;
  border: 2px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.osc-btn:hover {
  background: #e9ecef;
  transform: translateY(-2px);
}

.osc-btn.active {
  background: #e3f2fd;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.osc-label {
  font-weight: 600;
  font-size: 1.1rem;
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.osc-desc {
  font-size: 0.85rem;
  color: #666;
  text-align: center;
}

.settings-display {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 6px;
}

.setting-label {
  font-weight: 600;
  color: #555;
}

.setting-value {
  font-family: monospace;
  color: #2c3e50;
}

.setting-value.yes {
  color: #27ae60;
}

.setting-value.no {
  color: #e74c3c;
}

.piano-section {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}

.piano-keys {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.piano-key {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  font-weight: 600;
}

.piano-key:hover {
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.piano-key:active {
  transform: translateY(-2px) scale(1.02);
}

.note-name {
  font-size: 1.25rem;
  margin-bottom: 0.25rem;
}

.frequency {
  font-size: 0.85rem;
  opacity: 0.9;
}

.piano-hint {
  text-align: center;
  color: #666;
  font-size: 0.95rem;
  font-style: italic;
}

/* Documentation Sections */
.doc-section {
  background: white;
  border-radius: 8px;
  margin-bottom: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.doc-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background: #f8f9fa;
  border: none;
  cursor: pointer;
  transition: background 0.2s;
  font-size: 1.1rem;
  font-weight: 600;
}

.doc-header:hover {
  background: #e9ecef;
}

.doc-title {
  color: #2c3e50;
  font-size: 1.1rem;
  font-weight: 600;
}

.toggle-icon {
  color: #666;
  font-size: 0.9rem;
}

.doc-content {
  padding: 1.5rem;
}

.concept {
  margin-bottom: 1.5rem;
}

.concept:last-child {
  margin-bottom: 0;
}

.concept h4 {
  color: #2c3e50;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.concept p {
  line-height: 1.6;
  color: #555;
  margin-bottom: 0.75rem;
}

.concept ul {
  margin-left: 1.5rem;
  line-height: 1.8;
}

.concept li {
  margin-bottom: 0.5rem;
  color: #555;
}

.code-example {
  background: #282c34;
  color: #abb2bf;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  margin: 0.5rem 0;
}

.code-example code {
  color: #61afef;
}

.checklist {
  margin-left: 1.5rem;
  line-height: 2;
}

.checklist li {
  margin-bottom: 0.75rem;
  color: #555;
}

.checklist ul {
  margin-top: 0.5rem;
  margin-left: 1.5rem;
}

.file-list {
  list-style: none;
  padding: 0;
}

.file-list li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
}

.file-list li:last-child {
  border-bottom: none;
}

.file-list code {
  background: #f8f9fa;
  padding: 0.25rem 0.5rem;
  border-radius: 3px;
  font-size: 0.9rem;
  color: #e83e8c;
}

details summary {
  cursor: pointer;
  padding: 1rem 1.5rem;
  background: #f8f9fa;
  font-weight: 600;
  list-style: none;
}

details summary:hover {
  background: #e9ecef;
}

details[open] summary {
  border-bottom: 2px solid #dee2e6;
}

@media (max-width: 768px) {
  .oscillator-grid {
    grid-template-columns: 1fr;
  }

  .piano-keys {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
