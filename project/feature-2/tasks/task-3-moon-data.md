# Task-3: Add Moon Data

**1. Description**

Add scientifically accurate astronomical data for famous moons of all planets to the celestial data file. This includes Earth's Moon, Mars' two moons, Jupiter's Galilean moons, Saturn's major moons, and notable moons of Uranus and Neptune.

**2. Parent Feature**

*   [Feature-2 PRD](../PRD.md)

**3. Acceptance Criteria**

*   Moon data for 15 moons is added to `celestialData.ts`:
    *   Earth: Luna
    *   Mars: Phobos, Deimos
    *   Jupiter: Io, Europa, Ganymede, Callisto
    *   Saturn: Titan, Enceladus, Mimas
    *   Uranus: Titania, Oberon, Miranda
    *   Neptune: Triton
*   Each moon has all required `Moon` interface properties
*   `semiMajorAxis` is in kilometers (orbital radius around parent planet)
*   `parentBodyId` correctly references the planet ID
*   Orbital periods are relative to the parent planet
*   Export structure includes `MOONS_BY_PLANET` object for easy lookup
*   All data includes JSDoc comments with sources

**4. Files to be Modified/Created**

*   `src/data/celestialData.ts` (MODIFY)

**5. Dependencies**

*   Task-1 (Type System) - uses `Moon` interface

**6. Low-Level Steps (Ordered, information-dense)**

1.  Add Earth's moon (Luna)
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `LUNA` constant of type `Moon`
        - Properties: id='luna', name='Luna (Moon)', type='moon', parentBodyId='earth'
        - Physical: radius=1737.4 km, mass=7.342e22 kg, color='#C0C0C0' (silver)
        - Orbital: semiMajorAxis=384400 km, eccentricity=0.0549, orbitalPeriod=27.32 days
        - Orbital angles: inclination=5.14°, LAN=125.08°, argPeriapsis=318.15°, meanAnomaly=135.27°
        - Rotation: rotationPeriod=27.32 days (tidally locked), axialTilt=1.54°
        - Add JSDoc with NASA source

2.  Add Mars' moons
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `PHOBOS`: parentBodyId='mars', semiMajorAxis=9376 km, orbitalPeriod=0.32 days, radius=11.27 km, color='#8C7853'
        - Create `DEIMOS`: parentBodyId='mars', semiMajorAxis=23463 km, orbitalPeriod=1.26 days, radius=6.2 km, color='#8C7853'
        - Both are small, irregular, rocky moons (low eccentricity ~0.0002)
        - Add JSDoc with NASA source

3.  Add Jupiter's Galilean moons
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `IO`: parentBodyId='jupiter', semiMajorAxis=421700 km, orbitalPeriod=1.77 days, radius=1821.6 km, color='#FFD700' (volcanic yellow)
        - Create `EUROPA`: parentBodyId='jupiter', semiMajorAxis=670900 km, orbitalPeriod=3.55 days, radius=1560.8 km, color='#F5E6D3' (icy white)
        - Create `GANYMEDE`: parentBodyId='jupiter', semiMajorAxis=1070400 km, orbitalPeriod=7.15 days, radius=2634.1 km, color='#A89E91' (dark brown)
        - Create `CALLISTO`: parentBodyId='jupiter', semiMajorAxis=1882700 km, orbitalPeriod=16.69 days, radius=2410.3 km, color='#8B7355' (dark gray-brown)
        - Low eccentricity (~0.001-0.01), near-zero inclination (tidally locked system)
        - Add JSDoc with NASA source

4.  Add Saturn's major moons
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `TITAN`: parentBodyId='saturn', semiMajorAxis=1221870 km, orbitalPeriod=15.95 days, radius=2574.7 km, color='#FFA500' (orange haze)
        - Create `ENCELADUS`: parentBodyId='saturn', semiMajorAxis=238020 km, orbitalPeriod=1.37 days, radius=252.1 km, color='#F0F8FF' (icy white)
        - Create `MIMAS`: parentBodyId='saturn', semiMajorAxis=185520 km, orbitalPeriod=0.94 days, radius=198.2 km, color='#D3D3D3' (gray)
        - Low eccentricity, near-zero inclination
        - Add JSDoc with NASA source

5.  Add Uranus' major moons
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `TITANIA`: parentBodyId='uranus', semiMajorAxis=435910 km, orbitalPeriod=8.71 days, radius=788.9 km, color='#C0C0C0'
        - Create `OBERON`: parentBodyId='uranus', semiMajorAxis=583520 km, orbitalPeriod=13.46 days, radius=761.4 km, color='#A9A9A9'
        - Create `MIRANDA`: parentBodyId='uranus', semiMajorAxis=129390 km, orbitalPeriod=1.41 days, radius=235.8 km, color='#DCDCDC'
        - Low eccentricity, near-zero inclination
        - Add JSDoc with NASA source

6.  Add Neptune's major moon
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `TRITON`: parentBodyId='neptune', semiMajorAxis=354759 km, orbitalPeriod=5.88 days, radius=1353.4 km, color='#FFB6C1' (pinkish)
        - Retrograde orbit: inclination=156.83° (unique!)
        - Low eccentricity=0.000016
        - Add JSDoc with NASA source

7.  Create aggregated exports
    - File(s) involved: `src/data/celestialData.ts`
    - Algorithm:
        - Create `ALL_MOONS` array containing all 15 moons
        - Create `MOONS_BY_PLANET` object:
            ```typescript
            {
              earth: [LUNA],
              mars: [PHOBOS, DEIMOS],
              jupiter: [IO, EUROPA, GANYMEDE, CALLISTO],
              saturn: [TITAN, ENCELADUS, MIMAS],
              uranus: [TITANIA, OBERON, MIRANDA],
              neptune: [TRITON]
            }
            ```
        - Create helper function `getMoonsByPlanet(planetId: string): Moon[]`
        - Update `CELESTIAL_BODIES` to include all moons

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: Verify all 15 moons have `parentBodyId` property
    *   Test case 2: Verify `MOONS_BY_PLANET['jupiter']` returns 4 moons
    *   Test case 3: Verify `getMoonsByPlanet('earth')` returns Luna
    *   Test case 4: Verify all moon `semiMajorAxis` values are in km (>1000 for most)
    *   Test case 5: Verify Triton has retrograde inclination (>90°)
    *   Test case 6: Verify Ganymede (largest moon) has radius > Luna

*   **7.2. Visual/Manual Tests:**
    *   Review data accuracy against NASA moon fact sheets
    *   Verify parent-child relationships are correct
    *   Check that orbital periods are reasonable for each system

*   **7.3. Integration Tests:**
    *   After Task-6, verify moons render near their parent planets
    *   After Task-7, verify each planet's moons are correctly grouped
