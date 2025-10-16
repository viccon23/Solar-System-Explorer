# Task-1: Type System & Data Models

**1. Description**

Define TypeScript interfaces for asteroids in the type system. Add `Asteroid` interface for named asteroids and `ProceduralAsteroid` type for the thousands of generated asteroids. This establishes the data structures that all subsequent tasks will use.

**2. Parent Feature**

*   [Feature-3 PRD: Asteroid Belt](../PRD.md)

**3. Acceptance Criteria**

*   `Asteroid` interface added to `/src/types/index.ts` extending `OrbitalBody`
*   `ProceduralAsteroid` type added with compact structure for thousands of instances
*   Both types properly exported and available for import
*   TypeScript compiles with no errors
*   Types are documented with JSDoc comments

**4. Files to be Modified/Created**

*   `src/types/index.ts` - Add new asteroid types

**5. Dependencies**

*   None (foundational task)

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Add Asteroid interface for named asteroids**
    - File: `src/types/index.ts`
    - Algorithm:
        - Extend the existing `OrbitalBody` interface
        - Add `type: 'asteroid'` discriminator
        - Reuse all orbital properties (semiMajorAxis, eccentricity, etc.)
        - No additional properties needed (standard orbital body)
        
2.  **Add ProceduralAsteroid type for instanced asteroids**
    - File: `src/types/index.ts`
    - Algorithm:
        - Create compact type with only essential orbital parameters
        - Fields: semiMajorAxis, eccentricity, inclination, longitudeOfAscendingNode, argumentOfPeriapsis, meanAnomalyAtEpoch, radius
        - All fields as `number` type
        - Optimize for memory efficiency (will have thousands of instances)
        
3.  **Add JSDoc documentation**
    - File: `src/types/index.ts`
    - Algorithm:
        - Document `Asteroid` interface with example (Ceres, Vesta)
        - Document `ProceduralAsteroid` explaining use case (procedural generation, instancing)
        - Reference NASA data sources where applicable
        
4.  **Export types**
    - File: `src/types/index.ts`
    - Algorithm:
        - Ensure both `Asteroid` and `ProceduralAsteroid` are exported
        - Verify no naming conflicts with existing types

**7. Test Plan**

*   **7.1. Unit Tests (for type system):**
    *   No explicit unit tests needed (TypeScript compilation is the test)
    *   Verification: Create test file that imports types and instantiates objects
    *   Test case: Compile `celestialData.test.ts` that uses new types
    
*   **7.2. Manual Verification:**
    *   Import `Asteroid` and `ProceduralAsteroid` in a test file
    *   Create sample objects of each type
    *   Verify TypeScript IntelliSense shows correct properties
    *   Run `npm run build` to verify compilation succeeds
    
*   **7.3. Integration Tests:**
    *   Types will be used in Task-2 (generation) and Task-3 (named data)
    *   Successful usage in those tasks validates type design
