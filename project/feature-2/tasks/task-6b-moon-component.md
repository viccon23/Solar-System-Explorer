# Task-6b: Create Moon Component

**1. Description**

Create a `Moon` component that renders moons with hierarchical orbital animation. The component should reuse the existing `Planet` component pattern but handle the parent-relative positioning. Moons should orbit their parent planet while the planet orbits the Sun.

**2. Parent Feature**

*   [Feature-2 PRD](../PRD.md)

**3. Acceptance Criteria**

*   A `Moon.tsx` component exists in `/src/features/`
*   Moon component renders a sphere with correct size and color
*   Moon position updates each frame using `useFrame` hook
*   Moon position is calculated relative to parent planet and combined with parent's position
*   Moon orbit path is visible and moves with the planet
*   Component is memoized with `React.memo` for performance
*   Moon component reuses as much logic as possible from `Planet` component
*   No console errors or warnings during rendering

**4. Files to be Modified/Created**

*   `src/features/Moon.tsx` (CREATE)
*   `src/features/Planet.tsx` (READ-ONLY - reference for patterns)
*   `src/features/OrbitPath.tsx` (MODIFY - support moon orbits)

**5. Dependencies**

*   Task-1 (Type System) - uses `Moon` interface
*   Task-3 (Moon Data) - moon data to render
*   Task-4 (Moon Orbital Mechanics) - `calculateMoonPosition` function
*   Task-5 (Constants) - scaling constants

**6. Low-Level Steps (Ordered, information-dense)**

1.  Create Moon component file structure
    - File(s) involved: `src/features/Moon.tsx`
    - Algorithm:
        - Import necessary Three.js and React types from `@react-three/fiber`
        - Import `Moon` type from `../types`
        - Import `useAppStore` from `../store/useAppStore`
        - Import `calculateMoonPosition` from `../utils/orbitalMechanics`
        - Import scaling constants from `../utils/constants`
        - Define component props interface: `{ moon: Moon }`

2.  Implement Moon rendering logic
    - File(s) involved: `src/features/Moon.tsx`
    - Algorithm:
        - Use `useRef` for mesh reference
        - Use `useAppStore` to get `isPaused`, `timeScale`
        - Use `useRef` for elapsed time tracking
        - Calculate scaled radius: `scaledRadius = moon.radius * MOON_SIZE_SCALE`
        - Render `<mesh>` with:
            - `<sphereGeometry args={[scaledRadius, 32, 32]} />`
            - `<meshStandardMaterial color={moon.color} />`

3.  Implement hierarchical orbital animation
    - File(s) involved: `src/features/Moon.tsx`
    - Algorithm:
        - Use `useFrame` hook with `(state, delta)` parameters
        - If not paused: increment `elapsedTime += delta * timeScale`
        - Get parent planet position: call `calculateOrbitalPosition(parentPlanet, elapsedTime)`
        - Calculate moon position: `moonPos = calculateMoonPosition(moon, parentPlanet.position, elapsedTime, MOON_DISTANCE_SCALE)`
        - Update mesh position: `meshRef.current.position.set(moonPos.x, moonPos.y, moonPos.z)`
        - Need to fetch parent planet data from celestial data by `moon.parentBodyId`

4.  Add performance optimizations
    - File(s) involved: `src/features/Moon.tsx`
    - Algorithm:
        - Wrap component in `React.memo` to prevent unnecessary re-renders
        - Use `useMemo` for scaled radius calculation
        - Only update position in `useFrame` when simulation is running
        - Add display name: `Moon.displayName = 'Moon'`

5.  Update OrbitPath component to support moons
    - File(s) involved: `src/features/OrbitPath.tsx`
    - Algorithm:
        - Add type check: accept `Planet | Moon` as prop
        - If `Moon` type: generate orbit path points in local space (around origin)
        - Use `<group>` positioned at parent planet location
        - Moon orbit path should move with parent planet
        - Use lighter/thinner line for moon orbits: `linewidth={0.5}`
        - Use semi-transparent version of moon's color

6.  Create MoonOrbitPath sub-component
    - File(s) involved: `src/features/Moon.tsx` or separate file
    - Algorithm:
        - Generate elliptical path points in moon's orbital plane
        - Apply inclination, LAN, argPeriapsis rotations
        - Scale by `MOON_DISTANCE_SCALE`
        - Render as `<line>` or `<lineLoop>` with `BufferGeometry`
        - Attach to parent planet using `<group>` with planet's position
        - Update position each frame to follow parent planet

7.  Add JSDoc documentation
    - File(s) involved: `src/features/Moon.tsx`
    - Algorithm:
        - Document component purpose and usage
        - Document props interface
        - Document hierarchical positioning logic
        - Document performance considerations

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: Component renders without crashing with valid moon data
    *   Test case 2: Component uses correct size scale (MOON_SIZE_SCALE)
    *   Test case 3: Component memoization prevents re-renders with same props
    *   (Limited unit testing due to 3D rendering - focus on visual tests)

*   **7.2. Visual/Manual Tests:**
    *   Visual check 1: Luna renders near Earth with correct color
    *   Visual check 2: Luna orbits Earth (not the Sun directly)
    *   Visual check 3: Luna moves smoothly without jitter
    *   Visual check 4: Luna's orbit path is visible and moves with Earth
    *   Visual check 5: When simulation is paused, Luna stops moving
    *   Visual check 6: When speed is increased, Luna orbits faster
    *   Visual check 7: Multiple moons (Galilean moons) orbit Jupiter correctly
    *   Visual check 8: Moon sizes are visible but not oversized
    *   Performance check: FPS remains >30 with moons rendering

*   **7.3. Integration Tests:**
    *   Test rendering Luna with Earth in scene
    *   Test rendering multiple moons (Jupiter's 4 Galilean moons) simultaneously
    *   Test moon visibility at different camera distances
    *   Test interaction with orbit visibility toggle
