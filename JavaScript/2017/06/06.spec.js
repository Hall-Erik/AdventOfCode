import { describe, test, expect, beforeAll } from "vitest";

const Board = require("./board");

describe("Board tests", () => {
  let board;

  describe("Step through test game tests", () => {
    beforeAll(() => {
      board = new Board("0\t2\t7\t0");
    });

    test("third bank should be the largest", () => {
      expect(board.findLargest()).to.eql(2);
    });

    test("initial board should be 0, 2, 7, 0", () => {
      expect(board.banks).to.eql([0, 2, 7, 0]);
    });

    test("after one move, banks should be 2, 4, 1, 2", () => {
      board.makeMove();
      expect(board.banks).to.eql([2, 4, 1, 2]);
    });

    test("after two moves, banks should be 3, 1, 2, 3", () => {
      board.makeMove();
      expect(board.banks).to.eql([3, 1, 2, 3]);
    });

    test("after three moves, banks should be 0, 2, 3, 4", () => {
      board.makeMove();
      expect(board.banks).to.eql([0, 2, 3, 4]);
    });

    test("after four moves, banks should be 1, 3, 4, 1", () => {
      board.makeMove();
      expect(board.banks).to.eql([1, 3, 4, 1]);
    });

    test("after five moves, banks should be 2, 4, 1, 2", () => {
      board.makeMove();
      expect(board.banks).to.eql([2, 4, 1, 2]);
    });

    test("after five moves, the puzzle should be finished", () => {
      expect(board.done).to.eql(true);
      expect(board.moves).to.eql(5);
    });
  });

  describe("Find size of loop tests", () => {
    beforeAll(() => {
      board = new Board("0\t2\t7\t0");
      while (!board.done) {
        board.makeMove();
      }
      board.reset();
    });

    test("after reset, moves should be zero", () => {
      expect(board.moves).to.eql(0);
    });

    test("after reset, done should be false", () => {
      expect(board.done).to.eql(false);
    });

    test("after reset, board should be 2, 4, 1, 2", () => {
      expect(board.banks).to.eql([2, 4, 1, 2]);
    });

    test("loop should be 4 cycles", () => {
      while (!board.done) {
        board.makeMove();
      }
      expect(board.moves).to.eql(4);
    });
  });
});
