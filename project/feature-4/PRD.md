# Product Requirements Document: Interactive Celestial Body Information Panel

**Version:** 1.0  
**Status:** DRAFT - Awaiting Human Approval  
**Date:** October 20, 2025

## 1. Overview

### 1.1. Objective
To enable users to click on any named celestial object (planets, moons, named asteroids, Sun) in the 3D solar system and view an elegant information panel with key astronomical data and interesting facts.

### 1.2. Background
Users currently have a visually stunning solar system but no way to learn about the celestial bodies they're viewing. Adding clickable objects with informative panels will transform the app from a passive visualization into an interactive educational tool.

### 1.3. Target Audience
- Students learning about the solar system
- Space enthusiasts wanting to explore astronomical data
- Educators demonstrating planetary science concepts
- Casual users curious about celestial objects

### 1.4. In Scope
- **Click-to-select** interaction for all named celestial bodies:
  - Sun (1 object)
  - All 8 planets (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune)
  - All 14 moons currently in the simulation
  - All 5 named asteroids (Ceres, Vesta, Pallas, Hygiea, Eros)
  - **Total: 29 clickable objects**
- **Cinematic camera animation** that flies to clicked object:
  - Smooth camera interpolation from current position to optimal viewing position
  - Calculated viewing distance based on object size (e.g., closer for small moons, farther for gas giants)
  - Camera locks onto object and follows its orbital motion
  - Releases when user clicks elsewhere or closes panel
- **Information panel** displaying:
  - Object name and type
  - Key orbital parameters (distance, period, eccentricity, inclination)
  - Physical properties (radius, mass, rotation period, axial tilt)
  - 2-3 scientific/educational facts per object
  - Optional: Reference image URL (commented placeholder for future use)
- **Fluid UI animations** (fade in/out, smooth transitions)
- **Panel appears after camera arrives** at object (synchronized timing)
- **Close functionality** (X button, ESC key, and click elsewhere to deselect)

### 1.5. Out of Scope
- Procedural asteroids (10,000+ unnamed asteroids in the belt) - only named asteroids are clickable
- Orbit path lines (not interactive objects themselves)
- 3D object highlighting/hover effects (may be added in future feature)
- External API calls - all data will be hardcoded for performance and reliability
- Deep-dive scientific data (spectral analysis, atmospheric composition, detailed geology)
- Comparative views (side-by-side planet comparisons)
- Multiple objects selected simultaneously
- Camera collision detection with other celestial bodies during flight

---

## 2. User Stories

### 2.1. User Story 1
As a **student**, I want to **click on Earth** so that **I can learn its orbital period, distance from the Sun, and interesting facts about my home planet**.

### 2.2. User Story 2
As a **space enthusiast**, I want to **click on Jupiter's moon Europa** so that **I can see its orbital characteristics and learn why it's a candidate for extraterrestrial life**.

### 2.3. User Story 3
As an **educator**, I want to **click on different planets during a presentation** so that **I can show students comparative data like orbital periods and distances**.

### 2.4. User Story 4
As a **curious user**, I want to **click on the asteroid Ceres** so that **I can discover why it's classified as a dwarf planet and learn about its unique properties**.

### 2.5. User Story 5
As a **user exploring the solar system**, I want to **close the information panel easily** so that **I can return to observing the full 3D scene without obstructions**.

### 2.6. User Story 6
As a **user**, I want **the camera to smoothly fly to a celestial body when I click it** so that **I can get a close-up view and learn about it without manually navigating**.

### 2.7. User Story 7
As a **user viewing Jupiter's information**, I want **the camera to follow Jupiter as it orbits** so that **I can observe its motion while reading the data**.

---

## 3. Functional Requirements

### 3.1. Click Detection & Selection
- **FR-1.1:** Users can click on any rendered 3D celestial body (planets, moons, asteroids, Sun) to select it
- **FR-1.2:** Three.js raycasting must be used to detect which object was clicked in 3D space
- **FR-1.3:** Only one object can be selected at a time
- **FR-1.4:** Clicking on empty space deselects the current object and closes the panel
- **FR-1.5:** Clicking on a different object while one is selected switches the panel content instantly

