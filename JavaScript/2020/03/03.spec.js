import { describe, test, expect, beforeAll } from "vitest";

const Map = require("./map");

const testData = [
  "..##.......",
  "#...#...#..",
  ".#....#..#.",
  "..#.#...#.#",
  ".#...##..#.",
  "..#.##.....",
  ".#.#.#....#",
  ".#........#",
  "#.##...#...",
  "#...##....#",
  ".#..#...#.#",
];

describe("Tests", () => {
  let map;

  beforeAll(() => {
    map = new Map(testData);
  });

  describe("Map tests", () => {
    test("Map should contain 37 trees.", () => {
      expect(map.map.length).to.eql(37);
    });

    test("Map should have a tree at 0,1", () => {
      expect(map.hasTreeAt(0, 1)).to.eql(true);
    });

    test("Map should have a tree at 10,10", () => {
      expect(map.hasTreeAt(10, 10)).to.eql(true);
    });

    test("Map should have a tree at 5,5", () => {
      expect(map.hasTreeAt(5, 5)).to.eql(true);
    });

    test("Map should not have a tree at 0,0", () => {
      expect(map.hasTreeAt(0, 0)).to.eql(false);
    });

    test("Map should have a tree at 13,0", () => {
      expect(map.hasTreeAt(13, 0)).to.eql(true);
    });

    test("Map should have a tree at 22,8", () => {
      expect(map.hasTreeAt(22, 8)).to.eql(true);
    });
  });

  describe("Count trees tests", () => {
    test("Slope right 3 down 1 should encounter 7 trees", () => {
      expect(map.countTrees(3, 1)).to.eql(7);
    });
  });
});
