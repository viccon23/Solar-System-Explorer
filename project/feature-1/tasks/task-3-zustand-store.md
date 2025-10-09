# Task: Create Zustand Store for Application State

**1. Description**

Implement a Zustand store to manage global application state including simulation controls (play/pause, time scale), view settings (show orbits, show labels), camera state, and selected celestial body.

**2. Parent Feature**

*   [feature-1/PRD.md](../PRD.md)

**3. Acceptance Criteria**

*   Zustand store is created with TypeScript types
*   Store includes all state properties from AppState interface in PAD.md
*   Store provides actions to update each state property
*   Store includes computed selectors for efficient component subscriptions
*   Store has comprehensive unit tests for all actions

**4. Files to be Modified/Created**

*   `src/store/useAppStore.ts` (CREATE)
*   `src/store/useAppStore.test.ts` (CREATE)

**5. Dependencies**

*   Task 2 (needs types/index.ts to be created)

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Define store interface**
    - File: `src/store/useAppStore.ts`
    - Algorithm:
        - Import AppState, CameraState from 'types'
        - Define interface AppStore extending AppState with action methods:
            - `setSelectedBody(id: string | null): void`
            - `togglePause(): void`
            - `setPaused(isPaused: boolean): void`
            - `setTimeScale(scale: number): void`
            - `toggleShowOrbits(): void`
            - `setShowOrbits(show: boolean): void`
            - `toggleShowLabels(): void`
            - `setShowLabels(show: boolean): void`
            - `setCameraState(state: Partial<CameraState>): void`
            - `resetCamera(): void`

2.  **Create initial state**
    - File: `src/store/useAppStore.ts`
    - Algorithm:
        - Define `initialState: AppState`:
            - selectedBody: null
            - isPaused: false
            - timeScale: 365 (1 Earth year per real second for visibility)
            - showOrbits: true
            - showLabels: true
            - cameraState: { position: [100, 50, 100], target: [0, 0, 0], fov: 50 }

3.  **Implement Zustand store**
    - File: `src/store/useAppStore.ts`
    - Algorithm:
        - Create store using `create<AppStore>()(...)`:
        ```typescript
        export const useAppStore = create<AppStore>((set, get) => ({
          ...initialState,
          
          setSelectedBody: (id) => set({ selectedBody: id }),
          
          togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
          
          setPaused: (isPaused) => set({ isPaused }),
          
          setTimeScale: (scale) => set({ timeScale: Math.max(0.1, Math.min(1000, scale)) }),
          
          toggleShowOrbits: () => set((state) => ({ showOrbits: !state.showOrbits })),
          
          setShowOrbits: (show) => set({ showOrbits: show }),
          
          toggleShowLabels: () => set((state) => ({ showLabels: !state.showLabels })),
          
          setShowLabels: (show) => set({ showLabels: show }),
          
          setCameraState: (newState) => set((state) => ({
            cameraState: { ...state.cameraState, ...newState }
          })),
          
          resetCamera: () => set({ cameraState: initialState.cameraState })
        }))
        ```

4.  **Create selector hooks**
    - File: `src/store/useAppStore.ts`
    - Algorithm:
        - Export convenience selectors:
        ```typescript
        export const useSelectedBody = () => useAppStore(state => state.selectedBody)
        export const useIsPaused = () => useAppStore(state => state.isPaused)
        export const useTimeScale = () => useAppStore(state => state.timeScale)
        export const useShowOrbits = () => useAppStore(state => state.showOrbits)
        export const useShowLabels = () => useAppStore(state => state.showLabels)
        export const useCameraState = () => useAppStore(state => state.cameraState)
        ```

5.  **Add dev tools support**
    - File: `src/store/useAppStore.ts`
    - Algorithm:
        - Wrap store creation with `devtools` middleware for debugging:
        ```typescript
        import { devtools } from 'zustand/middleware'
        export const useAppStore = create<AppStore>()(
          devtools(
            (set, get) => ({ /* store implementation */ }),
            { name: 'SolarSystemStore' }
          )
        )
        ```

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: Initial state should match initialState object
    *   Test case 2: setSelectedBody('earth') should update selectedBody to 'earth'
    *   Test case 3: setSelectedBody(null) should clear selection
    *   Test case 4: togglePause should flip isPaused from false to true and back
    *   Test case 5: setPaused(true) should set isPaused to true
    *   Test case 6: setTimeScale(500) should set timeScale to 500
    *   Test case 7: setTimeScale(-5) should clamp to minimum 0.1
    *   Test case 8: setTimeScale(5000) should clamp to maximum 1000
    *   Test case 9: toggleShowOrbits should flip showOrbits state
    *   Test case 10: toggleShowLabels should flip showLabels state
    *   Test case 11: setCameraState({ fov: 60 }) should update only fov, keeping other camera properties
    *   Test case 12: resetCamera should restore cameraState to initial values
    *   Test case 13: Multiple subscribers should receive updates when state changes

*   **7.2. Isolated Tests:**
    *   Not applicable

*   **7.3. Integration Tests:**
    *   Not applicable - component integration tests will verify store usage
