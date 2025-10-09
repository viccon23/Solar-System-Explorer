# Task: Implement UI Controls Component

**1. Description**

Create a React component that overlays UI controls on the 3D canvas, providing buttons and sliders for simulation control (play/pause, speed adjustment, orbit visibility toggle).

**2. Parent Feature**

*   [feature-1/PRD.md](../PRD.md)

**3. Acceptance Criteria**

*   UI component renders as overlay on top of 3D canvas
*   Play/Pause button toggles simulation state
*   Speed slider adjusts time scale (0.1x to 1000x with logarithmic scale)
*   Current speed is displayed numerically
*   Orbit visibility toggle button shows/hides orbit paths
*   UI is styled with semi-transparent dark background
*   UI is positioned non-intrusively (corners/edges)
*   Component has unit tests

**4. Files to be Modified/Created**

*   `src/components/SimulationControls.tsx` (CREATE)
*   `src/components/SimulationControls.module.css` (CREATE)
*   `src/components/SimulationControls.test.tsx` (CREATE)

**5. Dependencies**

*   Task 3 (Zustand store for state management)

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Define component structure**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        - Import store hooks: useIsPaused, useTimeScale, useShowOrbits, and action methods
        - Component has no props (gets all data from store)

2.  **Get state and actions from store**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        ```typescript
        const isPaused = useIsPaused()
        const timeScale = useTimeScale()
        const showOrbits = useShowOrbits()
        const { togglePause, setTimeScale, toggleShowOrbits } = useAppStore()
        ```

3.  **Create play/pause button**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        ```tsx
        <button
          onClick={togglePause}
          className={styles.controlButton}
          aria-label={isPaused ? 'Play' : 'Pause'}
        >
          {isPaused ? '▶' : '⏸'}
        </button>
        ```

4.  **Create speed slider with logarithmic scale**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        - Use logarithmic scale for better control (0.1x to 1000x)
        - Convert between linear slider value and log scale:
        ```typescript
        const sliderValue = Math.log10(timeScale) // -1 to 3
        const handleSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
          const logValue = parseFloat(e.target.value)
          const newScale = Math.pow(10, logValue)
          setTimeScale(newScale)
        }
        ```
        - Render slider:
        ```tsx
        <input
          type="range"
          min="-1"
          max="3"
          step="0.1"
          value={sliderValue}
          onChange={handleSliderChange}
          className={styles.slider}
          aria-label="Simulation speed"
        />
        ```

5.  **Display current speed numerically**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        ```tsx
        <div className={styles.speedDisplay}>
          Speed: {timeScale.toFixed(1)}x
        </div>
        ```

6.  **Create orbit visibility toggle**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        ```tsx
        <button
          onClick={toggleShowOrbits}
          className={styles.controlButton}
          aria-label="Toggle orbit paths"
        >
          Orbits: {showOrbits ? 'ON' : 'OFF'}
        </button>
        ```

7.  **Style the controls**
    - File: `src/components/SimulationControls.module.css`
    - Algorithm:
        ```css
        .controls {
          position: fixed;
          bottom: 20px;
          left: 20px;
          padding: 15px 20px;
          background: rgba(0, 0, 0, 0.7);
          border-radius: 8px;
          color: white;
          display: flex;
          gap: 15px;
          align-items: center;
          backdrop-filter: blur(10px);
          z-index: 1000;
        }

        .controlButton {
          padding: 8px 16px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 4px;
          color: white;
          cursor: pointer;
          font-size: 14px;
          transition: background 0.2s;
        }

        .controlButton:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .slider {
          width: 150px;
          cursor: pointer;
        }

        .speedDisplay {
          font-size: 14px;
          min-width: 80px;
        }
        ```

8.  **Compose full component**
    - File: `src/components/SimulationControls.tsx`
    - Algorithm:
        ```tsx
        return (
          <div className={styles.controls}>
            <button onClick={togglePause} className={styles.controlButton}>
              {isPaused ? '▶' : '⏸'}
            </button>
            <input
              type="range"
              min="-1"
              max="3"
              step="0.1"
              value={Math.log10(timeScale)}
              onChange={handleSliderChange}
              className={styles.slider}
            />
            <div className={styles.speedDisplay}>
              Speed: {timeScale.toFixed(1)}x
            </div>
            <button onClick={toggleShowOrbits} className={styles.controlButton}>
              Orbits: {showOrbits ? 'ON' : 'OFF'}
            </button>
          </div>
        )
        ```

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: SimulationControls should render play button when isPaused is true
    *   Test case 2: SimulationControls should render pause button when isPaused is false
    *   Test case 3: Clicking play/pause button should call togglePause action
    *   Test case 4: Slider should display correct value based on timeScale
    *   Test case 5: Moving slider should call setTimeScale with correct logarithmic value
    *   Test case 6: Speed display should show timeScale formatted to 1 decimal place
    *   Test case 7: Orbit toggle button should show current showOrbits state
    *   Test case 8: Clicking orbit toggle should call toggleShowOrbits action

*   **7.2. Isolated Tests:**
    *   Not applicable

*   **7.3. Integration Tests:**
    *   Test case 1: Render SimulationControls, click pause, verify store isPaused changes
    *   Test case 2: Move speed slider, verify store timeScale updates correctly
    *   Test case 3: Click orbit toggle, verify store showOrbits changes
    *   Test case 4: Verify UI updates when store state changes from elsewhere
