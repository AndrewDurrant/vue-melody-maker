<script setup lang="ts">
// Final Melody Maker Application
// Coming soon...
</script>

<template>
  <main class="phase-container">
    <div class="placeholder">
      <h1>🎹 Melody Maker</h1>
      <p class="coming-soon">Coming soon...</p>
      <p class="description">
        The complete Melody Maker application will appear here once all phases are complete.
      </p>
      <RouterLink to="/" class="back-link">← Back to Home</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.phase-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 4rem 2rem;
  text-align: center;
}

.placeholder h1 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 2.5rem;
}

.coming-soon {
  font-size: 1.5rem;
  color: #95a5a6;
  margin-bottom: 1rem;
}

.description {
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

.back-link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 600;
  transition: background 0.2s;
}

.back-link:hover {
  background: #2980b9;
}
</style>
