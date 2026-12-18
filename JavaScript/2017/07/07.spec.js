import { describe, test, expect, beforeAll } from "vitest";

const Node = require("./treeNode");
const { findOrphans, buildHash, getWeight } = require("./index");

describe("tests", () => {
  let testData;

  beforeAll(() => {
    testData = [
      "pbga (66)",
      "xhth (57)",
      "ebii (61)",
      "havc (66)",
      "ktlj (57)",
      "fwft (72) -> ktlj, cntj, xhth",
      "qoyq (66)",
      "padx (45) -> pbga, havc, qoyq",
      "tknk (41) -> ugml, padx, fwft",
      "jptl (61)",
      "ugml (68) -> gyxo, ebii, jptl",
      "gyxo (61)",
      "cntj (57)",
    ];
  });

  describe("Node tests", () => {
    test('Node("pbga (66)") should have name "pbga"', () => {
      const node = new Node(testData[0]);
      expect(node.name).to.eql("pbga");
    });

    test('Node("pbga (66)") should have weight 66', () => {
      const node = new Node(testData[0]);
      expect(node.weight).to.eql(66);
    });

    test('Node("pbga (66)") should have no children', () => {
      const node = new Node(testData[0]);
      expect(node.children).to.eql([]);
    });

    test('Node("fwft (72) -> ktlj, cntj, xhth") should have name "fwft"', () => {
      const node = new Node(testData[5]);
      expect(node.name).to.eql("fwft");
    });

    test('Node("fwft (72) -> ktlj, cntj, xhth") should have weight 243', () => {
      const node = new Node(testData[5]);
      const nodeHash = buildHash(testData);
      node.setChildren(nodeHash);
      expect(node.weight).to.eql(243);
    });

    test('Node("fwft (72) -> ktlj, cntj, xhth") should have children ktlj, cntj, xhth', () => {
      const node = new Node(testData[5]);
      expect(node.children).to.eql(["ktlj", "cntj", "xhth"]);
    });
  });

  describe("Find Orphans tests", () => {
    test("find orphans should return an array", () => {
      const orphans = findOrphans(testData);
      expect(orphans).to.be.an("array");
    });

    test("array should be of length 1", () => {
      const orphans = findOrphans(testData);

      expect(orphans.length).to.eql(1);
    });

    test("tknk should be the first element", () => {
      const orphans = findOrphans(testData);
      expect(orphans[0].name).to.eql("tknk");
    });
  });

  describe("Get Weight tests", () => {
    let nodeHash;
    let rootNode;

    beforeAll(() => {
      nodeHash = buildHash(testData);
      rootNode = findOrphans(testData)[0];
      rootNode.setChildren(nodeHash);
    });

    test("weight of gyxo should be 61", () => {
      expect(nodeHash["gyxo"].weight).to.eql(61);
    });

    test("weight of ugml should be 251", () => {
      expect(nodeHash["ugml"].weight).to.eql(251);
    });

    test("weight of padx should be 243", () => {
      expect(nodeHash["padx"].weight).to.eql(243);
    });

    test("weight of fwft should be 243", () => {
      expect(nodeHash["fwft"].weight).to.eql(243);
    });

    test("weight of root should be 778", () => {
      expect(rootNode.weight).to.eql(778);
    });
  });
});
