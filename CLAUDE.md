# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vue 3 + TypeScript application for building a modern version of Chrome Music Lab's Melody Maker - a web-based music sequencer that allows users to create melodic patterns on an interactive grid. The project uses the Web Audio API for sound synthesis and includes additional features like oscillator type selection and filter controls.

## Development Commands

```bash
# Install dependencies
npm install

# Development server with hot-reload
npm run dev

# Type checking (vue-tsc)
npm run type-check

# Production build (with type checking)
npm run build

# Production build only (skip type checking)
npm run build-only

# Preview production build
npm run preview

# Run unit tests (Vitest)
npm run test:unit

# Lint and auto-fix
npm run lint

# Format code (Prettier)
npm run format
```

## Tech Stack

- **Framework**: Vue 3.5+ with Composition API (`<script setup>`)
- **Language**: TypeScript 5.9
- **Build Tool**: Vite 7
- **State Management**: Pinia
- **Routing**: Vue Router 4
- **Testing**: Vitest + Vue Test Utils
- **Linting**: ESLint 9 with Vue/TypeScript configs
- **Formatting**: Prettier (semi: false, singleQuote: true, printWidth: 100)

## Architecture

**Main Entry Point**: `src/main.ts` initializes the Vue app with Pinia (state management) and Vue Router.

**Path Alias**: `@` resolves to `src/` directory (configured in vite.config.ts).

**Routing**: Configured in `src/router/index.ts` with two routes:
- `/` - HomeView (eager loaded)
- `/about` - AboutView (lazy loaded)

**State Management**: Pinia stores located in `src/stores/`. Example counter store already exists.

**Components**: Located in `src/components/`. Use TypeScript with `<script setup lang="ts">` syntax.

**Views**: Page-level components in `src/views/`.

## TypeScript Configuration

The project uses a composite TypeScript setup with separate configs:
- `tsconfig.json` - References all configs
- `tsconfig.app.json` - App source code
- `tsconfig.node.json` - Build tooling (Vite config)
- `tsconfig.vitest.json` - Test files

Use `vue-tsc` for type checking `.vue` files (not standard `tsc`).

## Code Style

- **No semicolons** (enforced by Prettier)
- **Single quotes** for strings
- **100 character line width**
- ESLint handles code quality; Prettier handles formatting
- Test files go in `src/**/__tests__/` directories

## Web Audio API Implementation Notes

This project is a first dive into the Web Audio API. The implementation should include:
- Grid-based step sequencer (similar to Chrome Music Lab's Melody Maker)
- Oscillator type switching (sine, square, sawtooth, triangle)
- Filter controls for audio processing
- Timing/sequencing coordination between grid state and audio playback
