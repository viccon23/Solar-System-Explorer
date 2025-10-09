# Project Architecture Document (PAD.md)
# Project: 3D Solar System Explorer

**Version:** 1.0
**Last Updated:** 2025-10-07
**Status:** ACTIVE

## 1. Overview

### 1.1. Purpose of This Document
This document is the single source of truth for all architectural principles, technology choices, and structural patterns for the 3D Solar System Explorer application. It is a living document that evolves with the project.

**AGENT INSTRUCTION (PLAN/DESIGN):** Before implementing any new feature, you must first verify that the required patterns, libraries, and data models are defined in this document. If they are not, your first task is to propose an update to this PAD and await human approval.

### 1.2. Project Goals
- **Business Goal:** To create an engaging, educational, and visually stunning interactive 3D visualization of the solar system that allows users to explore planets, their orbits, and astronomical data in an intuitive way.
- **Technical Goal:** To build a performant, scalable, and maintainable 3D web application using modern web technologies and 3D rendering libraries, with clean architecture that allows for easy addition of new celestial objects and features.

## 2. Architectural Principles
_These principles are the guiding philosophy for all technical decisions._

- **Principle 1: Performance First.** 3D rendering is computationally expensive. All code must be optimized for performance:
  - Use `React.memo` for components that render infrequently-changing 3D objects
  - Use `useMemo` for expensive calculations (orbit path generation)
  - Use `useFrame` carefully - keep frame callbacks lightweight
  - Minimize state dependencies in animated components
- **Principle 2: Modularity and Reusability.** Celestial objects (planets, moons, asteroids) share common properties. Components should be generic and configurable rather than hardcoded.
- **Principle 3: Data-Driven Design.** Astronomical data (sizes, distances, orbital periods) should be stored in separate data files and drive the rendering, not hardcoded in components.
- **Principle 4: Progressive Enhancement.** Start with core functionality (basic 3D scene and orbits) and layer on features incrementally.
- **Principle 5: Testability with Pragmatism.** 
  - **Pure functions** (orbital mechanics, data transformations): Use strict TDD - write tests first
  - **3D/Visual components**: Implementation-first - need to see rendered output to verify correctness
  - **Integration**: Provide comprehensive human testing scripts for visual features
  - Mathematical calculations must be separated from rendering logic for unit testability

**AGENT INSTRUCTION (VERIFY):** Your code quality evaluation rubric must check if the implemented code adheres to these principles.

## 3. Technology Stack
_This is the exclusive list of approved technologies._

**AGENT INSTRUCTION (PLAN/DESIGN):** To add a new library, you must first update this table and provide a clear "Reason for Choice." The change must be approved before the library can be used in any implementation.

| Category | Technology | Version | Reason for Choice |
| :--- | :--- | :--- | :--- |
| **Language** | TypeScript | `~5.x` | Enforces type safety, critical for complex 3D math and data structures. |
| **Framework** | React | `~18.x` | Industry standard for building component-based UIs with excellent ecosystem. |
| **3D Library** | Three.js | `~0.160.x` | Industry-standard WebGL library for 3D rendering in browsers. |
| **React 3D** | @react-three/fiber | `~8.x` | React renderer for Three.js, enables declarative 3D scenes with React patterns. |
| **3D Helpers** | @react-three/drei | `~9.x` | Useful helpers and abstractions for common 3D patterns (controls, loaders, etc.). |
| **State Management**| Zustand | `~4.x` | Simple, unopinionated global state for camera position, selected planet, UI state. |
| **Styling** | CSS Modules | N/A | Scopes styles locally to components, preventing conflicts. |
| **Testing** | Vitest | `~1.x` | Fast, modern testing framework compatible with Vite. |
| **Build Tool** | Vite | `~5.x` | Extremely fast development server and build process, excellent for React projects. |

## 4. Codebase Organization
_All files must be placed according to this directory structure._

```
/src
├── /components        # Reusable UI components (HUD, InfoPanel, Controls)
├── /features          # Feature-specific components (SolarSystem, Planet, Sun)
├── /store             # Zustand store for global state
├── /types             # Shared TypeScript interfaces and types
│   └── index.ts
├── /data              # Astronomical data (planet properties, orbital parameters)
│   └── celestialData.ts
├── /utils             # Pure utility functions (orbital calculations, conversions)
│   └── orbitalMechanics.ts
│   └── constants.ts
└── /hooks             # Custom React hooks for 3D interactions
    └── useOrbit.ts
```

## 5. Core Data Models & Types
_This is the single source of truth for the application's data structures. All new shared types must be added here._

