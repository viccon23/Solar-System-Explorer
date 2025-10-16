/**
 * FlyControls - Custom camera controller with WASD movement
 * Allows free-flying through the solar system while maintaining mouse look
 */

import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface FlyControlsProps {
  moveSpeed?: number;
  lookSpeed?: number;
  bounds?: number; // Maximum distance from origin
}

export const FlyControls: React.FC<FlyControlsProps> = ({
  moveSpeed = 100, // Increased from 50 for faster base movement
  lookSpeed = 0.002,
  bounds = 500,
}) => {
  const { camera, gl } = useThree();
  const keysPressed = useRef<Set<string>>(new Set());
  const mouseDown = useRef(false);
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  
  useEffect(() => {
    const domElement = gl.domElement;
    
    // Keyboard event handlers
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current.add(e.code.toLowerCase());
    };
    
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.code.toLowerCase());
    };
    
    // Mouse event handlers
    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 0) { // Left mouse button
        mouseDown.current = true;
        domElement.requestPointerLock();
      }
    };
    
    const handleMouseUp = () => {
      mouseDown.current = false;
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement === domElement) {
        const movementX = e.movementX || 0;
        const movementY = e.movementY || 0;
        
        euler.current.setFromQuaternion(camera.quaternion);
        euler.current.y -= movementX * lookSpeed;
        euler.current.x -= movementY * lookSpeed;
        
        // Limit pitch to prevent flipping
        euler.current.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, euler.current.x));
        
        camera.quaternion.setFromEuler(euler.current);
      }
    };
    
    // Exit pointer lock on Escape
    const handlePointerLockChange = () => {
      if (document.pointerLockElement !== domElement) {
        mouseDown.current = false;
      }
    };
    
    // Add event listeners
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    domElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    domElement.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('pointerlockchange', handlePointerLockChange);
    
    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      domElement.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      domElement.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
      
      if (document.pointerLockElement === domElement) {
        document.exitPointerLock();
      }
    };
  }, [camera, gl, lookSpeed]);
  
  // Update camera position each frame based on key presses
  useFrame((_state, delta) => {
    const velocity = new THREE.Vector3();
    const forward = new THREE.Vector3();
    const right = new THREE.Vector3();
    
    // Get camera direction vectors
    camera.getWorldDirection(forward);
    right.crossVectors(camera.up, forward).normalize();
    
    // WASD movement
    if (keysPressed.current.has('keyw')) {
      velocity.add(forward);
    }
    if (keysPressed.current.has('keys')) {
      velocity.sub(forward);
    }
    if (keysPressed.current.has('keya')) {
      velocity.add(right);
    }
    if (keysPressed.current.has('keyd')) {
      velocity.sub(right);
    }
    
    // Up/Down with Space/Ctrl
    if (keysPressed.current.has('space')) {
      velocity.y += 1; // Up
    }
    if (keysPressed.current.has('controlleft') || keysPressed.current.has('controlright')) {
      velocity.y -= 1; // Down
    }
    
    // Check for sprint modifier (Shift for 3x speed boost)
    const isSprinting = keysPressed.current.has('shiftleft') || keysPressed.current.has('shiftright');
    const speedMultiplier = isSprinting ? 3 : 1;
    
    // Apply movement
    if (velocity.length() > 0) {
      velocity.normalize().multiplyScalar(moveSpeed * speedMultiplier * delta);
      camera.position.add(velocity);
      
      // Apply bounds to keep camera from going too far
      const distanceFromOrigin = camera.position.length();
      if (distanceFromOrigin > bounds) {
        camera.position.normalize().multiplyScalar(bounds);
      }
    }
  });
  
  return null;
};
