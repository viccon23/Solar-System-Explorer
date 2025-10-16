# Task 4: Disable Hover Tooltips on Planets

**1. Description**

Remove the conditional hover tooltip that appears when mousing over planets, while preserving the hover state tracking mechanism and visual hover effects (emissive glow). This keeps the infrastructure in place for future features while showing only the persistent labels implemented in Task 2.

**2. Parent Feature**

*   [Feature-3.5 PRD](../PRD.md)

**3. Acceptance Criteria**

*   When hovering over a planet, NO tooltip/label appears conditionally
*   The persistent label (from Task 2) should still change appearance on hover (larger, bold)
*   The planet's emissive glow on hover still works (visual feedback maintained)
*   The `hovered` state is still tracked (useState remains)
*   The `onPointerOver` and `onPointerOut` handlers remain in place
*   The `setSelectedBody` click functionality remains unchanged

**4. Files to be Modified/Created**

*   `src/features/Planet.tsx` - Remove hover tooltip JSX block

**5. Dependencies**

*   Task 2 (Planet Labels) - Must be complete so persistent labels are in place before removing hover tooltip

**6. Low-Level Steps (Ordered, information-dense)**

1. **Locate the Hover Tooltip Block**
    - File: `src/features/Planet.tsx`
    - Find the conditional render block (around lines 68-80):
        ```typescript
        {/* Label on hover */}
        {hovered && showLabels && meshRef.current && (
          <Html position={[
            meshRef.current.position.x,
            meshRef.current.position.y + scaledRadius + 2,
            meshRef.current.position.z
          ]} center>
            <div className="planet-label">{planet.name}</div>
          </Html>
        )}
        ```

2. **Remove the Hover Tooltip Block**
    - File: `src/features/Planet.tsx`
    - Delete the entire `{hovered && showLabels && ...}` block
    - Leave the persistent label block from Task 2 intact
    - The persistent label already responds to hover state (changes size/weight)

3. **Verify Hover Infrastructure Remains**
    - File: `src/features/Planet.tsx`
    - Confirm these remain in place:
        - `const [hovered, setHovered] = useState(false);`
        - `onPointerOver={() => setHovered(true)}`
        - `onPointerOut={() => setHovered(false)}`
        - `emissive={hovered ? planet.color : '#000000'}`
        - `emissiveIntensity={hovered ? 0.3 : 0}`
    - These are needed for visual feedback and future features

4. **Clean Up Unused CSS Class Reference (if exists)**
    - File: `src/features/Planet.tsx`
    - The removed tooltip used `className="planet-label"`
    - Check if this class is defined in any imported CSS files
    - If defined and unused elsewhere, note for removal in Task 5 (Code Cleanup)

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Not applicable - this is a visual UI change

*   **7.2. Visual/Manual Tests:**
    *   Visual check 1: Hover over Mercury - no popup tooltip should appear, only persistent label changes
    *   Visual check 2: Hover over Venus - verify emissive glow activates (visual feedback works)
    *   Visual check 3: Hover over Earth - persistent label should enlarge and bold
    *   Visual check 4: Hover over Mars - no duplicate label appears
    *   Visual check 5: Hover over Jupiter - ring planet works correctly
    *   Visual check 6: Hover over Saturn - ring planet works correctly
    *   Visual check 7: Hover over Uranus - verify all hover effects work
    *   Visual check 8: Hover over Neptune - verify all hover effects work
    *   Visual check 9: Click any planet - verify selection still works (console log appears)

*   **7.3. Integration Tests:**
    *   Integration 1: Toggle labels off - planets should have no labels (persistent or hover)
    *   Integration 2: Toggle labels on - planets should show only persistent labels
    *   Integration 3: Hover with labels off - only emissive glow, no labels at all
    *   Expected outcome: Planets respond to hover with visual effects and label changes, but no separate tooltip appears
