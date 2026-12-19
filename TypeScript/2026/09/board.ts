export class Board {
  private readonly board: string[][] = [];
  private readonly h: number;
  private readonly w: number;
  private readonly visitable: number;

  public constructor(lines: string[]) {
    this.h = lines.length;
    this.w = lines[0].length;
    let vbl = 0;
    for (let y = 0; y < this.h; y++) {
      const line = lines[y];
      const row: string[] = [];
      this.board[y] = row;

      for (let x = 0; x < this.w; x++) {
        const char = line[x];
        row[x] = char;
        if (char !== '#') vbl++;
      }
    }
    this.visitable = vbl;
  }

  public decude() {
    let changes = true;
    while (changes) {
      changes = false;
      for (let y = 0; y < this.board.length; y++) {
        for (let x = 0; x < this.board[0].length; x++) {
          if (this.board[y][x] === '.') {
            const opts = this.possibleTiles(x, y);
            if (opts.length === 1) {
              this.board[y][x] = opts[0];
              changes = true;
            }
          }
        }
      }
    }
  }

  public getCost(): number {
    let total = 0;
    for (let y = 0; y < this.board.length; y++) {
      for (let x = 0; x < this.board[0].length; x++) {
        const c = this.board[y][x];
        total += this.getBase(c) * this.getFactor(x, y);
      }
    }
    return total;
  }

  public getFullCost(x: number, y: number, v: Set<string> = new Set()): number {
    const visited = new Set(v);
    console.log(`${this}`);
    visited.add(`${x},${y}`);
    const opts = this.possibleTiles(x, y);
    if (visited.size === this.visitable) {
      return this.getBase(opts[0]) * this.getFactor(x, y);
    }
    let canChange = this.board[y][x] === '.';
    for (const opt of opts) {
      if (canChange) this.board[y][x] = opt;
      for (const [dx, dy] of this.possibleNeighbors(x, y, opt)) {
        if (!visited.has(`${dx},${dx}`)) {
          const next = this.getFullCost(dx, dy, visited);
          if (!Number.isNaN(next)) {
            return this.getBase(opt) * this.getFactor(x, y) + next;
          }
        }
      }
    }
    if (canChange) this.board[y][x] = '.';
    return NaN;
  }

  private possibleNeighbors(x: number, y: number, t: string): number[][] {
    const n: number[][] = [];
    switch (t) {
      case '-':
        n.push([x - 1, y], [x + 1, y]);
        break;
      case '|':
        n.push([x, y - 1], [x, y + 1]);
        break;
      case 'F':
        n.push([x + 1, y], [x, y + 1]);
        break;
      case 'J':
        n.push([x, y - 1], [x - 1, y]);
        break;
      case '7':
        n.push([x - 1, y], [x, y - 1]);
        break;
      case 'L':
        n.push([x, y - 1], [x + 1, y]);
        break;
      default:
        break;
    }
    return n;
  }

  private possibleTiles(x: number, y: number): string[] {
    const curr = this.board[y][x];
    if (curr !== '.') return [curr];
    const opts: string[] = [];
    const topOpen: boolean =
      y > 0 && ['|', 'F', '7'].includes(this.board[y - 1][x]);
    const topClosed: boolean =
      y === 0 || ['#', '-', 'J', 'L'].includes(this.board[y - 1][x]);
    const bottomOpen: boolean =
      y < this.h - 1 && ['|', 'L', 'J'].includes(this.board[y + 1][x]);
    const bottomClosed: boolean =
      y === this.h - 1 || ['#', '-', '7', 'F'].includes(this.board[y + 1][x]);
    const leftOpen: boolean =
      x > 0 && ['-', 'F', 'L'].includes(this.board[y][x - 1]);
    const leftClosed: boolean =
      x === 0 || ['#', '|', '7', 'J'].includes(this.board[y][x - 1]);
    const rightOpen: boolean =
      x < this.w - 1 && ['-', '7', 'J'].includes(this.board[y][x + 1]);
    const rightClosed: boolean =
      x === this.w - 1 || ['#', '|', 'F', 'L'].includes(this.board[y][x + 1]);

    if (topClosed && bottomClosed) return ['-'];
    if (topClosed && leftClosed) return ['F'];
    if (topClosed && rightClosed) return ['7'];
    if (leftClosed && rightClosed) return ['|'];
    if (leftClosed && bottomClosed) return ['L'];
    if (rightClosed && bottomClosed) return ['J'];

    if (topOpen && bottomOpen) opts.push('|');
    if (topOpen && leftOpen) opts.push('J');
    if (topOpen && rightOpen) opts.push('L');
    if (leftOpen && rightOpen) opts.push('-');
    if (leftOpen && bottomOpen) opts.push('7');
    if (rightOpen && bottomOpen) opts.push('F');

    return opts;
  }

  private getBase(char: string): number {
    switch (char) {
      case '|':
        return 2;
      case '-':
        return 3;
      case 'F':
        return 5;
      case '7':
        return 7;
      case 'L':
        return 11;
      case 'J':
        return 13;
      default:
        return 0;
    }
  }

  private getFactor(x: number, y: number): number {
    return 1 + y + 1000 * x;
  }

  private toString(): string {
    let s = '';
    for (let y = 0; y < this.h; y++) {
      s += this.board[y].join('') + '\n';
    }
    return s;
  }
}
