# Task 5: Comprehensive Code Cleanup

**1. Description**

Perform a systematic review of all source files to remove unused imports, commented-out code, unused variables/functions, and redundant logic. This reduces technical debt and improves code maintainability. This task should be performed AFTER all feature changes (Tasks 1-4) to avoid merge conflicts and ensure cleanup doesn't interfere with active development.

**2. Parent Feature**

*   [Feature-3.5 PRD](../PRD.md)

**3. Acceptance Criteria**

*   Zero unused import statements (verified by TypeScript compiler)
*   Zero commented-out code blocks (manual review)
*   Zero unused variables or functions (verified by linter/compiler warnings)
*   No debug console.log statements (except intentional user-facing logs)
*   All files follow consistent formatting and style
*   No unused component files or utility files in the codebase
*   TypeScript compiles with no warnings
*   All existing functionality still works (regression-free)

**4. Files to be Modified/Created**

*   All `.ts` and `.tsx` files in `src/` directory:
    - `src/components/*`
    - `src/features/*`
    - `src/data/*`
    - `src/hooks/*`
    - `src/store/*`
    - `src/types/*`
    - `src/utils/*`
    - `src/test/*`
    - `src/main.tsx`
    - `src/App.tsx`

**5. Dependencies**

*   Tasks 1-4 must be complete (cleanup happens after feature implementation)

**6. Low-Level Steps (Ordered, information-dense)**

1. **Run TypeScript Compiler for Unused Import Detection**
    - Terminal command: `npm run build` or `tsc --noEmit`
    - Review compiler output for unused import warnings
    - List all files with unused imports for systematic cleanup

2. **Create Cleanup Checklist by File**
    - For each file in `src/`, check for:
        - [ ] Unused imports (TypeScript/ESLint)
        - [ ] Commented-out code blocks
        - [ ] Unused variables (declared but never used)
        - [ ] Unused functions (defined but never called)
        - [ ] Debug console.log statements
        - [ ] TODO comments that are obsolete
        - [ ] Redundant type assertions

3. **Clean Component Files (src/components/)**
    - Files to review:
        - `ControlsHelp.tsx` / `ControlsHelp.module.css`
        - `FlyControls.tsx`
        - `SimulationControls.tsx` / `SimulationControls.module.css`
    - Remove unused imports (React, hooks, types)
    - Remove any debug logs
    - Check if all exported components are actually used in app

4. **Clean Feature Files (src/features/)**
    - Files to review:
        - `AsteroidBelt.tsx`
        - `Moon.tsx`
        - `MoonOrbitPath.tsx`
        - `NamedAsteroid.tsx`
        - `OrbitPath.tsx`
        - `Planet.tsx` (just modified in Tasks 2-4)
        - `PlanetaryRings.tsx`
        - `SolarSystemScene.tsx`
        - `Sun.tsx`
    - Remove unused Three.js imports
    - Remove unused store selectors
    - Remove commented-out experimental code
    - Clean up imports after Task 1-4 changes

5. **Clean Data Files (src/data/)**
    - Files to review:
        - `celestialData.ts`
        - `celestialData.test.ts`
    - Remove unused celestial body exports (if any)
    - Remove commented-out data entries
    - Verify all exported data is actually imported elsewhere

6. **Clean Utility Files (src/utils/)**
    - Files to review:
        - `asteroidGeneration.ts` / `asteroidGeneration.test.ts`
        - `constants.ts`
        - `orbitalMechanics.ts` (just modified in Task 1) / `orbitalMechanics.test.ts`
    - Remove unused mathematical functions
    - Remove unused constants
    - Clean up imports after Task 1 changes
    - Remove any deprecated utility functions

7. **Clean Store Files (src/store/)**
    - Files to review:
        - `useAppStore.ts`
        - `useAppStore.test.ts`
    - Remove unused state variables
    - Remove unused actions/setters
    - Remove commented-out store slices

8. **Clean Hook Files (src/hooks/)**
    - Files to review:
        - `useOrbit.ts`
    - Remove unused hook parameters
    - Remove commented-out hook logic

9. **Clean Type Files (src/types/)**
    - Files to review:
        - `index.ts`
        - `css-modules.d.ts`
        - `three-fiber.d.ts`
    - Remove unused type exports
    - Remove commented-out type definitions
    - Verify all types are actually used

10. **Clean Root App Files**
    - Files to review:
        - `src/main.tsx`
        - `src/App.tsx`
        - `src/App.css`
        - `src/index.css`
    - Remove unused imports
    - Remove unused CSS rules (if any)
    - Clean up any debug code

11. **Check for Unused Files**
    - Search for any `.tsx` or `.ts` files not imported anywhere
    - Use grep/search: `import.*from.*filename` across all files
    - List candidates for deletion (verify manually before deleting)

12. **Run Final Validation**
    - Terminal: `npm run build` - should succeed with no warnings
    - Terminal: `npm test` - all tests should pass
    - Terminal: `npm run dev` - app should run without errors
    - Browser console - should show no warnings or errors

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: Run all existing unit tests - must pass
    *   Test case 2: TypeScript compilation - must succeed with zero warnings
    *   Test case 3: Build production bundle - must succeed

*   **7.2. Visual/Manual Tests:**
    *   Visual check 1: Load application - all features work (planets, moons, asteroids, rings)
    *   Visual check 2: Test all UI controls (speed, pause, labels, reset)
    *   Visual check 3: Test camera controls (orbit, pan, zoom)
    *   Visual check 4: Check browser console - no errors or warnings
    *   Visual check 5: Verify all labels display correctly
    *   Performance check: Maintain 60 FPS

*   **7.3. Code Review Checklist:**
    *   [ ] No unused imports remain
    *   [ ] No commented code remains (except TODOs for future features)
    *   [ ] No console.log debug statements
    *   [ ] All variables are used
    *   [ ] All functions are called somewhere
    *   [ ] Consistent code formatting
    *   [ ] No redundant type assertions

**8. Notes**

*   This is a large, methodical task - approach file-by-file
*   Use IDE features (TypeScript, ESLint) to identify issues automatically
*   Test frequently during cleanup to catch breaking changes early
*   Document any files identified for potential future deletion
*   Some "unused" exports might be part of public API - keep those
