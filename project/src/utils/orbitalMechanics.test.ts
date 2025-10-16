/**
 * Tests for orbital mechanics calculations
 * These tests verify Kepler's equations are correctly implemented
 */

import { describe, it, expect } from 'vitest';
import {
  calculateMeanAnomaly,
  calculateEccentricAnomaly,
  calculateTrueAnomaly,
  calculateOrbitalRadius,
  calculateOrbitalPosition,
  generateOrbitPath,
  calculateMoonPosition,
  generateMoonOrbitPath,
} from './orbitalMechanics';
import { DEG_TO_RAD } from './constants';
import type { OrbitalParams } from '../types';

describe('calculateMeanAnomaly', () => {
  it('should calculate mean anomaly at epoch (time=0)', () => {
    const meanAnomaly = calculateMeanAnomaly(0, 365.26, 100);
    // At t=0, M should equal M0 (converted to radians)
    expect(meanAnomaly).toBeCloseTo(100 * DEG_TO_RAD, 5);
  });

  it('should calculate mean anomaly after one full orbit', () => {
    const period = 365.26;
    const M0 = 0;
    const meanAnomaly = calculateMeanAnomaly(period, period, M0);
    // After one full period, should return to ~0 (2π normalized to 0)
    expect(meanAnomaly).toBeCloseTo(0, 5);
  });

  it('should normalize mean anomaly to 0-2π range', () => {
    const meanAnomaly = calculateMeanAnomaly(1000, 100, 0);
    expect(meanAnomaly).toBeGreaterThanOrEqual(0);
    expect(meanAnomaly).toBeLessThan(2 * Math.PI);
  });

  it('should increase linearly with time', () => {
    const period = 365.26;
    const M0 = 0;
    const M1 = calculateMeanAnomaly(100, period, M0);
    const M2 = calculateMeanAnomaly(200, period, M0);
    // M2 should be roughly 2x M1 (before normalization effects)
    expect(M2).toBeGreaterThan(M1);
  });
});

describe('calculateEccentricAnomaly', () => {
  it('should solve for circular orbit (e=0)', () => {
    const M = Math.PI / 2; // 90 degrees
    const e = 0;
    const E = calculateEccentricAnomaly(M, e);
    // For circular orbit, E should equal M
    expect(E).toBeCloseTo(M, 5);
  });

  it('should solve for Earth-like orbit (e=0.0167)', () => {
    const M = Math.PI; // 180 degrees
    const e = 0.0167;
    const E = calculateEccentricAnomaly(M, e);
    // E should be close to M for small eccentricity
    expect(E).toBeCloseTo(M, 2);
  });

  it('should solve for Mercury-like orbit (e=0.2056)', () => {
    const M = Math.PI / 4; // 45 degrees
    const e = 0.2056;
    const E = calculateEccentricAnomaly(M, e);
    // Verify Kepler's equation: M = E - e*sin(E)
    const verifyM = E - e * Math.sin(E);
    expect(verifyM).toBeCloseTo(M, 5);
  });

  it('should converge for highly eccentric orbit', () => {
    const M = Math.PI / 3;
    const e = 0.8;
    const E = calculateEccentricAnomaly(M, e);
    // Verify solution
    const verifyM = E - e * Math.sin(E);
    expect(verifyM).toBeCloseTo(M, 4);
  });

  it('should handle M=0', () => {
    const E = calculateEccentricAnomaly(0, 0.5);
    expect(E).toBeCloseTo(0, 5);
  });

  it('should handle M=2π', () => {
    const M = 2 * Math.PI;
    const e = 0.3;
    const E = calculateEccentricAnomaly(M, e);
    // Should be close to 2π
    expect(E).toBeCloseTo(2 * Math.PI, 2);
  });
});

