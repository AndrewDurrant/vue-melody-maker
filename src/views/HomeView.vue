<script setup lang="ts">
import { RouterLink } from 'vue-router'

const phases = [
  {
    number: 1,
    title: 'Audio Foundation',
    description: 'Initialize AudioContext and play test tones',
    status: 'complete',
    route: '/phase-1',
  },
  {
    number: 2,
    title: 'Synth with ADSR & Oscillator Types',
    description: 'Implement envelope shaping and switchable waveforms',
    status: 'complete',
    route: '/phase-2',
  },
  {
    number: 3,
    title: 'Filter Controls',
    description: 'Add BiquadFilter to the audio signal chain',
    status: 'pending',
    route: '/phase-3',
  },
  {
    number: 4,
    title: 'Grid UI & State',
    description: 'Build interactive 8×14 sequencer grid',
    status: 'pending',
    route: '/phase-4',
  },
  {
    number: 5,
    title: 'Sequencer Timing',
    description: 'Implement BPM-based step sequencing loop',
    status: 'pending',
    route: '/phase-5',
  },
  {
    number: 6,
    title: 'Integration & Playback',
    description: 'Connect grid state to audio synthesis',
    status: 'pending',
    route: '/phase-6',
  },
  {
    number: 7,
    title: 'Polish & Mobile Support',
    description: 'Improve UX, touch interactions, and mobile compatibility',
    status: 'pending',
    route: '/phase-7',
  },
]
</script>

<template>
  <main class="home-container">
    <div class="hero">
      <h1>Vue Melody Maker</h1>
      <p class="subtitle">
        A step-by-step journey into the Web Audio API, rebuilding Chrome Music Lab's Melody Maker
        with Vue 3
      </p>
    </div>

    <section class="overview">
      <h2>🎯 Project Goals</h2>
      <div class="goals-grid">
        <div class="goal-card">
          <h3>Learn Web Audio API</h3>
          <p>Hands-on experience with AudioContext, oscillators, filters, and audio node graphs</p>
        </div>
        <div class="goal-card">
          <h3>Build a Step Sequencer</h3>
          <p>8×14 grid for creating melodic patterns with precise timing</p>
        </div>
        <div class="goal-card">
          <h3>Enhanced Controls</h3>
          <p>Oscillator type switching and filter controls beyond the original</p>
        </div>
      </div>
    </section>

    <section class="phases">
      <h2>📚 Learning Phases</h2>
      <p class="phases-intro">
        Each phase builds incrementally, with inline documentation and interactive testing.
      </p>

      <div class="phase-list">
        <RouterLink
          v-for="phase in phases"
          :key="phase.number"
          :to="phase.route"
          class="phase-card"
          :class="{ complete: phase.status === 'complete', pending: phase.status === 'pending' }"
        >
          <div class="phase-number">{{ phase.number }}</div>
          <div class="phase-content">
            <h3>{{ phase.title }}</h3>
            <p>{{ phase.description }}</p>
          </div>
          <div class="phase-status">
            <span v-if="phase.status === 'complete'" class="status-badge complete">✓</span>
            <span v-else class="status-badge pending">→</span>
          </div>
        </RouterLink>
      </div>
    </section>

    <section class="final-app">
      <h2>🎵 Final Application</h2>
      <RouterLink to="/melody-maker" class="app-card">
        <div class="app-icon">🎹</div>
        <div class="app-content">
          <h3>Melody Maker</h3>
          <p>The complete application combining all phases</p>
        </div>
        <span class="arrow">→</span>
      </RouterLink>
    </section>

    <section class="resources">
      <h2>📖 Resources</h2>
      <div class="resource-links">
        <a href="/project-plan.md" target="_blank" class="resource-link">
          📄 Full Project Plan
        </a>
        <a href="/research-melody-maker-original.md" target="_blank" class="resource-link">
          🔍 Original Implementation Research
        </a>
        <a
          href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API"
          target="_blank"
          class="resource-link"
        >
          🌐 MDN Web Audio API Docs
        </a>
      </div>
    </section>
  </main>
</template>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.hero {
  text-align: center;
  padding: 3rem 0;
  margin-bottom: 2rem;
}

.hero h1 {
  font-size: 3rem;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.subtitle {
  font-size: 1.25rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

section {
  margin-bottom: 3rem;
}

h2 {
  font-size: 1.75rem;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 3px solid #3498db;
}

.overview {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.goals-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.goal-card {
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #3498db;
}

.goal-card h3 {
  color: #2c3e50;
  font-size: 1.1rem;
  margin-bottom: 0.75rem;
}

.goal-card p {
  color: #666;
  line-height: 1.6;
}

.phases-intro {
  color: #666;
  margin-bottom: 1.5rem;
  font-size: 1.05rem;
}

.phase-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.phase-card {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-decoration: none;
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
}

.phase-card:hover {
  transform: translateX(8px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.phase-card.complete {
  border-left-color: #2ecc71;
}

.phase-card.pending {
  border-left-color: #95a5a6;
}

.phase-number {
  flex-shrink: 0;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #3498db;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
}

.phase-content {
  flex: 1;
}

.phase-content h3 {
  color: #2c3e50;
  font-size: 1.2rem;
  margin-bottom: 0.25rem;
}

.phase-content p {
  color: #666;
  font-size: 0.95rem;
}

.phase-status {
  flex-shrink: 0;
}

.status-badge {
  display: inline-block;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: bold;
}

.status-badge.complete {
  background: #d4edda;
  color: #155724;
}

.status-badge.pending {
  background: #f8f9fa;
  color: #95a5a6;
}

.final-app {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
  border-radius: 12px;
}

.final-app h2 {
  color: white;
  border-bottom-color: rgba(255, 255, 255, 0.3);
}

.app-card {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem;
  background: white;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.app-card:hover {
  transform: scale(1.02);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.app-icon {
  font-size: 3rem;
}

.app-content {
  flex: 1;
}

.app-content h3 {
  color: #2c3e50;
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}

.app-content p {
  color: #666;
  font-size: 1rem;
}

.arrow {
  font-size: 2rem;
  color: #667eea;
}

.resources {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.resource-links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.resource-link {
  display: block;
  padding: 1rem 1.5rem;
  background: #f8f9fa;
  border-radius: 8px;
  text-decoration: none;
  color: #2c3e50;
  font-weight: 600;
  transition: all 0.2s;
  border-left: 4px solid #3498db;
}

.resource-link:hover {
  background: #e9ecef;
  transform: translateX(4px);
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }

  .subtitle {
    font-size: 1rem;
  }

  .goals-grid {
    grid-template-columns: 1fr;
  }

  .phase-number {
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
  }
}
</style>
