# Product Requirements Document: Solar System Refinements & Code Cleanup

**1. Overview**

*   **1.1. Objective:** Refine the visual presentation and user experience of the 3D solar system by correcting orbital plane orientation, adding persistent planet labels, standardizing label positioning across all celestial bodies, and removing technical debt through comprehensive code cleanup.

*   **1.2. Background:** The current solar system implementation has planets orbiting in a vertical orientation (appearing to move up/down), which is not intuitive for users familiar with typical "top-down" solar system diagrams. Additionally, planets lack persistent labels (only showing on hover), and there are inconsistencies in label positioning between different types of celestial bodies (asteroids, dwarf planets). This feature focuses on polish and refinement rather than new functionality.

*   **1.3. Target Audience:** All users of the 3D Solar System Explorer who want a more intuitive and visually consistent experience.

*   **1.4. In Scope:**
    *   Rotate the entire solar system orbital plane to be horizontal (orbiting around Y-axis)
    *   Add persistent text labels to all major planets (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune)
    *   Standardize label positioning for all named celestial bodies (asteroids, dwarf planets) to match the "Eros" positioning style
    *   Disable tooltip/hover label pop-ups on planets while preserving the underlying hover detection mechanism for future use
    *   Comprehensive code cleanup across all files to remove redundant code, unused imports, commented code, and unnecessary files
    *   Update templates and command documentation based on learnings from Features 1-3

*   **1.5. Out of Scope:**
    *   Adding new celestial bodies or astronomical features
    *   Changing the time system or simulation mechanics
    *   UI/UX changes beyond label presentation
    *   Performance optimizations beyond removing redundant code
    *   Adding labels to procedurally generated asteroids (belt asteroids remain unlabeled)

**2. User Stories**

*   **2.1. User Story 1:** As a user, I want the solar system to appear "flat" (like a disk) when I view it, so that it matches my mental model of how the solar system looks in diagrams and is easier to understand.

*   **2.2. User Story 2:** As a user, I want to see planet names displayed near each planet at all times (when labels are enabled), so that I can quickly identify which planet is which without needing to hover over them.

*   **2.3. User Story 3:** As a user, I want all celestial body labels (planets, asteroids, dwarf planets) to be positioned consistently and close to their respective bodies, so that the scene looks clean and professional.

**3. Functional Requirements**

*   **3.1. Orbital Plane Rotation:**
    *   The orbital mechanics calculations must be adjusted so that planets orbit around the Y-axis (vertical in 3D space) rather than the Z-axis
    *   When viewed from above (positive Y looking down), the solar system should appear as a disk with planets orbiting in roughly the same plane
    *   All existing orbital parameters (inclination, ascending node, etc.) should still be respected and applied correctly in the new orientation

*   **3.2. Planet Labels:**
    *   All 8 major planets must have persistent text labels displayed when `showLabels` is enabled in the app store
    *   Labels should be positioned close to the planet (similar to current NamedAsteroid implementation)
    *   Labels should have consistent styling (font, size, background) matching the NamedAsteroid label style
    *   Labels should update position every frame to follow the moving planet
    *   Label vertical offset should be `scaledRadius + 2` units above the planet center

*   **3.3. Label Positioning Standardization:**
    *   Analyze the "Eros" label positioning in NamedAsteroid component to understand the desired positioning
    *   All NamedAsteroid labels must use the same vertical offset calculation: `scaledRadius + 2`
    *   No labels should appear "far on top" of their celestial body
    *   Labels should remain readable but not obscure the celestial body

*   **3.4. Hover Behavior Update:**
    *   Disable the hover tooltip/pop-up label on Planet components (currently shows on hover)
    *   Preserve the `hovered` state tracking and visual hover effects (emissive glow)
    *   Keep the `onPointerOver` and `onPointerOut` event handlers in place for future functionality
    *   The `setSelectedBody` click functionality must remain unchanged

*   **3.5. Code Cleanup:**
    *   Remove all commented-out code blocks
    *   Remove unused imports from all files
    *   Remove unused variables and functions
    *   Delete any unused component files or utility files
    *   Consolidate duplicate code where appropriate
    *   Ensure all files follow consistent formatting and coding style
    *   Remove any console.log statements used for debugging (except intentional user-facing logs)

**4. Non-Functional Requirements**

*   **4.1. Performance:** The orbital plane rotation should not impact frame rate. Code cleanup should maintain or improve current performance (60 FPS target).

*   **4.2. Maintainability:** Code cleanup should result in a more maintainable codebase with clearer structure and less technical debt.

*   **4.3. Compatibility:** All changes must work seamlessly with existing features (moons, rings, asteroid belt, camera controls, UI controls).

