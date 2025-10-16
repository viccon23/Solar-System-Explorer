# Task 2: Add Persistent Labels to Planets

**1. Description**

Add always-visible text labels to all 8 major planets (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune) using the proven pattern from the NamedAsteroid component. Labels should appear when the global `showLabels` setting is enabled and should follow the planet as it moves through its orbit.

**2. Parent Feature**

*   [Feature-3.5 PRD](../PRD.md)

**3. Acceptance Criteria**

*   All 8 major planets display text labels when `showLabels` is enabled in the app store
*   Labels are positioned `scaledRadius + 2` units above the planet center
*   Labels update their position every frame to follow the moving planet
*   Labels use consistent styling matching NamedAsteroid labels:
    - Background: `rgba(0, 0, 0, 0.7)` normal, `rgba(0, 0, 0, 0.9)` on hover
    - Font size: `12px` normal, `16px` on hover
    - Font weight: normal, bold on hover
    - Padding: `4px 8px`, border radius: `4px`
*   Labels remain readable at various camera distances
*   Performance maintained at 60 FPS with all 8 labels rendering

**4. Files to be Modified/Created**

*   `src/features/Planet.tsx` - Add label rendering logic

**5. Dependencies**

*   None - independent task

**6. Low-Level Steps (Ordered, information-dense)**

1. **Import Required Dependencies**
    - File: `src/features/Planet.tsx`
    - Add import for `useFrame` from `@react-three/fiber` (if not already imported)
    - Add React state import: `useState` (if not already imported)
    - Verify `Html` from `@react-three/drei` is already imported
    - Verify `useShowLabels` from store is already imported

2. **Add Label Position State**
    - File: `src/features/Planet.tsx`
    - After the `hovered` state (around line 20):
        ```typescript
        const [labelPosition, setLabelPosition] = useState<[number, number, number]>([0, 0, 0]);
        ```
    - This will track the label's 3D position and update every frame

3. **Add useFrame Hook for Label Position Updates**
    - File: `src/features/Planet.tsx`
    - After `useOrbit` hook (around line 35):
        ```typescript
        // Update label position every frame to follow the planet
        useFrame(() => {
          if (meshRef.current) {
            setLabelPosition([
              meshRef.current.position.x,
              meshRef.current.position.y + scaledRadius + 2,
              meshRef.current.position.z
            ]);
          }
        });
        ```
    - This mirrors the NamedAsteroid implementation

4. **Add Label JSX (Always Visible When Labels Enabled)**
    - File: `src/features/Planet.tsx`
    - After the closing `</mesh>` tag (around line 65), BEFORE the hover label:
        ```typescript
        {/* Always show label for planets when labels are enabled */}
        {showLabels && meshRef.current && (
          <Html position={labelPosition} center>
            <div 
              style={{
                background: hovered ? 'rgba(0, 0, 0, 0.9)' : 'rgba(0, 0, 0, 0.7)',
                color: 'white',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: hovered ? '16px' : '12px',
                fontFamily: 'Arial, sans-serif',
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
                fontWeight: hovered ? 'bold' : 'normal',
                transition: 'all 0.2s ease',
              }}
            >
              {planet.name}
            </div>
          </Html>
        )}
        ```
    - This is identical to NamedAsteroid label styling for consistency

5. **Verify Gas Giant Labels Work with Rings**
    - File: `src/features/Planet.tsx`
    - No code changes needed, but verify visually
    - Labels should appear above gas giants even when they have rings
    - Ring component is a child of the planet mesh, so shouldn't interfere

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Not applicable - this is a visual 3D component
    *   Visual verification is the primary test method

*   **7.2. Visual/Manual Tests:**
    *   Visual check 1: Toggle "Show Labels" in UI - all planet labels should appear/disappear
    *   Visual check 2: Verify all 8 planets have labels (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune)
    *   Visual check 3: Verify labels follow planets as they orbit
    *   Visual check 4: Hover over each planet - label should enlarge and become bold
    *   Visual check 5: Verify labels positioned correctly above planet (not too far, not obscuring)
    *   Visual check 6: Verify gas giant labels appear above rings (if present)
    *   Visual check 7: Verify label styling matches asteroid labels (same font, colors, padding)
    *   Visual check 8: Zoom in/out - labels should remain readable
    *   Performance check: Verify FPS remains at 60 with all labels rendering

*   **7.3. Integration Tests:**
    *   Integration 1: Verify labels work with existing camera controls (OrbitControls)
    *   Integration 2: Verify labels respect the global `showLabels` setting from store
    *   Integration 3: Verify clicking planet still works (labels don't block interaction)
    *   Expected outcome: Planets have persistent, styled labels that follow them through orbit
