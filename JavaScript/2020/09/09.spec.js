import { describe, beforeAll, test, expect } from "vitest";

const Cipher = require("./cipher");

describe("Tests", () => {
  let testNumbers;

  beforeAll(() => {
    testNumbers = [
      35, 20, 15, 25, 47, 40, 62, 55, 65, 95, 102, 117, 150, 182, 127, 219, 299,
      277, 309, 576,
    ];
  });

  describe("Cipher tests", () => {
    test("first failing number should be 127", () => {
      const cipher = new Cipher(testNumbers, 5);
      expect(cipher.findFailingNumber()).to.eql(127);
    });

    test("encryption weakness should be 62", () => {
      const cipher = new Cipher(testNumbers, 5);
      expect(cipher.findEncryptionWeakness()).to.eql(62);
    });
  });
});
