/**
 * Global application state management using Zustand
 * Manages simulation controls, UI settings, and camera state
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { AppState, CameraState, CameraAnimationState, Vector3 } from '../types';

/**
 * Extended store interface with action methods
 */
interface AppStore extends AppState {
  // Selection actions
  setSelectedBody: (id: string | null) => void;
  
  // Simulation control actions
  togglePause: () => void;
  setPaused: (isPaused: boolean) => void;
  setTimeScale: (scale: number) => void;
  
  // View toggle actions
  toggleShowOrbits: () => void;
  setShowOrbits: (show: boolean) => void;
  toggleShowLabels: () => void;
  setShowLabels: (show: boolean) => void;
  toggleShowAsteroids: () => void;
  setShowAsteroids: (show: boolean) => void;
  setAsteroidDensity: (density: 'sparse' | 'normal' | 'dense') => void;
  
  // Camera actions
  setCameraState: (state: Partial<CameraState>) => void;
  resetCamera: () => void;
  
  // Feature-4: Interactive selection and camera animation actions
  selectBody: (id: string) => void;
  deselectBody: () => void;
  setCameraAnimationState: (state: CameraAnimationState) => void;
  setCameraTarget: (target: Vector3 | null) => void;
}

/**
 * Initial application state
 */
const initialState: AppState = {
  selectedBody: null,
  isPaused: false,
  timeScale: 365, // 1 Earth year per real second (for visibility)
  showOrbits: true,
  showLabels: true,
  showAsteroids: true, // Asteroids visible by default
  asteroidDensity: 'normal', // 2000 asteroids by default
  cameraState: {
    position: [100, 50, 100], // Start with a good overview angle
    target: [0, 0, 0], // Look at the Sun
    fov: 50,
  },
  
  // Feature-4: Interactive selection and camera animation
  cameraAnimationState: 'free' as CameraAnimationState,
  cameraTarget: null,
};

/**
 * Main application store
 */
export const useAppStore = create<AppStore>()(
  devtools(
    (set) => ({
      ...initialState,
      
      // Selection
      setSelectedBody: (id) => set({ selectedBody: id }),
      
      // Simulation controls
      togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
      setPaused: (isPaused) => set({ isPaused }),
      setTimeScale: (scale) => 
        set({ timeScale: Math.max(0.1, Math.min(1000, scale)) }),
      
      // View toggles
      toggleShowOrbits: () => set((state) => ({ showOrbits: !state.showOrbits })),
      setShowOrbits: (show) => set({ showOrbits: show }),
      toggleShowLabels: () => set((state) => ({ showLabels: !state.showLabels })),
      setShowLabels: (show) => set({ showLabels: show }),
      toggleShowAsteroids: () => set((state) => ({ showAsteroids: !state.showAsteroids })),
      setShowAsteroids: (show) => set({ showAsteroids: show }),
      setAsteroidDensity: (density) => set({ asteroidDensity: density }),
      
      // Camera
      setCameraState: (newState) => 
        set((state) => ({
          cameraState: { ...state.cameraState, ...newState },
        })),
      resetCamera: () => set({ cameraState: initialState.cameraState }),
      
      // Feature-4: Interactive selection and camera animation
      selectBody: (id) => set({
        selectedBody: id,
        cameraAnimationState: 'flying' as CameraAnimationState,
      }),
      deselectBody: () => set({
        selectedBody: null,
        cameraAnimationState: 'free' as CameraAnimationState,
        cameraTarget: null,
      }),
      setCameraAnimationState: (cameraAnimationState) => set({ cameraAnimationState }),
      setCameraTarget: (cameraTarget) => set({ cameraTarget }),
    }),
    { name: 'SolarSystemStore' }
  )
);

// === Selector Hooks for Optimized Subscriptions ===

/**
 * Get the currently selected celestial body ID
 */
export const useSelectedBody = () => useAppStore((state) => state.selectedBody);

/**
 * Get whether the simulation is paused
 */
export const useIsPaused = () => useAppStore((state) => state.isPaused);

/**
 * Get the current time scale multiplier
 */
export const useTimeScale = () => useAppStore((state) => state.timeScale);

/**
 * Get whether orbit paths are visible
 */
export const useShowOrbits = () => useAppStore((state) => state.showOrbits);

/**
 * Get whether labels are visible
 */
export const useShowLabels = () => useAppStore((state) => state.showLabels);

/**
 * Get whether asteroids are visible
 */
export const useShowAsteroids = () => useAppStore((state) => state.showAsteroids);

/**
 * Get the current asteroid density setting
 */
export const useAsteroidDensity = () => useAppStore((state) => state.asteroidDensity);

/**
 * Get the current camera state
 */
export const useCameraState = () => useAppStore((state) => state.cameraState);

// === Feature-4: Interactive Selection Selector Hooks ===

/**
 * Get the selectBody action
 */
export const useSelectBody = () => useAppStore((state) => state.selectBody);

/**
 * Get the deselectBody action
 */
export const useDeselectBody = () => useAppStore((state) => state.deselectBody);

/**
 * Get the current camera animation state
 */
export const useCameraAnimationState = () => useAppStore((state) => state.cameraAnimationState);

/**
 * Get the current camera target
 */
export const useCameraTarget = () => useAppStore((state) => state.cameraTarget);
