# Task: Implement OrbitPath Component

**1. Description**

Create a component that renders the elliptical orbital path of a planet as a visible line in 3D space, using the orbit path generation utility function.

**2. Parent Feature**

*   [feature-1/PRD.md](../PRD.md)

**3. Acceptance Criteria**

*   OrbitPath component renders an elliptical line based on planet's orbital parameters
*   Line uses planet's color with semi-transparency
*   Line is smooth and visually represents the orbit accurately
*   Component can be toggled visible/invisible based on store state
*   Component accepts planet data as props
*   Component has unit tests

**4. Files to be Modified/Created**

*   `src/features/OrbitPath.tsx` (CREATE)
*   `src/features/OrbitPath.test.tsx` (CREATE)

**5. Dependencies**

*   Task 1 (orbital mechanics - generateOrbitPath function)
*   Task 2 (celestial data types)
*   Task 3 (Zustand store for showOrbits state)

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Define component props**
    - File: `src/features/OrbitPath.tsx`
    - Algorithm:
        - Define interface:
        ```typescript
        interface OrbitPathProps {
          planet: Planet
          opacity?: number // optional opacity override (default 0.4)
        }
        ```

2.  **Generate orbit path points**
    - File: `src/features/OrbitPath.tsx`
    - Algorithm:
        - Import `generateOrbitPath` from utils/orbitalMechanics
        - Use `useMemo` to generate path points (expensive calculation):
        ```typescript
        const points = useMemo(() => {
          return generateOrbitPath({
            semiMajorAxis: planet.semiMajorAxis,
            eccentricity: planet.eccentricity,
            orbitalPeriod: planet.orbitalPeriod,
            inclination: planet.inclination,
            longitudeOfAscendingNode: planet.longitudeOfAscendingNode,
            argumentOfPeriapsis: planet.argumentOfPeriapsis,
            meanAnomalyAtEpoch: planet.meanAnomalyAtEpoch
          }, 128) // 128 points for smooth curve
        }, [planet])
        ```

3.  **Create Three.js line geometry**
    - File: `src/features/OrbitPath.tsx`
    - Algorithm:
        - Convert points array to Vector3 array:
        ```typescript
        const curve = useMemo(() => {
          return new THREE.CatmullRomCurve3(
            points.map(p => new THREE.Vector3(p[0], p[1], p[2])),
            true // closed curve
          )
        }, [points])
        ```

4.  **Render line with transparency**
    - File: `src/features/OrbitPath.tsx`
    - Algorithm:
        - Get showOrbits from store
        - Return null if !showOrbits
        - Otherwise return JSX:
        ```tsx
        {showOrbits && (
          <line>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={points.length}
                array={new Float32Array(points.flat())}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial
              color={planet.color}
              transparent
              opacity={opacity ?? 0.4}
              linewidth={1}
            />
          </line>
        )}
        ```

5.  **Alternative: Use @react-three/drei Line component**
    - File: `src/features/OrbitPath.tsx`
    - Algorithm:
        - Import `Line` from @react-three/drei
        - Simplify rendering:
        ```tsx
        {showOrbits && (
          <Line
            points={points}
            color={planet.color}
            lineWidth={1}
            transparent
            opacity={opacity ?? 0.4}
          />
        )}
        ```

6.  **Optimize performance**
    - File: `src/features/OrbitPath.tsx`
    - Algorithm:
        - Wrap with `React.memo` to prevent re-renders
        - Memoize both points generation and curve creation
        - Only re-calculate if planet data changes

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: OrbitPath should call generateOrbitPath with correct planet parameters
    *   Test case 2: OrbitPath should generate 128 points by default
    *   Test case 3: OrbitPath should not render when showOrbits is false
    *   Test case 4: OrbitPath should render when showOrbits is true
    *   Test case 5: Line material should use planet.color
    *   Test case 6: Line material should have opacity = 0.4 by default
    *   Test case 7: Line material opacity should be overridable via props

*   **7.2. Isolated Tests:**
    *   Provide data file: `test-data/orbit-shapes.json` with various eccentricities
    *   Test scenario: Generate orbit paths for different eccentricities (0, 0.2, 0.5), verify shapes are correct (circular to elliptical)

*   **7.3. Integration Tests:**
    *   Test case 1: Render OrbitPath in Canvas, verify line geometry is created
    *   Test case 2: Toggle showOrbits in store, verify OrbitPath visibility changes
    *   Test case 3: Render OrbitPath + Planet, verify orbit path matches planet's trajectory
