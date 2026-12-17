import { describe, test, expect } from "vitest";

const app = require("./index");

describe("Part 1", () => {
  test("1122 should return 3", () => {
    expect(app.part_1("1122")).to.equal(3);
  });

  test("1111 should return 4", () => {
    expect(app.part_1("1111")).to.equal(4);
  });

  test("1234 should return 0", () => {
    expect(app.part_1("1234")).to.equal(0);
  });

  test("91212129 should return 9", () => {
    expect(app.part_1("91212129")).to.equal(9);
  });
});

describe("Part 2", () => {
  test("1212 should return 6", () => {
    expect(app.part_2("1212")).to.equal(6);
  });

  test("1221 should return 0", () => {
    expect(app.part_2("1221")).to.equal(0);
  });

  test("123425 should return 4", () => {
    expect(app.part_2("123425")).to.equal(4);
  });

  test("123123 should return 12", () => {
    expect(app.part_2("123123")).to.equal(12);
  });

  test("12131415 should return 4", () => {
    expect(app.part_2("12131415")).to.equal(4);
  });
});
