# Product Requirements Document: Asteroid Belt

**Status:** 📝 **DRAFT** - Awaiting Review  
**Created:** October 14, 2025  
**Feature:** Feature-3

---

**1. Overview**

*   **1.1. Objective:** Add a visually impressive asteroid belt between Mars and Jupiter, containing thousands of small rocky bodies that orbit the Sun, enhancing the solar system's realism and educational value.
*   **1.2. Background:** Feature-1 established the inner solar system, Feature-2 added gas giants and moons (24 total celestial bodies at 60 FPS). The asteroid belt is a defining feature of our solar system, located between 2.2 and 3.2 AU from the Sun. This feature will add scale and visual depth while teaching users about this fascinating region of space.
*   **1.3. Target Audience:** Students, space enthusiasts, educators, and anyone curious about the structure of the solar system, particularly the transition zone between rocky inner planets and gas giants.
*   **1.4. In Scope:**
    *   Asteroid belt ring between Mars (1.52 AU) and Jupiter (5.20 AU)
        *   Concentrated between 2.2 AU and 3.2 AU (main belt)
        *   Non-uniform distribution (realistic density variations)
    *   **Thousands of asteroids** (target: 2,000-5,000) rendered using **instanced rendering** for performance
    *   Procedurally generated asteroids with:
        *   Varied sizes (based on real distribution: mostly small, few large)
        *   Random orbital parameters (semi-major axis, eccentricity, inclination)
        *   Realistic orbital periods based on distance from Sun
        *   Irregular, rocky appearance (not perfect spheres)
    *   **Famous named asteroids** (5-10) with accurate orbital data:
        *   Ceres (largest, dwarf planet)
        *   Vesta (second largest)
        *   Pallas
        *   Hygiea
        *   Eros (near-Earth asteroid for reference)
    *   Toggleable asteroid belt visibility (UI control)
    *   Asteroid density visualization options (sparse, normal, dense)
    *   Performance optimizations:
        *   Level of Detail (LOD): Reduce detail for distant asteroids
        *   Frustum culling: Only render visible asteroids
        *   Instanced rendering: Render thousands with minimal draw calls
