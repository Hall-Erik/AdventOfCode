import { describe, beforeAll, test, expect } from "vitest";

const Bus = require("./bus");
const { findEarliestBus } = require("./index");

describe("Tests", () => {
  let testNotes;

  beforeAll(() => {
    testNotes = "939\n" + "7,13,x,x,59,x,31,19\n";
  });

  describe("Bus tests", () => {
    test("Bus(7) should have 0 wait time from 7", () => {
      const bus = new Bus(7);
      expect(bus.getWaitTime(7)).to.eql(0);
    });

    test("Bus(7) should have 6 wait time from 8", () => {
      const bus = new Bus(7);
      expect(bus.getWaitTime(8)).to.eql(6);
    });

    test("Bus(7) should have 5 wait time from 9", () => {
      const bus = new Bus(7);
      expect(bus.getWaitTime(9)).to.eql(5);
    });

    test("Bus(7) should have 0 wait time from 21", () => {
      const bus = new Bus(7);
      expect(bus.getWaitTime(21)).to.eql(0);
    });
  });

  describe("findEarliestBus tests", () => {
    test("bus 59 should be the earliest", () => {
      const busses = [
        new Bus(7),
        new Bus(13),
        new Bus(59),
        new Bus(31),
        new Bus(19),
      ];
      expect(findEarliestBus(939, busses).id).to.eql(59);
    });

    test("earliest bus ID * wait time should be 295", () => {
      const busses = [
        new Bus(7),
        new Bus(13),
        new Bus(59),
        new Bus(31),
        new Bus(19),
      ];
      const earliest = findEarliestBus(939, busses);
      expect(earliest.id * earliest.getWaitTime(939)).to.eql(295);
    });
  });
});
