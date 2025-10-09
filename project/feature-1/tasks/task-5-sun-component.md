# Task: Implement Sun Component

**1. Description**

Create a React component that renders the Sun as a luminous sphere at the center of the solar system with an emissive material and point light source.

**2. Parent Feature**

*   [feature-1/PRD.md](../PRD.md)

**3. Acceptance Criteria**

*   Sun component renders as a large sphere at origin (0, 0, 0)
*   Sun has an emissive material that appears self-luminous (yellow/orange glow)
*   Point light is positioned at Sun's center to illuminate planets
*   Sun size is scaled appropriately relative to planets (not to true scale)
*   Component accepts Sun data as props
*   Component has unit tests

**4. Files to be Modified/Created**

*   `src/features/Sun.tsx` (CREATE)
*   `src/features/Sun.test.tsx` (CREATE)

**5. Dependencies**

*   Task 2 (celestial data types for Star interface)

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Define component props**
    - File: `src/features/Sun.tsx`
    - Algorithm:
        - Define interface:
        ```typescript
        interface SunProps {
          sun: Star
          scale?: number // optional size scale multiplier
        }
        ```

2.  **Calculate scaled radius**
    - File: `src/features/Sun.tsx`
    - Algorithm:
        - Import SCALE_SIZE_FACTOR from utils/constants
        - Calculate: `scaledRadius = sun.radius * SCALE_SIZE_FACTOR * 0.1 * (scale ?? 1)`
        - Use very small scale factor for Sun (0.1) because Sun is much larger than planets

3.  **Render Sun mesh with emissive material**
    - File: `src/features/Sun.tsx`
    - Algorithm:
        - Return JSX:
        ```tsx
        <group>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[scaledRadius, 64, 64]} />
            <meshStandardMaterial
              color={sun.color}
              emissive={sun.color}
              emissiveIntensity={1.0}
              toneMapped={false}
            />
          </mesh>
          <pointLight
            position={[0, 0, 0]}
            intensity={2}
            distance={0}
            decay={0}
            color={sun.color}
          />
        </group>
        ```

4.  **Add optional glow effect**
    - File: `src/features/Sun.tsx`
    - Algorithm:
        - Add a slightly larger transparent sphere around Sun for glow:
        ```tsx
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[scaledRadius * 1.1, 32, 32]} />
          <meshBasicMaterial
            color={sun.color}
            transparent
            opacity={0.2}
            depthWrite={false}
          />
        </mesh>
        ```

5.  **Add ambient light for scene**
    - File: `src/features/Sun.tsx`
    - Algorithm:
        - Add ambient light to prevent completely black shadows:
        ```tsx
        <ambientLight intensity={0.1} />
        ```

6.  **Optimize with memoization**
    - File: `src/features/Sun.tsx`
    - Algorithm:
        - Wrap component with `React.memo` to prevent unnecessary re-renders
        - Use `useMemo` for scaledRadius calculation

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: Sun component should render with correct position at origin [0, 0, 0]
    *   Test case 2: Sun sphere should have radius = sun.radius * SCALE_SIZE_FACTOR * 0.001
    *   Test case 3: Sun material should use sun.color for both color and emissive
    *   Test case 4: Sun material should have emissiveIntensity = 1.0
    *   Test case 5: Point light should be positioned at Sun's location
    *   Test case 6: Point light should use sun.color
    *   Test case 7: Component should apply optional scale prop to radius calculation

*   **7.2. Isolated Tests:**
    *   Not applicable

*   **7.3. Integration Tests:**
    *   Test case 1: Render Sun in Canvas, verify mesh is created in Three.js scene
    *   Test case 2: Verify point light is created and positioned correctly
    *   Test case 3: Render Sun + Planet, verify planet is illuminated by Sun's light
