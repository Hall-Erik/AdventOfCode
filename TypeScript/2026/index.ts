import { day01 } from './01';
import { day02 } from './02';
import { day03 } from './03';
import { day04 } from './04';
import { day05 } from './05';
import { day06 } from './06';

import { day09 } from './09';

async function main() {
  console.log('2026');
  await printDay('01', day01);
  await printDay('02', day02);
  await printDay('03', day03);
  await printDay('04', day04);
  await printDay('05', day05);
  await printDay('06', day06);

  await printDay('09', day09);
}

async function printDay(day: string, cb: Function) {
  console.log(`\n----- Day ${day} -----`);
  const start = performance.now();
  await cb();
  const end = performance.now();
  console.log(`Took: ${Number(end - start).toFixed(3)} ms`);
}

main();