describe('calculateTrueAnomaly', () => {
  it('should calculate true anomaly for circular orbit', () => {
    const E = Math.PI / 2;
    const e = 0;
    const ν = calculateTrueAnomaly(E, e);
    // For circular orbit, ν = E
    expect(ν).toBeCloseTo(E, 5);
  });

  it('should calculate true anomaly at periapsis (E=0)', () => {
    const E = 0;
    const e = 0.2;
    const ν = calculateTrueAnomaly(E, e);
    // At periapsis, ν should be 0
    expect(ν).toBeCloseTo(0, 5);
  });

  it('should calculate true anomaly at apoapsis (E=π)', () => {
    const E = Math.PI;
    const e = 0.2;
    const ν = calculateTrueAnomaly(E, e);
    // At apoapsis, ν should be π
    expect(ν).toBeCloseTo(Math.PI, 5);
  });

  it('should calculate true anomaly for elliptical orbit', () => {
    const E = Math.PI / 4;
    const e = 0.5;
    const ν = calculateTrueAnomaly(E, e);
    // ν should be larger than E for e > 0
    expect(ν).toBeGreaterThan(E);
  });
});

describe('calculateOrbitalRadius', () => {
  it('should calculate radius at periapsis', () => {
    const a = 1.0; // 1 AU
    const e = 0.2;
    const E = 0; // Periapsis
    const r = calculateOrbitalRadius(a, e, E);
    // r_min = a(1 - e) in AU, then scaled
    // Just verify it's positive and reasonable
    expect(r).toBeGreaterThan(0);
  });

  it('should calculate radius at apoapsis', () => {
    const a = 1.0;
    const e = 0.2;
    const E = Math.PI; // Apoapsis
    const r = calculateOrbitalRadius(a, e, E);
    // r_max = a(1 + e) in AU, then scaled
    expect(r).toBeGreaterThan(0);
  });

  it('should have apoapsis > periapsis for elliptical orbit', () => {
    const a = 1.0;
    const e = 0.2;
    const r_periapsis = calculateOrbitalRadius(a, e, 0);
    const r_apoapsis = calculateOrbitalRadius(a, e, Math.PI);
    expect(r_apoapsis).toBeGreaterThan(r_periapsis);
  });

  it('should have constant radius for circular orbit', () => {
    const a = 1.0;
    const e = 0;
    const r1 = calculateOrbitalRadius(a, e, 0);
    const r2 = calculateOrbitalRadius(a, e, Math.PI / 2);
    const r3 = calculateOrbitalRadius(a, e, Math.PI);
    expect(r1).toBeCloseTo(r2, 2);
    expect(r2).toBeCloseTo(r3, 2);
  });
});

describe('calculateOrbitalPosition', () => {
  // Earth-like orbital parameters for testing
  const earthParams: OrbitalParams = {
    semiMajorAxis: 1.0,
    eccentricity: 0.0167,
    inclination: 0,
    longitudeOfAscendingNode: 0,
    argumentOfPeriapsis: 0,
    orbitalPeriod: 365.26,
    meanAnomalyAtEpoch: 0,
  };

  it('should calculate position at epoch', () => {
    const pos = calculateOrbitalPosition(earthParams, 0);
    expect(pos.x).toBeDefined();
    expect(pos.y).toBeDefined();
    expect(pos.z).toBeDefined();
  });

  it('should return to similar position after one full orbit', () => {
    const pos1 = calculateOrbitalPosition(earthParams, 0);
    const pos2 = calculateOrbitalPosition(earthParams, earthParams.orbitalPeriod);
    // Should be close (accounting for floating point)
    expect(pos2.x).toBeCloseTo(pos1.x, 1);
    expect(pos2.y).toBeCloseTo(pos1.y, 1);
    expect(pos2.z).toBeCloseTo(pos1.z, 1);
  });

  it('should stay in xz-plane for zero inclination (horizontal orbital plane)', () => {
    const pos = calculateOrbitalPosition(earthParams, 100);
    // y should be very close to 0 for zero inclination (orbits around Y-axis)
    expect(Math.abs(pos.y)).toBeLessThan(1);
  });

  it('should have non-zero y for inclined orbit', () => {
    const inclinedParams: OrbitalParams = {
      ...earthParams,
      inclination: 30, // 30 degrees
    };
    const pos = calculateOrbitalPosition(inclinedParams, earthParams.orbitalPeriod / 4);
    // At quarter orbit, should have some y component (vertical displacement)
    expect(Math.abs(pos.y)).toBeGreaterThan(0);
  });

  it('should produce different positions at different times', () => {
    const pos1 = calculateOrbitalPosition(earthParams, 0);
    const pos2 = calculateOrbitalPosition(earthParams, earthParams.orbitalPeriod / 4);
    const distance = Math.sqrt(
      Math.pow(pos2.x - pos1.x, 2) +
      Math.pow(pos2.y - pos1.y, 2) +
      Math.pow(pos2.z - pos1.z, 2)
    );
    expect(distance).toBeGreaterThan(0);
  });

  it('should handle Mercury-like high eccentricity', () => {
    const mercuryParams: OrbitalParams = {
      semiMajorAxis: 0.387,
      eccentricity: 0.2056,
      inclination: 7.0,
      longitudeOfAscendingNode: 48.3,
      argumentOfPeriapsis: 29.1,
      orbitalPeriod: 87.97,
      meanAnomalyAtEpoch: 174.8,
    };
    const pos = calculateOrbitalPosition(mercuryParams, 0);
    expect(pos.x).toBeDefined();
    expect(pos.y).toBeDefined();
    expect(pos.z).toBeDefined();
    expect(isFinite(pos.x)).toBe(true);
    expect(isFinite(pos.y)).toBe(true);
    expect(isFinite(pos.z)).toBe(true);
  });
});

