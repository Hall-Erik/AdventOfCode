import { readFile } from '../common/file';
import { Microwave } from './microwave';

async function main() {
  const line = await readFile(`${__dirname}/input.txt`);
  const m = new Microwave();
  console.log(`Part 1: ${m.findOptions(line)}`);
  console.log(`Part 2: ${m.findOptions(line, true)}`);
}

main();