*   **4.4. Visual Consistency:** All labels should use consistent styling and positioning logic across different celestial body types.

**5. User Interface and User Experience (UI/UX)**

*   **5.1. Visual Design Notes:**
    *   Orbital plane: Horizontal disk orientation (XZ plane) with Y-axis as vertical
    *   Planet labels: 
        *   Background: `rgba(0, 0, 0, 0.7)` normal, `rgba(0, 0, 0, 0.9)` on hover
        *   Font size: `12px` normal, `16px` on hover
        *   Font weight: normal, bold on hover
        *   Padding: `4px 8px`
        *   Border radius: `4px`
        *   Always visible when labels enabled (not just on hover)
    *   Label positioning: Consistently `scaledRadius + 2` units above center

*   **5.2. User Flow:**
    1. User loads the application
    2. Solar system renders in horizontal plane (disk-like appearance)
    3. Planet names are visible near each planet (if labels enabled)
    4. User can still hover over planets to see emissive glow effect
    5. User can still click planets to select them
    6. Asteroid and dwarf planet labels positioned consistently

**6. Metrics of Success**

*   **6.1. Visual Alignment:** When camera looks down from positive Y-axis, all planet orbits appear as concentric ellipses (disk orientation).

*   **6.2. Label Visibility:** All 8 planet labels render correctly and update position smoothly at 60 FPS.

*   **6.3. Code Quality:** 
    *   Zero unused imports (validated by TypeScript compiler)
    *   Zero commented-out code blocks
    *   No console warnings about unused variables

*   **6.4. Consistency:** All named celestial body labels (planets + named asteroids) use identical positioning logic.

**7. Acceptance Criteria**

*   **7.1. Orbital Plane:** Given the camera positioned at (0, 100, 0) looking down, when the application renders, then all planets should appear to orbit in roughly the same horizontal plane (XZ plane).

*   **7.2. Planet Labels Visible:** Given labels are enabled in UI controls, when viewing any planet, then its name should be displayed above it without requiring hover.

*   **7.3. Label Positioning:** Given multiple celestial bodies with labels, when measuring their label offsets, then all should use `scaledRadius + 2` as vertical offset from center.

*   **7.4. Hover Disabled:** Given a planet is rendered, when the user hovers over it, then NO tooltip label should appear (but emissive glow should still activate).

*   **7.5. Click Preserved:** Given a planet is rendered, when the user clicks it, then it should still be selected (logged and stored in app state).

*   **7.6. Code Cleanliness:** Given the TypeScript compiler runs, when checking all source files, then there should be zero errors about unused imports or variables.

*   **7.7. No Commented Code:** Given a manual review of all `.ts` and `.tsx` files, when searching for comment blocks, then there should be no commented-out code (only documentation comments).

*   **7.8. Performance Maintained:** Given the application is running, when measuring FPS during normal operation, then it should maintain 60 FPS or the same performance as before the changes.

**8. Technical Decisions**

*   **8.1. Architecture:**
    *   **Orbital Mechanics Update:** Modify `calculateOrbitalPosition()` in `orbitalMechanics.ts` to swap coordinate axes, converting from current system to Y-up orientation
    *   **Planet Component Update:** Add label rendering logic similar to NamedAsteroid, remove conditional label display on hover
    *   **Label Standardization:** Extract label positioning into a shared constant or utility if needed
    *   **Cleanup Strategy:** Use systematic file-by-file review with TypeScript compiler feedback

*   **8.2. Technologies:** No new libraries required. Use existing stack (React Three Fiber, Drei, Zustand).

*   **8.3. Data Model:**
    *   No changes to celestial body data types
    *   No changes to orbital parameter definitions
    *   Only mathematical transformation of calculated positions

*   **8.4. Implementation Approach:**
    *   **Coordinate System:** Transform from current system to standard Y-up system where:
        *   Y-axis = vertical (up/down in scene)
        *   XZ-plane = horizontal orbital plane
        *   Planets orbit around Y-axis
    *   **Label Component Pattern:** Reuse the proven pattern from NamedAsteroid for consistent implementation
    *   **Testing Strategy:** Visual verification primary (3D orientation), code review for cleanup

*   **8.5. Files to Modify:**
    *   `src/utils/orbitalMechanics.ts` - Coordinate transformation
    *   `src/features/Planet.tsx` - Add persistent labels, remove hover label
    *   `src/features/NamedAsteroid.tsx` - Standardize label positioning
    *   All source files - Cleanup pass
    *   `templates/PRD_template.md` - Updates based on learnings
    *   `templates/task_template.md` - Updates based on learnings
    *   `commands/*.md` - Updates based on learnings

---

**Human Review Required:** Please review this PRD and approve before proceeding to task planning.