*   **1.5. Out of Scope:**
    *   Individual asteroid textures (all use same rocky material)
    *   Near-Earth asteroids (NEAs) outside the main belt
    *   Trojan asteroids (Jupiter's leading/trailing groups)
    *   Asteroid composition types (C-type, S-type, M-type differentiation)
    *   Collision detection between asteroids
    *   Interactive asteroid selection (too many to click individually, except named ones)
    *   Asteroid rotation on axes (would be too expensive for thousands)

**2. User Stories**

*   **2.1. User Story 1:** As a student, I want to see the asteroid belt between Mars and Jupiter so that I can understand where asteroids are located in the solar system.
*   **2.2. User Story 2:** As a space enthusiast, I want to fly through the asteroid belt so that I can experience the scale and density of this region.
*   **2.3. User Story 3:** As an educator, I want to toggle the asteroid belt visibility so that I can show students the solar system with and without asteroids for comparison.
*   **2.4. User Story 4:** As a user, I want to see famous asteroids like Ceres so that I can learn about significant objects in the belt.
*   **2.5. User Story 5:** As a user with lower-end hardware, I want the asteroid belt to render smoothly so that I can explore without performance issues.

**3. Functional Requirements**

*   **3.1. Asteroid Data Generation:**
    *   Create a procedural generation system for asteroid orbital parameters
    *   Generate 2,000-5,000 asteroids with:
        *   Semi-major axis: 2.2 to 3.2 AU (bell curve distribution, peak at ~2.7 AU)
        *   Eccentricity: 0.0 to 0.3 (mostly low, realistic distribution)
        *   Inclination: 0° to 20° (mostly low, a few high)
        *   Longitude of ascending node: 0° to 360° (random)
        *   Argument of periapsis: 0° to 360° (random)
        *   Mean anomaly: 0° to 360° (random, for initial positioning)
        *   Size distribution: Power law (many small, few large)
            *   90% tiny (0.1-1 km radius)
            *   9% small (1-10 km radius)
            *   0.9% medium (10-50 km radius)
            *   0.1% large (50-200 km radius)
    *   Store generated asteroids efficiently (typed array or similar)
    
*   **3.2. Named Asteroid Data:**
    *   Create a separate dataset for 5-10 famous asteroids with **real orbital data**
    *   Include:
        *   **Ceres** (dwarf planet, 473 km radius, 2.77 AU)
        *   **Vesta** (525 km diameter, 2.36 AU)
        *   **Pallas** (512 km diameter, 2.77 AU)
        *   **Hygiea** (434 km diameter, 3.14 AU)
        *   **Eros** (16.8 km diameter, 1.46 AU - for comparison as a near-Earth asteroid)
    *   Named asteroids should be **visually distinct** (slightly different color/material)
    *   Named asteroids should be **clickable** with info tooltips

*   **3.3. Instanced Rendering System:**
    *   Use Three.js `InstancedMesh` to render thousands of asteroids efficiently
    *   Single geometry shared by all asteroids (irregular rock shape)
    *   Single material shared by all asteroids (gray rocky appearance)
    *   Update instance matrices each frame based on orbital positions
    *   Target: Maintain 30+ FPS with 5,000 asteroids (60 FPS with 2,000)

*   **3.4. Asteroid Geometry:**
    *   Create irregular asteroid shape (not perfect sphere)
    *   Options:
        *   Modified icosahedron with random vertex displacement
        *   Simple dodecahedron (low poly, performant)
    *   Keep polygon count low (<100 triangles per asteroid)
    *   Scale geometry per instance based on asteroid size

*   **3.5. Orbital Mechanics for Asteroids:**
    *   Reuse existing `calculateOrbitalPosition` function
    *   Calculate positions for all asteroids each frame
    *   Optimize calculation:
        *   Use simplified math where possible (precompute constants)
        *   Consider updating only visible asteroids (frustum culling)
    *   Asteroids orbit at correct speeds based on Kepler's laws

*   **3.6. Level of Detail (LOD):**
    *   Implement distance-based LOD system:
        *   **Near (<100 scene units):** Full detail, all asteroids visible
        *   **Medium (100-500 units):** Reduced detail, cull smallest asteroids
        *   **Far (>500 units):** Minimal detail, show only large asteroids or clusters
    *   Optional: Replace distant asteroids with particle system for visual effect

*   **3.7. UI Controls:**
    *   Add "Show Asteroid Belt" toggle checkbox (default: ON)
    *   Add "Asteroid Density" dropdown:
        *   Sparse (500 asteroids)
        *   Normal (2,000 asteroids) - default
        *   Dense (5,000 asteroids)
    *   Density changes require regenerating asteroid data

*   **3.8. Scene Integration:**
    *   Add `<AsteroidBelt>` component to `SolarSystemScene`
    *   Component should:
        *   Read asteroid data
        *   Create instanced mesh
        *   Update positions each frame using `useFrame`
        *   Respect pause/time scale from global state
    *   Named asteroids rendered separately (not instanced, for interactivity)

*   **3.9. Performance Monitoring:**
    *   Ensure FPS remains above 30 on mid-range hardware
    *   Profile rendering performance with:
        *   Chrome DevTools Performance tab
        *   Three.js stats (draw calls, triangles)
    *   If FPS drops below 30, reduce default asteroid count or implement more aggressive culling

**4. Non-Functional Requirements**

*   **4.1. Performance:**
    *   Maintain at least **30 FPS** on mid-range hardware (integrated graphics)
    *   Target **60 FPS** on modern discrete GPUs
    *   Keep draw calls to a minimum (ideally <10 for entire asteroid belt via instancing)
    *   Total triangle count should not exceed 500,000 for entire scene
    
*   **4.2. Accuracy:**
    *   Asteroid belt location (2.2-3.2 AU) scientifically accurate
    *   Orbital periods follow Kepler's third law
    *   Named asteroids have real orbital parameters from NASA data
    *   Size distribution reflects real asteroid population
    
*   **4.3. Visual Quality:**
    *   Asteroid belt clearly visible when flying through it
    *   Belt appears as a "ring" when viewed edge-on from distance
    *   Individual asteroids distinguishable when nearby
    *   Named asteroids stand out from generic asteroids
    
*   **4.4. Scalability:**
    *   System should support 500-10,000 asteroids with only config changes
    *   Instancing architecture allows easy addition of more complex asteroid types later
    *   Code remains modular and testable

**5. User Interface and User Experience (UI/UX)**

*   **5.1. Visual Design Notes:**
    *   **Color:** Gray/brown rocky colors (#808080, #8B7355, #696969)
    *   **Material:** Non-reflective, rough surface (low metalness, high roughness)
    *   **Lighting:** Should receive light from Sun, cast shadows on each other (optional, expensive)
    *   **Scale:** Asteroids should feel small compared to planets but visible when close
    *   **Density:** Belt should look "busy" but not overwhelming - gaps visible between asteroids
    
*   **5.2. User Flow:**
    1.  User opens application, sees full solar system including asteroid belt
    2.  User can toggle asteroid belt on/off from UI controls
    3.  User flies toward belt, sees individual asteroids resolve from "dust"
    4.  User flies through belt, experiences 3D space with asteroids at various distances
    5.  User can click named asteroids (Ceres, Vesta) to see info tooltip
    6.  User adjusts density setting if performance is poor
    
*   **5.3. Performance Considerations:**
    *   Provide visual feedback if FPS drops (optional FPS counter)
    *   "Sparse" density option as fallback for low-end hardware
    *   Smooth transitions when toggling belt visibility (fade in/out)

**6. Metrics of Success**

*   **6.1. Performance Metric:** Maintain 30+ FPS with 2,000 asteroids on test hardware (integrated GPU)
*   **6.2. Visual Metric:** Asteroid belt clearly visible and recognizable in at least 3 different viewing angles
*   **6.3. Educational Metric:** Users can identify the location of the asteroid belt relative to planets
*   **6.4. Engagement Metric:** Users spend time exploring the belt (subjective, based on testing feedback)

**7. Acceptance Criteria**

*   **7.1. Data Generation:**
    *   ✅ Given the application starts, when asteroid data is generated, then 2,000 asteroids have randomized orbital parameters within specified ranges
    *   ✅ Given asteroid data is generated, when examining sizes, then 90% are tiny, 9% small, 0.9% medium, 0.1% large
    *   ✅ Given named asteroids, when data is loaded, then Ceres, Vesta, Pallas, Hygiea, and Eros have scientifically accurate orbital parameters
    
*   **7.2. Rendering:**
    *   ✅ Given 2,000 asteroids, when the scene renders, then all asteroids are visible and orbiting the Sun
    *   ✅ Given the asteroid belt component, when rendering, then instanced rendering is used (single draw call per asteroid type)
    *   ✅ Given irregular asteroid geometry, when viewed close-up, then asteroids do not appear as perfect spheres
    
*   **7.3. Performance:**
    *   ✅ Given 2,000 asteroids rendering, when measuring FPS, then performance is at least 30 FPS on mid-range hardware
    *   ✅ Given 5,000 asteroids (dense mode), when rendering on high-end hardware, then performance is acceptable (>24 FPS)
    *   ✅ Given the scene is running, when flying through the asteroid belt, then no stuttering or frame drops occur
    
*   **7.4. Orbital Mechanics:**
    *   ✅ Given asteroids with different semi-major axes, when observing motion, then inner asteroids orbit faster than outer asteroids (Kepler's third law)
    *   ✅ Given simulation time scale changes, when adjusting speed, then asteroid motion scales proportionally
    *   ✅ Given the simulation is paused, when checking asteroid positions, then all asteroids remain stationary
    
*   **7.5. UI Controls:**
    *   ✅ Given the UI controls, when toggling "Show Asteroid Belt", then the belt fades in/out smoothly
    *   ✅ Given the density dropdown, when changing from "Normal" to "Sparse", then asteroid count updates immediately
    *   ✅ Given the density dropdown, when changing to "Dense", then more asteroids appear without breaking the scene
    
*   **7.6. Named Asteroids:**
    *   ✅ Given named asteroids (Ceres, Vesta, etc.), when clicking on them, then a tooltip displays the asteroid's name and basic info
    *   ✅ Given Ceres, when viewing the scene, then Ceres is visually distinct from generic asteroids (different color or size)
    
*   **7.7. Visual Quality:**
    *   ✅ Given the camera is far from the belt, when viewing edge-on, then the belt appears as a visible ring structure
    *   ✅ Given the camera is inside the belt, when looking around, then asteroids are visible at various distances creating 3D depth
    *   ✅ Given different viewing angles, when observing the belt, then it appears as a flattened disk (not a sphere)

**8. Technical Decisions**

*   **8.1. Architecture:**
    *   **Component:** `AsteroidBelt.tsx` - Main component rendering instanced asteroids
    *   **Component:** `NamedAsteroid.tsx` - Individual component for famous asteroids (reuse Planet component pattern)
    *   **Data:** `asteroidData.ts` - Procedural generation + named asteroid data
    *   **Utils:** `asteroidGeneration.ts` - Pure functions for generating random orbital parameters
    *   **Hook:** Reuse `useOrbit` hook for named asteroids, custom logic for instanced positions
    
*   **8.2. Technologies:**
    *   **Instanced Rendering:** `THREE.InstancedMesh` for generic asteroids
    *   **Geometry:** `THREE.DodecahedronGeometry` or custom irregular geometry
    *   **Material:** `THREE.MeshStandardMaterial` with low metalness, high roughness
    *   **Optimization:** Frustum culling, LOD system (optional based on performance testing)
    
*   **8.3. Data Model:**
    ```typescript
    // Generic procedural asteroid
    interface ProceduralAsteroid {
      semiMajorAxis: number;      // AU (2.2 - 3.2)
      eccentricity: number;        // 0.0 - 0.3
      inclination: number;         // degrees (0 - 20)
      longitudeOfAscendingNode: number;  // degrees (0 - 360)
      argumentOfPeriapsis: number;       // degrees (0 - 360)
      meanAnomalyAtEpoch: number;        // degrees (0 - 360)
      radius: number;              // km (0.1 - 200)
    }
    
    // Named asteroid (reuses OrbitalBody interface)
    interface Asteroid extends OrbitalBody {
      type: 'asteroid';
      // All standard orbital properties from OrbitalBody
    }
    ```
    
*   **8.4. Performance Strategy:**
    1.  **Phase 1:** Implement with 500 asteroids, verify architecture works
    2.  **Phase 2:** Scale to 2,000 asteroids, profile performance
    3.  **Phase 3:** If performance good, try 5,000 asteroids
    4.  **Phase 4:** Implement LOD/culling if needed to reach targets

---

## 🚨 Performance Risk Assessment

**Current State:**
- 24 celestial bodies (8 planets + 15 moons + 1 Sun) running at **60 FPS**
- Each planet/moon is a separate mesh with orbital calculations

**Proposed Addition:**
- **2,000-5,000 asteroids** (100x increase in object count)

**Risk Level:** ⚠️ **MEDIUM-HIGH**

**Mitigation Strategies:**
1.  **Instanced Rendering:** Single draw call for all asteroids (critical!)
2.  **Shared Geometry/Material:** Massive GPU memory savings
3.  **Simplified Math:** Batch position calculations, optimize loops
4.  **Frustum Culling:** Only update visible asteroids
5.  **LOD System:** Reduce asteroid count at distance
6.  **Fallback Density:** 500 asteroid mode for low-end hardware

**Expected Performance:**
- **With Instancing:** 30-60 FPS (acceptable)
- **Without Instancing:** <10 FPS (unacceptable)

**Recommendation:** ✅ **FEASIBLE** if instanced rendering is implemented correctly. This is a standard technique for rendering large crowds, forests, etc. in games and has been proven effective in Three.js applications.

**Testing Plan:**
- Implement with 500 asteroids first, verify 60 FPS maintained
- Scale to 2,000, target 30+ FPS
- Scale to 5,000 only if 60 FPS maintained at 2,000

---

**Review Required:** 
- [ ] Human approval of performance strategy
- [ ] Confirmation that instanced rendering approach is acceptable
- [ ] Approval to proceed with implementation planning
