import { describe, test, expect, beforeAll } from "vitest";

const Group = require("./group");
const Batch = require("./batch");

describe("Tests", () => {
  let testGroups;

  describe("Group tests", () => {
    beforeAll(() => {
      testGroups = ["abc", "a\nb\nc", "ab\nac", "a\na\na\na\n", "b"];
    });

    describe('"anyoe" answers yes tests', () => {
      test("First group should have 3 answers", () => {
        const grop = new Group(testGroups[0]);
        expect(grop.countAnswers()).to.eql(3);
      });

      test("Second group should have 3 answers", () => {
        const grop = new Group(testGroups[1]);
        expect(grop.countAnswers()).to.eql(3);
      });

      test("Third group should have 3 answers", () => {
        const grop = new Group(testGroups[2]);
        expect(grop.countAnswers()).to.eql(3);
      });

      test("Fourth group should have 1 answer", () => {
        const grop = new Group(testGroups[3]);
        expect(grop.countAnswers()).to.eql(1);
      });

      test("Fifth group should have 1 answer", () => {
        const grop = new Group(testGroups[4]);
        expect(grop.countAnswers()).to.eql(1);
      });
    });

    describe('"everyone" answers yes tests', () => {
      test("First group should have 3 answers", () => {
        const grop = new Group(testGroups[0], true);
        expect(grop.countAnswers()).to.eql(3);
      });

      test("Second group should have 0 answers", () => {
        const grop = new Group(testGroups[1], true);
        expect(grop.countAnswers()).to.eql(0);
      });

      test("Third group should have 1 answers", () => {
        const grop = new Group(testGroups[2], true);
        expect(grop.countAnswers()).to.eql(1);
      });

      test("Fourth group should have 1 answer", () => {
        const grop = new Group(testGroups[3], true);
        expect(grop.countAnswers()).to.eql(1);
      });

      test("Fifth group should have 1 answer", () => {
        const grop = new Group(testGroups[4], true);
        expect(grop.countAnswers()).to.eql(1);
      });
    });
  });

  describe("Batch tests", () => {
    beforeAll(() => {
      testGroups =
        "abc\n\n" +
        "a\n" +
        "b\n" +
        "c\n\n" +
        "ab\n" +
        "ac\n\n" +
        "a\n" +
        "a\n" +
        "a\n" +
        "a\n\n" +
        "b\n";
    });

    describe('"anyone" answers yes tests', () => {
      test("Test batch should have 11 answers", () => {
        const batch = new Batch(testGroups);
        expect(batch.countGroupAnswers()).to.eql(11);
      });
    });

    describe('"everyone" answers yes test', () => {
      test("Test batch should have 6 answers", () => {
        const batch = new Batch(testGroups, true);
        expect(batch.countGroupAnswers()).to.eql(6);
      });
    });
  });
});
