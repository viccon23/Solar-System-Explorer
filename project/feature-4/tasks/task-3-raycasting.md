# Task 3: Raycasting Click Detection System

## 1. Description

Implement Three.js raycasting to detect when users click on celestial bodies in the 3D scene. This enables selection of planets, moons, asteroids, and the Sun by clicking on their rendered meshes.

## 2. Parent Feature

- [Feature-4 PRD](../PRD.md)
- [Task Plan](../TASK_PLAN.md)

## 3. Acceptance Criteria

- **AC-1:** Create `useRaycasting.ts` custom hook in `src/hooks/` directory
- **AC-2:** Raycasting detects clicks on all 29 celestial objects (planets, moons, asteroids, Sun)
- **AC-3:** Clicking on an object triggers `selectBody(id)` action in Zustand store
- **AC-4:** Clicking on empty space triggers `deselectBody()` action
- **AC-5:** All celestial meshes have `userData.celestialId` property set
- **AC-6:** Raycasting only occurs on user click (not every frame)
- **AC-7:** Click detection works at all camera distances and angles
- **AC-8:** Procedural asteroids (10,000+) are NOT clickable (performance)
- **AC-9:** Zero console errors or warnings
- **AC-10:** Click detection responds within 50ms (perceived as instant)

## 4. Files to be Modified/Created

### New Files
- `src/hooks/useRaycasting.ts` - Custom hook for raycasting logic

### Modified Files
- `src/features/SolarSystemScene.tsx` - Integrate raycasting hook
- `src/features/Planet.tsx` - Add `userData.celestialId`
- `src/features/Moon.tsx` - Add `userData.celestialId`
- `src/features/NamedAsteroid.tsx` - Add `userData.celestialId`
- `src/features/Sun.tsx` - Add `userData.celestialId`

### Files to Reference (read-only)
- `src/store/useAppStore.ts` - Use `selectBody()` and `deselectBody()`
- `src/data/celestialBodyInfo.ts` - Validate IDs exist

## 5. Dependencies

- Task 2 (Zustand store) - Requires `selectBody()` and `deselectBody()` actions

## 6. Low-Level Steps (Ordered, information-dense)

### Step 1: Create useRaycasting hook
- File: `src/hooks/useRaycasting.ts`
- Algorithm:
  ```typescript
  import { useThree } from '@react-three/fiber';
  import { useCallback, useMemo } from 'react';
  import * as THREE from 'three';
  
  export function useRaycasting(onObjectClick: (id: string | null) => void) {
    const { camera, scene, gl } = useThree();
    
    // Create raycaster and mouse vector (memoized, created once)
    const raycaster = useMemo(() => new THREE.Raycaster(), []);
    const mouse = useMemo(() => new THREE.Vector2(), []);
    
    const handleClick = useCallback((event: MouseEvent) => {
      // 1. Get canvas bounds
      const rect = gl.domElement.getBoundingClientRect();
      
      // 2. Convert screen coordinates to NDC (-1 to +1)
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      
      // 3. Update raycaster with camera and mouse position
      raycaster.setFromCamera(mouse, camera);
      
      // 4. Find intersections (recursive = true for nested objects)
      const intersects = raycaster.intersectObjects(scene.children, true);
      
      // 5. Find first object with celestialId in userData
      for (const intersect of intersects) {
        let object = intersect.object;
        
        // Traverse up parent hierarchy to find celestialId
        while (object) {
          if (object.userData.celestialId) {
            onObjectClick(object.userData.celestialId);
            return; // Found it, exit
          }
          object = object.parent as THREE.Object3D;
        }
      }
      
      // 6. No object clicked, deselect
      onObjectClick(null);
    }, [camera, scene, gl, raycaster, mouse, onObjectClick]);
    
    return { handleClick };
  }
  ```

### Step 2: Integrate hook in SolarSystemScene
- File: `src/features/SolarSystemScene.tsx`
- Algorithm:
  ```typescript
  import { useRaycasting } from '../hooks/useRaycasting';
  import { useSelectBody, useDeselectBody } from '../store/useAppStore';
  
  export function SolarSystemScene() {
    const selectBody = useSelectBody();
    const deselectBody = useDeselectBody();
    
    // Raycasting callback
    const handleObjectClick = useCallback((id: string | null) => {
      if (id) {
        selectBody(id);
      } else {
        deselectBody();
      }
    }, [selectBody, deselectBody]);
    
    const { handleClick } = useRaycasting(handleObjectClick);
    
    // Attach click listener to canvas
    useEffect(() => {
      const canvas = gl.domElement;
      canvas.addEventListener('click', handleClick);
      return () => canvas.removeEventListener('click', handleClick);
    }, [gl, handleClick]);
    
    // ... rest of scene
  }
  ```

