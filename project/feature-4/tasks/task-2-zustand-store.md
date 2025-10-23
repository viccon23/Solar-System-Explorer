# Task 2: Extend Zustand Store with Selection and Camera State

## 1. Description

Extend the existing Zustand store to manage celestial body selection state and camera animation state. This will coordinate the interaction between raycasting (user clicks), camera animation, and info panel display.

## 2. Parent Feature

- [Feature-4 PRD](../PRD.md)
- [Task Plan](../TASK_PLAN.md)

## 3. Acceptance Criteria

- **AC-1:** Add `selectedBodyId: string | null` to store state
- **AC-2:** Add `cameraState: CameraState` enum to track camera animation status
- **AC-3:** Add `cameraTarget: THREE.Vector3 | null` for camera animation target position
- **AC-4:** Implement `selectBody(id: string)` action that sets selection and initiates camera animation
- **AC-5:** Implement `deselectBody()` action that clears selection and releases camera
- **AC-6:** Implement `setCameraState(state: CameraState)` action
- **AC-7:** Add selectors: `useSelectedBodyId()`, `useCameraState()`, `useCameraTarget()`
- **AC-8:** Existing store functionality remains unaffected (backward compatible)
- **AC-9:** All unit tests pass (existing + new tests for selection state)

## 4. Files to be Modified/Created

### Modified Files
- `src/store/useAppStore.ts` - Add new state fields and actions

### New Files
- `src/types/index.ts` - Add `CameraState` enum (if not already exists)

### Files to Reference (read-only)
- `src/store/useAppStore.test.ts` - Add tests for new functionality

## 5. Dependencies

- Task 1 (Data structure) - Reference for ID validation (optional)

## 6. Low-Level Steps (Ordered, information-dense)

### Step 1: Define CameraState enum
- File: `src/types/index.ts`
- Add enum:
  ```typescript
  export enum CameraState {
    FREE = 'free',         // User has free camera control
    FLYING = 'flying',     // Camera is animating to target
    LOCKED = 'locked',     // Camera is locked on selected object
    RELEASING = 'releasing' // Camera is returning to free control (optional)
  }
  ```

### Step 2: Extend AppState interface
- File: `src/store/useAppStore.ts`
- Add to existing `AppState` interface:
  ```typescript
  interface AppState {
    // ... existing fields ...
    
    // Feature-4: Interactive selection and camera
    selectedBodyId: string | null;
    cameraState: CameraState;
    cameraTarget: { x: number; y: number; z: number } | null; // Store as plain object (JSON-serializable)
  }
  ```

### Step 3: Initialize new state fields
- In `create<AppState>()` initial state:
  ```typescript
  {
    // ... existing state ...
    selectedBodyId: null,
    cameraState: CameraState.FREE,
    cameraTarget: null,
  }
  ```

### Step 4: Implement selectBody action
- Algorithm:
  ```typescript
  selectBody: (id: string) => {
    set((state) => ({
      selectedBodyId: id,
      cameraState: CameraState.FLYING, // Initiate camera animation
      // cameraTarget will be set by camera animation hook
    }));
  }
  ```

### Step 5: Implement deselectBody action
- Algorithm:
  ```typescript
  deselectBody: () => {
    set((state) => ({
      selectedBodyId: null,
      cameraState: CameraState.FREE, // Release camera control
      cameraTarget: null,
    }));
  }
  ```

### Step 6: Implement setCameraState action
- Algorithm:
  ```typescript
  setCameraState: (cameraState: CameraState) => {
    set({ cameraState });
  }
  ```

### Step 7: Implement setCameraTarget action
- Algorithm:
  ```typescript
  setCameraTarget: (target: { x: number; y: number; z: number } | null) => {
    set({ cameraTarget: target });
  }
  ```

