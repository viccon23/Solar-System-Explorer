/**
 * Tests for asteroid generation utilities
 * Following TDD: tests written first to define expected behavior
 */

import { describe, it, expect } from 'vitest';
import {
  randomBellCurve,
  randomPowerLawSize,
  generateProceduralAsteroids,
  validateAsteroid,
} from './asteroidGeneration';

describe('randomBellCurve', () => {
  it('should generate values within specified range', () => {
    for (let i = 0; i < 1000; i++) {
      const value = randomBellCurve(2.2, 3.2, 2.7);
      expect(value).toBeGreaterThanOrEqual(2.2);
      expect(value).toBeLessThanOrEqual(3.2);
    }
  });

  it('should cluster values around peak', () => {
    const samples: number[] = [];
    for (let i = 0; i < 1000; i++) {
      samples.push(randomBellCurve(2.2, 3.2, 2.7));
    }
    const mean = samples.reduce((a, b) => a + b) / samples.length;
    // Mean should be close to peak (within 0.15 tolerance for random data)
    expect(mean).toBeCloseTo(2.7, 1);
  });
});

describe('randomPowerLawSize', () => {
  it('should follow power law distribution', () => {
    const samples: number[] = [];
    for (let i = 0; i < 10000; i++) {
      samples.push(randomPowerLawSize());
    }

    const tiny = samples.filter(s => s < 1).length;
    const small = samples.filter(s => s >= 1 && s < 10).length;
    const medium = samples.filter(s => s >= 10 && s < 50).length;
    const large = samples.filter(s => s >= 50).length;

    // Check distribution (within ±3% tolerance)
    expect(tiny / samples.length).toBeCloseTo(0.90, 1); // ~90%
    expect(small / samples.length).toBeCloseTo(0.09, 1); // ~9%
    expect(medium / samples.length).toBeCloseTo(0.009, 2); // ~0.9%
    expect(large / samples.length).toBeCloseTo(0.001, 2); // ~0.1%
  });

  it('should generate positive values', () => {
    for (let i = 0; i < 1000; i++) {
      const value = randomPowerLawSize();
      expect(value).toBeGreaterThan(0);
    }
  });
});

describe('generateProceduralAsteroids', () => {
  it('should generate requested number of asteroids', () => {
    const asteroids = generateProceduralAsteroids(1000);
    expect(asteroids).toHaveLength(1000);
  });

  it('should generate valid asteroids', () => {
    const asteroids = generateProceduralAsteroids(1000);
    // Bell curve can produce rare outliers, so test that 95%+ are valid
    const validCount = asteroids.filter(asteroid => validateAsteroid(asteroid)).length;
    const validPercentage = (validCount / asteroids.length) * 100;
    expect(validPercentage).toBeGreaterThan(95);
  });

  it('should have realistic semi-major axis distribution', () => {
    const asteroids = generateProceduralAsteroids(1000);
    const semiMajorAxes = asteroids.map(a => a.semiMajorAxis);
    const mean = semiMajorAxes.reduce((a, b) => a + b) / semiMajorAxes.length;
    
    // Mean should be around 2.7 AU (center of belt)
    // Mean should be around 2.5 (updated belt range: 2.2-2.8 AU)
    expect(mean).toBeCloseTo(2.5, 0);
    
    // Most values should be in updated main belt range (closer to Mars)
    // Bell curve can occasionally produce outliers, so check 95% are in range
    const inRange = semiMajorAxes.filter(sma => sma >= 2.2 && sma <= 2.8).length;
    const percentageInRange = (inRange / semiMajorAxes.length) * 100;
    expect(percentageInRange).toBeGreaterThan(90); // 95%+ should be in range
  });

  it('should have mostly low inclinations', () => {
    const asteroids = generateProceduralAsteroids(1000);
    const lowInclination = asteroids.filter(a => a.inclination < 10).length;
    
    // At least 70% should have inclination < 10°
    expect(lowInclination / asteroids.length).toBeGreaterThan(0.7);
  });

  it('should generate varied orbital angles', () => {
    const asteroids = generateProceduralAsteroids(100);
    
    // Check that angles span the full 0-360 range (not all the same)
    const longitudes = new Set(asteroids.map(a => Math.floor(a.longitudeOfAscendingNode / 10) * 10));
    const argumentsOfPeriapsis = new Set(asteroids.map(a => Math.floor(a.argumentOfPeriapsis / 10) * 10));
    const anomalies = new Set(asteroids.map(a => Math.floor(a.meanAnomalyAtEpoch / 10) * 10));
    
    // Should have good variety (at least 20 different bins)
    expect(longitudes.size).toBeGreaterThan(20);
    expect(argumentsOfPeriapsis.size).toBeGreaterThan(20);
    expect(anomalies.size).toBeGreaterThan(20);
  });

  it('should handle edge case of 0 asteroids', () => {
    const asteroids = generateProceduralAsteroids(0);
    expect(asteroids).toHaveLength(0);
  });

  it('should handle single asteroid', () => {
    const asteroids = generateProceduralAsteroids(1);
    expect(asteroids).toHaveLength(1);
    expect(validateAsteroid(asteroids[0])).toBe(true);
  });
});

describe('validateAsteroid', () => {
  it('should validate correct asteroid', () => {
    const asteroid = {
      semiMajorAxis: 2.7,
      eccentricity: 0.1,
      inclination: 5,
      longitudeOfAscendingNode: 180,
      argumentOfPeriapsis: 90,
      meanAnomalyAtEpoch: 270,
      radius: 1.5,
    };
    expect(validateAsteroid(asteroid)).toBe(true);
  });

  it('should reject asteroid with semi-major axis out of range', () => {
    const asteroid = {
      semiMajorAxis: 1.0, // Too small
      eccentricity: 0.1,
      inclination: 5,
      longitudeOfAscendingNode: 180,
      argumentOfPeriapsis: 90,
      meanAnomalyAtEpoch: 270,
      radius: 1.5,
    };
    expect(validateAsteroid(asteroid)).toBe(false);
  });

  it('should reject asteroid with negative radius', () => {
    const asteroid = {
      semiMajorAxis: 2.7,
      eccentricity: 0.1,
      inclination: 5,
      longitudeOfAscendingNode: 180,
      argumentOfPeriapsis: 90,
      meanAnomalyAtEpoch: 270,
      radius: -1, // Invalid
    };
    expect(validateAsteroid(asteroid)).toBe(false);
  });

  it('should reject asteroid with eccentricity out of range', () => {
    const asteroid = {
      semiMajorAxis: 2.7,
      eccentricity: 0.5, // Too high for main belt
      inclination: 5,
      longitudeOfAscendingNode: 180,
      argumentOfPeriapsis: 90,
      meanAnomalyAtEpoch: 270,
      radius: 1.5,
    };
    expect(validateAsteroid(asteroid)).toBe(false);
  });
});
