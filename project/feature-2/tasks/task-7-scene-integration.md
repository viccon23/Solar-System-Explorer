# Task-7: Integrate Gas Giants and Moons into Scene

**1. Description**

Update the `SolarSystemScene` component to render all gas giants and their moons. Integrate all new celestial bodies into the existing scene structure while maintaining performance and existing functionality.

**2. Parent Feature**

*   [Feature-2 PRD](../PRD.md)

**3. Acceptance Criteria**

*   `SolarSystemScene` renders all 4 gas giants (Jupiter, Saturn, Uranus, Neptune)
*   `SolarSystemScene` renders all 15 moons with their parent planets
*   Gas giant orbit paths are visible (when orbits are enabled)
*   Moon orbit paths are visible for each moon around its planet
*   Scene maintains >30 FPS with all objects rendered
*   Existing Feature-1 functionality is not broken (inner planets still work)
*   All celestial bodies respond to simulation controls (pause, speed)
*   No console errors or React warnings

**4. Files to be Modified/Created**

*   `src/features/SolarSystemScene.tsx` (MODIFY)
*   `src/data/celestialData.ts` (READ-ONLY - imports data)
*   `src/features/Planet.tsx` (READ-ONLY - uses existing component)
*   `src/features/Moon.tsx` (READ-ONLY - uses from Task-6)
*   `src/features/OrbitPath.tsx` (READ-ONLY - uses existing component)

**5. Dependencies**

*   Task-2 (Gas Giant Data) - gas giant data to render
*   Task-3 (Moon Data) - moon data to render
*   Task-6 (Moon Component) - Moon component to use

**6. Low-Level Steps (Ordered, information-dense)**

1.  Update imports in SolarSystemScene
    - File(s) involved: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Import `GAS_GIANTS` from '../data/celestialData'
        - Import `ALL_MOONS` or `MOONS_BY_PLANET` from '../data/celestialData'
        - Import `Moon` component from './Moon'
        - Keep existing imports (Sun, Planet, OrbitPath, etc.)

2.  Render gas giants in scene
    - File(s) involved: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - After rendering `INNER_PLANETS`, add gas giants rendering:
        ```tsx
        {GAS_GIANTS.map((planet) => (
          <React.Fragment key={planet.id}>
            <OrbitPath planet={planet} />
            <Planet planet={planet} />
          </React.Fragment>
        ))}
        ```
        - Use same pattern as inner planets (Planet component is reusable)
        - Each gas giant gets its own OrbitPath

3.  Render moons grouped by planet
    - File(s) involved: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Option A: Iterate through `MOONS_BY_PLANET` object:
        ```tsx
        {Object.entries(MOONS_BY_PLANET).map(([planetId, moons]) =>
          moons.map(moon => (
            <React.Fragment key={moon.id}>
              <Moon moon={moon} />
            </React.Fragment>
          ))
        )}
        ```
        - Option B: Render all moons from `ALL_MOONS` array:
        ```tsx
        {ALL_MOONS.map((moon) => (
          <React.Fragment key={moon.id}>
            <Moon moon={moon} />
          </React.Fragment>
        ))}
        ```
        - Choose option B for simplicity (moons handle their own parent lookup)

4.  Verify scene structure organization
    - File(s) involved: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Final render order should be:
            1. Camera controls (FlyControls)
            2. Lighting (ambient + point light)
            3. Sun
            4. Inner planets + their orbit paths
            5. Gas giants + their orbit paths
            6. All moons (orbit paths handled within Moon component)
        - Ensure logical grouping in JSX for readability
        - Add comments to delineate sections

5.  Test existing functionality preservation
    - File(s) involved: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Verify simulation controls still affect all objects
        - Verify orbit visibility toggle works for all orbits
        - Verify camera controls still work properly
        - Ensure no prop drilling issues (all components get necessary state)

6.  Add performance monitoring
    - File(s) involved: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Add `<Stats />` component from drei (temporarily for development)
        - Monitor frame rate during testing
        - If FPS drops below 30, investigate bottlenecks:
            - Check if all components are properly memoized
            - Verify orbit path generation is cached
            - Check useFrame callback complexity

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: Verify SolarSystemScene renders without errors
    *   Test case 2: Verify correct number of children rendered (1 Sun + 8 Planets + 15 Moons)
    *   (Limited unit testing due to 3D rendering complexity)

*   **7.2. Visual/Manual Tests:**
    *   Visual check 1: All 8 planets are visible (4 inner + 4 gas giants)
    *   Visual check 2: Gas giants are clearly larger than inner planets
    *   Visual check 3: All planet orbit paths are visible (8 paths around Sun)
    *   Visual check 4: Luna orbits Earth visibly
    *   Visual check 5: Jupiter's 4 Galilean moons orbit Jupiter
    *   Visual check 6: Saturn's 3 major moons orbit Saturn
    *   Visual check 7: Uranus' 3 moons orbit Uranus
    *   Visual check 8: Neptune's Triton orbits Neptune
    *   Visual check 9: Mars' tiny moons (Phobos, Deimos) are visible when camera is close
    *   Interactive check 1: Pause button stops all celestial body motion
    *   Interactive check 2: Speed slider affects all orbital speeds
    *   Interactive check 3: Orbit visibility toggle shows/hides all orbit paths
    *   Interactive check 4: Camera can fly to outer solar system (Neptune's orbit)
    *   Performance check: FPS remains at or above 30 with all objects

*   **7.3. Integration Tests:**
    *   Test full scene render with all components
    *   Test scene with orbits enabled vs disabled
    *   Test scene at different time scales (0.1x to 100x)
    *   Test camera navigation throughout entire solar system

*   **7.4. Regression Tests (Feature-1 compatibility):**
    *   Verify inner planets still orbit correctly
    *   Verify Sun still renders at center
    *   Verify UI controls still function as before
    *   Verify camera controls are unchanged
    *   Verify no visual glitches in original Feature-1 content