### Step 8: Create selector hooks
- Export hooks for convenience:
  ```typescript
  export const useSelectedBodyId = () => useAppStore((state) => state.selectedBodyId);
  export const useCameraState = () => useAppStore((state) => state.cameraState);
  export const useCameraTarget = () => useAppStore((state) => state.cameraTarget);
  export const useSelectBody = () => useAppStore((state) => state.selectBody);
  export const useDeselectBody = () => useAppStore((state) => state.deselectBody);
  export const useSetCameraState = () => useAppStore((state) => state.setCameraState);
  ```

## 7. Test Plan

### 7.1. Unit Tests

- **Test case 1:** Initial state is correct
  ```typescript
  it('should initialize selection state to null', () => {
    const state = useAppStore.getState();
    expect(state.selectedBodyId).toBeNull();
    expect(state.cameraState).toBe(CameraState.FREE);
    expect(state.cameraTarget).toBeNull();
  });
  ```

- **Test case 2:** selectBody sets state correctly
  ```typescript
  it('should select a body and set camera to FLYING', () => {
    const { selectBody } = useAppStore.getState();
    selectBody('earth');
    
    const state = useAppStore.getState();
    expect(state.selectedBodyId).toBe('earth');
    expect(state.cameraState).toBe(CameraState.FLYING);
  });
  ```

- **Test case 3:** deselectBody clears state
  ```typescript
  it('should deselect body and reset camera state', () => {
    const { selectBody, deselectBody } = useAppStore.getState();
    
    selectBody('mars');
    deselectBody();
    
    const state = useAppStore.getState();
    expect(state.selectedBodyId).toBeNull();
    expect(state.cameraState).toBe(CameraState.FREE);
    expect(state.cameraTarget).toBeNull();
  });
  ```

- **Test case 4:** setCameraState updates state
  ```typescript
  it('should update camera state', () => {
    const { setCameraState } = useAppStore.getState();
    
    setCameraState(CameraState.LOCKED);
    expect(useAppStore.getState().cameraState).toBe(CameraState.LOCKED);
    
    setCameraState(CameraState.FREE);
    expect(useAppStore.getState().cameraState).toBe(CameraState.FREE);
  });
  ```

- **Test case 5:** Selecting different body while one is selected
  ```typescript
  it('should switch selection to new body', () => {
    const { selectBody } = useAppStore.getState();
    
    selectBody('earth');
    expect(useAppStore.getState().selectedBodyId).toBe('earth');
    
    selectBody('jupiter');
    expect(useAppStore.getState().selectedBodyId).toBe('jupiter');
    expect(useAppStore.getState().cameraState).toBe(CameraState.FLYING);
  });
  ```

- **Test case 6:** Existing store functionality unchanged
  ```typescript
  it('should not affect existing store functionality', () => {
    const { setIsPaused, setTimeScale, toggleOrbits } = useAppStore.getState();
    
    setIsPaused(true);
    expect(useAppStore.getState().isPaused).toBe(true);
    
    setTimeScale(2.0);
    expect(useAppStore.getState().timeScale).toBe(2.0);
    
    toggleOrbits();
    // Verify existing tests still pass
  });
  ```

### 7.2. Integration Tests (Manual)
- Verify selectors return correct values when state changes
- Test that multiple components can subscribe to same selector
- Ensure state changes trigger re-renders in consuming components

### 7.3. Edge Cases
- Selecting same body twice (should work, not throw error)
- Deselecting when nothing is selected (should be no-op)
- Rapid select/deselect calls (should handle gracefully)

## 8. Estimated Time

**Time:** 30-45 minutes
- Add enum and types: 5 minutes
- Extend state and actions: 15 minutes
- Create selectors: 10 minutes
- Write unit tests: 15 minutes

## 9. Notes

- Store camera target as plain object `{x, y, z}` not THREE.Vector3 (Zustand prefers serializable state)
- Consider adding `lastSelectedBodyId` if you want to remember previous selection (optional)
- Camera animation hook will read `cameraState` and respond to changes
- Info panel will read `selectedBodyId` and `cameraState` to coordinate display timing
