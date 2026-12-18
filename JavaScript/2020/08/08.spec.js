import { describe, beforeAll, test, expect } from "vitest";

const Loader = require("./loader");

describe("Tests", () => {
  let testInput;

  beforeAll(() => {
    testInput =
      "nop +0\n" +
      "acc +1\n" +
      "jmp +4\n" +
      "acc +3\n" +
      "jmp -3\n" +
      "acc -99\n" +
      "acc +1\n" +
      "jmp -4\n" +
      "acc +6\n";
  });

  test("acc should be 5 before the loop repeats", () => {
    const loader = new Loader(testInput);
    loader.runProgram();
    expect(loader.acc).to.eql(5);
  });

  test("acc should be 8 when program is fixed", () => {
    const loader = new Loader(testInput);
    loader.fixRunProgram();
    expect(loader.acc).to.eql(8);
  });
});
