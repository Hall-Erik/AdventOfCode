import { describe, test, expect, beforeAll } from "vitest";

const Maze = require("./maze");

describe("Week 5 tests", () => {
  let maze;
  let test_input;

  describe("Part 1 tests", () => {
    beforeAll(() => {
      test_input = [0, 3, 0, 1, -3];
      maze = new Maze(test_input);
    });

    test("new maze should be at pos 0", () => {
      expect(maze.pos).to.eql(0);
    });

    test("new maze should have 0 steps", () => {
      expect(maze.steps).to.eql(0);
    });

    test("after one step, steps should be 1", () => {
      maze.step();
      expect(maze.steps).to.eql(1);
    });

    test("after one step, pos should be 0", () => {
      expect(maze.pos).to.eql(0);
    });

    test("after two steps, pos should be 1", () => {
      maze.step();
      expect(maze.pos).to.eql(1);
    });

    test("after three steps, pos should be 4", () => {
      maze.step();
      expect(maze.pos).to.eql(4);
    });

    test("after four steps, pos should be 1", () => {
      maze.step();
      expect(maze.pos).to.eql(1);
    });

    test("after five steps, isExitFound should be true", () => {
      maze.step();
      expect(maze.isExitFound).to.eql(true);
    });
  });

  describe("Part 2 tests", () => {
    beforeAll(() => {
      test_input = [0, 3, 0, 1, -3];
      maze = new Maze(test_input, true);
    });

    test("part 2 should exit after 10 steps", () => {
      while (!maze.isExitFound) {
        maze.step();
      }
      expect(maze.steps).to.eql(10);
    });
  });
});
