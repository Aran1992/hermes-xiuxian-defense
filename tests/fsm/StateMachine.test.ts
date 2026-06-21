import { describe, it, expect, vi } from "vitest";
import { StateMachine } from "../../src/fsm/StateMachine";

describe("StateMachine", () => {
  it("should transition between states", () => {
    const fsm = new StateMachine();
    const onEnterA = vi.fn();
    const onExitA = vi.fn();
    const onEnterB = vi.fn();

    fsm.addState("idle", { onEnter: onEnterA, onExit: onExitA });
    fsm.addState("walk", { onEnter: onEnterB });

    fsm.setState("idle");
    expect(fsm.state).toBe("idle");
    expect(onEnterA).toHaveBeenCalledTimes(1);

    fsm.setState("walk");
    expect(fsm.state).toBe("walk");
    expect(onExitA).toHaveBeenCalledTimes(1);
    expect(onEnterB).toHaveBeenCalledTimes(1);
  });

  it("should not re-enter same state", () => {
    const fsm = new StateMachine();
    const onEnter = vi.fn();

    fsm.addState("idle", { onEnter });
    fsm.setState("idle");
    fsm.setState("idle");

    expect(onEnter).toHaveBeenCalledTimes(1);
  });

  it("should call onUpdate", () => {
    const fsm = new StateMachine();
    const onUpdate = vi.fn();

    fsm.addState("run", { onUpdate });
    fsm.setState("run");
    fsm.update(0.016);

    expect(onUpdate).toHaveBeenCalledWith(0.016);
  });

  it("should support .is() check", () => {
    const fsm = new StateMachine();
    fsm.addState("idle", {});
    fsm.addState("walk", {});

    fsm.setState("idle");
    expect(fsm.is("idle")).toBe(true);
    expect(fsm.is("walk")).toBe(false);
  });
});
