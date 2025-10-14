# Task-8: Update Camera Bounds for Outer Solar System

**1. Description**

Update the camera fly controls to extend the movement bounds to accommodate the outer solar system. The current bounds are set for the inner solar system (500 units), but Neptune's orbit requires significantly larger bounds.

**2. Parent Feature**

*   [Feature-2 PRD](../PRD.md)

**3. Acceptance Criteria**

*   Camera bounds are extended to at least 1000 scene units (from current 500)
*   User can fly camera to Neptune's orbit without hitting invisible walls
*   Camera movement speed is appropriate for larger distances
*   Camera controls remain responsive and smooth
*   Bounds prevent camera from flying infinitely far into space
*   No changes to control scheme (WASD, mouse look, etc.)

**4. Files to be Modified/Created**

*   `src/components/FlyControls.tsx` (MODIFY)
*   `src/utils/constants.ts` (READ-ONLY - may use OUTER_SYSTEM_CAMERA_BOUNDS from Task-5)

**5. Dependencies**

*   Task-5 (Constants) - OUTER_SYSTEM_CAMERA_BOUNDS constant
*   Task-7 (Scene Integration) - gas giants must be in scene to test navigation

**6. Low-Level Steps (Ordered, information-dense)**

1.  Review current FlyControls implementation
    - File(s) involved: `src/components/FlyControls.tsx`
    - Algorithm:
        - Read current `bounds` prop value (likely 500)
        - Understand how bounds are enforced in the camera movement logic
        - Identify where camera position is clamped

2.  Update bounds prop
    - File(s) involved: `src/components/FlyControls.tsx`
    - Algorithm:
        - If bounds is hardcoded, change to use constant
        - If bounds is a prop, update the parent component (SolarSystemScene)
        - New value should be `OUTER_SYSTEM_CAMERA_BOUNDS` (from constants, ~1500)
        - Ensure bounds apply to all three axes (x, y, z)

3.  Adjust movement speed (if necessary)
    - File(s) involved: `src/components/FlyControls.tsx`
    - Algorithm:
        - Current `moveSpeed` is likely tuned for inner solar system
        - Test if current speed feels too slow for reaching outer planets
        - If adjustment needed, increase `moveSpeed` proportionally:
            - New speed ≈ old speed * (new bounds / old bounds)
            - Example: if bounds increase 3x, speed should increase ~2x
        - Consider adding dynamic speed (faster when far from objects)
        - Add comment explaining speed scaling reasoning

4.  Update bounds enforcement logic
    - File(s) involved: `src/components/FlyControls.tsx`
    - Algorithm:
        - Locate camera position clamping code
        - Verify it clamps position to `[-bounds, +bounds]` on all axes
        - Ensure clamping uses updated bounds value
        - Test edge cases: camera at maximum X, Y, Z coordinates

5.  Update SolarSystemScene camera configuration
    - File(s) involved: `src/features/SolarSystemScene.tsx`
    - Algorithm:
        - Update initial camera position if needed
        - Current: `[100, 50, 100]` - good for inner planets
        - New: `[150, 75, 150]` - better overview of full system
        - Update `bounds` prop on FlyControls: `bounds={1500}`
        - Consider increasing FOV slightly for better wide-angle view

6.  Add visual feedback for boundaries (optional enhancement)
    - File(s) involved: `src/components/FlyControls.tsx`
    - Algorithm:
        - When camera approaches boundary, could add visual indicator
        - Not required for acceptance criteria, but improves UX
        - Simple approach: console.warn when within 10% of boundary
        - Better approach: fade effect at edges (future enhancement)

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: Verify bounds prop is correctly passed to FlyControls
    *   Test case 2: Verify camera position is clamped to bounds
    *   Test case 3: Verify camera at max bounds (1500, 1500, 1500) doesn't exceed
    *   Test case 4: Verify camera at min bounds (-1500, -1500, -1500) doesn't exceed

*   **7.2. Visual/Manual Tests:**
    *   Navigation check 1: Fly camera to Jupiter's orbit - should reach comfortably
    *   Navigation check 2: Fly camera to Saturn's orbit - should reach comfortably
    *   Navigation check 3: Fly camera to Uranus' orbit - should reach
    *   Navigation check 4: Fly camera to Neptune's orbit - should reach without hitting bounds
    *   Navigation check 5: Try to fly beyond Neptune - camera should stop at bounds (but not before reaching Neptune)
    *   Navigation check 6: Movement speed feels appropriate (not too slow at large distances)
    *   Navigation check 7: Controls remain responsive at edges of bounds
    *   Navigation check 8: Can navigate back to inner solar system smoothly
    *   Performance check: No FPS drop when camera is at maximum distance

*   **7.3. Integration Tests:**
    *   Test camera navigation with full scene (all planets and moons)
    *   Test camera bounds at different simulation speeds
    *   Verify bounds don't interfere with orbit visibility

*   **7.4. Regression Tests:**
    *   Verify inner solar system navigation still works as before
    *   Verify all existing camera controls (WASD, mouse look, Space/Shift) unchanged
    *   Verify no breaking changes to FlyControls API
