/**
 * useCameraAnimation - Handles smooth camera fly-to animation when object is selected
 * Animates camera from current position to optimal viewing position for selected object
 */

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { 
  useSelectedBody, 
  useCameraAnimationState, 
  useAppStore 
} from '../store/useAppStore';
import { ALL_PLANETS, ALL_MOONS, NAMED_ASTEROIDS, SUN } from '../data/celestialData';
import { CameraAnimationState } from '../types';
import { SCALE_SIZE_FACTOR } from '../utils/constants';

/**
 * Get the actual mesh position from the scene by finding userData.celestialId
 */
function getMeshPosition(scene: THREE.Scene, bodyId: string): THREE.Vector3 | null {
  let foundPosition: THREE.Vector3 | null = null;
  
  scene.traverse((object) => {
    if (object.userData?.celestialId === bodyId && !foundPosition) {
      foundPosition = object.position.clone();
    }
  });
  
  return foundPosition;
}

/**
 * Easing function for smooth animation (ease-in-out cubic)
 */
function easeInOutCubic(t: number): number {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Calculate optimal viewing distance based on object type and size
 * Returns distance in scene units (already scaled)
 */
function getOptimalViewingDistance(bodyId: string, scaledRadius: number): number {
  if (bodyId === 'sun') return scaledRadius * 8;
  
  const body = [...ALL_PLANETS, ...ALL_MOONS, ...NAMED_ASTEROIDS].find(b => b.id === bodyId);
  
  if (!body) return scaledRadius * 5;
  
  // Different distances based on type with minimum distance for small objects
  if (body.type === 'planet') {
    return Math.max(scaledRadius * 5, 2); // Nice close view of planet
  }
  if (body.type === 'dwarf-planet') {
    return Math.max(scaledRadius * 12, 3); // More distance for small dwarf planets
  }
  if (body.type === 'moon') {
    return Math.max(scaledRadius * 6, 1.5); // Closer view of moon
  }
  if (body.type === 'asteroid') {
    return Math.max(scaledRadius * 20, 8); // Much more distance for tiny asteroids
  }
  
  return scaledRadius * 5;
}

/**
 * Hook for animating camera to selected celestial body
 */
export function useCameraAnimation() {
  const { camera, scene } = useThree();
  const selectedBodyId = useSelectedBody();
  const cameraAnimationState = useCameraAnimationState();
  const setCameraAnimationState = useAppStore(state => state.setCameraAnimationState);
  const setCameraTarget = useAppStore(state => state.setCameraTarget);
  
  // Animation state
  const animationProgress = useRef(0);
  const animationDuration = useRef(2.0); // 2 seconds
  const startPosition = useRef(new THREE.Vector3());
  const targetPosition = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());
  
  // Initialize animation when object is selected
  useEffect(() => {
    if (cameraAnimationState !== CameraAnimationState.FLYING || !selectedBodyId) {
      return;
    }
    
    // Find the selected body data to get radius
    const body = selectedBodyId === 'sun' 
      ? SUN 
      : [...ALL_PLANETS, ...ALL_MOONS, ...NAMED_ASTEROIDS].find(b => b.id === selectedBodyId);
    
    if (!body) {
      console.warn(`Body not found: ${selectedBodyId}`);
      return;
    }
    
    // Get the ACTUAL current position from the scene mesh
    const objectPosition = getMeshPosition(scene, selectedBodyId);
    
    if (!objectPosition) {
      console.warn(`Mesh not found in scene for: ${selectedBodyId}`);
      return;
    }
    
    // Calculate scaled radius for the object (matching how it's rendered)
    const scaledRadius = body.radius * SCALE_SIZE_FACTOR;
    
    // Calculate optimal viewing distance in scene units
    const viewingDistance = getOptimalViewingDistance(selectedBodyId, scaledRadius);
    
    // Simple camera offset: position camera at viewing distance
    // Using 45-degree angle above and to the side for nice 3/4 view
    const angle = Math.PI / 4; // 45 degrees
    const cameraOffset = new THREE.Vector3(
      Math.cos(angle) * viewingDistance,
      viewingDistance * 0.4, // Slightly above
      Math.sin(angle) * viewingDistance
    );
    
    const targetCameraPos = objectPosition.clone().add(cameraOffset);
    
    // Store animation parameters
    startPosition.current.copy(camera.position);
    targetPosition.current.copy(targetCameraPos);
    targetLookAt.current.copy(objectPosition);
    
    // Calculate duration based on distance (min 0.8s, max 2.5s)
    const distance = startPosition.current.distanceTo(targetPosition.current);
    animationDuration.current = Math.min(2.5, Math.max(0.8, distance / 200));
    
    // Reset animation progress
    animationProgress.current = 0;
    
    // Store target for camera follow later
    setCameraTarget(objectPosition);
    
    console.log(`🎬 Camera flying to ${selectedBodyId}`);
    console.log(`   Object position: (${objectPosition.x.toFixed(1)}, ${objectPosition.y.toFixed(1)}, ${objectPosition.z.toFixed(1)})`);
    console.log(`   Camera target: (${targetCameraPos.x.toFixed(1)}, ${targetCameraPos.y.toFixed(1)}, ${targetCameraPos.z.toFixed(1)})`);
    console.log(`   Viewing distance: ${viewingDistance.toFixed(2)} units, Duration: ${animationDuration.current.toFixed(2)}s`);
    
  }, [cameraAnimationState, selectedBodyId, camera, scene, setCameraTarget]);
  
  // Animation loop
  useFrame((_state, delta) => {
    if (cameraAnimationState !== CameraAnimationState.FLYING || !selectedBodyId) {
      return;
    }
    
    // Update animation progress
    animationProgress.current += delta / animationDuration.current;
    
    if (animationProgress.current >= 1.0) {
      // Animation complete - snap to final position and lock
      camera.position.copy(targetPosition.current);
      camera.lookAt(targetLookAt.current);
      setCameraAnimationState(CameraAnimationState.LOCKED);
      console.log(`✅ Camera animation complete, now LOCKED on ${selectedBodyId}`);
      return;
    }
    
    // IMPORTANT: Continuously update target position by reading mesh position from scene
    const currentObjectPos = getMeshPosition(scene, selectedBodyId);
    if (currentObjectPos) {
      // Find body data for radius calculation
      const body = selectedBodyId === 'sun' 
        ? SUN 
        : [...ALL_PLANETS, ...ALL_MOONS, ...NAMED_ASTEROIDS].find(b => b.id === selectedBodyId);
      
      if (body) {
        // Recalculate camera target position to follow the moving object
        const scaledRadius = body.radius * SCALE_SIZE_FACTOR;
        const viewingDistance = getOptimalViewingDistance(selectedBodyId, scaledRadius);
        const angle = Math.PI / 4;
        const cameraOffset = new THREE.Vector3(
          Math.cos(angle) * viewingDistance,
          viewingDistance * 0.4,
          Math.sin(angle) * viewingDistance
        );
        
        targetPosition.current.copy(currentObjectPos).add(cameraOffset);
        targetLookAt.current.copy(currentObjectPos);
      }
    }
    
    // Smooth easing
    const t = easeInOutCubic(Math.min(animationProgress.current, 1.0));
    
    // Interpolate camera position
    camera.position.lerpVectors(startPosition.current, targetPosition.current, t);
    
    // Look at target
    camera.lookAt(targetLookAt.current);
  });
}
