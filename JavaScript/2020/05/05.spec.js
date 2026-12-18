import { describe, test, expect } from "vitest";

const BoardingPass = require("./boardingPass");

describe("Tests", () => {
  describe("Boarding pass tests", () => {
    describe("Row, Col tests", () => {
      test("FBFBBFFRLR should have row 44 col 5", () => {
        const pass = new BoardingPass("FBFBBFFRLR");
        expect(pass.row).to.eql(44);
        expect(pass.col).to.eql(5);
      });

      test("BFFFBBFRRR should have row 70 col 7", () => {
        const pass = new BoardingPass("BFFFBBFRRR");
        expect(pass.row).to.eql(70);
        expect(pass.col).to.eql(7);
      });

      test("FFFBBBFRRR should have row 14 col 7", () => {
        const pass = new BoardingPass("FFFBBBFRRR");
        expect(pass.row).to.eql(14);
        expect(pass.col).to.eql(7);
      });

      test("BBFFBBFRLL should have row 102 col 4", () => {
        const pass = new BoardingPass("BBFFBBFRLL");
        expect(pass.row).to.eql(102);
        expect(pass.col).to.eql(4);
      });
    });

    describe("Seat ID tests", () => {
      test("BFFFBBFRRR should have seatID 567", () => {
        const pass = new BoardingPass("BFFFBBFRRR");
        expect(pass.seatID).to.eql(567);
      });

      test("FFFBBBFRRR should have seatID 119", () => {
        const pass = new BoardingPass("FFFBBBFRRR");
        expect(pass.seatID).to.eql(119);
      });

      test("BBFFBBFRLL should have seatID 820", () => {
        const pass = new BoardingPass("BBFFBBFRLL");
        expect(pass.seatID).to.eql(820);
      });
    });
  });
});
