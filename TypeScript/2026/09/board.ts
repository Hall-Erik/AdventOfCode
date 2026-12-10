export class Board {
  private readonly board: string[][] = [];
  private readonly h: number;
  private readonly w: number;

  public constructor(lines: string[]) {
    this.h = lines.length;
    this.w = lines[0].length;
    for (let y = 0; y < this.h; y++) {
      const line = lines[y];
      const row: string[] = [];
      this.board[y] = row;

      for (let x = 0; x < this.w; x++) {
        row[x] = line[x];
      }
    }
  }

  private possibleTiles(x: number, y: number): string[] {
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
        const base: number = this.getBase(c);
        const factor: number = 1 + y + 1000 * x;
        total += base * factor;
      }
    }
    return total;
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
}
