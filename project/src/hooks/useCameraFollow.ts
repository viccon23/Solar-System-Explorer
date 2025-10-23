import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { 
  useSelectedBody, 
  useCameraAnimationState
} from '../store/useAppStore';
import { CameraAnimationState } from '../types';
import { useRef } from 'react';

/**
 * Get mesh position from scene by finding userData.celestialId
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
 * Hook for making camera follow selected celestial body
 * Camera maintains fixed offset while looking at the moving object
 * Automatically respects simulation pause state by reading mesh positions
 */
export function useCameraFollow() {
  const { camera, scene } = useThree();
  const selectedBodyId = useSelectedBody();
  const cameraAnimationState = useCameraAnimationState();
  
  // Store the offset when camera locks
  const offsetRef = useRef<THREE.Vector3 | null>(null);
  
  useFrame(() => {
    // Only follow when camera is locked on an object
    if (cameraAnimationState !== CameraAnimationState.LOCKED || !selectedBodyId) {
      offsetRef.current = null;
      return;
    }
    
    // Get the ACTUAL mesh position from the scene (respects pause/play automatically)
    const objectPosition = getMeshPosition(scene, selectedBodyId);
    
    if (!objectPosition) {
      return; // Mesh not found or not rendered yet
    }
    
    // Initialize offset on first frame after locking
    if (!offsetRef.current) {
      offsetRef.current = camera.position.clone().sub(objectPosition);
    }
    
    // Update camera position to follow the object
    camera.position.copy(objectPosition).add(offsetRef.current);
    
    // Always look at the object's current position
    camera.lookAt(objectPosition);
  });
}
