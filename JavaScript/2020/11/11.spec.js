import { describe, beforeAll, test, expect } from "vitest";

const Seat = require("./seat");
const Lobby = require("./lobby");

describe("Tests", () => {
  let testSeats;
  let lobby;

  beforeAll(() => {
    testSeats =
      "L.LL.LL.LL\n" +
      "LLLLLLL.LL\n" +
      "L.L.L..L..\n" +
      "LLLL.LL.LL\n" +
      "L.LL.LL.LL\n" +
      "L.LLLLL.LL\n" +
      "..L.L.....\n" +
      "LLLLLLLLLL\n" +
      "L.LLLLLL.L\n" +
      "L.LLLLL.LL\n";
  });

  describe("Lobby tests", () => {
    describe("Initial state tests", () => {
      beforeAll(() => {
        lobby = new Lobby(testSeats);
      });

      test("lobby should have 71 seats", () => {
        expect(lobby.seats.length).to.eql(71);
      });

      test("all seats should not be occupied", () => {
        for (let seat of lobby.seats) {
          expect(seat.occupied).to.be.false;
        }
      });

      test("lobby occupiedSeats should be 0", () => {
        expect(lobby.occupiedSeats).to.eql(0);
      });

      test("all seats should not have changed", () => {
        for (let seat of lobby.seats) {
          expect(seat.changed).to.be.false;
        }
      });
    });

    describe("After run tests", () => {
      beforeAll(() => {
        lobby = new Lobby(testSeats);
        lobby.run();
      });

      test("after run lobby should have 37 occupied seats", () => {
        expect(lobby.occupiedSeats).to.eql(37);
      });
    });

    describe("After run tests new rules", () => {
      beforeAll(() => {
        lobby = new Lobby(testSeats, true);
        lobby.run();
      });

      test("after run lobby should have 26 occupied seats", () => {
        expect(lobby.occupiedSeats).to.eql(26);
      });
    });
  });
});
