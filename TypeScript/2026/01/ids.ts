export enum Analysis {
  COMMON,
  UNCOMMON,
}

export class IDs {
  private readonly _ids: Map<string, number> = new Map();

  public constructor(ids: string[]) {
    for (const id of ids) {
      const curr = this._ids.get(id);
      if (!curr) {
        this._ids.set(id, 1);
      } else {
        this._ids.set(id, 1 + curr);
      }
    }
  }

  public sort(order: Analysis = Analysis.COMMON): string[] {
    return Array.from(this._ids.entries())
      .sort((a, b) => {
        return order === Analysis.COMMON ? b[1] - a[1] : a[1] - b[1];
      })
      .slice(0, 3)
      .map((i) => i[0]);
  }

  public analyze(order: Analysis = Analysis.COMMON): number {
    return this.sort(order)
      .map((c) => Number(c))
      .reduce((acc, curr) => acc * curr, 1);
  }
}
