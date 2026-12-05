enum Setting {
  A,
  MULT,
  DIV,
  REPLACE,
  OCT,
  BKSP,
}

type State = {
  btn: string;
  val: number;
  i: number;
};

export class Microwave {
  public constructor(private disp: number = 0) {}

  public get display() {
    return this.disp;
  }

  private a(btn: string) {
    if (this.disp === 0) {
      this.disp = Number(btn);
    } else {
      this.disp = Number(this.disp + btn);
    }
  }

  private mult(btn: string) {
    this.disp *= Number(btn.replace('*', ''));
  }

  private div(btn: string) {
    this.disp = Math.floor(this.disp / Number(btn.replace('/', '')));
  }

  private replace(btn: string) {
    const b = btn.split('->');
    this.disp = Number(`${this.disp}`.replaceAll(b[0], b[1]));
  }

  private oct() {
    this.disp = parseInt(this.disp.toString(8));
  }

  private bksp() {
    if (this.disp < 10) {
      this.disp = 0;
    } else {
      this.disp = Number(`${this.disp}`.slice(0, -1));
    }
  }

  private unwrap(btn: string): string {
    return btn.replace('[', '').replace(']', '');
  }

  private parseSetting(btn: string): Setting {
    if (btn === '[oct]') return Setting.OCT;
    if (btn === '[bksp]') return Setting.BKSP;
    if (btn.includes('*')) return Setting.MULT;
    if (btn.includes('/')) return Setting.DIV;
    if (btn.includes('->')) return Setting.REPLACE;
    return Setting.A;
  }

  public pressButton(btn: string) {
    const setting = this.parseSetting(btn);
    btn = this.unwrap(btn);
    switch (setting) {
      case Setting.A:
        this.a(btn);
        break;
      case Setting.MULT:
        this.mult(btn);
        break;
      case Setting.DIV:
        this.div(btn);
        break;
      case Setting.REPLACE:
        this.replace(btn);
        break;
      case Setting.OCT:
        this.oct();
        break;
      default:
        this.bksp();
        break;
    }
  }

  public findOptions(btns: string, every: boolean = false): number {
    const seen = new Set<number>();
    seen.add(0);
    const opts = btns.split(' ');

    const queue: State[] = opts.map((o) => {
      return {
        btn: o,
        val: 0,
        i: 0,
      };
    });

    while (queue.length > 0) {
      const state = queue.shift()!;
      const { btn, val } = state;
      let { i } = state;
      this.disp = val;
      this.pressButton(btn);
      if (every && (this.disp > 9999 || seen.has(this.disp))) continue;
      seen.add(this.disp);
      i++;
      if (!every && i === 3) continue;
      for (const opt of opts) {
        queue.push({
          btn: opt,
          val: this.disp,
          i: i,
        });
      }
    }

    let total = 0;
    for (const n of seen) {
      total += n;
    }
    return total;
  }
}
