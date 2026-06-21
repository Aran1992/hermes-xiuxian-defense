export interface Trigger {
  type: string;
  sourceEid?: number;
  targetEid?: number;
  data?: Record<string, unknown>;
}

export interface Condition {
  check(trigger: Trigger): boolean;
}

export interface Action {
  execute(trigger: Trigger): void;
}

export interface Effect {
  name: string;
  triggerType: string;
  conditions: Condition[];
  actions: Action[];
}

export class EffectSystem {
  private effects: Effect[] = [];

  register(effect: Effect): void {
    this.effects.push(effect);
  }

  dispatch(trigger: Trigger): void {
    for (const effect of this.effects) {
      if (effect.triggerType !== trigger.type) continue;
      if (effect.conditions.every((c) => c.check(trigger))) {
        for (const action of effect.actions) {
          action.execute(trigger);
        }
      }
    }
  }
}
