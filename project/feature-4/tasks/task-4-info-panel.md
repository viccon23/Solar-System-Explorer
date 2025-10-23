# Task 4: InfoPanel Component

## 1. Description

Create an information panel component that displays educational content when a celestial body is selected. The panel should have a modern glassmorphism design with smooth animations and be positioned in the bottom-right corner of the screen.

## 2. Parent Feature

- [Feature-4 PRD](../PRD.md)
- [Task Plan](../TASK_PLAN.md)

## 3. Acceptance Criteria

- **AC-1:** Create `InfoPanel.tsx` component in `src/components/` directory
- **AC-2:** Create `InfoPanel.module.css` for styling
- **AC-3:** Panel displays only when `cameraState === CameraState.LOCKED` (after camera arrives)
- **AC-4:** Panel shows all required information sections:
  - Header with object name and type badge
  - Description (1-2 sentences)
  - Orbital data (distance, period, eccentricity, inclination)
  - Physical properties (radius, mass, rotation period, axial tilt)
  - Fun facts (2-3 bullets)
- **AC-5:** Panel has close button (X icon) in top-right corner
- **AC-6:** Panel animates in with fade + slide from right (300ms)
- **AC-7:** Panel animates out with fade + slide to right (200ms)
- **AC-8:** Glassmorphism styling with translucent background
- **AC-9:** Panel is responsive (works on different screen sizes)
- **AC-10:** ESC key closes panel
- **AC-11:** Clicking outside panel closes it
- **AC-12:** Zero console errors or warnings

## 4. Files to be Modified/Created

### New Files
- `src/components/InfoPanel.tsx` - Main component
- `src/components/InfoPanel.module.css` - Styling

### Modified Files
- `src/App.tsx` - Include InfoPanel component

### Files to Reference (read-only)
- `src/store/useAppStore.ts` - Read `selectedBodyId`, `cameraState`
- `src/data/celestialBodyInfo.ts` - Fetch information with `getCelestialBodyInfo()`
- `src/data/celestialData.ts` - Fetch orbital/physical data

## 5. Dependencies

- Task 1 (Data structure) - Required
- Task 2 (Store) - Required for state access

## 6. Low-Level Steps (Ordered, information-dense)

### Step 1: Create InfoPanel component structure
- File: `src/components/InfoPanel.tsx`
- Algorithm:
  ```typescript
  import React, { useEffect, useState, useRef } from 'react';
  import { useSelectedBodyId, useCameraState, useDeselectBody } from '../store/useAppStore';
  import { getCelestialBodyInfo } from '../data/celestialBodyInfo';
  import { getCelestialBody } from '../data/celestialData';
  import { CameraState } from '../types';
  import styles from './InfoPanel.module.css';
  
  export const InfoPanel: React.FC = () => {
    const selectedBodyId = useSelectedBodyId();
    const cameraState = useCameraState();
    const deselectBody = useDeselectBody();
    const panelRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    
    // Get information and data
    const info = selectedBodyId ? getCelestialBodyInfo(selectedBodyId) : null;
    const bodyData = selectedBodyId ? getCelestialBody(selectedBodyId) : null;
    
    // Show panel only when camera is locked
    useEffect(() => {
      if (cameraState === CameraState.LOCKED && selectedBodyId && info) {
        const timer = setTimeout(() => setIsVisible(true), 200);
        return () => clearTimeout(timer);
      } else {
        setIsVisible(false);
      }
    }, [cameraState, selectedBodyId, info]);
    
    // ... rest of component
  };
  ```

### Step 2: Implement ESC key handler
- Algorithm:
  ```typescript
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedBodyId) {
        deselectBody();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [selectedBodyId, deselectBody]);
  ```

### Step 3: Implement click-outside handler
- Algorithm:
  ```typescript
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        deselectBody();
      }
    };
    
    if (isVisible) {
      // Delay adding listener to avoid immediate trigger from selection click
      const timer = setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside);
      }, 100);
      
      return () => {
        clearTimeout(timer);
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isVisible, deselectBody]);
  ```

