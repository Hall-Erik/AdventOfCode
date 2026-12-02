type Waypoint = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';

export class WaypointMap {
  private readonly waypoints = new Map<Waypoint, number>([
    ['r', 0],
    ['o', 1],
    ['y', 2],
    ['g', 3],
    ['b', 4],
    ['v', 5],
  ]);
  private get wpc() {
    return this.waypoints.size;
  }

  private pos: number = 0;
  private way: Waypoint = 'r';

  public processInstruction(i: Waypoint): number {
    const mod = this.pos % this.wpc;
    let dist = this.waypoints.get(i)!;
    if (dist <= mod) {
      dist += this.wpc;
    }
    dist -= mod;
    this.pos += dist;
    this.way = i;
    return dist;
  }

  public processInstructions(ins: string): number {
    let total = 0;
    for (const i of ins.split('') as Waypoint[]) {
      total += this.processInstruction(i);
    }
    return total;
  }

  public rearrangeAndProcess(ins: string): number {
    let total = 0;
    const reverseWays: Waypoint[] = ['r', 'v', 'b', 'g', 'y', 'o'];

    for (const w of reverseWays) {
      const count = (ins.match(new RegExp(w, 'g')) || []).length;
      for (let i = 0; i < count; i++) {
        total += this.processInstruction(w);
      }
    }

    return total;
  }
}
