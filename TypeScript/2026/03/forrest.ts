export class Forrest {
  private readonly _forrest: boolean[][] = [];
  private readonly _h: number;
  private readonly _w: number;
  private readonly _seen = new Set<string>();

  public constructor(lines: string[]) {
    this._h = lines.length;
    this._w = lines[0].length;

    for (let y = 0; y < this._h; y++) {
      this._forrest[y] = Array.from(lines[y]).map((e) => e === '#');
    }
  }

  public countSquares(): number {
    let total = 0;
    for (let y = 0; y < this._h - 1; y++) {
      for (let x = 0; x < this._w - 1; x++) {
        if (this._forrest[y][x]) {
          for (let dist = 1; dist + x < this._w && dist + y < this._h; dist++) {
            if (
              this._forrest[y][x + dist] &&
              this._forrest[y + dist][x] &&
              this._forrest[y + dist][x + dist]
            ) {
              total++;
            }
          }
        }
      }
    }
    return total;
  }

  private findPairs(): number[][] {
    const pairs = [];
    for (let y = 0; y < this._h; y++) {
      for (let x = 0; x < this._w; x++) {
        if (this._forrest[y][x]) {
          for (let j = y; j < this._h; j++) {
            for (let i = j === y ? x + 1 : 0; i < this._w; i++) {
              if (this._forrest[j][i]) {
                pairs.push([x, y, i, j]);
              }
            }
          }
        }
      }
    }
    return pairs;
  }

  private findMidpoint(pair: number[]): number[] {
    return [(pair[0] + pair[2]) / 2, (pair[1] + pair[3]) / 2];
  }

  private checkOrthogonals(pair: number[]): boolean {
    const midpoint = this.findMidpoint(pair);
    const offset = [midpoint[0] - pair[0], midpoint[1] - pair[1]];
    const vector = [offset[1] * -1, offset[0]];
    const point1 = [midpoint[0] + vector[0], midpoint[1] + vector[1]];
    const point2 = [midpoint[0] - vector[0], midpoint[1] - vector[1]];

    return (
      Number.isInteger(point1[0]) &&
      Number.isInteger(point1[1]) &&
      Number.isInteger(point2[0]) &&
      Number.isInteger(point2[1]) &&
      !this._seen.has(`${point1[0]},${point1[1]},${point2[0]},${point2[1]}`) &&
      !this._seen.has(`${point2[0]},${point2[1]},${point1[0]},${point1[1]}`) &&
      point1[0] >= 0 &&
      point1[0] < this._w &&
      point2[0] >= 0 &&
      point2[0] < this._w &&
      point1[1] >= 0 &&
      point1[1] < this._h &&
      point2[1] >= 0 &&
      point2[1] < this._h &&
      this._forrest[point1[1]][point1[0]] &&
      this._forrest[point2[1]][point2[0]]
    );
  }

  public countSquaresRotated(): number {
    let total = 0;
    this._seen.clear();
    for (const pair of this.findPairs()) {
      if (this.checkOrthogonals(pair)) {
        this._seen.add(`${pair[0]},${pair[1]},${pair[2]},${pair[3]}`);
        total++;
      }
    }
    return total;
  }
}