### Step 4: Create panel JSX structure
- Algorithm:
  ```tsx
  if (!isVisible || !info || !bodyData) return null;
  
  return (
    <div ref={panelRef} className={`${styles.panel} ${styles.visible}`}>
      <button className={styles.closeButton} onClick={deselectBody}>
        ✕
      </button>
      
      <div className={styles.header}>
        <h2 className={styles.name}>{info.name}</h2>
        <span className={styles.typeBadge}>{info.type}</span>
      </div>
      
      <p className={styles.description}>{info.description}</p>
      
      {/* Orbital Data Section (if applicable) */}
      {'semiMajorAxis' in bodyData && (
        <div className={styles.section}>
          <h3>📊 Orbital Characteristics</h3>
          <ul className={styles.dataList}>
            <li>Distance: {formatDistance(bodyData)} from {getParentName(bodyData)}</li>
            <li>Orbital Period: {formatOrbitalPeriod(bodyData.orbitalPeriod)}</li>
            <li>Eccentricity: {bodyData.eccentricity.toFixed(3)} ({describeEccentricity(bodyData.eccentricity)})</li>
            <li>Inclination: {bodyData.inclination.toFixed(2)}°</li>
          </ul>
        </div>
      )}
      
      {/* Physical Properties Section */}
      <div className={styles.section}>
        <h3>🌍 Physical Properties</h3>
        <ul className={styles.dataList}>
          <li>Radius: {bodyData.radius.toLocaleString()} km</li>
          <li>Mass: {formatMass(bodyData)}</li>
          {'rotationPeriod' in bodyData && (
            <li>Rotation Period: {formatRotationPeriod(bodyData.rotationPeriod)}</li>
          )}
          {'axialTilt' in bodyData && (
            <li>Axial Tilt: {bodyData.axialTilt.toFixed(1)}°</li>
          )}
        </ul>
      </div>
      
      {/* Fun Facts Section */}
      <div className={styles.section}>
        <h3>💡 Interesting Facts</h3>
        <ul className={styles.factsList}>
          {info.funFacts.map((fact, index) => (
            <li key={index}>{fact}</li>
          ))}
        </ul>
      </div>
    </div>
  );
  ```

### Step 5: Create helper formatting functions
- Algorithm:
  ```typescript
  function formatDistance(body: any): string {
    if (body.type === 'moon') {
      return `${body.semiMajorAxis.toLocaleString()} km`;
    }
    return `${body.semiMajorAxis.toFixed(2)} AU`;
  }
  
  function formatOrbitalPeriod(days: number): string {
    if (days < 1) return `${(days * 24).toFixed(1)} hours`;
    if (days < 365) return `${days.toFixed(1)} Earth days`;
    const years = days / 365.26;
    return `${years.toFixed(2)} Earth years`;
  }
  
  function formatRotationPeriod(days: number): string {
    if (days < 1) return `${(days * 24).toFixed(1)} hours`;
    return `${days.toFixed(2)} Earth days`;
  }
  
  function formatMass(body: any): string {
    const earthMass = 5.972e24;
    const ratio = body.mass / earthMass;
    if (ratio < 0.01) return `${body.mass.toExponential(2)} kg`;
    return `${ratio.toFixed(2)} Earth masses`;
  }
  
  function describeEccentricity(e: number): string {
    if (e < 0.05) return 'Nearly circular';
    if (e < 0.15) return 'Slightly elliptical';
    if (e < 0.3) return 'Moderately elliptical';
    return 'Highly elliptical';
  }
  
  function getParentName(body: any): string {
    if (body.type === 'moon') {
      return body.parentBodyId.charAt(0).toUpperCase() + body.parentBodyId.slice(1);
    }
    return 'Sun';
  }
  ```

### Step 6: Create CSS styling with glassmorphism
- File: `src/components/InfoPanel.module.css`
- Algorithm:
  ```css
  .panel {
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 450px;
    max-width: 90vw;
    max-height: 80vh;
    overflow-y: auto;
    
    /* Glassmorphism */
    background: rgba(10, 15, 35, 0.85);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
    
    padding: 24px;
    color: #ffffff;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    
    /* Animation */
    opacity: 0;
    transform: translateX(50px);
    transition: opacity 300ms ease-out, transform 300ms ease-out;
    pointer-events: none;
    z-index: 1000;
  }
  
  .panel.visible {
    opacity: 1;
    transform: translateX(0);
    pointer-events: all;
  }
  
  /* ... rest of styles for header, sections, lists, etc. */
  ```

### Step 7: Integrate in App.tsx
- File: `src/App.tsx`
- Add import and render InfoPanel:
  ```tsx
  import { InfoPanel } from './components/InfoPanel';
  
  function App() {
    return (
      <>
        <Canvas>
          {/* ... existing scene */}
        </Canvas>
        <SimulationControls />
        <ControlsHelp />
        <InfoPanel /> {/* Add this */}
      </>
    );
  }
  ```

## 7. Test Plan

### 7.1. Visual Testing (Primary)
- Verify panel appears after camera arrives at object
- Check all sections render correctly
- Confirm glassmorphism effect is visible
- Test animations (smooth fade + slide)
- Verify responsive design on different screen sizes

### 7.2. Interaction Testing
- Click close button → panel closes
- Press ESC key → panel closes
- Click outside panel → panel closes
- Click inside panel → panel stays open

### 7.3. Data Accuracy Testing
- Verify all 29 objects display correct information
- Check orbital data formatting
- Verify fun facts match celestialBodyInfo.ts

## 8. Estimated Time

**Time:** 2-3 hours
- Component structure: 45 minutes
- Styling with CSS: 1 hour
- Helper functions: 30 minutes
- Testing and polish: 45 minutes

## 9. Notes

- Panel should not appear until camera animation completes (synchronized)
- Click-outside handler needs slight delay to avoid immediate trigger
- Glassmorphism works best with dark background (space is perfect)
- Consider mobile responsiveness (smaller screens)
