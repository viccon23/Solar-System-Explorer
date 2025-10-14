# Task-2: Add Gas Giant Data

**1. Description**

Add scientifically accurate astronomical data for the four gas giant planets (Jupiter, Saturn, Uranus, Neptune) to the celestial data file. This includes orbital parameters, physical properties, and rendering information.

**2. Parent Feature**

*   [Feature-2 PRD](../PRD.md)

**3. Acceptance Criteria**

*   Data for Jupiter, Saturn, Uranus, and Neptune is added to `celestialData.ts`
*   Each gas giant has all required `Planet` interface properties
*   Each gas giant includes ring system data (`rings` property)
*   Orbital parameters are scientifically accurate (sourced from NASA)
*   Colors are distinctive and match PRD specifications
*   Ring system parameters (inner/outer radius, opacity, color) are included
*   Export arrays include `GAS_GIANTS` and `ALL_PLANETS`
*   All data includes JSDoc comments with sources

**4. Files to be Modified/Created**

*   `src/data/celestialData.ts` (MODIFY)

**5. Dependencies**

*   Task-1 (Type System) - uses `Planet` interface

**6. Low-Level Steps (Ordered, information-dense)**

1.  Add Jupiter data
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `JUPITER` constant of type `Planet`
        - Set properties: id='jupiter', name='Jupiter', type='planet'
        - Physical: radius=69911 km, mass=1.898e27 kg, color='#C88B3A'
        - Orbital: semiMajorAxis=5.203 AU, eccentricity=0.0489, orbitalPeriod=4332.59 days
        - Orbital angles: inclination=1.31°, LAN=100.47°, argPeriapsis=273.87°, meanAnomaly=20.02°
        - Rotation: rotationPeriod=0.41 days (9.9 hours), axialTilt=3.13°
        - Ring system: `rings: { innerRadius: 92000, outerRadius: 226000, opacity: 0.15, color: '#D4AF37' }`
        - Add JSDoc with NASA source reference

2.  Add Saturn data
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `SATURN` constant of type `Planet`
        - Set properties: id='saturn', name='Saturn', type='planet'
        - Physical: radius=58232 km, mass=5.683e26 kg, color='#F4D47C'
        - Orbital: semiMajorAxis=9.537 AU, eccentricity=0.0565, orbitalPeriod=10759.22 days
        - Orbital angles: inclination=2.49°, LAN=113.66°, argPeriapsis=339.39°, meanAnomaly=317.02°
        - Rotation: rotationPeriod=0.45 days (10.7 hours), axialTilt=26.73°
        - Ring system: `rings: { innerRadius: 74500, outerRadius: 140000, opacity: 0.8, color: '#FAE5A5' }`
        - Add JSDoc with NASA source reference

3.  Add Uranus data
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `URANUS` constant of type `Planet`
        - Set properties: id='uranus', name='Uranus', type='planet'
        - Physical: radius=25362 km, mass=8.681e25 kg, color='#4FD0E7'
        - Orbital: semiMajorAxis=19.191 AU, eccentricity=0.0457, orbitalPeriod=30688.5 days
        - Orbital angles: inclination=0.77°, LAN=74.01°, argPeriapsis=96.56°, meanAnomaly=142.24°
        - Rotation: rotationPeriod=0.72 days (17.2 hours), axialTilt=97.77° (retrograde)
        - Ring system: `rings: { innerRadius: 42000, outerRadius: 51000, opacity: 0.3, color: '#8BB8C0' }`
        - Add JSDoc with NASA source reference

4.  Add Neptune data
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `NEPTUNE` constant of type `Planet`
        - Set properties: id='neptune', name='Neptune', type='planet'
        - Physical: radius=24622 km, mass=1.024e26 kg, color='#4166F5'
        - Orbital: semiMajorAxis=30.069 AU, eccentricity=0.0113, orbitalPeriod=60182 days
        - Orbital angles: inclination=1.77°, LAN=131.78°, argPeriapsis=276.34°, meanAnomaly=256.23°
        - Rotation: rotationPeriod=0.67 days (16.1 hours), axialTilt=28.32°
        - Ring system: `rings: { innerRadius: 53000, outerRadius: 63000, opacity: 0.1, color: '#7090B5' }`
        - Add JSDoc with NASA source reference

5.  Create aggregated exports
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `GAS_GIANTS` array: `[JUPITER, SATURN, URANUS, NEPTUNE]`
        - Create `ALL_PLANETS` array: `[...INNER_PLANETS, ...GAS_GIANTS]`
        - Update `CELESTIAL_BODIES` object to include gas giants
        - Ensure all exports follow existing patterns

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: Import gas giant data and verify all properties exist
    *   Test case 2: Verify orbital periods are in ascending order (Jupiter < Saturn < Uranus < Neptune)
    *   Test case 3: Verify `GAS_GIANTS` array length is 4
    *   Test case 4: Verify `ALL_PLANETS` array length is 8
    *   Test case 5: Verify `getCelestialBody('jupiter')` returns Jupiter data

*   **7.2. Visual/Manual Tests:**
    *   Review data accuracy against NASA fact sheets
    *   Verify color codes match PRD specifications
    *   Check that orbital parameters are reasonable

*   **7.3. Integration Tests:**
    *   After Task-7, verify gas giants render at correct positions
