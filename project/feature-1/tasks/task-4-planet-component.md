# Task: Implement Planet Component

**1. Description**

Create a reusable React component that renders a planet as a 3D sphere mesh with proper material, handles orbital animation using the orbital mechanics utilities, and supports hover interactions.

**2. Parent Feature**

*   [feature-1/PRD.md](../PRD.md)

**3. Acceptance Criteria**

*   Planet component accepts planet data as props
*   Planet renders as a sphere with correct color and scaled size
*   Planet position updates each frame based on current simulation time and orbital parameters
*   Planet responds to hover events (visual feedback and state update)
*   Component is performant (no unnecessary re-renders)
*   Component has unit tests and integration tests with Three.js

**4. Files to be Modified/Created**

*   `src/features/Planet.tsx` (CREATE)
*   `src/features/Planet.test.tsx` (CREATE)
*   `src/hooks/useOrbit.ts` (CREATE)
*   `src/hooks/useOrbit.test.ts` (CREATE)

**5. Dependencies**

*   Task 1 (orbital mechanics utilities)
*   Task 2 (celestial data types)
*   Task 3 (Zustand store for selected body state)

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Create useOrbit custom hook**
    - File: `src/hooks/useOrbit.ts`
    - Algorithm:
        - Accept parameters: `planet: Planet`, `isPaused: boolean`, `timeScale: number`
        - Use `useRef` to track accumulated simulation time
        - Use `useFrame` from @react-three/fiber:
            - If not paused: increment time by `delta * timeScale`
            - Calculate position using `calculateOrbitalPosition(planet, currentTime)`
            - Update mesh position imperatively using ref
        - Return: `{ position: Vector3, orbitRef: RefObject<Mesh> }`

2.  **Implement Planet component structure**
    - File: `src/features/Planet.tsx`
    - Props interface:
        ```typescript
        interface PlanetProps {
          planet: Planet
          scale?: number // optional size scale multiplier
        }
        ```
    - Algorithm:
        - Accept planet data as prop
        - Get isPaused, timeScale, selectedBody, setSelectedBody from Zustand store
        - Use `useOrbit` hook to get position and ref
        - Calculate scaled radius: `radius = planet.radius * SCALE_SIZE_FACTOR * (scale ?? 1)`

3.  **Render planet mesh**
    - File: `src/features/Planet.tsx`
    - Algorithm:
        - Return JSX:
        ```tsx
        <mesh
          ref={orbitRef}
          position={position}
          onClick={() => setSelectedBody(planet.id)}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[scaledRadius, 32, 32]} />
          <meshStandardMaterial
            color={planet.color}
            emissive={hovered ? planet.color : '#000000'}
            emissiveIntensity={hovered ? 0.3 : 0}
          />
        </mesh>
        ```

4.  **Add hover state management**
    - File: `src/features/Planet.tsx`
    - Algorithm:
        - Use `useState` for local hover state
        - Set `hovered = true` on `onPointerOver`
        - Set `hovered = false` on `onPointerOut`
        - Use hovered state to adjust emissive material intensity for visual feedback

5.  **Add planet label overlay**
    - File: `src/features/Planet.tsx`
    - Algorithm:
        - Conditionally render `<Html>` from @react-three/drei when hovered:
        ```tsx
        {hovered && (
          <Html position={[0, scaledRadius + 2, 0]} center>
            <div className="planet-label">{planet.name}</div>
          </Html>
        )}
        ```

6.  **Optimize performance**
    - File: `src/features/Planet.tsx`
    - Algorithm:
        - Memoize component with `React.memo`
        - Use `useMemo` for scaled radius calculation
        - Ensure store selectors are specific (don't subscribe to entire store)

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: useOrbit hook should return initial position based on planet's orbital parameters at t=0
    *   Test case 2: useOrbit hook should update position when time advances
    *   Test case 3: useOrbit hook should freeze position when isPaused is true
    *   Test case 4: useOrbit hook should update position faster when timeScale increases
    *   Test case 5: Planet component should render a mesh with sphereGeometry
    *   Test case 6: Planet component should use planet.color for material color
    *   Test case 7: Planet component sphere should have radius = planet.radius * SCALE_SIZE_FACTOR
    *   Test case 8: Planet component should call setSelectedBody when clicked

*   **7.2. Isolated Tests:**
    *   Provide data file: `test-data/planet-positions.json` with expected positions at various times
    *   Test scenario: Render Planet component with test data, advance time, verify positions match expected values

*   **7.3. Integration Tests:**
    *   Test case 1: Render Planet in a Canvas, verify Three.js mesh is created in scene graph
    *   Test case 2: Simulate time passing, verify planet mesh position changes
    *   Test case 3: Simulate hover event, verify hover state updates and material changes
    *   Test case 4: Simulate click event, verify store's setSelectedBody is called with correct planet ID
