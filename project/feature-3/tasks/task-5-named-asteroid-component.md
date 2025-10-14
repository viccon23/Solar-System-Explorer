# Task-5: NamedAsteroid Component

**1. Description**

Create a component for rendering famous named asteroids (Ceres, Vesta, Pallas, Hygiea, Eros) as individual clickable objects with hover tooltips. These are NOT instanced (only 5 total) and should stand out visually from the generic asteroid belt.

**2. Parent Feature**

*   [Feature-3 PRD: Asteroid Belt](../PRD.md)

**3. Acceptance Criteria**

*   `NamedAsteroid.tsx` component created in `/src/features/`
*   Renders a single named asteroid with unique color
*   Asteroid orbits correctly using `useOrbit` hook
*   Clickable with hover effect (emissive glow)
*   Shows tooltip with name on hover
*   Reuses Planet component architecture patterns
*   5 named asteroids render without performance impact

**4. Files to be Modified/Created**

*   `src/features/NamedAsteroid.tsx` - NEW: Component for named asteroids

**5. Dependencies**

*   Task-1 (Type System) must be complete
*   Task-3 (Named Asteroid Data) must be complete

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Create component structure**
    - File: `src/features/NamedAsteroid.tsx`
    - Interface:
        ```typescript
        interface NamedAsteroidProps {
          asteroid: Asteroid;
        }
        ```
    - Use React.memo for optimization
    
2.  **Calculate scaled radius**
    - File: `src/features/NamedAsteroid.tsx`
    - Algorithm:
        - Use SCALE_SIZE_FACTOR from constants
        - scaledRadius = asteroid.radius * SCALE_SIZE_FACTOR
        - Apply additional multiplier if asteroid is too small to see (e.g., Eros)
        
3.  **Use useOrbit hook for position**
    - File: `src/features/NamedAsteroid.tsx`
    - Algorithm:
        - Import useOrbit from hooks
        - Get isPaused and timeScale from store
        - Call useOrbit({ planet: asteroid, isPaused, timeScale })
        - Returns meshRef that automatically updates position
        
4.  **Render irregular sphere geometry**
    - File: `src/features/NamedAsteroid.tsx`
    - Algorithm:
        - Use IcosahedronGeometry with low detail (detail=1)
        - Apply slight irregularity (less than procedural asteroids)
        - Scale by scaledRadius
        
5.  **Apply unique material**
    - File: `src/features/NamedAsteroid.tsx`
    - Algorithm:
        - Use asteroid.color from data
        - MeshStandardMaterial with:
            - color: asteroid.color
            - roughness: 0.8
            - metalness: 0.2
            - emissive: asteroid.color (when hovered)
            - emissiveIntensity: hovered ? 0.4 : 0
        
6.  **Add hover state**
    - File: `src/features/NamedAsteroid.tsx`
    - Algorithm:
        - useState for hovered: const [hovered, setHovered] = useState(false);
        - onPointerOver={() => setHovered(true)}
        - onPointerOut={() => setHovered(false)}
        - Apply emissive glow when hovered
        
7.  **Add click handler**
    - File: `src/features/NamedAsteroid.tsx`
    - Algorithm:
        - Import setSelectedBody from store
        - onClick={() => setSelectedBody(asteroid.id)}
        - Future: Could show info panel (out of scope for now)
        
8.  **Add tooltip label**
    - File: `src/features/NamedAsteroid.tsx`
    - Algorithm:
        - Import Html from @react-three/drei
        - Show when hovered and showLabels is true
        - Position above asteroid: [x, y + scaledRadius + 2, z]
        - Display asteroid.name
        - Style with CSS class 'asteroid-label'

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Not applicable (3D rendering component, visual verification required)
    
*   **7.2. Visual/Manual Tests:**
    *   Visual check 1: Named asteroids are visible and distinct
        - Start dev server with named asteroids
        - Verify Ceres, Vesta, Pallas, Hygiea, Eros are visible
        - Verify each has unique color (not generic gray)
    *   Visual check 2: Named asteroids orbit correctly
        - Ceres (2.77 AU) orbits slower than Vesta (2.36 AU)
        - Eros (1.46 AU) orbits fastest (near-Earth asteroid)
        - Pallas has high inclination (34.8°) - visible above/below belt
    *   Visual check 3: Hover shows tooltip
        - Hover over Ceres, see "Ceres" label
        - Hover over Vesta, see "Vesta" label
        - Tooltip follows asteroid position
    *   Visual check 4: Click interaction works
        - Click on asteroid, verify no errors
        - Future: Could highlight or show info panel
    *   Visual check 5: Named asteroids stand out from belt
        - Zoom out, verify named asteroids are distinguishable
        - Ceres should be larger than generic asteroids
        - Colors should contrast with gray belt
    
*   **7.3. Performance Tests:**
    *   Performance check: 5 named asteroids have no FPS impact
        - Measure FPS with and without named asteroids
        - Expected: <1 FPS difference (negligible)
    
*   **7.4. Integration Tests:**
    *   Test: Render named asteroids alongside procedural belt
        - Both components render simultaneously
        - No z-fighting or visual artifacts
        - Named asteroids not occluded by belt
