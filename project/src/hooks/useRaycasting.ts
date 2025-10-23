/**
 * useRaycasting - Custom hook for Three.js raycasting to detect clicks on 3D objects
 * Used for selecting celestial bodies (planets, moons, asteroids, Sun) in the 3D scene
 */

import { useThree } from '@react-three/fiber';
import { useCallback, useMemo } from 'react';
import * as THREE from 'three';

/**
 * Hook for raycasting click detection in 3D scene
 * @param onObjectClick - Callback function with celestial body ID (or null if empty space clicked)
 * @returns Object containing handleClick function to attach to canvas
 */
export function useRaycasting(onObjectClick: (id: string | null) => void) {
  const { camera, scene, gl } = useThree();
  
  // Create raycaster and mouse vector once (memoized for performance)
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const mouse = useMemo(() => new THREE.Vector2(), []);
  
  /**
   * Handle click event on canvas
   * Converts screen coordinates to 3D world coordinates and finds intersected objects
   */
  const handleClick = useCallback((event: MouseEvent) => {
    // Only respond to left-clicks (button 0), ignore right-clicks (button 2)
    if (event.button !== 0) {
      return;
    }
    
    // Get canvas bounding rect for coordinate conversion
    const rect = gl.domElement.getBoundingClientRect();
    
    // Convert screen coordinates to normalized device coordinates (NDC: -1 to +1)
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    
    // Update raycaster with current camera and mouse position
    raycaster.setFromCamera(mouse, camera);
    
    // Find all intersected objects (recursive = true to check nested meshes)
    const intersects = raycaster.intersectObjects(scene.children, true);
    
    // Find first object with celestialId in userData (traverse up parent hierarchy)
    for (const intersect of intersects) {
      let object: THREE.Object3D | null = intersect.object;
      
      // Traverse up the parent hierarchy to find celestialId
      while (object) {
        if (object.userData?.celestialId) {
          // Found a clickable celestial body
          onObjectClick(object.userData.celestialId as string);
          return;
        }
        object = object.parent;
      }
    }
    
    // No celestial body clicked - user clicked empty space
    onObjectClick(null);
  }, [camera, scene, gl, raycaster, mouse, onObjectClick]);
  
  return { handleClick };
}
