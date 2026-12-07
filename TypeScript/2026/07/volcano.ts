export class Volcano {
  private readonly m = new Map<string, string>();
  private readonly seen = new Map<string, string>();

  public constructor(lines: string[]) {
    for (const line of lines) {
      const l = line.split(' ');
      this.m.set(l[0], line);
    }
  }

  public get(k: string): string {
    const instr = this.m.get(k)!;
    const i = instr?.split(' ');
    const found = this.seen.get(i[0]);
    if (found) {
      return found;
    }
    let res: string;
    if (instr.includes('is at')) {
      res = i.at(-1)!;
    } else if (instr.includes('is between')) {
      const p1 = this.get(i[3]);
      const p2 = this.get(i[5]);
      const [x1, y1] = this.getNumParis(p1);
      const [x2, y2] = this.getNumParis(p2);
      res = this.getCoordKey([(x1 + x2) / 2, (y1 + y2) / 2]);
    } else {
      const b = this.get(i[4]);
      const [x, y] = this.getNumParis(b);
      const [dx, dy] = this.getNumParis(i[2]);
      res = this.getCoordKey([x + dx, y + dy]);
    }
    this.seen.set(i[0], res);
    return res;
  }

  private getNumParis(s: string): number[] {
    return s
      .replaceAll('+', '')
      .split(',')
      .map((n) => Number(n));
  }

  private getCoordKey(n: number[]): string {
    return n.join(',');
  }
}
