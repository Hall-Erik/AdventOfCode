import { describe, expect, test } from 'vitest';
import { Board } from './board';

describe('Day 9', () => {
  describe('Part 1', () => {
    test('should deduce and cost 290521', () => {
      const b = new Board([
        '...#..',
        '......',
        'F...F.',
        'L..7..',
        '......',
        '...#..',
      ]);
      b.decude();
      expect(b.getCost()).to.equal(290521);
    });

    test('cost should be 50104', () => {
      const b = new Board(['F-7', '|#|', 'L-J']);
      expect(b.getCost()).to.equal(50104);
    });

    test('should deduce and cost 1853455', () => {
      const b = new Board([
        '..........',
        '.|.F..|...',
        '..|....-..',
        '...L.F-..J',
        'L...#...-.',
        '.....-...|',
        '..7#L..|..',
        '|.........',
        '..||..-.-.',
        '..........',
      ]);
      b.decude();
      expect(b.getCost()).to.equal(1853455);
    });

    test('cost should be 1853455', () => {
      const b = new Board([
        'F7F-.....7',
        '|||F..|L..',
        '..||FJL-..',
        '...LJF-..J',
        'L..7#L..-7',
        'F..JF-.F7|',
        '|F7#L..|||',
        '|||F...JLJ',
        '||||..---7',
        'LJLJL----J',
      ]);
      expect(b.getCost()).to.equal(1853455);
    });
  });

  describe.skip('Part 2', () => {
    test('should deduce and full cost 662985', () => {
      const b = new Board([
        '...#..',
        '......',
        'F...F.',
        'L..7..',
        '......',
        '...#..',
      ]);
      b.decude();
      expect(b.getFullCost(0, 0)).to.equal(662985);
    });
  });
});
