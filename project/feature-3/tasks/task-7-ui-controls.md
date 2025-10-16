# Task-7: UI Controls

**1. Description**

Add user interface controls to toggle asteroid belt visibility and adjust asteroid density. Integrate with existing SimulationControls component to provide seamless user experience.

**2. Parent Feature**

*   [Feature-3 PRD: Asteroid Belt](../PRD.md)

**3. Acceptance Criteria**

*   "Show Asteroid Belt" checkbox added to SimulationControls
*   "Asteroid Density" dropdown added with options: Sparse (500), Normal (2000), Dense (5000)
*   Controls update global state and trigger immediate re-render
*   UI styling consistent with existing controls
*   Controls are intuitive and clearly labeled
*   Density change regenerates asteroids immediately

**4. Files to be Modified/Created**

*   `src/components/SimulationControls.tsx` - Add new controls
*   `src/components/SimulationControls.module.css` - Add styling (if needed)

**5. Dependencies**

*   Task-6 (Scene Integration) must be complete (state already added to store)

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Import state and actions from store**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        - import { useShowAsteroids, useAsteroidDensity } from '../store/useAppStore';
        - import useAppStore to get setShowAsteroids and setAsteroidDensity actions
        
2.  **Get current values from store**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        - const showAsteroids = useShowAsteroids();
        - const asteroidDensity = useAsteroidDensity();
        - const setShowAsteroids = useAppStore(state => state.setShowAsteroids);
        - const setAsteroidDensity = useAppStore(state => state.setAsteroidDensity);
        
3.  **Add asteroid belt visibility checkbox**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        - Add after "Show Labels" checkbox for consistency
        - JSX:
        ```tsx
        <label className={styles.control}>
          <input
            type="checkbox"
            checked={showAsteroids}
            onChange={(e) => setShowAsteroids(e.target.checked)}
          />
          <span>Show Asteroid Belt</span>
        </label>
        ```
        
4.  **Add asteroid density dropdown**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        - Add after asteroid belt checkbox
        - Show only when asteroids are visible (conditional rendering)
        - JSX:
        ```tsx
        {showAsteroids && (
          <label className={styles.control}>
            <span>Asteroid Density:</span>
            <select
              value={asteroidDensity}
              onChange={(e) => setAsteroidDensity(e.target.value as 'sparse' | 'normal' | 'dense')}
            >
              <option value="sparse">Sparse (500)</option>
              <option value="normal">Normal (2,000)</option>
              <option value="dense">Dense (5,000)</option>
            </select>
          </label>
        )}
        ```
        
5.  **Add tooltip/help text (optional)**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        - Add title attribute to checkbox for hover tooltip
        - title="Toggle visibility of asteroid belt between Mars and Jupiter"
        - Add title to dropdown: "Adjust number of rendered asteroids (affects performance)"
        
6.  **Update CSS styling (if needed)**
    - File: `src/components/SimulationControls.module.css`
    - Algorithm:
        - Check if existing styles handle select elements
        - If needed, add styles for dropdown:
        ```css
        .control select {
          margin-left: 0.5rem;
          padding: 0.25rem 0.5rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
          border-radius: 4px;
        }
        ```
        - Ensure consistent spacing with existing controls
        
7.  **Add performance warning (optional)**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        - If asteroidDensity === 'dense', show warning icon or text
        - "⚠️ High density may impact performance on low-end hardware"
        - Only show when dense is selected

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Not high priority (UI component, visual verification preferred)
    *   Optional: Test that checkbox calls setShowAsteroids on change
    *   Optional: Test that dropdown calls setAsteroidDensity on change
    
*   **7.2. Visual/Manual Tests:**
    *   Visual check 1: Controls are visible and accessible
        - Open SimulationControls panel
        - Verify "Show Asteroid Belt" checkbox is visible
        - Verify "Asteroid Density" dropdown is visible when asteroids shown
    *   Visual check 2: Toggle asteroid belt visibility
        - Check "Show Asteroid Belt" - asteroids appear
        - Uncheck - asteroids disappear smoothly
        - Re-check - asteroids reappear
    *   Visual check 3: Change density setting
        - Select "Sparse (500)" - asteroid count reduces immediately
        - Select "Dense (5,000)" - asteroid count increases immediately
        - Verify visual difference is obvious
    *   Visual check 4: Dropdown hidden when asteroids off
        - Uncheck "Show Asteroid Belt"
        - Verify density dropdown disappears (conditional rendering)
        - Re-check, dropdown reappears
    *   Visual check 5: Styling consistency
        - Controls match existing UI style
        - Proper spacing, colors, fonts
        - Checkbox and dropdown aligned with other controls
    
*   **7.3. Performance Tests:**
    *   Performance check: Density change performance
        - Start at "Normal (2,000)"
        - Switch to "Dense (5,000)"
        - Measure time for transition and new FPS
        - Expected: <1 second transition, FPS adjusts based on count
    *   Performance check: Toggle off/on
        - Toggle asteroids off, FPS should increase
        - Toggle asteroids on, FPS returns to previous level
        - No memory leaks after multiple toggles
    
*   **7.4. Integration Tests:**
    *   Test: Controls persist across page reload (if state is persisted)
        - Set asteroids to off, reload page
        - If state persistence implemented, asteroids should be off
        - If not, asteroids default to on (expected behavior)
    *   Test: Controls work alongside other simulation controls
        - Change time scale while asteroids visible - works correctly
        - Pause simulation with asteroids - asteroids freeze
        - Toggle orbit paths with asteroids - both systems independent
