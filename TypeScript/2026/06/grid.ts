class Light {
  public readonly dists = new Map<number, number>();
  public readonly neighbors = new Set<number>();

  public constructor(public readonly name: number) {}

  public get isCorner(): boolean {
    return this.neighbors.size === 2;
  }

  public getDist(other: Light | number): number {
    if (other instanceof Light) {
      return this.dists.get(other.name)!;
    }
    return this.dists.get(other)!;
  }
}

export class Grid {
  private readonly lights: Map<number, Light> = new Map();
  public readonly size: number;

  public get corners(): Light[] {
    const c: Light[] = [];
    for (const light of this.lights.values()) {
      if (light.isCorner) c.push(light);
    }
    return c;
  }

  public get center() {
    const minDist = this.size - 1;
    const corners = this.corners;
    for (const light of this.lights.keys()) {
      if (corners.every((c) => c.dists.get(light) === minDist)) {
        return light;
      }
    }
  }

  public get finalCoord(): string {
    let ret: number[] = [];
    for (const cA of this.corners) {
      for (const cB of this.corners.filter(
        (c) => c.getDist(cA) === this.size - 1,
      )) {
        const grid = this.buildGrid(cA, cB);
        const check = this.checkGrid(grid);

        if (check) {
          ret = check;
          break;
        }
      }
    }
    return ret.join(',');
  }

  public constructor(lines: string[]) {
    this.initLights(lines);
    this.size = Math.sqrt(this.lights.size);
  }

  private checkGrid(grid: number[][]): number[] | false {
    const test = this.size === 3;

    const e1 = test ? [11, 20] : [47, 30];
    const e2 = test ? [10, 22] : [29, 59];
    const e3 = test ? [12, 20] : [56, 35];
    const e4 = test ? 7 : 2026;

    let p1;
    let p2;
    let p3;
    let p4;

    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[0].length; x++) {
        const val = grid[y][x];
        switch (val) {
          case 1:
            p1 = [x, y];
            break;
          case 2:
            p2 = [x, y];
            break;
          case 3:
            p3 = [x, y];
            break;
          case e4:
            p4 = [x, y];
            break;
        }
      }
    }

    if (!p1 || !p2 || !p3 || !p4) return false;

    const dX = p1[0] - e1[0];
    const dY = p1[1] - e1[1];

    if (
      dX !== p2[0] - e2[0] ||
      dX !== p3[0] - e3[0] ||
      dY !== p2[1] - e2[1] ||
      dY !== p3[1] - e3[1]
    )
      return false;

    return [p4[0] - dX, p4[1] - dY];
  }

  private buildGrid(cA: Light, cB: Light): number[][] {
    const grid: number[][] = [];
    const seen = new Set<number>();
    seen.add(cA.name);
    for (let y = 0; y < this.size; y++) {
      let last = this.lights.get(y === 0 ? cA.name : grid[y - 1][0])!;
      grid.push([]);
      for (let x = 0; x < this.size; x++) {
        if (y === 0 && x === 0) {
          grid[y][x] = last.name;
          continue;
        }

        const nbr = Array.from(last.neighbors)
          .filter((n) => !seen.has(n))
          .sort((a, b) => cB.getDist(a) - cB.getDist(b))[0];
        grid[y][x] = nbr;
        last = this.lights.get(nbr)!;
        seen.add(nbr);
      }
    }
    return grid;
  }

  private initLights(lines: string[]) {
    for (const line of lines) {
      const split = line.split('-');
      const l = Number(split[0]);
      const r = split[1].split(',').map((n) => Number(n));

      const light = this.getOrSet(l);

      for (const neighbor of r) {
        light.neighbors.add(neighbor);
        const nl = this.getOrSet(neighbor);
        nl.neighbors.add(l);
      }
    }

    for (const light of this.lights.values()) {
      this.initDistsFromLight(light);
    }
  }

  private getOrSet(num: number): Light {
    const exists = this.lights.get(num);
    if (exists) return exists;
    const newLight = new Light(num);
    this.lights.set(num, newLight);
    return newLight;
  }

  private initDistsFromLight(light: Light) {
    const seen = new Set<number>();
    seen.add(light.name);
    const queue = [
      {
        light: light,
        dist: 0,
      },
    ];
    while (queue.length > 0) {
      const node = queue.shift()!;
      light.dists.set(node.light.name, node.dist);
      for (const neighbor of node.light.neighbors) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          queue.push({
            light: this.lights.get(neighbor)!,
            dist: node.dist + 1,
          });
        }
      }
    }
  }
}
