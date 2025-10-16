# Task-2: Asteroid Generation Utilities

**1. Description**

Create pure utility functions for procedurally generating thousands of asteroids with realistic orbital parameters. Functions should generate randomized but scientifically plausible values for semi-major axis, eccentricity, inclination, and size following real asteroid belt distributions.

**2. Parent Feature**

*   [Feature-3 PRD: Asteroid Belt](../PRD.md)

**3. Acceptance Criteria**

*   `asteroidGeneration.ts` created in `/src/utils/`
*   Function `generateProceduralAsteroids(count: number): ProceduralAsteroid[]` implemented
*   Size distribution follows power law (90% tiny, 9% small, 0.9% medium, 0.1% large)
*   Orbital parameter distributions are realistic (semi-major axis 2.2-3.2 AU bell curve)
*   Functions are pure (deterministic given same seed, or document randomness)
*   All functions have JSDoc comments
*   Unit tests achieve >90% coverage

**4. Files to be Modified/Created**

*   `src/utils/asteroidGeneration.ts` - NEW: Generation functions
*   `src/utils/asteroidGeneration.test.ts` - NEW: Unit tests

**5. Dependencies**

*   Task-1 (Type System) must be complete

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Create helper function for bell curve distribution**
    - File: `src/utils/asteroidGeneration.ts`
    - Function: `randomBellCurve(min: number, max: number, peak: number): number`
    - Algorithm:
        - Generate random value with normal distribution centered at peak
        - Use Box-Muller transform: `sqrt(-2 * ln(U1)) * cos(2π * U2)`
        - Clamp result to [min, max] range
        - Return value skewed toward peak (2.7 AU for asteroid belt)
        
2.  **Create helper function for power law size distribution**
    - File: `src/utils/asteroidGeneration.ts`
    - Function: `randomPowerLawSize(): number`
    - Algorithm:
        - 90% chance: return random(0.1, 1) km (tiny)
        - 9% chance: return random(1, 10) km (small)
        - 0.9% chance: return random(10, 50) km (medium)
        - 0.1% chance: return random(50, 200) km (large)
        - Use cumulative probability: r = random(0, 1), if r < 0.9 → tiny, else if r < 0.99 → small, etc.
        
3.  **Create main generation function**
    - File: `src/utils/asteroidGeneration.ts`
    - Function: `generateProceduralAsteroids(count: number): ProceduralAsteroid[]`
    - Algorithm:
        - Create empty array with capacity `count`
        - For i = 0 to count:
            - semiMajorAxis = randomBellCurve(2.2, 3.2, 2.7)
            - eccentricity = random(0, 0.3) with bias toward lower values
            - inclination = random(0, 20) with 80% < 10°
            - longitudeOfAscendingNode = random(0, 360)
            - argumentOfPeriapsis = random(0, 360)
            - meanAnomalyAtEpoch = random(0, 360)
            - radius = randomPowerLawSize()
        - Return array of ProceduralAsteroid objects
        
4.  **Add deterministic seeding (optional)**
    - File: `src/utils/asteroidGeneration.ts`
    - Function: `seedRandom(seed: number): void`
    - Algorithm:
        - Implement simple LCG (Linear Congruential Generator) for reproducible randomness
        - Store state in module-level variable
        - Optional: allow Math.random() override for testing
        
5.  **Create validation helper**
    - File: `src/utils/asteroidGeneration.ts`
    - Function: `validateAsteroid(asteroid: ProceduralAsteroid): boolean`
    - Algorithm:
        - Check semiMajorAxis in range [2.2, 3.2]
        - Check eccentricity in range [0, 0.3]
        - Check inclination in range [0, 20]
        - Check all angles in range [0, 360]
        - Check radius > 0
        - Return true if all valid, false otherwise

**7. Test Plan**

*   **7.1. Unit Tests (TDD - write tests first):**
    *   Test case: `randomBellCurve(2.2, 3.2, 2.7)` generates values clustered around 2.7 AU
        - Generate 1000 samples, verify mean ≈ 2.7 ± 0.1
        - Verify all values in [2.2, 3.2] range
    *   Test case: `randomPowerLawSize()` follows power law distribution
        - Generate 10,000 samples
        - Count tiny (90%), small (9%), medium (0.9%), large (0.1%)
        - Verify distribution within ±2% of expected
    *   Test case: `generateProceduralAsteroids(1000)` returns 1000 valid asteroids
        - Verify array length = 1000
        - Verify each asteroid passes `validateAsteroid()`
    *   Test case: `generateProceduralAsteroids(100)` has realistic distributions
        - Verify semiMajorAxis mean ≈ 2.7 AU
        - Verify 80% of inclinations < 10°
        - Verify sizes follow power law (±5% tolerance for small sample)
    *   Edge case: `generateProceduralAsteroids(0)` returns empty array
    *   Edge case: `generateProceduralAsteroids(1)` returns single valid asteroid
    
*   **7.2. Visual/Manual Tests:**
    *   Not applicable (pure utility functions)
    
*   **7.3. Integration Tests:**
    *   Test: Import `generateProceduralAsteroids` in another file
    *   Expected: TypeScript compiles, function executes successfully
    *   Test: Generate 5,000 asteroids, verify performance (<100ms)
