import { describe, test, expect, beforeEach } from 'vitest';
import { Grid } from './grid';

describe('Day 6', () => {
  let g: Grid;

  beforeEach(() => {
    g = new Grid(['7-8', '6-9,8', '1-4,6', '5-7,6,2', '9-2,4', '3-1', '8-3']);
  });

  describe('Part 1', () => {
    test('Size should be 3', () => {
      expect(g.size).to.equal(3);
    });

    test('Corners should include 2, 3, 4, 7', () => {
      expect(g.corners.map((c) => c.name)).to.include.all.members([2, 3, 4, 7]);
    });

    test('Center should be 6', () => {
      expect(g.center).to.equal(6);
    });
  });

  describe('Part 2', () => {
    test('Final coords should be 12,22', () => {
      expect(g.finalCoord).to.equal('12,22');
    });
  });
});
