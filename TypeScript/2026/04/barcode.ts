export class Barcode {
  private readonly line: string;

  public constructor(line: string) {
    this.line = line;
  }

  private checkSize(size: number): boolean {
    for (let b = 0; b < size; b++) {
      let bucket = this.line[b];
      for (let c = b; c < this.line.length; c += size) {
        const cmp = this.line[c];
        if (bucket === '?' && bucket !== cmp) {
          bucket = cmp;
          continue;
        }

        if (bucket === cmp || cmp === '?') {
          continue;
        }

        return false;
      }
    }
    return true;
  }

  public produceCode(): number {
    for (let size = 1; size < this.line.length; size++) {
      if (this.checkSize(size)) {
        return size;
      }
    }

    return this.line.length;
  }
}
