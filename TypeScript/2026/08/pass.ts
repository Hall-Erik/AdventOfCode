export class Pass {
  private _pass: string;
  private _prev: string = '';
  private _len: number;

  public get pass(): string {
    return this._pass;
  }

  public get prev(): string {
    return this._prev;
  }

  public constructor(seed: string) {
    this._pass = seed;
    this._len = seed.length;
  }

  public step(n: number) {
    const start = n - 1;
    const end = start + n;
    const sub = this._pass.slice(start, end).split('').reverse().join('');
    this._prev = sub;
    this._pass = this._pass.concat(sub);
  }

  public runSteps(n: number) {
    for (let i = 1; i <= n; i++) {
      this.step(i);
    }
  }

  public runToSize(s: number) {
    let n = 1;
    while (this._len < s) {
      this.step(n);
      this._len += n;
      n++;
    }
  }

  public getPassword(start: number, length: number): string {
    if (this._len < start + length) {
      this.runToSize(start + length);
    }
    return this._pass.slice(start - 1, start + length - 1);
  }
}
