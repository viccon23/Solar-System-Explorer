# Task-1: Extend Type System for Moons

**1. Description**

Add a new `Moon` interface to the type system that extends `OrbitalBody` and includes a reference to its parent planet. This interface will support the hierarchical orbital mechanics where moons orbit planets that orbit the Sun.

**2. Parent Feature**

*   [Feature-2 PRD](../PRD.md)

**3. Acceptance Criteria**

*   A `Moon` interface exists in `/src/types/index.ts` that extends `OrbitalBody`
*   The `Moon` interface includes a `parentBodyId: string` property
*   The `Moon` interface includes `rotationPeriod` and `axialTilt` properties
*   The `Moon` type is properly exported and available for import
*   TypeScript compilation succeeds with no errors

**4. Files to be Modified/Created**

*   `src/types/index.ts` (MODIFY)

**5. Dependencies**

*   None (foundation task)

**6. Low-Level Steps (Ordered, information-dense)**

1.  Add Moon interface to type definitions
    - File(s) involved: `src/types/index.ts`
    - Algorithm:
        - Locate the section after the `Planet` interface definition
        - Add new `Moon` interface that extends `OrbitalBody`
        - Include property: `type: 'moon'`
        - Include property: `parentBodyId: string` (references parent planet's ID)
        - Include property: `rotationPeriod: number` (in Earth days)
        - Include property: `axialTilt: number` (in degrees)
        - Add JSDoc comment explaining the interface purpose
        - Follow the same pattern as the `Planet` interface

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Not applicable - this is a TypeScript interface definition (compile-time only)
    
*   **7.2. Visual/Manual Tests:**
    *   Verify TypeScript compilation succeeds: `npm run build`
    *   Verify no TypeScript errors in IDE
    *   Verify the Moon type can be imported in other files (test import)

*   **7.3. Integration Tests:**
    *   After completing Task-3, verify moon data conforms to Moon interface
