# Task: Create Celestial Data Configuration

**1. Description**

Define the astronomical data for the Sun and inner planets (Mercury, Venus, Earth, Mars) in a structured data file. This data will drive the entire visualization and must be accurate and easily maintainable.

**2. Parent Feature**

*   [feature-1/PRD.md](../PRD.md)

**3. Acceptance Criteria**

*   Data file exports type-safe objects for each celestial body
*   Sun data includes: name, type, radius, mass, color, luminosity
*   Each planet data includes: name, type, radius, mass, color, orbital parameters (semiMajorAxis, eccentricity, orbitalPeriod, inclination, etc.)
*   Orbital parameters are scientifically accurate (sourced from NASA/JPL data)
*   Data structure matches TypeScript types defined in PAD.md
*   Comments in file cite data sources for verification

**4. Files to be Modified/Created**

*   `src/types/index.ts` (CREATE)
*   `src/data/celestialData.ts` (CREATE)

**5. Dependencies**

*   None - can be done in parallel with Task 1

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Create TypeScript type definitions**
    - File: `src/types/index.ts`
    - Algorithm:
        - Copy type definitions from PAD.md Section 5 exactly as specified:
            - `CelestialBody` interface (base)
            - `OrbitalBody` interface (extends CelestialBody)
            - `Star` interface (extends CelestialBody)
            - `Planet` interface (extends OrbitalBody)
            - `CameraState` interface
            - `AppState` interface
        - Export all interfaces

2.  **Define Sun data**
    - File: `src/data/celestialData.ts`
    - Variable: `export const SUN: Star`
    - Algorithm:
        - Set id: 'sun'
        - Set name: 'Sun'
        - Set type: 'star'
        - Set radius: 696_000 km
        - Set mass: 1.989e30 kg
        - Set color: '#FDB813' (golden yellow)
        - Set luminosity: 1.0 (reference)
        - Add comment: "// Data source: NASA Sun Fact Sheet"

3.  **Define Mercury data**
    - File: `src/data/celestialData.ts`
    - Variable: `export const MERCURY: Planet`
    - Algorithm:
        - Set id: 'mercury'
        - Set name: 'Mercury'
        - Set type: 'planet'
        - Set radius: 2_439.7 km
        - Set mass: 3.301e23 kg
        - Set color: '#8C7853' (gray-brown)
        - Set semiMajorAxis: 0.387 AU
        - Set eccentricity: 0.2056
        - Set orbitalPeriod: 87.97 Earth days
        - Set inclination: 7.00 degrees
        - Set longitudeOfAscendingNode: 48.33 degrees
        - Set argumentOfPeriapsis: 29.12 degrees
        - Set meanAnomalyAtEpoch: 174.79 degrees (J2000)
        - Set rotationPeriod: 58.65 Earth days
        - Set axialTilt: 0.03 degrees
        - Add comment: "// Data source: NASA Mercury Fact Sheet"

4.  **Define Venus data**
    - File: `src/data/celestialData.ts`
    - Variable: `export const VENUS: Planet`
    - Algorithm:
        - Set id: 'venus'
        - Set name: 'Venus'
        - Set type: 'planet'
        - Set radius: 6_051.8 km
        - Set mass: 4.867e24 kg
        - Set color: '#FFC649' (pale yellow-orange)
        - Set semiMajorAxis: 0.723 AU
        - Set eccentricity: 0.0068
        - Set orbitalPeriod: 224.70 Earth days
        - Set inclination: 3.39 degrees
        - Set longitudeOfAscendingNode: 76.68 degrees
        - Set argumentOfPeriapsis: 54.85 degrees
        - Set meanAnomalyAtEpoch: 50.45 degrees (J2000)
        - Set rotationPeriod: 243.02 Earth days (retrograde)
        - Set axialTilt: 177.36 degrees
        - Add comment: "// Data source: NASA Venus Fact Sheet"

5.  **Define Earth data**
    - File: `src/data/celestialData.ts`
    - Variable: `export const EARTH: Planet`
    - Algorithm:
        - Set id: 'earth'
        - Set name: 'Earth'
        - Set type: 'planet'
        - Set radius: 6_371 km
        - Set mass: 5.972e24 kg
        - Set color: '#4A90E2' (blue)
        - Set semiMajorAxis: 1.000 AU (by definition)
        - Set eccentricity: 0.0167
        - Set orbitalPeriod: 365.26 Earth days
        - Set inclination: 0.00 degrees (reference plane)
        - Set longitudeOfAscendingNode: 348.74 degrees
        - Set argumentOfPeriapsis: 102.94 degrees
        - Set meanAnomalyAtEpoch: 357.53 degrees (J2000)
        - Set rotationPeriod: 1.00 Earth days
        - Set axialTilt: 23.44 degrees
        - Add comment: "// Data source: NASA Earth Fact Sheet"

6.  **Define Mars data**
    - File: `src/data/celestialData.ts`
    - Variable: `export const MARS: Planet`
    - Algorithm:
        - Set id: 'mars'
        - Set name: 'Mars'
        - Set type: 'planet'
        - Set radius: 3_389.5 km
        - Set mass: 6.417e23 kg
        - Set color: '#CD5C5C' (red)
        - Set semiMajorAxis: 1.524 AU
        - Set eccentricity: 0.0934
        - Set orbitalPeriod: 686.98 Earth days
        - Set inclination: 1.85 degrees
        - Set longitudeOfAscendingNode: 49.56 degrees
        - Set argumentOfPeriapsis: 286.50 degrees
        - Set meanAnomalyAtEpoch: 19.39 degrees (J2000)
        - Set rotationPeriod: 1.03 Earth days
        - Set axialTilt: 25.19 degrees
        - Add comment: "// Data source: NASA Mars Fact Sheet"

7.  **Create aggregated exports**
    - File: `src/data/celestialData.ts`
    - Algorithm:
        - Export array `INNER_PLANETS: Planet[] = [MERCURY, VENUS, EARTH, MARS]`
        - Export object `CELESTIAL_BODIES = { SUN, MERCURY, VENUS, EARTH, MARS }`
        - Add JSDoc comments explaining data sources and update dates

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: Verify SUN object matches Star interface type
    *   Test case 2: Verify each planet object matches Planet interface type
    *   Test case 3: Verify INNER_PLANETS array contains exactly 4 planets
    *   Test case 4: Verify all orbital periods are positive numbers
    *   Test case 5: Verify all eccentricities are between 0 and 1
    *   Test case 6: Verify all colors are valid hex codes (regex match)
    *   Test case 7: Verify orbital periods increase from Mercury to Mars (Mercury < Venus < Earth < Mars)
    *   Test case 8: Verify semi-major axes increase from Mercury to Mars

*   **7.2. Isolated Tests:**
    *   Not applicable - this is static data

*   **7.3. Integration Tests:**
    *   Not applicable - this is static data
