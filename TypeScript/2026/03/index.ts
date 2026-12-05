import { readLines } from '../common/file';
import { Forrest } from './forrest';

async function main() {
  const lines = await readLines(`${__dirname}/input.txt`);
  const forrest = new Forrest(lines);
  console.log(`Part 1: ${forrest.countSquares()}`);
  console.log(`Part 2: ${forrest.countSquaresRotated()}`);
}

main();
