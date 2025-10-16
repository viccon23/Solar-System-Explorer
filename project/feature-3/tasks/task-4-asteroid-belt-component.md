# Task-4: AsteroidBelt Component (Instanced)

**1. Description**

Create the main AsteroidBelt component that renders thousands of procedural asteroids using THREE.js instanced rendering. This is the CRITICAL performance task - must use InstancedMesh to render 2,000-5,000 asteroids efficiently with a single draw call.

**2. Parent Feature**

*   [Feature-3 PRD: Asteroid Belt](../PRD.md)

**3. Acceptance Criteria**

*   `AsteroidBelt.tsx` component created in `/src/features/`
*   Uses THREE.InstancedMesh for rendering all asteroids
*   Generates 2,000 asteroids by default (configurable via prop)
*   Each asteroid orbits correctly based on its orbital parameters
*   Asteroids are NOT perfect spheres (use irregular geometry)
*   Component respects pause/play and time scale from global state
*   Performance: 30+ FPS with 2,000 asteroids, 60 FPS with 500 asteroids
*   Asteroids use shared gray rocky material
*   No memory leaks (cleanup on unmount)

**4. Files to be Modified/Created**

*   `src/features/AsteroidBelt.tsx` - NEW: Main component

**5. Dependencies**

*   Task-1 (Type System) must be complete
*   Task-2 (Asteroid Generation) must be complete

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Create irregular asteroid geometry**
    - File: `src/features/AsteroidBelt.tsx`
    - Function: `createAsteroidGeometry(): THREE.BufferGeometry`
    - Algorithm:
        - Start with DodecahedronGeometry (12 faces, low poly)
        - Apply random vertex displacement for irregularity
        - For each vertex: offset by random(-0.3, 0.3) along normal
        - Compute new normals: geometry.computeVertexNormals()
        - Return modified geometry
        - Keep triangle count < 100 for performance
        
2.  **Create shared material**
    - File: `src/features/AsteroidBelt.tsx`
    - Algorithm:
        - Use MeshStandardMaterial with:
            - color: '#808080' (neutral gray)
            - roughness: 0.9 (very rough, rocky)
            - metalness: 0.1 (minimal reflection)
        - Create single material instance (reused by all instances)
        
3.  **Generate asteroid data on mount**
    - File: `src/features/AsteroidBelt.tsx`
    - Algorithm:
        - In useEffect (runs once on mount):
            - Call generateProceduralAsteroids(count)
            - Store result in useMemo or useState
        - Dependency: [count] (regenerate if count changes)
        
4.  **Create InstancedMesh**
    - File: `src/features/AsteroidBelt.tsx`
    - Algorithm:
        - Use useRef to store InstancedMesh reference
        - In JSX: <instancedMesh ref={meshRef} args={[geometry, material, count]} />
        - Set frustumCulled={false} initially (optimization later)
        
5.  **Update instance matrices each frame**
    - File: `src/features/AsteroidBelt.tsx`
    - Hook: useFrame((state, delta) => { ... })
    - Algorithm:
        - Get current simulation time from global state (useAppStore)
        - For i = 0 to asteroids.length:
            - Get asteroid = asteroids[i]
            - Calculate position: pos = calculateOrbitalPosition(asteroid, time)
            - Calculate scale: scale = asteroid.radius * ASTEROID_SCALE_FACTOR
            - Create matrix: matrix.compose(pos, quaternion, scale)
            - Set instance matrix: meshRef.current.setMatrixAt(i, matrix)
        - Set instanceMatrix.needsUpdate = true
        
6.  **Implement orbital position calculation**
    - File: `src/features/AsteroidBelt.tsx`
    - Function: Use existing `calculateOrbitalPosition` from utils
    - Algorithm:
        - Convert ProceduralAsteroid to compatible format
        - Call calculateOrbitalPosition with current time
        - Apply SCALE_DISTANCE_FACTOR for rendering
        - Return Vector3 position
        
7.  **Respect pause/time scale**
    - File: `src/features/AsteroidBelt.tsx`
    - Algorithm:
        - Import useIsPaused, useTimeScale from store
        - In useFrame: if (isPaused) return; // skip update
        - Apply timeScale: deltaTime = delta * timeScale
        - Update accumulated time: time += deltaTime
        
8.  **Add cleanup on unmount**
    - File: `src/features/AsteroidBelt.tsx`
    - Algorithm:
        - In useEffect return function:
            - Dispose geometry: geometry.dispose()
            - Dispose material: material.dispose()
            - Clear instance matrix data
        
9.  **Add configurable asteroid count prop**
    - File: `src/features/AsteroidBelt.tsx`
    - Props interface:
        ```typescript
        interface AsteroidBeltProps {
          count?: number; // default 2000
          visible?: boolean; // default true
        }
        ```
    - Algorithm:
        - If visible === false, return null (don't render)
        - Use count to determine how many asteroids to generate

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Not applicable (3D rendering component, visual verification required)
    
*   **7.2. Visual/Manual Tests:**
    *   Visual check 1: Asteroids are visible as irregular gray rocks (not spheres)
        - Start dev server, verify asteroids render
        - Zoom in close to asteroid, verify irregular shape
    *   Visual check 2: Asteroids orbit the Sun at correct speeds
        - Inner asteroids (2.2 AU) orbit faster than outer (3.2 AU)
        - Orbital motion is smooth, no stuttering
    *   Visual check 3: Asteroids form a belt shape
        - View from above (Y axis), see flattened disk
        - View edge-on, see thin ring between Mars and Jupiter
    *   Visual check 4: Pause/play controls work
        - Click pause, asteroids stop moving
        - Click play, asteroids resume
    *   Visual check 5: Time scale affects asteroid motion
        - Set to 10x, asteroids orbit 10x faster
        - Set to 0.1x, asteroids orbit slowly
    
*   **7.3. Performance Tests (CRITICAL):**
    *   Performance check 1: 500 asteroids at 60 FPS
        - Set count={500}, measure FPS (Chrome DevTools)
        - Expected: 60 FPS stable
    *   Performance check 2: 2,000 asteroids at 30+ FPS
        - Set count={2000}, measure FPS
        - Expected: 30-60 FPS depending on hardware
    *   Performance check 3: Verify instanced rendering
        - Open Chrome DevTools → Performance
        - Record 3 seconds of rendering
        - Check draw calls: should be 1-2 for entire asteroid belt (not 2000!)
    *   Performance check 4: No memory leaks
        - Toggle asteroid belt visibility 10 times
        - Check memory usage (DevTools Memory tab)
        - Expected: Memory returns to baseline after GC
    
*   **7.4. Edge Cases:**
    *   Test: count={0} - should render nothing, no errors
    *   Test: count={10000} - should render (may be slow, but no crash)
    *   Test: visible={false} - component returns null, no rendering
