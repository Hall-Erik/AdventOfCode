import { describe, test, expect } from 'vitest';
import { Forrest } from './forrest';

describe('Day 3', () => {
  describe('Part 1', () => {
    test('Each map contains 1 square', () => {
      let m: string[] = ['#...#', '.....', '.....', '.....', '#...#'];
      let f = new Forrest(m);
      expect(f.countSquares()).to.equal(1);

      m = ['.#..#', '.....', '.....', '.#..#', '.....'];
      f = new Forrest(m);
      expect(f.countSquares()).to.equal(1);

      m = ['.....', '.....', '.##..', '.##..', '.....'];
      f = new Forrest(m);
      expect(f.countSquares()).to.equal(1);

      m = ['#.###', '.##.#', '##.##', '.#.#.', '.##.#'];
      f = new Forrest(m);
      expect(f.countSquares()).to.equal(1);
    });

    test('Each map contains 2 squares', () => {
      let m = ['#..#', '.##.', '.##.', '#..#'];
      let f = new Forrest(m);
      expect(f.countSquares()).to.equal(2);

      m = ['#...#', '.....', '..#.#', '.....', '#.#.#'];
      f = new Forrest(m);
      expect(f.countSquares()).to.equal(2);

      m = [
        '#...#..',
        '.......',
        '..#...#',
        '.......',
        '#...#..',
        '.......',
        '..#...#',
      ];
      f = new Forrest(m);
      expect(f.countSquares()).to.equal(2);

      m = ['.##..', '.##.#', '.....', '#.##.', '..##.'];
      f = new Forrest(m);
      expect(f.countSquares()).to.equal(2);
    });

    test('Map contains 5 squares', () => {
      const m = ['#.#.#', '.....', '#.#.#', '.....', '#.#.#'];
      const f = new Forrest(m);
      expect(f.countSquares()).to.equal(5);
    });

    test('Map contains 30 squares', () => {
      const m = ['#####', '#####', '#####', '#####', '#####'];
      const f = new Forrest(m);
      expect(f.countSquares()).to.equal(30);
    });
  });

  describe('Part 2', () => {
    test('Each map contains 1 square', () => {
      let m: string[] = ['#...#', '.....', '.....', '.....', '#...#'];
      let f = new Forrest(m);
      expect(f.countSquaresRotated()).to.equal(1);

      m = ['.#...', '....#', '.....', '#....', '...#.'];
      f = new Forrest(m);
      expect(f.countSquaresRotated()).to.equal(1);

      m = ['..#..', '.....', '#...#', '.....', '..#..'];
      f = new Forrest(m);
      expect(f.countSquaresRotated()).to.equal(1);

      m = [
        '....#..',
        '.......',
        '#......',
        '.......',
        '......#',
        '.......',
        '..#....',
      ];
      f = new Forrest(m);
      expect(f.countSquaresRotated()).to.equal(1);
    });

    test('Each contain 6 squares', () => {
      let m: string[] = [
        '#..#..#',
        '.......',
        '.......',
        '#..#..#',
        '.......',
        '.......',
        '#..#..#',
      ];
      let f = new Forrest(m);
      expect(f.countSquaresRotated()).to.equal(6);

      m = [
        '..#....',
        '....#..',
        '.#....#',
        '...#...',
        '#....#.',
        '..#....',
        '....#..',
      ];
      f = new Forrest(m);
      expect(f.countSquaresRotated()).to.equal(6);
    });

    test('Contains 5 squares', () => {
      const m: string[] = ['#.###', '.##.#', '##.##', '.#.#.', '.##.#'];
      const f = new Forrest(m);
      expect(f.countSquaresRotated()).to.equal(5);
    });

    test('Contains 196 squares', () => {
      const m: string[] = [
        '#######',
        '#######',
        '#######',
        '#######',
        '#######',
        '#######',
        '#######',
      ];
      const f = new Forrest(m);
      expect(f.countSquaresRotated()).to.equal(196);
    });
  });
});
