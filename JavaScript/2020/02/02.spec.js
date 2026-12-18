import { describe, test, expect, beforeAll } from "vitest";

const Policy = require("./policy");

describe("Tests", () => {
  let testData;
  let policy;

  beforeAll(() => {
    testData = ["1-3 a: abcde", "1-3 b: cdefg", "2-9 c: ccccccccc"];
  });

  describe("Policy init tests", () => {
    beforeAll(() => {
      policy = new Policy(testData[0]);
    });

    test("min should be 1", () => {
      expect(policy.min).to.eql(1);
    });

    test("max should be 3", () => {
      expect(policy.max).to.eql(3);
    });

    test("char should be a", () => {
      expect(policy.char).to.eql("a");
    });

    test("password should be abcde", () => {
      expect(policy.password).to.eql("abcde");
    });
  });

  describe("isValid Tests", () => {
    test('"1-3 a: abcde" should be valid', () => {
      policy = new Policy(testData[0]);
      expect(policy.isValid()).to.eql(true);
    });

    test('"1-3 b: cdefg" should be invalid', () => {
      policy = new Policy(testData[1]);
      expect(policy.isValid()).to.eql(false);
    });

    test('"2-9 c: ccccccccc" should be valid', () => {
      policy = new Policy(testData[2]);
      expect(policy.isValid()).to.eql(true);
    });
  });

  describe("isValidNewRules Tests", () => {
    test('"1-3 a: abcde" should be valid', () => {
      policy = new Policy(testData[0]);
      expect(policy.isValidNewRules()).to.eql(true);
    });

    test('"1-3 b: cdefg" should be invalid', () => {
      policy = new Policy(testData[1]);
      expect(policy.isValidNewRules()).to.eql(false);
    });

    test('"2-9 c: ccccccccc" should be invalid', () => {
      policy = new Policy(testData[2]);
      expect(policy.isValidNewRules()).to.eql(false);
    });
  });
});
