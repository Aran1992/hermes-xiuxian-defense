export type UpdateFn = (dt: number) => void;
export type RenderFn = (interp: number) => void;

const LOGIC_FPS = 60;
const LOGIC_DT = 1 / LOGIC_FPS;

export class GameLoop {
  private accumulator = 0;
  private lastTime = 0;
  private running = false;
  private rafId = 0;
  private stopped = false;

  constructor(
    private update: UpdateFn,
    private render: RenderFn
  ) {}

  start(): void {
    this.running = true;
    this.stopped = false;
    this.lastTime = performance.now() / 1000;
    this.tick();
  }

  stop(): void {
    this.running = false;
    this.stopped = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  pause(): void {
    this.running = false;
  }

  resume(): void {
    if (!this.stopped) {
      this.running = true;
      this.lastTime = performance.now() / 1000;
      this.tick();
    }
  }

  private tick = (): void => {
    if (!this.running) return;

    const now = performance.now() / 1000;
    let delta = now - this.lastTime;
    this.lastTime = now;

    // 防止 spiral of death
    if (delta > 0.1) delta = 0.1;

    this.accumulator += delta;

    while (this.accumulator >= LOGIC_DT) {
      this.update(LOGIC_DT);
      this.accumulator -= LOGIC_DT;
    }

    this.render(this.accumulator / LOGIC_DT);
    this.rafId = requestAnimationFrame(this.tick);
  };
}
