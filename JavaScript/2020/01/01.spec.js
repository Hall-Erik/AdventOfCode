import { describe, test, expect, beforeAll } from "vitest";

const {
  findEntriesThatSumTo2020,
  findThreeEntries,
  getProduct,
} = require("./index");

describe("Tests", () => {
  let testData;
  let entries;

  beforeAll(() => {
    testData = [1721, 979, 366, 299, 675, 1456];
  });

  describe("Find entries", () => {
    beforeAll(() => {
      entries = findEntriesThatSumTo2020(testData);
    });

    test("entries should be an array", () => {
      expect(entries).to.be.an("array");
    });

    test("entries should be of length 2", () => {
      expect(entries.length).to.eql(2);
    });

    test("1721 should be an entry", () => {
      expect(entries).to.include(1721);
    });

    test("299 should be an entry", () => {
      expect(entries).to.include(299);
    });
  });

  describe("Get product", () => {
    test("product of [1721, 299] should be 514579", () => {
      entries = findEntriesThatSumTo2020(testData);
      expect(getProduct(entries)).to.eql(514579);
    });

    test("product of [979, 366, 675] should be 241861950", () => {
      entries = findThreeEntries(testData);
      expect(getProduct(entries)).to.eql(241861950);
    });
  });

  describe("Find three entries", () => {
    beforeAll(() => {
      entries = findThreeEntries(testData);
    });

    test("entries should be an array", () => {
      expect(entries).to.be.an("array");
    });

    test("entries should be of length 3", () => {
      expect(entries.length).to.eql(3);
    });

    test("979 should be an entry", () => {
      expect(entries).to.include(979);
    });

    test("366 should be an entry", () => {
      expect(entries).to.include(366);
    });

    test("675 should be an entry", () => {
      expect(entries).to.include(675);
    });
  });
});
