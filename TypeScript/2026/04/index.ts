import { readLines } from '../common/file';
import { Barcode } from './barcode';

async function main() {
  const lines = await readLines(`${__dirname}/input.txt`);
  const totalCost = lines
    .map((l) => fixCode(l))
    .reduce((prev, curr) => prev + curr, 0);
  console.log(`Part 1: ${totalCost}`);
  const merged = lines.join('');
  console.log(`Part 2: ${fixCode(merged)}`);
}

function fixCode(line: string): number {
  const barcode = new Barcode(line);
  const cost = barcode.produceCode();
  return cost;
}

main();