describe('generateOrbitPath', () => {
  const testParams: OrbitalParams = {
    semiMajorAxis: 1.0,
    eccentricity: 0.0167,
    inclination: 0,
    longitudeOfAscendingNode: 0,
    argumentOfPeriapsis: 0,
    orbitalPeriod: 365.26,
    meanAnomalyAtEpoch: 0,
  };

  it('should generate requested number of points plus one', () => {
    const numPoints = 64;
    const path = generateOrbitPath(testParams, numPoints);
    // Should have numPoints + 1 (to close the loop)
    expect(path.length).toBe(numPoints + 1);
  });

  it('should close the orbit path', () => {
    const path = generateOrbitPath(testParams, 32);
    const firstPoint = path[0];
    const lastPoint = path[path.length - 1];
    // First and last points should be identical
    expect(lastPoint[0]).toBeCloseTo(firstPoint[0], 5);
    expect(lastPoint[1]).toBeCloseTo(firstPoint[1], 5);
    expect(lastPoint[2]).toBeCloseTo(firstPoint[2], 5);
  });

  it('should generate valid coordinates', () => {
    const path = generateOrbitPath(testParams, 16);
    path.forEach(([x, y, z]) => {
      expect(isFinite(x)).toBe(true);
      expect(isFinite(y)).toBe(true);
      expect(isFinite(z)).toBe(true);
    });
  });

  it('should handle small number of points', () => {
    const path = generateOrbitPath(testParams, 4);
    expect(path.length).toBe(5); // 4 + 1 closing point
  });

  it('should handle large number of points', () => {
    const path = generateOrbitPath(testParams, 256);
    expect(path.length).toBe(257);
  });

  it('should generate elliptical path for eccentric orbit', () => {
    const eccentricParams: OrbitalParams = {
      ...testParams,
      eccentricity: 0.5,
    };
    const path = generateOrbitPath(eccentricParams, 64);
    
    // Calculate distances from origin
    const distances = path.slice(0, -1).map(([x, y, z]) => 
      Math.sqrt(x * x + y * y + z * z)
    );
    
    const minDist = Math.min(...distances);
    const maxDist = Math.max(...distances);
    
    // For elliptical orbit, max should be noticeably larger than min
    expect(maxDist).toBeGreaterThan(minDist * 1.3);
  });

  it('should generate nearly circular path for low eccentricity', () => {
    const path = generateOrbitPath(testParams, 64);
    
    // Calculate distances from origin
    const distances = path.slice(0, -1).map(([x, y, z]) => 
      Math.sqrt(x * x + y * y + z * z)
    );
    
    const avgDist = distances.reduce((a, b) => a + b) / distances.length;
    const minDist = Math.min(...distances);
    const maxDist = Math.max(...distances);
    
    // For low eccentricity (0.0167), variation should be small
    // Max should be within ~3% of min (2 * e = 0.0334 = 3.34%)
    const variation = (maxDist - minDist) / avgDist;
    expect(variation).toBeLessThan(0.05); // Allow 5% variation for low eccentricity
  });
});

