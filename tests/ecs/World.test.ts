import { describe, it, expect } from "vitest";
import { World } from "../../src/ecs/World";

describe("World", () => {
  it("should create entities with unique IDs", () => {
    const world = new World();
    const e1 = world.createEntity();
    const e2 = world.createEntity();
    expect(e1).not.toBe(e2);
    expect(world.isAlive(e1)).toBe(true);
    expect(world.isAlive(e2)).toBe(true);
  });

  it("should destroy entities", () => {
    const world = new World();
    const eid = world.createEntity();
    expect(world.isAlive(eid)).toBe(true);
    world.destroyEntity(eid);
    expect(world.isAlive(eid)).toBe(false);
  });

  it("should track entity count", () => {
    const world = new World();
    expect(world.entityCount).toBe(0);
    const e1 = world.createEntity();
    expect(world.entityCount).toBe(1);
    const e2 = world.createEntity();
    expect(world.entityCount).toBe(2);
    world.destroyEntity(e1);
    expect(world.entityCount).toBe(1);
  });
});
