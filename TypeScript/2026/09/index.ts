import { readLines } from '../common/file';
import { Board } from './board';

async function main() {
  const lines = await readLines(`${__dirname}/input.txt`);
  const board = new Board(lines);
  board.decude();
  console.log(`Part 1: ${board.getCost()}`);
}

main();
