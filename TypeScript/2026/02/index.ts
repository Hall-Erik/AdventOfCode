import { readFile } from '../common/file';
import { WaypointMap } from './waypoints';

export async function day02() {
  const instructions = await readFile(`${__dirname}/input.txt`);
  let wm = new WaypointMap();
  console.log(`Part 1: ${wm.processInstructions(instructions)}`);
  wm = new WaypointMap();
  console.log(`Part 2: ${wm.rearrangeAndProcess(instructions)}`);
}
