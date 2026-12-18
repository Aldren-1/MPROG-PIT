import { distanceM } from '@/utils/distance';

const labCoordinates = { latitude: 8.4542, longitude: 124.6319 };

describe('distanceM', () => {
  it('is zero for the same point', () => {
    expect(distanceM(labCoordinates, labCoordinates)).toBe(0);
  });

  it('measures one degree of latitude as about 111 km', () => {
    const oneDegreeNorth = { latitude: labCoordinates.latitude + 1, longitude: labCoordinates.longitude };

    const metersApart = distanceM(labCoordinates, oneDegreeNorth);

    expect(metersApart).toBeGreaterThan(111_000);
    expect(metersApart).toBeLessThan(111_400);
  });

  it('puts a point 0.001 degrees away inside the 200 m check-in radius', () => {
    const nearbyPoint = { latitude: labCoordinates.latitude + 0.001, longitude: labCoordinates.longitude };

    expect(distanceM(labCoordinates, nearbyPoint)).toBeLessThan(200);
  });
});