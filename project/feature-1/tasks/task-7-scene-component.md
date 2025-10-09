# Task: Implement SolarSystemScene Component

**1. Description**

Create the main scene component that composes all celestial bodies (Sun and planets) together with camera controls, lighting, and the Three.js canvas setup.

**2. Parent Feature**

*   [feature-1/PRD.md](../PRD.md)

**3. Acceptance Criteria**

*   SolarSystemScene component sets up Canvas with proper configuration
*   Scene includes Sun component
*   Scene includes all inner planet components
*   Scene includes all orbit path components
*   OrbitControls are configured for intuitive camera manipulation
*   Scene has appropriate background color (black/space)
*   Component has integration tests

**4. Files to be Modified/Created**

*   `src/features/SolarSystemScene.tsx` (CREATE)
*   `src/features/SolarSystemScene.test.tsx` (CREATE)

**5. Dependencies**

*   Task 4 (Planet component)
*   Task 5 (Sun component)
*   Task 6 (OrbitPath component)
*   Task 2 (celestial data)

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Define component structure**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Import Canvas from @react-three/fiber
        - Import OrbitControls from @react-three/drei
        - Import Sun, Planet, OrbitPath components
        - Import celestial data (SUN, INNER_PLANETS)
        - No props needed (self-contained scene)

2.  **Configure Canvas**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Set up Canvas with configuration:
        ```tsx
        <Canvas
          camera={{
            position: [100, 50, 100],
            fov: 50,
            near: 0.1,
            far: 10000
          }}
          gl={{
            antialias: true,
            alpha: false
          }}
          style={{
            width: '100%',
            height: '100vh',
            background: '#000000'
          }}
        >
          {/* Scene content */}
        </Canvas>
        ```

3.  **Add lighting**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Note: Sun component provides point light
        - Add minimal ambient light for visibility:
        ```tsx
        <ambientLight intensity={0.05} />
        ```

4.  **Add camera controls**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Add OrbitControls with constraints:
        ```tsx
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          minDistance={20}
          maxDistance={500}
          target={[0, 0, 0]}
        />
        ```

5.  **Render Sun**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        ```tsx
        <Sun sun={SUN} />
        ```

6.  **Render planets and their orbits**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Map over INNER_PLANETS array:
        ```tsx
        {INNER_PLANETS.map(planet => (
          <React.Fragment key={planet.id}>
            <OrbitPath planet={planet} />
            <Planet planet={planet} />
          </React.Fragment>
        ))}
        ```

7.  **Add stars background (optional enhancement)**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Use Stars component from @react-three/drei:
        ```tsx
        <Stars
          radius={300}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />
        ```

8.  **Add performance monitoring (development)**
    - File: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Conditionally add Stats in development mode:
        ```tsx
        {import.meta.env.DEV && <Stats />}
        ```

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: SolarSystemScene should render Canvas component
    *   Test case 2: Scene should include Sun component
    *   Test case 3: Scene should include 4 Planet components (one for each inner planet)
    *   Test case 4: Scene should include 4 OrbitPath components
    *   Test case 5: Scene should include OrbitControls

*   **7.2. Isolated Tests:**
    *   Not applicable

*   **7.3. Integration Tests:**
    *   Test case 1: Render full SolarSystemScene, verify all meshes are created in Three.js scene graph
    *   Test case 2: Verify Sun mesh exists at position [0, 0, 0]
    *   Test case 3: Verify 4 planet meshes exist with different positions
    *   Test case 4: Verify OrbitControls respond to simulated mouse events
    *   Test case 5: Let simulation run for several frames, verify planets move along their orbits
    *   Test case 6: Measure frame rate, ensure it stays above 30 FPS
