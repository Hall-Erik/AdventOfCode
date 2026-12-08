import { describe, expect, test, beforeEach } from 'vitest';
import { Pass } from './pass';

describe('Day 8', () => {
  describe('Part 1', () => {
    let p: Pass;

    beforeEach(() => {
      p = new Pass('abcde');
    });

    test('step 1 should make abcdea', () => {
      p.runSteps(1);
      expect(p.prev).to.equal('a');
      expect(p.pass).to.equal('abcdea');
    });

    test('step 2 should make abcdeacb', () => {
      p.runSteps(2);
      expect(p.prev).to.equal('cb');
      expect(p.pass).to.equal('abcdeacb');
    });

    test('step 3 should make abcdeacbedc', () => {
      p.runSteps(3);
      expect(p.prev).to.equal('edc');
      expect(p.pass).to.equal('abcdeacbedc');
    });

    test('step 4 should make abcdeacbedccaed', () => {
      p.runSteps(4);
      expect(p.prev).to.equal('caed');
      expect(p.pass).to.equal('abcdeacbedccaed');
    });

    test('step 5 should make abcdeacbedccaedebcae', () => {
      p.runSteps(5);
      expect(p.prev).to.equal('ebcae');
      expect(p.pass).to.equal('abcdeacbedccaedebcae');
    });

    test('step 6 should make abcdeacbedccaedebcaecdebca', () => {
      p.runSteps(6);
      expect(p.prev).to.equal('cdebca');
      expect(p.pass).to.equal('abcdeacbedccaedebcaecdebca');
    });

    test('step 7 should make abcdeacbedccaedebcaecdebcaaccdebc', () => {
      p.runSteps(7);
      expect(p.prev).to.equal('accdebc');
      expect(p.pass).to.equal('abcdeacbedccaedebcaecdebcaaccdebc');
    });

    test('step 8 should make abcdeacbedccaedebcaecdebcaaccdebcdeaccdeb', () => {
      p.runSteps(8);
      expect(p.prev).to.equal('deaccdeb');
      expect(p.pass).to.equal('abcdeacbedccaedebcaecdebcaaccdebcdeaccdeb');
    });

    test('step 9 should make abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccde', () => {
      p.runSteps(9);
      expect(p.prev).to.equal('bedeaccde');
      expect(p.pass).to.equal(
        'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccde',
      );
    });

    test('step 10 should make abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccd', () => {
      p.runSteps(10);
      expect(p.prev).to.equal('acbedeaccd');
      expect(p.pass).to.equal(
        'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccd',
      );
    });

    test('step 11 should make abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc', () => {
      p.runSteps(11);
      expect(p.prev).to.equal('ceacbedeacc');
      expect(p.pass).to.equal(
        'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc',
      );
    });

    test('password should be dceacbed', () => {
      expect(p.getPassword(60, 8)).to.equal('dceacbed');
    });
  });
});
