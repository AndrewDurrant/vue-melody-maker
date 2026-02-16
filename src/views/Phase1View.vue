<script setup lang="ts">
import { ref } from 'vue'
import { useAudioEngine } from '@/composables/useAudioEngine'

const audioEngine = useAudioEngine()
const showLearningGoals = ref(true)
const showExpectedBehavior = ref(true)

function handleInitAudio() {
  const success = audioEngine.initAudioContext()
  if (success) {
    console.log('AudioContext initialized successfully!')
  }
}

function handlePlayTestTone() {
  if (!audioEngine.state.value.isInitialized) {
    handleInitAudio()
  }
  audioEngine.playTestTone()
}
</script>

<template>
  <main class="phase-container">
    <div class="phase-header">
      <h1>Phase 1: Audio Foundation</h1>
      <p class="phase-goal">
        Initialize AudioContext and play a single test tone to verify Web Audio API is working
      </p>
    </div>

    <div class="content-grid">
      <!-- Status Section -->
      <section class="status-card">
        <h2>Audio Engine Status</h2>
        <div class="status-grid">
          <div class="status-item">
            <span class="label">Initialized:</span>
            <span
              :class="[
                'status-indicator',
                audioEngine.state.value.isInitialized ? 'active' : 'inactive',
              ]"
            >
              {{ audioEngine.state.value.isInitialized ? '✓ Yes' : '✗ No' }}
            </span>
          </div>
          <div class="status-item">
            <span class="label">Suspended:</span>
            <span
              :class="[
                'status-indicator',
                audioEngine.state.value.isSuspended ? 'inactive' : 'active',
              ]"
            >
              {{ audioEngine.state.value.isSuspended ? '✓ Yes' : '✗ No' }}
            </span>
          </div>
        </div>
        <div v-if="audioEngine.state.value.error" class="error-message">
          Error: {{ audioEngine.state.value.error }}
        </div>
      </section>

      <!-- Test Controls -->
      <section class="controls-card">
        <h2>Test Controls</h2>
        <div class="button-group">
          <button
            @click="handleInitAudio"
            :disabled="audioEngine.state.value.isInitialized"
            class="btn btn-primary"
          >
            Initialize Audio Context
          </button>
          <button @click="handlePlayTestTone" class="btn btn-success">
            Play Test Tone (440Hz / 1s)
          </button>
        </div>
      </section>
    </div>

    <!-- Learning Goals - Collapsible -->
    <section class="doc-section">
      <button @click="showLearningGoals = !showLearningGoals" class="doc-header">
        <span class="doc-title">📚 Learning Goals</span>
        <span class="toggle-icon">{{ showLearningGoals ? '▼' : '▶' }}</span>
      </button>
      <div v-show="showLearningGoals" class="doc-content">
        <div class="concept">
          <h4>AudioContext</h4>
          <p>
            The main controller for all Web Audio operations. Think of it as the "audio engine"
            that manages timing and connects audio nodes.
          </p>
          <div class="code-example">
            <code>const audioContext = new AudioContext()</code>
          </div>
          <p class="note">
            <strong>Important:</strong> Browsers require user interaction (click/tap) before
            creating an AudioContext due to autoplay policies.
          </p>
        </div>

        <div class="concept">
          <h4>OscillatorNode</h4>
          <p>Generates periodic waveforms (sound waves). The test tone uses a sine wave.</p>
          <div class="code-example">
            <code>oscillator.type = 'sine'</code><br />
            <code>oscillator.frequency.setValueAtTime(440, audioContext.currentTime)</code>
          </div>
        </div>

        <div class="concept">
          <h4>GainNode</h4>
          <p>
            Controls volume/amplitude. Used here to create smooth fade in/out (prevents
            clicks/pops).
          </p>
          <div class="code-example">
            <code>gainNode.gain.linearRampToValueAtTime(0.3, now + 0.01)</code>
          </div>
        </div>

        <div class="concept">
          <h4>Audio Node Graph</h4>
          <p>Nodes connect like a signal chain:</p>
          <div class="signal-chain">Oscillator → Gain → Master Gain → Destination (speakers)</div>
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
          <li>Click "Initialize Audio Context" - status should show "Initialized: ✓ Yes"</li>
          <li>
            Click "Play Test Tone" - you should hear a 1-second pure tone at 440Hz (A4 note - same
            pitch as a tuning fork)
          </li>
          <li>
            The tone should fade in smoothly (10ms attack) and fade out gradually (990ms release)
          </li>
          <li>You should NOT hear any clicks, pops, or harsh starts/stops</li>
          <li>
            On mobile: You may need to click "Initialize" first before the test tone works (browser
            autoplay restrictions)
          </li>
        </ol>
      </div>
    </section>

    <!-- Files Created -->
    <section class="doc-section">
      <details>
        <summary class="doc-title">📁 Files Created in Phase 1</summary>
        <div class="doc-content">
          <ul class="file-list">
            <li>
              <code>src/types/audio.ts</code> - TypeScript types for oscillators, filters, ADSR
            </li>
            <li>
              <code>src/utils/noteHelpers.ts</code> - Pitch mapping, frequency conversions (C3 to
              C#4)
            </li>
            <li>
              <code>src/composables/useAudioEngine.ts</code> - AudioContext lifecycle management
            </li>
            <li><code>src/utils/__tests__/noteHelpers.spec.ts</code> - Unit tests (17 passing)</li>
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

.status-card,
.controls-card {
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

.status-grid {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.status-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 6px;
}

.label {
  font-weight: 600;
  color: #555;
}

.status-indicator {
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.9rem;
}

.status-indicator.active {
  background: #d4edda;
  color: #155724;
}

.status-indicator.inactive {
  background: #f8d7da;
  color: #721c24;
}

.error-message {
  margin-top: 1rem;
  padding: 1rem;
  background: #f8d7da;
  border-left: 4px solid #dc3545;
  color: #721c24;
  border-radius: 4px;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: #3498db;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #2980b9;
}

.btn-success {
  background: #2ecc71;
  color: white;
}

.btn-success:hover:not(:disabled) {
  background: #27ae60;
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

.note {
  background: #fff3cd;
  border-left: 4px solid #ffc107;
  padding: 0.75rem;
  border-radius: 4px;
  font-size: 0.95rem;
}

.signal-chain {
  background: #e3f2fd;
  padding: 1rem;
  border-radius: 4px;
  font-family: monospace;
  text-align: center;
  color: #1976d2;
  font-weight: 600;
}

.checklist {
  margin-left: 1.5rem;
  line-height: 2;
}

.checklist li {
  margin-bottom: 0.75rem;
  color: #555;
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
</style>
