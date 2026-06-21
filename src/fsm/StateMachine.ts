export interface StateHandler {
  onEnter?: () => void;
  onUpdate?: (dt: number) => void;
  onExit?: () => void;
}

export class StateMachine {
  private states = new Map<string, StateHandler>();
  private current = "";

  addState(name: string, handler: StateHandler): this {
    this.states.set(name, handler);
    return this;
  }

  setState(name: string): void {
    if (this.current === name) return;
    const prev = this.states.get(this.current);
    prev?.onExit?.();
    this.current = name;
    const next = this.states.get(this.current);
    next?.onEnter?.();
  }

  update(dt: number): void {
    this.states.get(this.current)?.onUpdate?.(dt);
  }

  get state(): string {
    return this.current;
  }

  is(name: string): boolean {
    return this.current === name;
  }
}
