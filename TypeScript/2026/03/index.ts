import { readLines } from '../common/file';
import { Forrest } from './forrest';

export async function day03() {
  const lines = await readLines(`${__dirname}/input.txt`);
  const forrest = new Forrest(lines);
  console.log(`Part 1: ${forrest.countSquares()}`);
  console.log(`Part 2: ${forrest.countSquaresRotated()}`);
}
