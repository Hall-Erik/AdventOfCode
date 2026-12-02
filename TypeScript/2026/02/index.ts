import { readFile } from '../common/file';
import { WaypointMap } from './waypoints';

async function main() {
  const instructions = await readFile(`${__dirname}/input.txt`);
  let wm = new WaypointMap();
  console.log(`Part 1: ${wm.processInstructions(instructions)}`);
  wm = new WaypointMap();
  console.log(`Part 2: ${wm.rearrangeAndProcess(instructions)}`);
}

main();
