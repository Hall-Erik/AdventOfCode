import { describe, beforeEach, test, expect } from "vitest";

const Ship = require("./ship");
const WaypointShip = require("./waypointShip");

describe("Tests", () => {
  let ship;

  describe("Ship tests", () => {
    beforeEach(() => {
      ship = new Ship();
    });

    test("ship should be at x 0", () => {
      expect(ship.x).to.eql(0);
    });

    test("ship should be at y 0", () => {
      expect(ship.y).to.eql(0);
    });

    test("ship should be at heading 0", () => {
      expect(ship.heading).to.eql(0);
    });

    test("ship should be at cardinal E", () => {
      expect(ship.cardinal).to.eql("E");
    });

    test("E10 should move ship to 10,0", () => {
      ship.move("E10");
      expect(ship.heading).to.eql(0);
      expect(ship.cardinal).to.eql("E");
      expect(ship.x).to.eql(10);
      expect(ship.y).to.eql(0);
    });

    test("S5 should move ship to 0,-5", () => {
      ship.move("S5");
      expect(ship.heading).to.eql(0);
      expect(ship.cardinal).to.eql("E");
      expect(ship.x).to.eql(0);
      expect(ship.y).to.eql(-5);
    });

    test("N2 should move ship to 0,2", () => {
      ship.move("N2");
      expect(ship.heading).to.eql(0);
      expect(ship.cardinal).to.eql("E");
      expect(ship.x).to.eql(0);
      expect(ship.y).to.eql(2);
    });

    test("W7 should move ship to -7,0", () => {
      ship.move("W7");
      expect(ship.heading).to.eql(0);
      expect(ship.cardinal).to.eql("E");
      expect(ship.x).to.eql(-7);
      expect(ship.y).to.eql(0);
    });

    test("F1 should move ship to 1,0", () => {
      ship.move("F1");
      expect(ship.heading).to.eql(0);
      expect(ship.cardinal).to.eql("E");
      expect(ship.x).to.eql(1);
      expect(ship.y).to.eql(0);
    });

    test("L90 should turn ship to the North", () => {
      ship.move("L90");
      expect(ship.heading).to.eql(270);
      expect(ship.cardinal).to.eql("N");
      expect(ship.x).to.eql(0);
      expect(ship.y).to.eql(0);
    });

    test("R90 should turn ship to the South", () => {
      ship.move("R90");
      expect(ship.heading).to.eql(90);
      expect(ship.cardinal).to.eql("S");
      expect(ship.x).to.eql(0);
      expect(ship.y).to.eql(0);
    });

    test("R90 F10 should move ship to 0,-10", () => {
      ship.move("R90");
      ship.move("F10");
      expect(ship.heading).to.eql(90);
      expect(ship.cardinal).to.eql("S");
      expect(ship.x).to.eql(0);
      expect(ship.y).to.eql(-10);
    });

    test("F10 N3 F7 R90 F11 should move ship to 17,-8", () => {
      ship.move("F10");
      ship.move("N3");
      ship.move("F7");
      ship.move("R90");
      ship.move("F11");
      expect(ship.heading).to.eql(90);
      expect(ship.cardinal).to.eql("S");
      expect(ship.x).to.eql(17);
      expect(ship.y).to.eql(-8);
    });

    test("F10 N3 F7 R90 F11 should move ship mDistance 25 from start", () => {
      ship.move("F10");
      ship.move("N3");
      ship.move("F7");
      ship.move("R90");
      ship.move("F11");
      expect(ship.mDistance).to.eql(25);
    });
  });

  describe.only("Waypoint Ship tests", () => {
    let wShip;

    beforeEach(() => {
      wShip = new WaypointShip();
    });

    test("ship should be at x 0", () => {
      expect(wShip.x).to.eql(0);
    });

    test("ship should be at y 0", () => {
      expect(wShip.y).to.eql(0);
    });

    test("ship should be at heading 0", () => {
      expect(wShip.heading).to.eql(0);
    });

    test("ship should be at cardinal E", () => {
      expect(wShip.cardinal).to.eql("E");
    });

    test("ship waypoint should be at x 10", () => {
      expect(wShip.waypointX).to.eql(10);
    });

    test("ship waypoint should be at y 1", () => {
      expect(wShip.waypointY).to.eql(1);
    });

    test("E10 should move waypoint to 20,1", () => {
      wShip.move("E10");
      expect(wShip.heading).to.eql(0);
      expect(wShip.cardinal).to.eql("E");
      expect(wShip.x).to.eql(0);
      expect(wShip.y).to.eql(0);
      expect(wShip.waypointX).to.eql(20);
      expect(wShip.waypointY).to.eql(1);
    });

    test("S5 should move waypoint to 10,-4", () => {
      wShip.move("S5");
      expect(wShip.heading).to.eql(0);
      expect(wShip.cardinal).to.eql("E");
      expect(wShip.x).to.eql(0);
      expect(wShip.y).to.eql(0);
      expect(wShip.waypointX).to.eql(10);
      expect(wShip.waypointY).to.eql(-4);
    });

    test("N2 should move waypoint to 10,3", () => {
      wShip.move("N2");
      expect(wShip.heading).to.eql(0);
      expect(wShip.cardinal).to.eql("E");
      expect(wShip.x).to.eql(0);
      expect(wShip.y).to.eql(0);
      expect(wShip.waypointX).to.eql(10);
      expect(wShip.waypointY).to.eql(3);
    });

    test("W7 should move waypoint to 3,1", () => {
      wShip.move("W7");
      expect(wShip.heading).to.eql(0);
      expect(wShip.cardinal).to.eql("E");
      expect(wShip.x).to.eql(0);
      expect(wShip.y).to.eql(0);
      expect(wShip.waypointX).to.eql(3);
      expect(wShip.waypointY).to.eql(1);
    });

    test("L90 should turn waypoint to -1, 10", () => {
      wShip.move("L90");
      expect(wShip.heading).to.eql(0);
      expect(wShip.cardinal).to.eql("E");
      expect(wShip.x).to.eql(0);
      expect(wShip.y).to.eql(0);
      expect(wShip.waypointX).to.eql(-1);
      expect(wShip.waypointY).to.eql(10);
    });

    test("R90 should turn waypoint to 1, -10", () => {
      wShip.move("R90");
      expect(wShip.heading).to.eql(0);
      expect(wShip.cardinal).to.eql("E");
      expect(wShip.x).to.eql(0);
      expect(wShip.y).to.eql(0);
      expect(wShip.waypointX).to.eql(1);
      expect(wShip.waypointY).to.eql(-10);
    });

    test("R180 should turn waypoint to -10,-1", () => {
      wShip.move("R180");
      expect(wShip.heading).to.eql(0);
      expect(wShip.cardinal).to.eql("E");
      expect(wShip.x).to.eql(0);
      expect(wShip.y).to.eql(0);
      expect(wShip.waypointX).to.eql(-10);
      expect(wShip.waypointY).to.eql(-1);
    });

    test("L180 should turn waypoint to -10,-1", () => {
      wShip.move("L180");
      expect(wShip.heading).to.eql(0);
      expect(wShip.cardinal).to.eql("E");
      expect(wShip.x).to.eql(0);
      expect(wShip.y).to.eql(0);
      expect(wShip.waypointX).to.eql(-10);
      expect(wShip.waypointY).to.eql(-1);
    });

    test("F10 should move ship to 100,10", () => {
      wShip.move("F10");
      expect(wShip.heading).to.eql(0);
      expect(wShip.cardinal).to.eql("E");
      expect(wShip.x).to.eql(100);
      expect(wShip.y).to.eql(10);
    });

    test("F10 N3 F7 R90 F11 should move ship to 214,-72", () => {
      wShip.move("F10");
      wShip.move("N3");
      wShip.move("F7");
      wShip.move("R90");
      wShip.move("F11");
      expect(wShip.heading).to.eql(0);
      expect(wShip.cardinal).to.eql("E");
      expect(wShip.x).to.eql(214);
      expect(wShip.y).to.eql(-72);
    });

    test("F10 N3 F7 R90 F11 should move ship mDistance 286 from start", () => {
      wShip.move("F10");
      wShip.move("N3");
      wShip.move("F7");
      wShip.move("R90");
      wShip.move("F11");
      expect(wShip.mDistance).to.eql(286);
    });
  });
});