**File Location:** `/src/types/index.ts`

```typescript
// Celestial Body Base Interface
export interface CelestialBody {
  id: string;
  name: string;
  type: 'star' | 'planet' | 'dwarf-planet' | 'moon' | 'asteroid';
  radius: number; // in kilometers (will be scaled for rendering)
  mass: number; // in kilograms
  color: string; // hex color code
  textureUrl?: string; // optional texture map
}

// Orbital properties for bodies that orbit
export interface OrbitalBody extends CelestialBody {
  semiMajorAxis: number; // in AU (astronomical units)
  eccentricity: number; // 0 = circular, 0-1 = elliptical
  orbitalPeriod: number; // in Earth days
  inclination: number; // in degrees
  longitudeOfAscendingNode: number; // in degrees
  argumentOfPeriapsis: number; // in degrees
  meanAnomalyAtEpoch: number; // in degrees at J2000
}

// Star (non-orbiting)
export interface Star extends CelestialBody {
  type: 'star';
  luminosity: number; // relative to Sun
}

// Planet with orbital properties
export interface Planet extends OrbitalBody {
  type: 'planet' | 'dwarf-planet';
  rotationPeriod: number; // in Earth days
  axialTilt: number; // in degrees
}

// UI/Camera state
export interface CameraState {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

// Application state
export interface AppState {
  selectedBody: string | null;
  isPaused: boolean;
  timeScale: number; // simulation speed multiplier
  showOrbits: boolean;
  showLabels: boolean;
  cameraState: CameraState;
}
```

## 6. Module Interfaces & Communication Rules
_These rules define how different parts of the application interact._

1.  **Component Responsibility:**
    - Components in `/components` are presentation-only. They receive all data and functions as props. They MUST NOT connect to the global state store directly.
    - Components in `/features` orchestrate 3D scene logic. They MAY connect to the global state store and pass data down to presentational components.

2.  **State Management:**
    - All global application state (camera position, selected celestial body, time scale, UI toggles) MUST be managed in the `/store` directory using Zustand.
    - 3D objects should minimize state dependencies - prefer props over global state where possible for performance.

3.  **Data Flow:**
    - Astronomical data flows from `/data/celestialData.ts` → feature components → Three.js mesh objects.
    - User interactions flow from React components → Zustand store → trigger re-renders or Three.js updates.
    - Orbital calculations (in `/utils`) must be pure functions that accept parameters and return positions/velocities.

4.  **3D Rendering Patterns:**
    - Use `@react-three/fiber`'s declarative syntax for static 3D objects.
    - For animated objects (orbiting planets), use `useFrame` hook to update positions each frame.
    - Keep Three.js imperative code isolated in custom hooks when necessary.

**AGENT INSTRUCTION (IMPLEMENT):** You must strictly follow these communication rules. Any code that violates these patterns (e.g., a presentational component importing from the store, or hardcoded astronomical data in a component) will be rejected during the verification stage.

## 7. Architectural Decision Log (ADR)
_A log of significant changes to this document is maintained in the `/docs/adr/` directory to track the project's evolution._

**AGENT INSTRUCTION (PLAN/DESIGN):** When proposing a significant change to this PAD (e.g., changing a core library), you must generate a new ADR file summarizing the change and its justification.

---

## 8. Testing Strategy
_Guidelines for testing different types of code in this project._

### 8.1. Pure Functions (Utilities)
**Approach:** Strict Test-Driven Development (TDD)
- Write tests BEFORE implementation
- Aim for 100% code coverage
- Test edge cases, boundary conditions, convergence
- Examples: Orbital mechanics, data validation, mathematical transformations

### 8.2. 3D/Visual Components
**Approach:** Implementation-First with Visual Verification
- Implement component to see rendered output
- Write tests AFTER implementation to document behavior
- Focus on:
  - Props validation
  - State changes
  - Conditional rendering logic
- Visual correctness verified through human testing
- Examples: Sun, Planet, OrbitPath, FlyControls

### 8.3. State Management
**Approach:** Standard unit testing
- Test initial state
- Test each action/mutation
- Test derived/computed values
- Verify state persistence
- Examples: Zustand store actions, selectors

### 8.4. Integration & Human Testing
**Approach:** Comprehensive manual testing scripts
- Create detailed test cases for user interactions
- Document expected visual outcomes
- Test across different scenarios (speeds, camera positions, interactions)
- Required for all features with visual/UX components

**AGENT INSTRUCTION (IMPLEMENT):** Follow the appropriate testing strategy for the type of code you're writing. Don't force TDD on visual components that require iteration.