### 3.2. Information Panel Component
- **FR-2.1:** Panel must display when an object is selected
- **FR-2.2:** Panel must contain the following data sections:
  - **Header:** Object name (large text) and type badge (planet/moon/asteroid/star)
  - **Orbital Data Section:**
    - Semi-major axis (distance from parent body) in AU or km
    - Orbital period in Earth days/years
    - Eccentricity (orbital shape: circular vs. elliptical)
    - Inclination (orbital tilt in degrees)
  - **Physical Properties Section:**
    - Radius in kilometers
    - Mass in Earth masses (or kg for small objects)
    - Rotation period (day length)
    - Axial tilt in degrees
  - **Interesting Facts Section:**
    - 2-3 bullet points with engaging, educational facts
  - **Optional Image Section:**
    - Thumbnail image (if URL provided)
- **FR-2.3:** Panel must have a close button (X icon) in the top-right corner
- **FR-2.4:** Panel must be styled with modern UI design (glassmorphism/translucent background recommended)

### 3.3. Data Structure & Storage
- **FR-3.1:** Create a new data file `celestialBodyInfo.ts` in `src/data/` directory
- **FR-3.2:** Define TypeScript interface `CelestialBodyInfo` with all required fields
- **FR-3.3:** Hardcode comprehensive information for all 29 clickable objects
- **FR-3.4:** Data must include fields for:
  - `id` (matching existing celestial body IDs)
  - `name` (display name)
  - `type` (star/planet/moon/asteroid/dwarf-planet)
  - `description` (short 1-2 sentence summary)
  - `imageUrl` (optional, public domain NASA image URL)
  - `funFacts` (array of 2-3 interesting facts)
  - Orbital and physical properties (pulled from existing `celestialData.ts` or calculated)
- **FR-3.5:** Provide helper function `getCelestialBodyInfo(id: string)` for easy lookup

### 3.4. State Management
- **FR-4.1:** Add `selectedBodyId: string | null` to Zustand store
- **FR-4.2:** Provide `setSelectedBodyId(id: string | null)` action
- **FR-4.3:** Store should track which object is currently selected

### 3.5. Camera Animation System
- **FR-5.1:** When user clicks on a celestial body, camera must smoothly animate to an optimal viewing position
- **FR-5.2:** Viewing position must be calculated based on object size:
  - Small objects (moons, asteroids): 3-5x object radius distance
  - Medium objects (terrestrial planets): 4-6x object radius distance
  - Large objects (gas giants): 5-8x object radius distance
  - Sun: 10x radius distance
- **FR-5.3:** Camera animation must use smooth easing (ease-in-out) over 1.5-2.5 seconds (distance-dependent)
- **FR-5.4:** Camera must "look at" the selected object's center during and after animation
- **FR-5.5:** Once camera arrives, it must follow the object's orbital motion (locked camera mode)
- **FR-5.6:** Camera must smoothly release and return to free-fly mode when object is deselected
- **FR-5.7:** Prevent user clicks during camera animation (or queue the next selection)

### 3.6. UI/UX Interactions
- **FR-6.1:** Info panel must appear AFTER camera arrives at object (synchronized)
- **FR-6.2:** Panel must animate in smoothly (fade + slide from right side)
- **FR-6.3:** Panel must animate out smoothly when closed
- **FR-6.4:** Panel must be positioned in bottom-right corner (fixed, not following 3D object)
- **FR-6.5:** Panel must be responsive and work on different screen sizes
- **FR-6.6:** Clicking the close button, pressing ESC key, or clicking elsewhere should deselect object
- **FR-6.7:** Clicking on the same selected object again keeps panel open (no toggle-close behavior)

---

## 4. Non-Functional Requirements

### 4.1. Performance
- **NFR-1:** Click detection must respond within 50ms (perceived as instant)
- **NFR-2:** Panel rendering must not affect 3D scene frame rate (maintain 60 FPS)
- **NFR-3:** Panel animations must be smooth (60 FPS, hardware-accelerated CSS)

### 4.2. Usability
- **NFR-4:** Panel text must be readable (minimum 14px font size, high contrast)
- **NFR-5:** Click targets for 3D objects must be accurate (raycasting precision)
- **NFR-6:** Panel must be intuitive - no instructions needed

### 4.3. Maintainability
- **NFR-7:** Information data must be easily updatable (centralized in one file)
- **NFR-8:** Adding new celestial objects should require minimal code changes
- **NFR-9:** Code must follow existing architectural patterns (PAD.md compliance)

