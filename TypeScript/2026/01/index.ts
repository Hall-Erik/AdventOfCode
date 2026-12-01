import { readLines } from '../common/file';
import { IDs, Analysis } from './ids';

async function main() {
  const lines = await readLines(`${__dirname}/input.txt`);
  const ids = new IDs(lines);
  console.log(`Part 1: ${ids.analyze()}`);
  console.log(`Part 2: ${ids.analyze(Analysis.UNCOMMON)}`);
}

main();
