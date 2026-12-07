import { describe, expect, test } from 'vitest';
import { Volcano } from './volcano';

describe('Day 7', () => {
  describe('Part 1', () => {
    test('SHOVEL is at 10185,13797', () => {
      const v = new Volcano([
        'A is at 10606,13707',
        'B is +17,-161 from A',
        'C is -91,+60 from D',
        'E is at 10379,13888',
        'G is +0,-0 from H',
        'SHOVEL is between F and C',
        'F is at 9960,13817',
        'D is between E and B',
      ]);
      expect(v.get('SHOVEL')).to.be.equal('10185,13797');
    });
  });
});