### 4.4. Accessibility
- **NFR-10:** Panel must be keyboard navigable (ESC to close)
- **NFR-11:** Consider ARIA labels for screen readers (good to have, not blocking)

---

## 5. User Interface and User Experience (UI/UX)

### 5.1. Panel Design Concept
**Visual Style:** Modern glassmorphism with translucent background  
**Position:** Fixed overlay in bottom-right or right-side of screen  
**Width:** 400-500px (desktop), 90% screen width (mobile)  
**Layout:** Vertically scrollable card with sections

**Suggested Structure:**
```
┌─────────────────────────────────────┐
│  [X Close]                          │
│                                     │
│  JUPITER          [Planet]          │
│  ─────────────────────────────      │
│  "The largest planet in our solar   │
│   system, a gas giant with 79 moons"│
│                                     │
│  [Optional: Image thumbnail]        │
│                                     │
│  📊 Orbital Characteristics         │
│  • Distance: 5.2 AU from Sun        │
│  • Orbital Period: 11.86 years      │
│  • Eccentricity: 0.048 (circular)   │
│  • Inclination: 1.31°               │
│                                     │
│  🌍 Physical Properties             │
│  • Radius: 69,911 km                │
│  • Mass: 317.8 Earth masses         │
│  • Day Length: 9.93 hours           │
│  • Axial Tilt: 3.13°                │
│                                     │
│  💡 Fun Facts                       │
│  • Has the strongest magnetic       │
│    field of any planet              │
│  • The Great Red Spot is a storm    │
│    larger than Earth                │
│  • Could fit 1,300 Earths inside    │
│                                     │
└─────────────────────────────────────┘
```

### 5.2. User Flow
1. User clicks on a celestial body in 3D scene
2. Raycasting detects which object was clicked
3. `selectedBodyId` is set in Zustand store
4. InfoPanel component reads `selectedBodyId` and fetches data
5. Panel animates in from right side with fade effect
6. User reads information
7. User clicks close button OR clicks elsewhere in scene
8. `selectedBodyId` is cleared
9. Panel animates out

### 5.3. Animation Specifications
- **Entry Animation:** 300ms ease-out, fade opacity 0→1, slide-in from right 50px
- **Exit Animation:** 200ms ease-in, fade opacity 1→0, slide-out to right 50px
- **Hover Effects:** Close button scales 1.0→1.1 on hover

---

## 6. Metrics of Success

### 6.1. Engagement Metrics
- **M-1:** Users click on at least 3 different celestial bodies per session (indicates exploration)
- **M-2:** Average panel view time > 5 seconds (indicates information is being read)

### 6.2. Technical Metrics
- **M-3:** Zero click detection failures (accurate raycasting)
- **M-4:** Panel render time < 50ms (perceived instant)
- **M-5:** Maintain 60 FPS with panel open

### 6.3. Quality Metrics
- **M-6:** Zero console errors related to info panel
- **M-7:** 100% of clickable objects have complete information data

---

## 7. Acceptance Criteria

### 7.1. Selection & Interaction
- **AC-1:** Given the 3D scene is loaded, when I click on Earth, then Earth is selected and the info panel appears
- **AC-2:** Given Earth is selected, when I click on Mars, then the panel instantly switches to show Mars's information
- **AC-3:** Given Jupiter is selected, when I click on empty space, then the selection is cleared and the panel closes
- **AC-4:** Given no object is selected, when I click on the Sun, then the Sun's information panel appears
- **AC-5:** Given Europa is selected, when I press ESC key, then the panel closes

### 7.2. Data Completeness
- **AC-6:** Given I select any of the 8 planets, when the panel loads, then I see complete orbital data, physical properties, and 2-3 fun facts
- **AC-7:** Given I select any of the 14 moons, when the panel loads, then I see moon-specific data including parent planet reference
- **AC-8:** Given I select any of the 5 named asteroids, when the panel loads, then I see asteroid-specific data and classification
- **AC-9:** Given I select the Sun, when the panel loads, then I see star-specific data (no orbital parameters, but luminosity and properties)

