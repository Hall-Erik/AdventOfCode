import { readLines } from '../common/file';
import { Grid } from './grid';

export async function day06() {
  const lines = await readLines(`${__dirname}/input.txt`);
  const grid = new Grid(lines);
  console.log(`Part 1: ${grid.center}`);
  console.log(`Part 2: ${grid.finalCoord}`);
}

// main();
