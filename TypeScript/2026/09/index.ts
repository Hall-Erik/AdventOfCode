import { readLines } from '../common/file';
import { Board } from './board';

export async function day09() {
  const lines = await readLines(`${__dirname}/input.txt`);
  const board = new Board(lines);
  board.decude();
  console.log(`Part 1: ${board.getCost()}`);
}
