import { describe, beforeAll, test, expect } from "vitest";

const Bag = require("./bag");

describe("Tests", () => {
  let smallTestAdapters;
  let largeTestAdapters;
  let smallBag;
  let largeBag;

  beforeAll(() => {
    smallTestAdapters = [16, 10, 15, 5, 1, 11, 7, 19, 6, 12, 4];

    largeTestAdapters = [
      28, 33, 18, 42, 31, 14, 46, 20, 48, 47, 24, 23, 49, 45, 19, 38, 39, 11, 1,
      32, 25, 35, 8, 17, 7, 9, 4, 2, 34, 10, 3,
    ];
  });

  describe("Bag tests", () => {
    beforeAll(() => {
      smallBag = new Bag(smallTestAdapters);
      largeBag = new Bag(largeTestAdapters);
    });

    test("small bag chain should be 35", () => {
      expect(smallBag.chain).to.eql(35);
    });

    test("small bag arrangements should be 8", () => {
      expect(smallBag.arrangements).to.eql(8);
    });

    test("large bag chain should be 220", () => {
      expect(largeBag.chain).to.eql(220);
    });

    test("large bag arrangements should be 19208", () => {
      expect(largeBag.arrangements).to.eql(19208);
    });
  });
});
