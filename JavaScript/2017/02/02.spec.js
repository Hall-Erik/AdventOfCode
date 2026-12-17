import { describe, test, expect } from "vitest";

const app = require("./index");

describe("Part 1", () => {
  describe("Get row checksums", () => {
    /**
         (5 1 9 5): 9 - 1 = 8
         (7 5 3): 7 - 3 = 4
         (2 4 6 8): 8 - 2 = 6
         */
    test("(5 1 9 5) should return 8", () => {
      expect(app.get_row_check([5, 1, 9, 5])).to.equal(8);
    });

    test("(7 5 3) should return 4", () => {
      expect(app.get_row_check([7, 5, 3])).to.equal(4);
    });

    test("(2 4 6 8) should return 6", () => {
      expect(app.get_row_check([2, 4, 6, 8])).to.equal(6);
    });
  });

  describe("Get spreadsheet checksum", () => {
    /**
     * 8 + 4 + 6 = 18
     */
    test("(8 4 6) should return 18", () => {
      expect(app.get_sheet_check([8, 4, 6])).to.equal(18);
    });
  });
});

describe("Part 2", () => {
  describe("Get row checksums", () => {
    /**
         (5 9 2 8): 8 / 2 = 4
         (9 4 7 3): 9 / 3 = 3
         (3 8 6 5): 6 / 3 = 2
         */
    test("(5 9 2 8) should return 4", () => {
      expect(app.get_row_div_check([5, 9, 2, 8])).to.equal(4);
    });

    test("(9 4 7 3) should return 3", () => {
      expect(app.get_row_div_check([9, 4, 7, 3])).to.equal(3);
    });

    test("(3 8 6 5) should return 2", () => {
      expect(app.get_row_div_check([3, 8, 6, 5])).to.equal(2);
    });
  });

  describe("Get spreadsheet checksum", () => {
    /**
     * 4 + 3 + 2 = 9
     */
    test("(4 3 2) should return 9", () => {
      expect(app.get_sheet_check([4, 3, 2])).to.equal(9);
    });
  });
});
