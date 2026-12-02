import { describe, test, expect, beforeEach } from 'vitest';
import { WaypointMap } from './waypoints';

describe('Day 2', () => {
  let wm: WaypointMap;
  beforeEach(() => {
    wm = new WaypointMap();
  });

  describe('Part 1', () => {
    test('dist to o is 1', () => {
      expect(wm.processInstruction('o')).to.equal(1);
    });

    test('dist to r is 6', () => {
      expect(wm.processInstruction('r')).to.equal(6);
    });

    test('should travel the expected dists', () => {
      expect(wm.processInstruction('o')).to.equal(1);
      expect(wm.processInstruction('b')).to.equal(3);
      expect(wm.processInstruction('b')).to.equal(6);
      expect(wm.processInstruction('v')).to.equal(1);
      expect(wm.processInstruction('b')).to.equal(5);
    });

    test('roygbv should travel 11', () => {
      expect(wm.processInstructions('roygbv')).to.equal(11);
    });

    test('vbgyor should travel 30', () => {
      expect(wm.processInstructions('vbgyor')).to.equal(30);
    });

    test('vvvvvv should travel 35', () => {
      expect(wm.processInstructions('vvvvvv')).to.equal(35);
    });
  });

  describe('Part 2', () => {
    test('The program vrvbvg could be rearranged into rvvvbg, a total distance of 33.', () => {
      expect(wm.rearrangeAndProcess('vrvbvg')).to.equal(33);
    });

    test('The program groovyyoyo could be rearranged for a total distance of 55.', () => {
      expect(wm.rearrangeAndProcess('groovyyoyo')).to.equal(55);
    });

    test('The program roygbvroygbvroygbv could be rearranged for a total distance of 103.', () => {
      expect(wm.rearrangeAndProcess('roygbvroygbvroygbv')).to.equal(103);
    });
  });
});
