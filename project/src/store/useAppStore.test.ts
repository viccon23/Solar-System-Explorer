/**
 * Tests for Zustand application store
 * Verifies state management and actions work correctly
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { useAppStore } from './useAppStore';

describe('useAppStore', () => {
  // Reset store to initial state before each test
  beforeEach(() => {
    useAppStore.setState({
      selectedBody: null,
      isPaused: false,
      timeScale: 365,
      showOrbits: true,
      showLabels: true,
      cameraState: {
        position: [100, 50, 100],
        target: [0, 0, 0],
        fov: 50,
      },
    });
  });

  describe('Initial state', () => {
    it('should have correct default values', () => {
      const state = useAppStore.getState();
      expect(state.selectedBody).toBeNull();
      expect(state.isPaused).toBe(false);
      expect(state.timeScale).toBe(365);
      expect(state.showOrbits).toBe(true);
      expect(state.showLabels).toBe(true);
    });

    it('should have default camera state', () => {
      const state = useAppStore.getState();
      expect(state.cameraState).toEqual({
        position: [100, 50, 100],
        target: [0, 0, 0],
        fov: 50,
      });
    });
  });

  describe('setSelectedBody', () => {
    it('should set selected body', () => {
      useAppStore.getState().setSelectedBody('earth');
      expect(useAppStore.getState().selectedBody).toBe('earth');
    });

    it('should clear selected body with null', () => {
      useAppStore.getState().setSelectedBody('mars');
      useAppStore.getState().setSelectedBody(null);
      expect(useAppStore.getState().selectedBody).toBeNull();
    });

    it('should update to different body', () => {
      useAppStore.getState().setSelectedBody('mercury');
      expect(useAppStore.getState().selectedBody).toBe('mercury');
      useAppStore.getState().setSelectedBody('venus');
      expect(useAppStore.getState().selectedBody).toBe('venus');
    });
  });

  describe('Pause controls', () => {
    it('should toggle pause state', () => {
      const initialPause = useAppStore.getState().isPaused;
      useAppStore.getState().togglePause();
      expect(useAppStore.getState().isPaused).toBe(!initialPause);
    });

    it('should toggle pause multiple times', () => {
      useAppStore.getState().togglePause(); // false -> true
      expect(useAppStore.getState().isPaused).toBe(true);
      useAppStore.getState().togglePause(); // true -> false
      expect(useAppStore.getState().isPaused).toBe(false);
      useAppStore.getState().togglePause(); // false -> true
      expect(useAppStore.getState().isPaused).toBe(true);
    });

    it('should set pause to true', () => {
      useAppStore.getState().setPaused(true);
      expect(useAppStore.getState().isPaused).toBe(true);
    });

    it('should set pause to false', () => {
      useAppStore.getState().setPaused(true);
      useAppStore.getState().setPaused(false);
      expect(useAppStore.getState().isPaused).toBe(false);
    });
  });

  describe('Time scale controls', () => {
    it('should set time scale', () => {
      useAppStore.getState().setTimeScale(100);
      expect(useAppStore.getState().timeScale).toBe(100);
    });

    it('should clamp time scale to minimum 0.1', () => {
      useAppStore.getState().setTimeScale(0.05);
      expect(useAppStore.getState().timeScale).toBe(0.1);
    });

    it('should clamp time scale to maximum 1000', () => {
      useAppStore.getState().setTimeScale(1500);
      expect(useAppStore.getState().timeScale).toBe(1000);
    });

    it('should allow time scale at boundaries', () => {
      useAppStore.getState().setTimeScale(0.1);
      expect(useAppStore.getState().timeScale).toBe(0.1);
      useAppStore.getState().setTimeScale(1000);
      expect(useAppStore.getState().timeScale).toBe(1000);
    });

    it('should accept valid time scales', () => {
      const validScales = [1, 10, 100, 365, 500];
      validScales.forEach(scale => {
        useAppStore.getState().setTimeScale(scale);
        expect(useAppStore.getState().timeScale).toBe(scale);
      });
    });

    it('should clamp negative values to minimum', () => {
      useAppStore.getState().setTimeScale(-5);
      expect(useAppStore.getState().timeScale).toBe(0.1);
    });
  });

  describe('Show orbits controls', () => {
    it('should toggle show orbits', () => {
      const initial = useAppStore.getState().showOrbits;
      useAppStore.getState().toggleShowOrbits();
      expect(useAppStore.getState().showOrbits).toBe(!initial);
    });

    it('should set show orbits to true', () => {
      useAppStore.getState().setShowOrbits(false);
      useAppStore.getState().setShowOrbits(true);
      expect(useAppStore.getState().showOrbits).toBe(true);
    });

    it('should set show orbits to false', () => {
      useAppStore.getState().setShowOrbits(false);
      expect(useAppStore.getState().showOrbits).toBe(false);
    });
  });

  describe('Show labels controls', () => {
    it('should toggle show labels', () => {
      const initial = useAppStore.getState().showLabels;
      useAppStore.getState().toggleShowLabels();
      expect(useAppStore.getState().showLabels).toBe(!initial);
    });

    it('should set show labels to true', () => {
      useAppStore.getState().setShowLabels(false);
      useAppStore.getState().setShowLabels(true);
      expect(useAppStore.getState().showLabels).toBe(true);
    });

    it('should set show labels to false', () => {
      useAppStore.getState().setShowLabels(false);
      expect(useAppStore.getState().showLabels).toBe(false);
    });
  });

  describe('Camera controls', () => {
    it('should update camera position', () => {
      useAppStore.getState().setCameraState({
        position: [200, 100, 200],
      });
      expect(useAppStore.getState().cameraState.position).toEqual([200, 100, 200]);
    });

    it('should update camera target', () => {
      useAppStore.getState().setCameraState({
        target: [50, 0, 50],
      });
      expect(useAppStore.getState().cameraState.target).toEqual([50, 0, 50]);
    });

    it('should update camera fov', () => {
      useAppStore.getState().setCameraState({
        fov: 75,
      });
      expect(useAppStore.getState().cameraState.fov).toBe(75);
    });

    it('should update partial camera state', () => {
      const originalState = useAppStore.getState().cameraState;
      useAppStore.getState().setCameraState({
        fov: 60,
      });
      const newState = useAppStore.getState().cameraState;
      expect(newState.position).toEqual(originalState.position);
      expect(newState.target).toEqual(originalState.target);
      expect(newState.fov).toBe(60);
    });

    it('should reset camera to initial state', () => {
      // Modify camera state
      useAppStore.getState().setCameraState({
        position: [500, 500, 500],
        target: [100, 100, 100],
        fov: 90,
      });
      
      // Reset
      useAppStore.getState().resetCamera();
      
      const state = useAppStore.getState().cameraState;
      expect(state.position).toEqual([100, 50, 100]);
      expect(state.target).toEqual([0, 0, 0]);
      expect(state.fov).toBe(50);
    });
  });

  describe('Multiple state updates', () => {
    it('should handle multiple simultaneous state changes', () => {
      useAppStore.setState({
        isPaused: true,
        timeScale: 500,
        showOrbits: false,
        selectedBody: 'jupiter',
      });
      
      const state = useAppStore.getState();
      expect(state.isPaused).toBe(true);
      expect(state.timeScale).toBe(500);
      expect(state.showOrbits).toBe(false);
      expect(state.selectedBody).toBe('jupiter');
    });

    it('should maintain independent state properties', () => {
      useAppStore.getState().togglePause();
      useAppStore.getState().setTimeScale(50);
      useAppStore.getState().setSelectedBody('earth');
      
      const state = useAppStore.getState();
      expect(state.isPaused).toBe(true);
      expect(state.timeScale).toBe(50);
      expect(state.selectedBody).toBe('earth');
      expect(state.showOrbits).toBe(true); // unchanged
      expect(state.showLabels).toBe(true); // unchanged
    });
  });

  describe('State persistence', () => {
    it('should maintain state across multiple reads', () => {
      useAppStore.getState().setTimeScale(250);
      
      const state1 = useAppStore.getState();
      const state2 = useAppStore.getState();
      
      expect(state1.timeScale).toBe(250);
      expect(state2.timeScale).toBe(250);
    });

    it('should reflect latest changes', () => {
      useAppStore.getState().setShowOrbits(false);
      expect(useAppStore.getState().showOrbits).toBe(false);
      
      useAppStore.getState().setShowOrbits(true);
      expect(useAppStore.getState().showOrbits).toBe(true);
    });
  });
});
