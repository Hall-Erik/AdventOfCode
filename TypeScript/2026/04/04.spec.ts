import { describe, test, expect } from 'vitest';

import { Barcode } from './barcode';

describe('Day 4', () => {
  describe('Part 1', () => {
    test('?rv should take 2', () => {
      const bc = new Barcode('?rv');
      expect(bc.produceCode()).to.equal(2);
    });

    test('o??v???y should take 5', () => {
      const bc = new Barcode('o??v???y');
      expect(bc.produceCode()).to.equal(5);
    });

    test('??bg?v?? should take 4', () => {
      const bc = new Barcode('??bg?v??');
      expect(bc.produceCode()).to.equal(4);
    });

    test('??b????? should take 1', () => {
      const bc = new Barcode('??b?????');
      expect(bc.produceCode()).to.equal(1);
    });

    test('??? should take 1', () => {
      const bc = new Barcode('???');
      expect(bc.produceCode()).to.equal(1);
    });
  });

  describe('Part 2', () => {
    test('Long barcode should take 16', () => {
      const bc = new Barcode(
        'rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r',
      );
      expect(bc.produceCode()).to.equal(16);
    });
  });
});
