# Task 3: Standardize Label Positioning Across All Bodies

**1. Description**

Ensure all named celestial bodies (planets, asteroids, dwarf planets) use consistent label positioning logic. The "Eros" positioning is considered the reference - labels should be `scaledRadius + 2` units above the body's center. Some asteroids currently have labels positioned too far above them ("far on top"), which needs to be corrected.

**2. Parent Feature**

*   [Feature-3.5 PRD](../PRD.md)

**3. Acceptance Criteria**

*   All NamedAsteroid labels use `scaledRadius + 2` as the vertical offset
*   No labels appear "far on top" of their celestial body
*   Planet labels and asteroid labels use identical positioning formula
*   Labels remain close to their bodies but don't overlap the rendered geometry
*   Visual consistency across all named bodies when viewed at same camera distance

**4. Files to be Modified/Created**

*   `src/features/NamedAsteroid.tsx` - Verify and standardize positioning (read-only after Task 2)
*   `src/features/Planet.tsx` - Already standardized in Task 2 (read-only)

**5. Dependencies**

*   Task 2 (Planet Labels) - Ensures planets use standardized positioning first

**6. Low-Level Steps (Ordered, information-dense)**

1. **Review Current NamedAsteroid Implementation**
    - File: `src/features/NamedAsteroid.tsx`
    - Check the `useFrame` hook around lines 85-95
    - Current implementation:
        ```typescript
        setLabelPosition([
          meshRef.current.position.x,
          meshRef.current.position.y + scaledRadius + 2,
          meshRef.current.position.z
        ]);
        ```
    - This is the CORRECT formula (Eros uses this)

2. **Verify All Named Asteroids Use Correct Radius**
    - File: `src/features/NamedAsteroid.tsx`
    - Check `scaledRadius` calculation around line 70:
        ```typescript
        const scaledRadius = useMemo(() => {
          return asteroid.radius * ASTEROID_SIZE_SCALE * 1.5;
        }, [asteroid.radius]);
        ```
    - This should be consistent for all asteroids

3. **Check Asteroid Data for Anomalies**
    - File: `src/data/celestialData.ts`
    - Review named asteroid radius values (Ceres, Vesta, Pallas, Hygiea, Eros)
    - Verify radius values are in kilometers (not AU or other units)
    - Look for any asteroids with unusually large or small radius values
    - If found, correct the data values to match NASA fact sheets

4. **Test Each Named Asteroid Visually**
    - Load application and locate each named asteroid:
        - Ceres (dwarf planet, largest)
        - Vesta (second largest)
        - Pallas
        - Hygiea  
        - Eros (reference - should be positioned well)
    - Measure visual distance from body to label
    - If any appear "far on top", check if their radius data is incorrect

5. **Document the Standard**
    - Add comment in `NamedAsteroid.tsx` above label positioning:
        ```typescript
        // Standard label positioning: scaledRadius + 2 units above center
        // This keeps labels close but prevents overlap with geometry
        ```
    - Add same comment in `Planet.tsx` for consistency

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Not applicable - this is visual positioning verification

*   **7.2. Visual/Manual Tests:**
    *   Visual check 1: Locate Ceres - verify label is close to dwarf planet (not far above)
    *   Visual check 2: Locate Vesta - verify label positioning matches Ceres
    *   Visual check 3: Locate Pallas - verify label positioning is consistent
    *   Visual check 4: Locate Hygiea - verify label positioning is consistent
    *   Visual check 5: Locate Eros - verify label positioning remains correct (reference)
    *   Visual check 6: Compare planet label positioning to asteroid label positioning at same zoom level
    *   Visual check 7: Verify no labels overlap with their celestial body geometry
    *   Visual check 8: Verify all labels are equally readable

*   **7.3. Integration Tests:**
    *   Integration 1: Zoom in close to named asteroid - label should remain proportionally positioned
    *   Integration 2: Zoom out far - label should still appear at correct offset
    *   Expected outcome: All named bodies have labels positioned identically using `scaledRadius + 2` formula

**8. Notes**

*   If all asteroids already use the correct formula (which appears to be the case from code review), this task becomes verification-only
*   The issue of labels being "far on top" may be due to:
    1. Incorrect radius data in `celestialData.ts`
    2. Different scaling constants applied inconsistently
    3. Visual perception at different camera angles
*   Focus on data verification and visual testing rather than code changes