### Step 3: Add userData to Planet component
- File: `src/features/Planet.tsx`
- Find the main mesh element, add `userData` prop:
  ```tsx
  <mesh
    ref={meshRef}
    userData={{ celestialId: planet.id }}
    castShadow
    receiveShadow
  >
    <sphereGeometry args={[scaledRadius, 32, 32]} />
    <meshStandardMaterial color={planet.color} />
  </mesh>
  ```

### Step 4: Add userData to Moon component
- File: `src/features/Moon.tsx`
- Same pattern as Planet:
  ```tsx
  <mesh
    ref={meshRef}
    userData={{ celestialId: moon.id }}
    castShadow
    receiveShadow
  >
    {/* ... geometry and material */}
  </mesh>
  ```

### Step 5: Add userData to NamedAsteroid component
- File: `src/features/NamedAsteroid.tsx`
- Same pattern:
  ```tsx
  <mesh
    ref={meshRef}
    userData={{ celestialId: asteroid.id }}
    castShadow
  >
    {/* ... geometry and material */}
  </mesh>
  ```

### Step 6: Add userData to Sun component
- File: `src/features/Sun.tsx`
- Same pattern:
  ```tsx
  <mesh userData={{ celestialId: 'sun' }}>
    {/* ... geometry and material */}
  </mesh>
  ```

### Step 7: Verify AsteroidBelt is NOT clickable
- File: `src/features/AsteroidBelt.tsx`
- Confirm `instancedMesh` does NOT have `userData.celestialId`
- Procedural asteroids should not be individually clickable (performance)

## 7. Test Plan

### 7.1. Manual Testing (Primary)

- **Test case 1: Click on planet**
  - Action: Click on Earth
  - Expected: Console log shows `selectBody('earth')` called
  - Verify: Store state `selectedBodyId` is 'earth'

- **Test case 2: Click on moon**
  - Action: Click on Europa
  - Expected: `selectBody('europa')` called
  - Verify: Store state updates correctly

- **Test case 3: Click on named asteroid**
  - Action: Click on Ceres
  - Expected: `selectBody('ceres')` called

- **Test case 4: Click on Sun**
  - Action: Click on Sun
  - Expected: `selectBody('sun')` called

- **Test case 5: Click on empty space**
  - Action: Click on black space (no object)
  - Expected: `deselectBody()` called
  - Verify: `selectedBodyId` becomes null

- **Test case 6: Click on procedural asteroid**
  - Action: Click on gray asteroid in belt
  - Expected: `deselectBody()` called (not selectable)

- **Test case 7: Rapid clicking**
  - Action: Click Earth, then Mars, then Jupiter rapidly
  - Expected: Selection switches correctly each time
  - Verify: No errors, smooth transitions

- **Test case 8: Click from different camera angles**
  - Action: Move camera to various positions, click same object
  - Expected: Detection works from all angles

- **Test case 9: Click from far distance**
  - Action: Zoom out, click on small object (moon)
  - Expected: Detection still works accurately

### 7.2. Performance Testing

- **Test case 10: Click response time**
  - Use browser DevTools Performance tab
  - Click on various objects
  - Verify: Response time < 50ms

- **Test case 11: No frame drops**
  - Monitor FPS while clicking
  - Expected: Maintains 60 FPS, no drops

### 7.3. Edge Cases

- **Test case 12: Click during camera animation**
  - If implemented: Verify clicks are ignored or queued during camera flight

- **Test case 13: Click on overlapping objects**
  - Position camera so moon overlaps planet
  - Expected: Closest object is selected (moon)

### 7.4. Integration Testing

- **Test case 14: Verify all 29 objects are clickable**
  - Systematically click each object:
    - Sun (1)
    - Planets (8): Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune
    - Moons (14): Luna, Phobos, Deimos, Io, Europa, Ganymede, Callisto, Titan, Enceladus, Mimas, Titania, Oberon, Miranda, Triton
    - Asteroids (5): Ceres, Vesta, Pallas, Hygiea, Eros
  - Expected: All 29 objects selectable

## 8. Estimated Time

**Time:** 1-2 hours
- Create useRaycasting hook: 30 minutes
- Add userData to all components: 30 minutes
- Integration in SolarSystemScene: 20 minutes
- Testing all 29 objects: 30-40 minutes

## 9. Notes

- **Raycasting performance:** Only fires on click, not every frame (efficient)
- **Nested meshes:** Traverse up parent hierarchy to find `celestialId`
- **Procedural asteroids:** Intentionally not clickable (10,000+ objects would slow raycasting)
- **Click-outside behavior:** Clicking empty space deselects (required by PRD)
- **Future enhancement:** Could add hover effects, but out of scope for this task