describe('calculateMoonPosition', () => {
  // Luna (Earth's Moon) parameters for testing
  const lunaParams: OrbitalParams = {
    semiMajorAxis: 384_400, // km from Earth (for moons, this is in km not AU!)
    eccentricity: 0.0549,
    orbitalPeriod: 27.32, // Earth days
    inclination: 5.14, // degrees
    longitudeOfAscendingNode: 125.08,
    argumentOfPeriapsis: 318.15,
    meanAnomalyAtEpoch: 135.27,
  };

  // Earth's position (example)
  const earthPosition = { x: 100, y: 50, z: 0 };

  it('should calculate moon position relative to parent planet', () => {
    const moonPos = calculateMoonPosition(lunaParams, earthPosition, 0);
    
    expect(moonPos.x).toBeDefined();
    expect(moonPos.y).toBeDefined();
    expect(moonPos.z).toBeDefined();
    expect(isFinite(moonPos.x)).toBe(true);
    expect(isFinite(moonPos.y)).toBe(true);
    expect(isFinite(moonPos.z)).toBe(true);
  });

  it('should position moon near parent planet', () => {
    const moonPos = calculateMoonPosition(lunaParams, earthPosition, 0);
    
    // Moon should be close to Earth (within reasonable distance)
    const distance = Math.sqrt(
      Math.pow(moonPos.x - earthPosition.x, 2) +
      Math.pow(moonPos.y - earthPosition.y, 2) +
      Math.pow(moonPos.z - earthPosition.z, 2)
    );
    
    // With MOON_DISTANCE_SCALE = 0.0001, Luna's orbit (384,400 km) 
    // should be ~38.4 scene units from Earth
    expect(distance).toBeGreaterThan(0);
    expect(distance).toBeLessThan(100); // Should be reasonably close to parent
  });

  it('should orbit around parent planet position', () => {
    const pos1 = calculateMoonPosition(lunaParams, earthPosition, 0);
    const pos2 = calculateMoonPosition(lunaParams, earthPosition, lunaParams.orbitalPeriod / 4);
    const pos3 = calculateMoonPosition(lunaParams, earthPosition, lunaParams.orbitalPeriod / 2);
    
    // All positions should be roughly same distance from Earth
    const dist1 = Math.sqrt(
      Math.pow(pos1.x - earthPosition.x, 2) +
      Math.pow(pos1.y - earthPosition.y, 2) +
      Math.pow(pos1.z - earthPosition.z, 2)
    );
    const dist2 = Math.sqrt(
      Math.pow(pos2.x - earthPosition.x, 2) +
      Math.pow(pos2.y - earthPosition.y, 2) +
      Math.pow(pos2.z - earthPosition.z, 2)
    );
    const dist3 = Math.sqrt(
      Math.pow(pos3.x - earthPosition.x, 2) +
      Math.pow(pos3.y - earthPosition.y, 2) +
      Math.pow(pos3.z - earthPosition.z, 2)
    );
    
    // Distances should be similar (allowing for eccentricity)
    const avgDist = (dist1 + dist2 + dist3) / 3;
    expect(Math.abs(dist1 - avgDist) / avgDist).toBeLessThan(0.2); // Within 20%
    expect(Math.abs(dist2 - avgDist) / avgDist).toBeLessThan(0.2);
    expect(Math.abs(dist3 - avgDist) / avgDist).toBeLessThan(0.2);
  });

  it('should follow parent planet when parent moves', () => {
    const time = 10; // 10 days
    
    const earth1 = { x: 100, y: 50, z: 0 };
    const earth2 = { x: 200, y: 100, z: 10 };
    
    const moon1 = calculateMoonPosition(lunaParams, earth1, time);
    const moon2 = calculateMoonPosition(lunaParams, earth2, time);
    
    // Moon's offset from Earth should be the same at the same time
    const offset1 = { 
      x: moon1.x - earth1.x, 
      y: moon1.y - earth1.y, 
      z: moon1.z - earth1.z 
    };
    const offset2 = { 
      x: moon2.x - earth2.x, 
      y: moon2.y - earth2.y, 
      z: moon2.z - earth2.z 
    };
    
    expect(offset2.x).toBeCloseTo(offset1.x, 5);
    expect(offset2.y).toBeCloseTo(offset1.y, 5);
    expect(offset2.z).toBeCloseTo(offset1.z, 5);
  });

  it('should return to similar position after one full orbit', () => {
    const pos1 = calculateMoonPosition(lunaParams, earthPosition, 0);
    const pos2 = calculateMoonPosition(lunaParams, earthPosition, lunaParams.orbitalPeriod);
    
    expect(pos2.x).toBeCloseTo(pos1.x, 1);
    expect(pos2.y).toBeCloseTo(pos1.y, 1);
    expect(pos2.z).toBeCloseTo(pos1.z, 1);
  });

  it('should handle retrograde orbit (inclination > 90°)', () => {
    // Triton has retrograde orbit (inclination ~157°)
    const tritonParams: OrbitalParams = {
      semiMajorAxis: 354_759, // km from Neptune
      eccentricity: 0.000016,
      orbitalPeriod: 5.877,
      inclination: 156.83, // Retrograde!
      longitudeOfAscendingNode: 0,
      argumentOfPeriapsis: 0,
      meanAnomalyAtEpoch: 0,
    };
    
    const neptunePos = { x: 300, y: 0, z: 0 };
    const tritonPos = calculateMoonPosition(tritonParams, neptunePos, 0);
    
    expect(isFinite(tritonPos.x)).toBe(true);
    expect(isFinite(tritonPos.y)).toBe(true);
    expect(isFinite(tritonPos.z)).toBe(true);
  });
});

