# Feature-3.5: Task Plan

**Feature:** Solar System Refinements  
**Status:** Planning  
**Created:** October 16, 2025

## Overview

This feature focuses on visual improvements and UX refinements for the 3D solar system, including orbital plane rotation for better visual clarity and adding persistent planet labels for easier identification.

## Task Structure

Tasks are grouped into logical phases with dependencies clearly marked. Each task follows the PRP framework.

---

## Phase 1: Orbital Mechanics & Visual Foundation

### Task 1: Rotate Orbital Plane to Horizontal Orientation
**Priority:** High  
**Dependencies:** None  
**Estimated Complexity:** Medium  

Transform the orbital coordinate system so planets orbit in a horizontal plane (XZ) around the Y-axis instead of the current vertical orientation.

**Files:**
- `src/utils/orbitalMechanics.ts`
- `src/utils/orbitalMechanics.test.ts`

**Details:** See `tasks/task-1-orbital-plane-rotation.md`

---

## Phase 2: Label System Improvements

### Task 2: Add Persistent Labels to Planets
**Priority:** High  
**Dependencies:** None  
**Estimated Complexity:** Low  

Add always-visible text labels to all major planets (Mercury through Neptune) using the proven NamedAsteroid label pattern.

**Files:**
- `src/features/Planet.tsx`

**Details:** See `tasks/task-2-planet-labels.md`

---

### Task 3: Standardize Label Positioning Across All Bodies
**Priority:** Medium  
**Dependencies:** Task 2  
**Estimated Complexity:** Low  

Ensure all named celestial bodies (planets, asteroids, dwarf planets) use consistent label positioning logic.

**Files:**
- `src/features/NamedAsteroid.tsx`
- `src/features/Planet.tsx`

**Details:** See `tasks/task-3-label-standardization.md`

---

### Task 4: Disable Hover Tooltips on Planets
**Priority:** Low  
**Dependencies:** Task 2  
**Estimated Complexity:** Trivial  

Remove the conditional hover tooltip from planets while preserving hover state tracking and visual effects.

**Files:**
- `src/features/Planet.tsx`

**Details:** See `tasks/task-4-disable-hover-tooltips.md`

---

## User Verification Points

1. **After Task 1:** Verify orbital plane appears horizontal and intuitive
2. **After Tasks 2-4:** Verify all planet labels display correctly and consistently
3. **Final Review:** Complete visual and functional verification

---

## Task Dependency Graph

```
Task 1 (Orbital Plane) ──── Independent

Task 2 (Planet Labels) ──┬──> Task 3 (Standardization)
                         └──> Task 4 (Disable Hover)
```

---

## Implementation Order

1. Task 1 (Orbital Plane) - Independent, visual foundation
2. Task 2 (Planet Labels) - Independent, builds on existing pattern
3. Task 3 (Label Standardization) - Requires Task 2 complete
4. Task 4 (Disable Hover) - Quick, requires Task 2 complete
5. **User Verification Point** - Visual and functionality check
6. **Final Verification** - Complete review

---

## Notes

- All tasks focus on visual refinements and UX improvements
- No new astronomical features being added
- Visual testing is primary validation method
- Feature is lightweight - polish and consistency improvements only
