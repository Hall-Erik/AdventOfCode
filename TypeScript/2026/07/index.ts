import { readLines } from '../common/file';
import { Volcano } from './volcano';

async function main() {
  const lines = await readLines(`${__dirname}/input.txt`);
  const volcano = new Volcano(lines);
  console.log(`Part 1: ${volcano.get('SHOVEL')}`);
}

main();
