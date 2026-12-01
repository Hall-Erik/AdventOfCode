import { describe, test, expect, beforeAll } from 'vitest';

import { IDs, Analysis } from './ids';

describe('Day 1', () => {
  let i: IDs;

  beforeAll(() => {
    const ids = [
      '57',
      '57',
      '55',
      '57',
      '76',
      '78',
      '57',
      '45',
      '43',
      '78',
      '43',
      '76',
      '43',
      '78',
      '57',
      '45',
      '57',
      '76',
      '43',
      '43',
      '76',
    ];
    i = new IDs(ids);
  });

  describe('Part 1', () => {
    test('76, 57, 43 should be most common', () => {
      const c = i.sort();
      expect(c).to.be.length(3);
      expect(c).to.have.all.members(['76', '57', '43']);
    });

    test('should equal 186276', () => {
      expect(i.analyze()).to.equal(186276);
    });
  });

  describe('Part 2', () => {
    test('45, 78, 55 should be least common', () => {
      const c = i.sort(Analysis.UNCOMMON);
      expect(c).to.be.length(3);
      expect(c).to.have.all.members(['45', '78', '55']);
    });

    test('should equal 193050', () => {
      expect(i.analyze(Analysis.UNCOMMON)).to.equal(193050);
    });
  });
});
