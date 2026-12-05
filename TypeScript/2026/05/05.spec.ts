import { describe, test, expect } from 'vitest';

import { Microwave } from './microwave';

describe('Day 5', () => {
  describe('Part 1', () => {
    test('[A] should work as expected', () => {
      const m = new Microwave();
      expect(m.display).to.equal(0);
      m.pressButton('[3]');
      expect(m.display).to.equal(3);
      m.pressButton('[3]');
      expect(m.display).to.equal(33);
    });

    test('[*A] should work as expected', () => {
      let m = new Microwave();
      expect(m.display).to.equal(0);
      m.pressButton('[*11]');
      expect(m.display).to.equal(0);
      m = new Microwave(123);
      expect(m.display).to.equal(123);
      m.pressButton('[*11]');
      expect(m.display).to.equal(1353);
    });

    test('[/A] should work as expected', () => {
      const m = new Microwave(118);
      expect(m.display).to.equal(118);
      m.pressButton('[/7]');
      expect(m.display).to.equal(16);
      m.pressButton('[/7]');
      expect(m.display).to.equal(2);
    });

    test('[A->B] should work as expected', () => {
      let m = new Microwave(101);
      expect(m.display).to.equal(101);
      m.pressButton('[1->8]');
      expect(m.display).to.equal(808);
      m = new Microwave(0);
      expect(m.display).to.equal(0);
      m.pressButton('[0->8]');
      expect(m.display).to.equal(8);
    });

    test('[oct] should work as expected', () => {
      const m = new Microwave(123);
      expect(m.display).to.equal(123);
      m.pressButton('[oct]');
      expect(m.display).to.equal(173);
      m.pressButton('[oct]');
      expect(m.display).to.equal(255);
    });

    test('[bksp] should work as expected', () => {
      const m = new Microwave(26);
      expect(m.display).to.equal(26);
      m.pressButton('[bksp]');
      expect(m.display).to.equal(2);
      m.pressButton('[bksp]');
      expect(m.display).to.equal(0);
      m.pressButton('[bksp]');
      expect(m.display).to.equal(0);
    });

    test('every reachable within 3 should be 4268', () => {
      const m = new Microwave();
      expect(m.findOptions('[9] [*9] [/2] [1->9] [oct] [bksp]')).to.equal(4268);
    });

    test('every reachable should be 35332647', () => {
      const m = new Microwave();
      expect(m.findOptions('[9] [*9] [/2] [1->9] [oct] [bksp]', true)).to.equal(
        35332647,
      );
    });
  });
});
