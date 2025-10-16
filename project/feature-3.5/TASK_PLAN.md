# Feature-3.5: Task Plan

**Feature:** Solar System Refinements & Code Cleanup  
**Status:** Planning  
**Created:** October 16, 2025

## Overview

This feature focuses on polish and refinement rather than new functionality. It includes visual improvements (orbital plane rotation, planet labels), consistency improvements (label positioning), and technical debt reduction (code cleanup).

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

## Phase 3: Code Quality & Cleanup

### Task 5: Comprehensive Code Cleanup
**Priority:** Medium  
**Dependencies:** Tasks 1-4 (cleanup after feature changes)  
**Estimated Complexity:** Medium  

Systematically review and clean all source files to remove unused imports, commented code, unused variables, and redundant logic.

**Files:**
- All `.ts` and `.tsx` files in `src/`

**Details:** See `tasks/task-5-code-cleanup.md`

---

## Phase 4: Documentation Updates

### Task 6: Update Templates Based on Learnings
**Priority:** Low  
**Dependencies:** Task 5  
**Estimated Complexity:** Low  

Update PRD and task templates based on lessons learned from Features 1-3.5.

**Files:**
- `templates/PRD_template.md`
- `templates/task_template.md`

**Details:** See `tasks/task-6-template-updates.md`

---

### Task 7: Update Command Workflows
**Priority:** Low  
**Dependencies:** Task 5  
**Estimated Complexity:** Low  

Refine command workflows (design, plan, implement, validate, iterate) based on practical experience.

**Files:**
- `commands/design.md`
- `commands/plan.md`
- `commands/implement.md`
- `commands/validate.md`
- `commands/iterate.md`

**Details:** See `tasks/task-7-command-updates.md`

---

## User Verification Points

1. **After Task 1:** Verify orbital plane appears horizontal and intuitive
2. **After Tasks 2-4:** Verify all planet labels display correctly and consistently
3. **After Task 5:** Verify no functionality broken, code is cleaner
4. **Final Review:** Complete visual and functional verification

---

## Task Dependency Graph

```
Task 1 (Orbital Plane) ─────────────┐
                                    ├──> Task 5 (Code Cleanup)
Task 2 (Planet Labels) ──┬──> Task 3 (Standardization) ─┘
                         └──> Task 4 (Disable Hover) ────┘
                         
Task 5 (Code Cleanup) ──┬──> Task 6 (Templates)
                        └──> Task 7 (Commands)
```

---

## Implementation Order

1. Task 1 (Orbital Plane) - Independent, visual foundation
2. Task 2 (Planet Labels) - Independent, builds on existing pattern
3. Task 3 (Label Standardization) - Requires Task 2 complete
4. Task 4 (Disable Hover) - Quick, requires Task 2 complete
5. **User Verification Point 1** - Visual check
6. Task 5 (Code Cleanup) - After all feature changes
7. **User Verification Point 2** - Functionality check
8. Task 6 (Templates) - Documentation
9. Task 7 (Commands) - Documentation
10. **Final Verification** - Complete review

---

## Notes

- Tasks 1-4 are feature implementation (visual changes)
- Task 5 is technical debt reduction
- Tasks 6-7 are process improvements
- This is a refinement feature, not adding new functionality
- Visual testing is primary validation method
- Code cleanup happens after feature changes to avoid merge conflicts
