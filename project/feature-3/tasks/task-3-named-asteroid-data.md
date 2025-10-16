# Task-3: Named Asteroid Data

**1. Description**

Add scientifically accurate data for 5 famous asteroids (Ceres, Vesta, Pallas, Hygiea, Eros) to the celestial data file. These will be rendered individually (not instanced) and will be clickable with tooltips showing their names.

**2. Parent Feature**

*   [Feature-3 PRD: Asteroid Belt](../PRD.md)

**3. Acceptance Criteria**

*   5 named asteroids added to `celestialData.ts`: Ceres, Vesta, Pallas, Hygiea, Eros
*   Each asteroid has accurate orbital parameters from NASA data
*   Ceres marked as `type: 'dwarf-planet'` (special classification)
*   Others marked as `type: 'asteroid'`
*   All asteroids exported in `NAMED_ASTEROIDS` array
*   Data includes JSDoc comments with sources
*   Each asteroid has unique color for visual distinction

**4. Files to be Modified/Created**

*   `src/data/celestialData.ts` - Add named asteroid data and exports

**5. Dependencies**

*   Task-1 (Type System) must be complete

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Add Ceres data (largest, dwarf planet)**
    - File: `src/data/celestialData.ts`
    - Data source: NASA Ceres Fact Sheet
    - Algorithm:
        - id: 'ceres'
        - name: 'Ceres'
        - type: 'dwarf-planet' (special classification)
        - radius: 473 km
        - mass: 9.38e20 kg
        - color: '#B8A896' (light gray-brown)
        - semiMajorAxis: 2.77 AU
        - eccentricity: 0.0758
        - orbitalPeriod: 1682 days (4.6 years)
        - inclination: 10.59°
        - longitudeOfAscendingNode: 80.3°
        - argumentOfPeriapsis: 73.6°
        - meanAnomalyAtEpoch: 95.99°
        - rotationPeriod: 0.378 days (9.07 hours)
        - axialTilt: 4°
        
2.  **Add Vesta data (second largest)**
    - File: `src/data/celestialData.ts`
    - Data source: NASA Vesta Fact Sheet
    - Algorithm:
        - id: 'vesta'
        - name: 'Vesta'
        - type: 'asteroid'
        - radius: 262.7 km (mean radius)
        - mass: 2.59e20 kg
        - color: '#A8A8A8' (medium gray)
        - semiMajorAxis: 2.36 AU
        - eccentricity: 0.0887
        - orbitalPeriod: 1325 days (3.63 years)
        - inclination: 7.14°
        - longitudeOfAscendingNode: 103.8°
        - argumentOfPeriapsis: 151.2°
        - meanAnomalyAtEpoch: 205.8°
        - rotationPeriod: 0.222 days (5.34 hours)
        - axialTilt: 29°
        
3.  **Add Pallas data**
    - File: `src/data/celestialData.ts`
    - Data source: NASA Small Body Database
    - Algorithm:
        - id: 'pallas'
        - name: 'Pallas'
        - type: 'asteroid'
        - radius: 256 km
        - mass: 2.04e20 kg
        - color: '#8C8C8C' (dark gray)
        - semiMajorAxis: 2.77 AU
        - eccentricity: 0.231
        - orbitalPeriod: 1686 days (4.62 years)
        - inclination: 34.8° (high inclination, unusual)
        - longitudeOfAscendingNode: 173.1°
        - argumentOfPeriapsis: 310.0°
        - meanAnomalyAtEpoch: 78.2°
        - rotationPeriod: 0.326 days (7.8 hours)
        - axialTilt: 84° (nearly on its side)
        
4.  **Add Hygiea data**
    - File: `src/data/celestialData.ts`
    - Data source: NASA Small Body Database
    - Algorithm:
        - id: 'hygiea'
        - name: 'Hygiea'
        - type: 'asteroid'
        - radius: 217 km
        - mass: 8.67e19 kg
        - color: '#6E6E6E' (charcoal gray)
        - semiMajorAxis: 3.14 AU
        - eccentricity: 0.117
        - orbitalPeriod: 2029 days (5.56 years)
        - inclination: 3.84°
        - longitudeOfAscendingNode: 283.2°
        - argumentOfPeriapsis: 312.4°
        - meanAnomalyAtEpoch: 198.7°
        - rotationPeriod: 1.151 days (27.6 hours)
        - axialTilt: 0° (unknown, use 0)
        
5.  **Add Eros data (near-Earth asteroid for comparison)**
    - File: `src/data/celestialData.ts`
    - Data source: NASA Eros Fact Sheet
    - Algorithm:
        - id: 'eros'
        - name: 'Eros'
        - type: 'asteroid'
        - radius: 8.4 km (mean radius, irregular shape)
        - mass: 6.69e15 kg
        - color: '#D4AF37' (golden, distinctive)
        - semiMajorAxis: 1.458 AU (outside main belt, near-Earth)
        - eccentricity: 0.223 (high, crosses Mars orbit)
        - orbitalPeriod: 643 days (1.76 years)
        - inclination: 10.83°
        - longitudeOfAscendingNode: 304.3°
        - argumentOfPeriapsis: 178.7°
        - meanAnomalyAtEpoch: 320.1°
        - rotationPeriod: 0.219 days (5.27 hours)
        - axialTilt: 89° (tumbling rotation)
        
6.  **Export NAMED_ASTEROIDS array**
    - File: `src/data/celestialData.ts`
    - Algorithm:
        - Create array: `export const NAMED_ASTEROIDS: Asteroid[] = [CERES, VESTA, PALLAS, HYGIEA, EROS];`
        - Add JSDoc comment explaining these are famous asteroids
        - Note that Ceres is technically a dwarf planet but grouped here

**7. Test Plan**

*   **7.1. Unit Tests (for data validation):**
    *   Test case: All named asteroids have required properties
        - Import NAMED_ASTEROIDS
        - For each asteroid, verify properties exist: id, name, type, radius, mass, color, semiMajorAxis, etc.
        - Verify no properties are null/undefined
    *   Test case: Orbital parameters are in valid ranges
        - Verify semiMajorAxis > 0
        - Verify eccentricity in [0, 1)
        - Verify inclination in [0, 180]
        - Verify orbital period > 0
    *   Test case: Ceres is classified as dwarf-planet
        - Verify CERES.type === 'dwarf-planet'
    *   Test case: NAMED_ASTEROIDS array has 5 elements
        - Verify length === 5
        - Verify all elements are unique (different ids)
    
*   **7.2. Visual/Manual Tests:**
    *   Will be tested when rendering in Task-5
    *   Verify colors are visually distinct from gray procedural asteroids
    
*   **7.3. Integration Tests:**
    *   Test: Import NAMED_ASTEROIDS in component
    *   Expected: TypeScript compiles, data structure matches Asteroid interface