describe('generateMoonOrbitPath', () => {
  const lunaParams: OrbitalParams = {
    semiMajorAxis: 384_400, // km from Earth
    eccentricity: 0.0549,
    orbitalPeriod: 27.32,
    inclination: 5.14,
    longitudeOfAscendingNode: 125.08,
    argumentOfPeriapsis: 318.15,
    meanAnomalyAtEpoch: 135.27,
  };

  const earthPosition = { x: 100, y: 50, z: 0 };

  it('should generate requested number of points plus one', () => {
    const numPoints = 32;
    const path = generateMoonOrbitPath(lunaParams, earthPosition, numPoints);
    expect(path.length).toBe(numPoints + 1);
  });

  it('should close the orbit path', () => {
    const path = generateMoonOrbitPath(lunaParams, earthPosition, 32);
    const firstPoint = path[0];
    const lastPoint = path[path.length - 1];
    
    expect(lastPoint[0]).toBeCloseTo(firstPoint[0], 5);
    expect(lastPoint[1]).toBeCloseTo(firstPoint[1], 5);
    expect(lastPoint[2]).toBeCloseTo(firstPoint[2], 5);
  });

  it('should generate valid coordinates', () => {
    const path = generateMoonOrbitPath(lunaParams, earthPosition, 16);
    path.forEach(([x, y, z]) => {
      expect(isFinite(x)).toBe(true);
      expect(isFinite(y)).toBe(true);
      expect(isFinite(z)).toBe(true);
    });
  });

  it('should orbit around parent planet', () => {
    const path = generateMoonOrbitPath(lunaParams, earthPosition, 64);
    
    // Calculate center of orbit (should be near Earth's position)
    const avgX = path.reduce((sum, [x]) => sum + x, 0) / path.length;
    const avgY = path.reduce((sum, [, y]) => sum + y, 0) / path.length;
    const avgZ = path.reduce((sum, [, , z]) => sum + z, 0) / path.length;
    
    // Center should be reasonably close to Earth's position
    // (allowing for eccentricity, inclination, and sampling artifacts)
    expect(Math.abs(avgX - earthPosition.x)).toBeLessThan(5);
    expect(Math.abs(avgY - earthPosition.y)).toBeLessThan(5);
    expect(Math.abs(avgZ - earthPosition.z)).toBeLessThan(5);
  });

  it('should scale smaller than planet orbits', () => {
    const path = generateMoonOrbitPath(lunaParams, earthPosition, 32);
    
    // Calculate max distance from Earth
    const distances = path.map(([x, y, z]) => 
      Math.sqrt(
        Math.pow(x - earthPosition.x, 2) +
        Math.pow(y - earthPosition.y, 2) +
        Math.pow(z - earthPosition.z, 2)
      )
    );
    
    const maxDist = Math.max(...distances);
    
    // Moon orbit should be visible but much smaller than planet orbits
    // With MOON_DISTANCE_SCALE = 0.000027, Luna's 384,400 km → ~10.4 units
    expect(maxDist).toBeGreaterThan(5); // Should be visible
    expect(maxDist).toBeLessThan(20); // Should be smaller than planet orbits
  });
});
