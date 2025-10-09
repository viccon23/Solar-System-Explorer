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

  it('should stay in xy-plane for zero inclination', () => {
    const pos = calculateOrbitalPosition(earthParams, 100);
    // z should be very close to 0 for zero inclination
    expect(Math.abs(pos.z)).toBeLessThan(1);
  });

  it('should have non-zero z for inclined orbit', () => {
    const inclinedParams: OrbitalParams = {
      ...earthParams,
      inclination: 30, // 30 degrees
    };
    const pos = calculateOrbitalPosition(inclinedParams, earthParams.orbitalPeriod / 4);
    // At quarter orbit, should have some z component
    expect(Math.abs(pos.z)).toBeGreaterThan(0);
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
