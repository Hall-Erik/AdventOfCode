import { describe, test, expect } from "vitest";
const app = require("./index");

describe("Function Tests", function () {
  describe("Get Nearest Power Tests", function () {
    test("1 should return 1", function () {
      expect(app.getNearestSquareRoot(1)).to.equal(1);
    });

    test("2 should be 3", function () {
      expect(app.getNearestSquareRoot(2)).to.equal(3);
    });

    test("3 should be 3", function () {
      expect(app.getNearestSquareRoot(3)).to.equal(3);
    });

    test("10 should be 5", function () {
      expect(app.getNearestSquareRoot(10)).to.equal(5);
    });

    test("15 should be 5", function () {
      expect(app.getNearestSquareRoot(15)).to.equal(5);
    });

    test("13 should be 5", function () {
      expect(app.getNearestSquareRoot(13)).to.equal(5);
    });
  });

  describe("Get Min In Circ Tests", function () {
    test("1 should be 1", function () {
      expect(app.getMinInCirc(1)).to.equal(1);
    });

    test("3 should be 2", function () {
      expect(app.getMinInCirc(3)).to.equal(2);
    });

    test("5 should be 10", function () {
      expect(app.getMinInCirc(5)).to.equal(10);
    });

    test("7 should be 26", function () {
      expect(app.getMinInCirc(7)).to.equal(26);
    });
  });

  describe("Get Radius Tests", function () {
    test("1 should be 0", function () {
      expect(app.getRadius(1)).to.equal(0);
    });

    test("2 should be 1", function () {
      expect(app.getRadius(2)).to.equal(1);
    });

    test("9 should be 1", function () {
      expect(app.getRadius(9)).to.equal(1);
    });

    test("11 should be 2", function () {
      expect(app.getRadius(11)).to.equal(2);
    });

    test("13 should be 2", function () {
      expect(app.getRadius(13)).to.equal(2);
    });
  });

  describe("Get Highest Corner Tests", function () {
    test("1 should be 1", function () {
      expect(app.getHighestCorner(1)).to.equal(1);
    });

    test("2 should be 3", function () {
      expect(app.getHighestCorner(2)).to.equal(3);
    });

    test("3 should be 3", function () {
      expect(app.getHighestCorner(3)).to.equal(3);
    });

    test("23 should be 25", function () {
      expect(app.getHighestCorner(23)).to.equal(25);
    });
  });

  describe("Get Middle of Side Tests", function () {
    test("1 should be 1", function () {
      expect(app.getMiddleOfSide(1)).to.equal(1);
    });

    test("2 should be 2", function () {
      expect(app.getMiddleOfSide(2)).to.equal(2);
    });

    test("10 should be 11", function () {
      expect(app.getMiddleOfSide(10)).to.equal(11);
    });

    test("25 should be 23", function () {
      expect(app.getMiddleOfSide(25)).to.equal(23);
    });
  });

  describe("Get Dist from Middle of Side Tests", function () {
    test("1 should be 0", function () {
      expect(app.getDistFromMidOfSide(1)).to.equal(0);
    });

    test("2 should be 0", function () {
      expect(app.getDistFromMidOfSide(2)).to.equal(0);
    });

    test("3 should be 1", function () {
      expect(app.getDistFromMidOfSide(3)).to.equal(1);
    });

    test("25 should be 2", function () {
      expect(app.getDistFromMidOfSide(25)).to.equal(2);
    });
  });
});

describe("Puzzle Tests", function () {
  describe("Part 1 Tests", function () {
    test("1 is carried 0 steps", function () {
      expect(app.part1(1)).to.equal(0);
    });

    test("12 is carried 3 steps", function () {
      expect(app.part1(12)).to.equal(3);
    });

    test("23 is carried 2 steps", function () {
      expect(app.part1(23)).to.equal(2);
    });

    test.skip("1024 is carried 31 steps", function () {
      expect(app.part1(1024)).to.equal(31);
    });
  });

  describe.skip("Part 2 Tests", function () {});
});