### 7.3. Visual Quality
- **AC-10:** Given the panel is open, when I observe the 3D scene, then the panel has translucent background and does not fully block the view
- **AC-11:** Given the panel appears, when I observe the animation, then it smoothly fades and slides in within 300ms
- **AC-12:** Given the panel is open, when I click the close button, then it smoothly animates out within 200ms

### 7.4. Performance
- **AC-13:** Given I rapidly click between 5 different objects, when I monitor the frame rate, then it remains above 55 FPS
- **AC-14:** Given I click on a planet, when I measure the time until panel appears, then it is less than 100ms

---

## 8. Technical Decisions

### 8.1. Architecture
- **Raycasting:** Use Three.js raycasting with `@react-three/fiber` integration
- **Click Handler:** Implement in `SolarSystemScene.tsx` or create dedicated `useRaycasting.ts` hook
- **Component:** Create new `InfoPanel.tsx` component in `src/components/`
- **Styling:** Use CSS Modules (`InfoPanel.module.css`)

### 8.2. Technologies
- **No new dependencies required** - use existing stack:
  - React for UI component
  - Zustand for selection state
  - Three.js raycasting for click detection
  - CSS Modules for styling with animations

### 8.3. Data Model
**New File:** `src/data/celestialBodyInfo.ts`

```typescript
export interface CelestialBodyInfo {
  id: string;
  name: string;
  type: 'star' | 'planet' | 'dwarf-planet' | 'moon' | 'asteroid';
  description: string; // 1-2 sentence summary
  imageUrl?: string; // Optional NASA public domain image
  funFacts: string[]; // 2-3 interesting facts
  // Orbital data (null for non-orbiting bodies like Sun)
  orbitalData?: {
    semiMajorAxis: number; // AU or km
    semiMajorAxisUnit: 'AU' | 'km';
    orbitalPeriod: number; // Earth days
    orbitalPeriodDisplay: string; // "365.26 days (1 year)"
    eccentricity: number;
    eccentricityDescription: string; // "Nearly circular" or "Highly elliptical"
    inclination: number; // degrees
  };
  // Physical properties
  physicalData: {
    radius: number; // km
    mass: number; // kg
    massDisplay: string; // "1 Earth mass" or "317.8 Earth masses"
    rotationPeriod: number; // Earth days
    rotationPeriodDisplay: string; // "23.93 hours"
    axialTilt: number; // degrees
  };
}
```

### 8.4. Implementation Plan Overview
1. **Task 1:** Create data structure and populate information for all 29 objects
2. **Task 2:** Extend Zustand store with selection state and camera target
3. **Task 3:** Implement raycasting click detection system
4. **Task 4:** Create InfoPanel component with styling and animations
5. **Task 5:** Implement camera animation system (fly-to-object)
6. **Task 6:** Implement camera lock & follow system (orbital tracking)
7. **Task 7:** Integrate all systems (raycasting → camera → panel)
8. **Task 8:** Polish UX, timing, and edge cases
9. **Task 9:** Human testing and validation

---

## 9. Human Review Decisions (APPROVED)

### 9.1. Data Content Decisions ✅
- **Q1 Answer:** Scientific/educational facts only (no comparative facts)
- **Q2 Answer:** Include image URLs as commented placeholders (user may add later)
- **Q3 Answer:** Moon names without explicit parent planet label (visually obvious in 3D scene)

### 9.2. UX Decisions ✅
- **Q4 Answer:** Clicking same object keeps panel open (no toggle behavior)
- **Q5 Answer:** **Camera flies to object (Option C)** - most immersive experience
  - Fixed bottom-right panel position (doesn't follow object in screen space)
  - Camera locks onto and follows object in 3D space
- **Q6 Answer:** No hover indicators in this feature (may be added later)

### 9.3. Data Generation ✅
- Agent will generate scientific facts based on astronomy knowledge
- User will review during testing and can provide NASA URLs for corrections if needed

---

## 10. Next Steps

1. **Human Review:** Please review this PRD and provide feedback on:
   - Scope and requirements
   - Answers to open questions above
   - Any additional features or constraints

2. **Approval:** Once approved, I will proceed to create the task plan following `plan.md` workflow

3. **Implementation:** Break down into 6-8 tasks and implement following TDD for data/utilities, implementation-first for UI components

4. **Validation:** Create human testing script and execute automated tests

---

**Status:** ✅ Ready for Human Review
