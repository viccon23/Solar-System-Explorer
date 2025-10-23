# Task 1: Celestial Body Information Data Structure

## 1. Description

Create a comprehensive data structure containing educational information for all 29 clickable celestial bodies in the solar system (Sun, 8 planets, 14 moons, 5 named asteroids). This data will be used to populate the information panel when users click on objects.

## 2. Parent Feature

- [Feature-4 PRD](../PRD.md)
- [Task Plan](../TASK_PLAN.md)

## 3. Acceptance Criteria

- **AC-1:** Create `src/data/celestialBodyInfo.ts` with TypeScript interface `CelestialBodyInfo`
- **AC-2:** Define all required fields: id, name, type, description, funFacts (2-3 per object), optional imageUrl
- **AC-3:** Populate complete information for all 29 objects:
  - 1 star (Sun)
  - 8 planets (Mercury through Neptune)
  - 14 moons (Luna, Phobos, Deimos, Io, Europa, Ganymede, Callisto, Titan, Enceladus, Mimas, Titania, Oberon, Miranda, Triton)
  - 5 named asteroids (Ceres, Vesta, Pallas, Hygiea, Eros)
- **AC-4:** All fun facts must be scientific/educational (no comparative facts)
- **AC-5:** Image URLs should be present as commented placeholders with format: `// imageUrl: 'https://example.nasa.gov/...'`
- **AC-6:** Provide helper function `getCelestialBodyInfo(id: string)` for lookup
- **AC-7:** Orbital and physical data should reference values from existing `celestialData.ts` where possible
- **AC-8:** All descriptions should be 1-2 sentences, engaging and accessible to general audience

## 4. Files to be Modified/Created

### New Files
- `src/data/celestialBodyInfo.ts` - Main data file with interface and all object information

### Files to Reference (read-only)
- `src/data/celestialData.ts` - Existing astronomical data for orbital/physical parameters
- `src/types/index.ts` - May need to export new type

## 5. Dependencies

- None (this is a foundation task)

## 6. Low-Level Steps (Ordered, information-dense)

### Step 1: Create TypeScript interface
- File: `src/data/celestialBodyInfo.ts`
- Define `CelestialBodyInfo` interface with fields:
  ```typescript
  export interface CelestialBodyInfo {
    id: string;
    name: string;
    type: 'star' | 'planet' | 'dwarf-planet' | 'moon' | 'asteroid';
    description: string; // 1-2 sentence summary
    funFacts: string[]; // Array of 2-3 educational facts
    imageUrl?: string; // Optional NASA image URL (commented placeholder)
  }
  ```

### Step 2: Create data entries for all 29 objects
- Algorithm:
  - For each celestial body in the simulation:
    1. Create const object matching `CelestialBodyInfo` interface
    2. Set `id` matching the ID in `celestialData.ts`
    3. Write engaging 1-2 sentence description
    4. Research and write 2-3 scientific fun facts per object
    5. Add commented `imageUrl` placeholder
  - Focus areas for fun facts:
    - **Sun:** Fusion, size, lifecycle, magnetic fields
    - **Planets:** Unique characteristics, atmosphere, discovery history
    - **Moons:** Formation, geological activity, exploration missions
    - **Asteroids:** Composition, classification, significance

### Step 3: Create lookup data structure
- Algorithm:
  - Create object `CELESTIAL_INFO_MAP: Record<string, CelestialBodyInfo>`
  - Map each object by its ID for O(1) lookup
  - Example: `{ 'earth': EARTH_INFO, 'mars': MARS_INFO, ... }`

### Step 4: Implement helper function
- Function signature:
  ```typescript
  export function getCelestialBodyInfo(id: string): CelestialBodyInfo | undefined
  ```
- Algorithm:
  1. Look up `id` in `CELESTIAL_INFO_MAP`
  2. Return object if found, undefined otherwise
  3. Consider adding console warning for debugging if ID not found

### Step 5: Create aggregated exports
- Export individual objects for direct access: `export const SUN_INFO = { ... }`
- Export map for lookup: `export const CELESTIAL_INFO_MAP = { ... }`
- Export helper function: `export function getCelestialBodyInfo(...)`
- Add JSDoc comments for all exports

## 7. Test Plan

### 7.1. Unit Tests
- **Test case 1:** Verify all 29 object IDs match IDs in `celestialData.ts`
  ```typescript
  describe('celestialBodyInfo', () => {
    it('should have info for all planets', () => {
      ALL_PLANETS.forEach(planet => {
        const info = getCelestialBodyInfo(planet.id);
        expect(info).toBeDefined();
        expect(info?.name).toBe(planet.name);
      });
    });
  });
  ```

- **Test case 2:** Validate data completeness
  ```typescript
  it('should have complete data for each object', () => {
    Object.values(CELESTIAL_INFO_MAP).forEach(info => {
      expect(info.id).toBeTruthy();
      expect(info.name).toBeTruthy();
      expect(info.description.length).toBeGreaterThan(10);
      expect(info.funFacts.length).toBeGreaterThanOrEqual(2);
      expect(info.funFacts.length).toBeLessThanOrEqual(3);
    });
  });
  ```

- **Test case 3:** Test helper function with invalid ID
  ```typescript
  it('should return undefined for non-existent ID', () => {
    const info = getCelestialBodyInfo('not-a-real-id');
    expect(info).toBeUndefined();
  });
  ```

- **Test case 4:** Verify type consistency
  ```typescript
  it('should have correct types for each category', () => {
    expect(SUN_INFO.type).toBe('star');
    expect(EARTH_INFO.type).toBe('planet');
    expect(LUNA_INFO.type).toBe('moon');
    expect(CERES_INFO.type).toBe('dwarf-planet');
  });
  ```

### 7.2. Manual Verification
- Review all descriptions for clarity and engagement
- Verify fun facts are scientifically accurate (cross-reference with NASA sources if needed)
- Ensure consistent tone and reading level across all entries
- Check that no comparative facts were included (per requirements)

### 7.3. Data Quality Checklist
- [ ] All 29 objects have complete information
- [ ] Descriptions are 1-2 sentences and engaging
- [ ] Each object has 2-3 fun facts
- [ ] Fun facts are educational/scientific (no comparisons)
- [ ] Image URLs are commented placeholders
- [ ] IDs match celestialData.ts exactly
- [ ] Types are correct (star/planet/moon/asteroid)
- [ ] No typos or grammatical errors

## 8. Estimated Time

**Time:** 2-3 hours
- Interface definition: 15 minutes
- Data entry for 29 objects: 2 hours (4 minutes per object average)
- Helper functions and exports: 15 minutes
- Unit tests: 30 minutes

## 9. Notes

- This task is data-heavy but foundational - quality matters more than speed
- User can provide NASA URLs later if they want to replace commented image placeholders
- Focus on making descriptions and facts engaging for students/educators
- Keep consistent formatting and structure across all entries for maintainability
