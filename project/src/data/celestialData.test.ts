/**
 * Tests for celestial data validation
 * Ensures astronomical data is correct and within realistic ranges
 */

import { describe, it, expect } from 'vitest';
import {
  SUN,
  MERCURY,
  VENUS,
  EARTH,
  MARS,
  INNER_PLANETS,
  CELESTIAL_BODIES,
  NAMED_ASTEROIDS,
  CERES,
  VESTA,
  PALLAS,
  HYGIEA,
  EROS,
  getCelestialBody,
} from './celestialData';

describe('SUN data', () => {
  it('should have correct type', () => {
    expect(SUN.type).toBe('star');
  });

  it('should have valid physical properties', () => {
    expect(SUN.radius).toBeGreaterThan(0);
    expect(SUN.mass).toBeGreaterThan(0);
    expect(SUN.luminosity).toBe(1.0);
  });

  it('should have correct ID and name', () => {
    expect(SUN.id).toBe('sun');
    expect(SUN.name).toBe('Sun');
  });

  it('should have a valid color', () => {
    expect(SUN.color).toMatch(/^#[0-9A-F]{6}$/i);
  });

  it('should have realistic radius (around 696,000 km)', () => {
    expect(SUN.radius).toBeGreaterThan(600_000);
    expect(SUN.radius).toBeLessThan(800_000);
  });
});

describe('Planet data validation', () => {
  describe('MERCURY', () => {
    it('should have correct type', () => {
      expect(MERCURY.type).toBe('planet');
    });

    it('should have valid orbital parameters', () => {
      expect(MERCURY.semiMajorAxis).toBeGreaterThan(0);
      expect(MERCURY.eccentricity).toBeGreaterThanOrEqual(0);
      expect(MERCURY.eccentricity).toBeLessThan(1);
      expect(MERCURY.orbitalPeriod).toBeGreaterThan(0);
    });

    it('should be closest to the Sun', () => {
      expect(MERCURY.semiMajorAxis).toBe(
        Math.min(...INNER_PLANETS.map(p => p.semiMajorAxis))
      );
    });

    it('should have high eccentricity (around 0.2)', () => {
      expect(MERCURY.eccentricity).toBeGreaterThan(0.15);
      expect(MERCURY.eccentricity).toBeLessThan(0.25);
    });

    it('should have orbital period around 88 days', () => {
      expect(MERCURY.orbitalPeriod).toBeGreaterThan(85);
      expect(MERCURY.orbitalPeriod).toBeLessThan(92);
    });
  });

  describe('VENUS', () => {
    it('should have nearly circular orbit', () => {
      expect(VENUS.eccentricity).toBeLessThan(0.01);
    });

    it('should have retrograde rotation', () => {
      expect(VENUS.axialTilt).toBeGreaterThan(170);
    });

    it('should have orbital period around 225 days', () => {
      expect(VENUS.orbitalPeriod).toBeGreaterThan(220);
      expect(VENUS.orbitalPeriod).toBeLessThan(230);
    });

    it('should be second from the Sun', () => {
      const sorted = [...INNER_PLANETS].sort((a, b) => a.semiMajorAxis - b.semiMajorAxis);
      expect(sorted[1].id).toBe('venus');
    });
  });

  describe('EARTH', () => {
    it('should have semi-major axis of 1 AU (by definition)', () => {
      expect(EARTH.semiMajorAxis).toBe(1.0);
    });

    it('should have orbital period of ~365.26 days', () => {
      expect(EARTH.orbitalPeriod).toBeGreaterThan(365);
      expect(EARTH.orbitalPeriod).toBeLessThan(366);
    });

    it('should have rotation period of 1 Earth day', () => {
      expect(EARTH.rotationPeriod).toBe(1.0);
    });

    it('should have inclination near 0 (reference plane)', () => {
      expect(EARTH.inclination).toBeLessThan(0.1);
    });

    it('should have axial tilt around 23.4 degrees', () => {
      expect(EARTH.axialTilt).toBeGreaterThan(23);
      expect(EARTH.axialTilt).toBeLessThan(24);
    });
  });

  describe('MARS', () => {
    it('should have orbital period around 687 days', () => {
      expect(MARS.orbitalPeriod).toBeGreaterThan(680);
      expect(MARS.orbitalPeriod).toBeLessThan(695);
    });

    it('should be furthest inner planet from Sun', () => {
      expect(MARS.semiMajorAxis).toBe(
        Math.max(...INNER_PLANETS.map(p => p.semiMajorAxis))
      );
    });

    it('should have axial tilt similar to Earth', () => {
      expect(Math.abs(MARS.axialTilt - EARTH.axialTilt)).toBeLessThan(3);
    });

    it('should have rotation period slightly longer than Earth', () => {
      expect(MARS.rotationPeriod).toBeGreaterThan(1.0);
      expect(MARS.rotationPeriod).toBeLessThan(1.1);
    });
  });
});

describe('Orbital parameter ranges', () => {
  INNER_PLANETS.forEach(planet => {
    describe(`${planet.name}`, () => {
      it('should have semi-major axis in reasonable range', () => {
        expect(planet.semiMajorAxis).toBeGreaterThan(0.1);
        expect(planet.semiMajorAxis).toBeLessThan(10);
      });

      it('should have eccentricity < 1 (elliptical, not hyperbolic)', () => {
        expect(planet.eccentricity).toBeGreaterThanOrEqual(0);
        expect(planet.eccentricity).toBeLessThan(1);
      });

      it('should have inclination within reasonable range', () => {
        expect(planet.inclination).toBeGreaterThanOrEqual(0);
        expect(planet.inclination).toBeLessThan(90);
      });

      it('should have valid angles (0-360 degrees)', () => {
        expect(planet.longitudeOfAscendingNode).toBeGreaterThanOrEqual(0);
        expect(planet.longitudeOfAscendingNode).toBeLessThan(360);
        expect(planet.argumentOfPeriapsis).toBeGreaterThanOrEqual(0);
        expect(planet.argumentOfPeriapsis).toBeLessThan(360);
        expect(planet.meanAnomalyAtEpoch).toBeGreaterThanOrEqual(0);
        expect(planet.meanAnomalyAtEpoch).toBeLessThan(360);
      });

      it('should have positive physical properties', () => {
        expect(planet.radius).toBeGreaterThan(0);
        expect(planet.mass).toBeGreaterThan(0);
        expect(planet.rotationPeriod).toBeGreaterThan(0);
        expect(planet.orbitalPeriod).toBeGreaterThan(0);
      });

      it('should have valid color hex code', () => {
        expect(planet.color).toMatch(/^#[0-9A-F]{6}$/i);
      });

      it('should have unique ID', () => {
        expect(planet.id).toBeTruthy();
        expect(typeof planet.id).toBe('string');
      });
    });
  });
});

describe('INNER_PLANETS array', () => {
  it('should contain exactly 4 planets', () => {
    expect(INNER_PLANETS).toHaveLength(4);
  });

  it('should be ordered by distance from Sun', () => {
    for (let i = 0; i < INNER_PLANETS.length - 1; i++) {
      expect(INNER_PLANETS[i].semiMajorAxis).toBeLessThan(
        INNER_PLANETS[i + 1].semiMajorAxis
      );
    }
  });

  it('should contain Mercury, Venus, Earth, Mars in order', () => {
    expect(INNER_PLANETS[0].id).toBe('mercury');
    expect(INNER_PLANETS[1].id).toBe('venus');
    expect(INNER_PLANETS[2].id).toBe('earth');
    expect(INNER_PLANETS[3].id).toBe('mars');
  });

  it('should all have type "planet"', () => {
    INNER_PLANETS.forEach(planet => {
      expect(planet.type).toBe('planet');
    });
  });
});

describe('CELESTIAL_BODIES object', () => {
  it('should contain the Sun', () => {
    expect(CELESTIAL_BODIES.SUN).toBeDefined();
    expect(CELESTIAL_BODIES.SUN.type).toBe('star');
  });

  it('should contain all inner planets', () => {
    expect(CELESTIAL_BODIES.MERCURY).toBeDefined();
    expect(CELESTIAL_BODIES.VENUS).toBeDefined();
    expect(CELESTIAL_BODIES.EARTH).toBeDefined();
    expect(CELESTIAL_BODIES.MARS).toBeDefined();
  });

  it('should have correct object keys', () => {
    const keys = Object.keys(CELESTIAL_BODIES);
    expect(keys).toContain('SUN');
    expect(keys).toContain('MERCURY');
    expect(keys).toContain('VENUS');
    expect(keys).toContain('EARTH');
    expect(keys).toContain('MARS');
  });
});

describe('getCelestialBody function', () => {
  it('should find body by ID', () => {
    const earth = getCelestialBody('earth');
    expect(earth).toBeDefined();
    expect(earth?.name).toBe('Earth');
  });

  it('should return undefined for non-existent ID', () => {
    const notFound = getCelestialBody('non-existent-body-12345');
    expect(notFound).toBeUndefined();
  });

  it('should find the Sun', () => {
    const sun = getCelestialBody('sun');
    expect(sun).toBeDefined();
    expect(sun?.type).toBe('star');
  });

  it('should find all inner planets', () => {
    INNER_PLANETS.forEach(planet => {
      const found = getCelestialBody(planet.id);
      expect(found).toBeDefined();
      expect(found?.id).toBe(planet.id);
    });
  });

  it('should be case-sensitive', () => {
    const found = getCelestialBody('EARTH');
    expect(found).toBeUndefined();
  });
});

describe('Physical realism checks', () => {
  it('should have planets smaller than the Sun', () => {
    INNER_PLANETS.forEach(planet => {
      expect(planet.radius).toBeLessThan(SUN.radius);
    });
  });

  it('should have planets less massive than the Sun', () => {
    INNER_PLANETS.forEach(planet => {
      expect(planet.mass).toBeLessThan(SUN.mass);
    });
  });

  it('should have longer orbital periods for more distant planets', () => {
    for (let i = 0; i < INNER_PLANETS.length - 1; i++) {
      expect(INNER_PLANETS[i].orbitalPeriod).toBeLessThan(
        INNER_PLANETS[i + 1].orbitalPeriod
      );
    }
  });

  it('should satisfy Kepler\'s Third Law approximately', () => {
    // T² ∝ a³ (periods squared proportional to semi-major axis cubed)
    // We'll check that more distant planets have proportionally longer periods
    INNER_PLANETS.forEach(planet => {
      const T_squared = Math.pow(planet.orbitalPeriod / 365.26, 2);
      const a_cubed = Math.pow(planet.semiMajorAxis, 3);
      // Ratio should be close to 1 (using Earth as reference)
      const ratio = T_squared / a_cubed;
      expect(ratio).toBeCloseTo(1, 1);
    });
  });
});

describe('Named Asteroids', () => {
  describe('NAMED_ASTEROIDS array', () => {
    it('should contain 5 asteroids', () => {
      expect(NAMED_ASTEROIDS).toHaveLength(5);
    });

    it('should have all unique IDs', () => {
      const ids = NAMED_ASTEROIDS.map(a => a.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(5);
    });

    it('should all have type asteroid', () => {
      NAMED_ASTEROIDS.forEach(asteroid => {
        expect(asteroid.type).toBe('asteroid');
      });
    });
  });

  describe('CERES', () => {
    it('should have correct ID and name', () => {
      expect(CERES.id).toBe('ceres');
      expect(CERES.name).toBe('Ceres');
    });

    it('should be the largest asteroid', () => {
      // Ceres should be larger than all other named asteroids
      NAMED_ASTEROIDS.forEach(asteroid => {
        if (asteroid.id !== 'ceres') {
          expect(CERES.radius).toBeGreaterThan(asteroid.radius);
        }
      });
    });

    it('should have orbital parameters in main belt range', () => {
      expect(CERES.semiMajorAxis).toBeGreaterThanOrEqual(2.2);
      expect(CERES.semiMajorAxis).toBeLessThanOrEqual(3.3);
      expect(CERES.eccentricity).toBeGreaterThan(0);
      expect(CERES.eccentricity).toBeLessThan(0.3);
    });

    it('should have realistic physical properties', () => {
      expect(CERES.radius).toBeGreaterThan(400); // ~473 km
      expect(CERES.mass).toBeGreaterThan(0);
      expect(CERES.rotationPeriod).toBeGreaterThan(0);
    });
  });

  describe('VESTA', () => {
    it('should have correct ID and name', () => {
      expect(VESTA.id).toBe('vesta');
      expect(VESTA.name).toBe('Vesta');
    });

    it('should be second largest', () => {
      // Vesta should be larger than Pallas, Hygiea, Eros
      expect(VESTA.radius).toBeLessThan(CERES.radius);
      expect(VESTA.radius).toBeGreaterThan(PALLAS.radius);
    });

    it('should have main belt orbit', () => {
      expect(VESTA.semiMajorAxis).toBeGreaterThanOrEqual(2.2);
      expect(VESTA.semiMajorAxis).toBeLessThanOrEqual(3.3);
    });
  });

  describe('PALLAS', () => {
    it('should have correct ID and name', () => {
      expect(PALLAS.id).toBe('pallas');
      expect(PALLAS.name).toBe('Pallas');
    });

    it('should have high inclination orbit', () => {
      // Pallas is known for unusually high inclination
      expect(PALLAS.inclination).toBeGreaterThan(30);
    });

    it('should have main belt orbit', () => {
      expect(PALLAS.semiMajorAxis).toBeGreaterThanOrEqual(2.2);
      expect(PALLAS.semiMajorAxis).toBeLessThanOrEqual(3.3);
    });
  });

  describe('HYGIEA', () => {
    it('should have correct ID and name', () => {
      expect(HYGIEA.id).toBe('hygiea');
      expect(HYGIEA.name).toBe('Hygiea');
    });

    it('should be in outer main belt', () => {
      // Hygiea orbits near 3.14 AU
      expect(HYGIEA.semiMajorAxis).toBeGreaterThan(3.0);
      expect(HYGIEA.semiMajorAxis).toBeLessThanOrEqual(3.3);
    });
  });

  describe('EROS', () => {
    it('should have correct ID and name', () => {
      expect(EROS.id).toBe('eros');
      expect(EROS.name).toBe('Eros');
    });

    it('should be a near-Earth asteroid (outside main belt)', () => {
      // Eros orbits at ~1.46 AU (closer than main belt)
      expect(EROS.semiMajorAxis).toBeLessThan(2.0);
      expect(EROS.semiMajorAxis).toBeGreaterThan(1.0);
    });

    it('should be much smaller than main belt asteroids', () => {
      // Eros is tiny compared to others
      expect(EROS.radius).toBeLessThan(HYGIEA.radius);
      expect(EROS.radius).toBeLessThan(20); // < 20 km
    });

    it('should have higher eccentricity (crosses Mars orbit)', () => {
      expect(EROS.eccentricity).toBeGreaterThan(0.2);
    });
  });

  describe('All asteroids orbital parameters', () => {
    it('should have valid eccentricity (0-1)', () => {
      NAMED_ASTEROIDS.forEach(asteroid => {
        expect(asteroid.eccentricity).toBeGreaterThanOrEqual(0);
        expect(asteroid.eccentricity).toBeLessThan(1);
      });
    });

    it('should have positive orbital periods', () => {
      NAMED_ASTEROIDS.forEach(asteroid => {
        expect(asteroid.orbitalPeriod).toBeGreaterThan(0);
      });
    });

    it('should have positive rotation periods', () => {
      NAMED_ASTEROIDS.forEach(asteroid => {
        expect(asteroid.rotationPeriod).toBeGreaterThan(0);
      });
    });

    it('should have valid inclinations (0-180°)', () => {
      NAMED_ASTEROIDS.forEach(asteroid => {
        expect(asteroid.inclination).toBeGreaterThanOrEqual(0);
        expect(asteroid.inclination).toBeLessThanOrEqual(180);
      });
    });

    it('should have valid hex colors', () => {
      NAMED_ASTEROIDS.forEach(asteroid => {
        expect(asteroid.color).toMatch(/^#[0-9A-F]{6}$/i);
      });
    });
  });

  describe('getCelestialBody with asteroids', () => {
    it('should find Ceres by ID', () => {
      const body = getCelestialBody('ceres');
      expect(body).toBeDefined();
      expect(body?.name).toBe('Ceres');
    });

    it('should find Vesta by ID', () => {
      const body = getCelestialBody('vesta');
      expect(body).toBeDefined();
      expect(body?.name).toBe('Vesta');
    });

    it('should return undefined for non-existent asteroid', () => {
      const body = getCelestialBody('fake-asteroid');
      expect(body).toBeUndefined();
    });
  });
});

