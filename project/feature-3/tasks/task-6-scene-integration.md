# Task-6: Scene Integration

**1. Description**

Integrate the AsteroidBelt and NamedAsteroid components into the main SolarSystemScene. Add both procedural and named asteroids to the 3D scene, ensuring they work alongside existing planets and moons without performance degradation.

**2. Parent Feature**

*   [Feature-3 PRD: Asteroid Belt](../PRD.md)

**3. Acceptance Criteria**

*   AsteroidBelt component added to SolarSystemScene
*   All 5 named asteroids added to scene
*   Scene renders with planets, moons, rings, AND asteroids simultaneously
*   Performance remains at 30+ FPS with full scene
*   No visual glitches or z-fighting
*   Asteroid visibility controlled by global state
*   Camera bounds updated if needed to encompass asteroid belt

**4. Files to be Modified/Created**

*   `src/features/SolarSystemScene.tsx` - Add asteroid components
*   `src/store/useAppStore.ts` - Add asteroid visibility state (if needed)

**5. Dependencies**

*   Task-4 (AsteroidBelt Component) must be complete
*   Task-5 (NamedAsteroid Component) must be complete

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Add asteroid visibility state to store**
    - File: `src/store/useAppStore.ts`
    - Algorithm:
        - Add showAsteroids: boolean field to AppState interface
        - Initialize to true (asteroids visible by default)
        - Add selector: export const useShowAsteroids = () => useAppStore(state => state.showAsteroids);
        - Add action: setShowAsteroids: (show: boolean) => set({ showAsteroids: show })
        
2.  **Add asteroid density state to store**
    - File: `src/store/useAppStore.ts`
    - Algorithm:
        - Add asteroidDensity: 'sparse' | 'normal' | 'dense' field
        - Initialize to 'normal' (2000 asteroids)
        - Add selector: export const useAsteroidDensity = () => useAppStore(state => state.asteroidDensity);
        - Add action: setAsteroidDensity: (density) => set({ asteroidDensity: density })
        
3.  **Import components and data**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - import { AsteroidBelt } from './AsteroidBelt';
        - import { NamedAsteroid } from './NamedAsteroid';
        - import { NAMED_ASTEROIDS } from '../data/celestialData';
        - import { useShowAsteroids, useAsteroidDensity } from '../store/useAppStore';
        
4.  **Calculate asteroid count from density**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        ```typescript
        const density = useAsteroidDensity();
        const asteroidCount = useMemo(() => {
          switch (density) {
            case 'sparse': return 500;
            case 'normal': return 2000;
            case 'dense': return 5000;
            default: return 2000;
          }
        }, [density]);
        ```
        
5.  **Add AsteroidBelt to scene JSX**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Position after planets/moons but before lights
        - Conditional render based on showAsteroids state
        ```tsx
        {/* Asteroid Belt (procedural, instanced) */}
        {showAsteroids && (
          <AsteroidBelt count={asteroidCount} />
        )}
        ```
        
6.  **Add named asteroids to scene JSX**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Map over NAMED_ASTEROIDS array
        - Render NamedAsteroid component for each
        ```tsx
        {/* Named Asteroids (Ceres, Vesta, Pallas, Hygiea, Eros) */}
        {showAsteroids && NAMED_ASTEROIDS.map((asteroid) => (
          <NamedAsteroid key={asteroid.id} asteroid={asteroid} />
        ))}
        ```
        
7.  **Verify camera bounds**
    - File: `src/utils/constants.ts` (read only, check current values)
    - Algorithm:
        - Check CAMERA_BOUNDS.maxDistance
        - Asteroid belt at 2.2-3.2 AU (scaled: ~220-320 scene units)
        - Current max distance should already accommodate (from Feature-2: 3000 units)
        - If needed, update CAMERA_BOUNDS.maxDistance (but likely not needed)
        
8.  **Test full scene rendering**
    - File: Manual testing in browser
    - Algorithm:
        - Start dev server
        - Verify all objects render: Sun, 8 planets, 15 moons, 4 ring systems, asteroid belt, 5 named asteroids
        - Total objects: 1 + 8 + 15 + 4 + 1 (instanced belt) + 5 = 34 render objects
        - Measure FPS, ensure 30+ FPS

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case: useAppStore has showAsteroids state
        - Import store, check default value is true
        - Call setShowAsteroids(false), verify state updates
    *   Test case: useAppStore has asteroidDensity state
        - Check default value is 'normal'
        - Call setAsteroidDensity('sparse'), verify state updates
    
*   **7.2. Visual/Manual Tests:**
    *   Visual check 1: Full scene renders correctly
        - All planets, moons, rings, and asteroids visible
        - No missing objects, no visual glitches
    *   Visual check 2: Asteroid belt positioned correctly
        - Belt is between Mars (1.52 AU) and Jupiter (5.20 AU)
        - Belt spans 2.2-3.2 AU range
        - View from multiple angles to confirm position
    *   Visual check 3: Named asteroids visible among belt
        - Ceres, Vesta, Pallas, Hygiea, Eros are distinguishable
        - Not lost in the sea of generic asteroids
    *   Visual check 4: Toggle asteroids on/off
        - Set showAsteroids to false, belt disappears
        - Set showAsteroids to true, belt reappears
        - No errors during toggle
    *   Visual check 5: Density changes update count
        - Change to 'sparse', see fewer asteroids (500)
        - Change to 'dense', see more asteroids (5000)
        - Change applied immediately
    
*   **7.3. Performance Tests (CRITICAL):**
    *   Performance check 1: Full scene at normal density (2000 asteroids)
        - Measure FPS with all objects rendering
        - Expected: 30+ FPS (60 FPS on high-end hardware)
    *   Performance check 2: Full scene at dense (5000 asteroids)
        - Measure FPS with maximum asteroids
        - Expected: 20-30 FPS (acceptable but not ideal)
    *   Performance check 3: Scene without asteroids (baseline)
        - Toggle asteroids off, measure FPS
        - Compare to previous feature (should be ~60 FPS)
        - Calculate asteroid FPS impact
    
*   **7.4. Integration Tests:**
    *   Test: Camera can navigate entire scene
        - Fly to outer edge of asteroid belt (3.2 AU)
        - Fly through belt to inner edge (2.2 AU)
        - Camera bounds allow full exploration
    *   Test: All orbital mechanics work together
        - Planets orbit Sun
        - Moons orbit planets
        - Asteroids orbit Sun
        - No collisions or interference between systems
