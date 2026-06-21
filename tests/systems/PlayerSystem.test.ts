import { describe, it, expect } from "vitest";
import { createGameState, GameState } from "../../src/ecs/types";
import { playerSystem } from "../../src/ecs/systems/PlayerSystem";
import { Config } from "../../src/config/GameConfig";

function setupPlayer(state: GameState) {
  const eid = state.world.createEntity();
  state.players.add(eid);
  state.positions.set(eid, { x: Config.screenWidth / 2, y: 0 });
  state.velocities.set(eid, { x: 0, y: 0 });
  state.healths.set(eid, { current: Config.playerHealth, max: Config.playerHealth });
  state.attacks.set(eid, {
    damage: Config.playerAttackDamage,
    range: Config.playerAttackRange,
    cooldown: Config.playerAttackCooldown,
    timer: 0,
  });
  state.renderables.set(eid, {
    type: "player",
    width: Config.playerSize.width,
    height: Config.playerSize.height,
    color: Config.playerColor,
  });
  return eid;
}

describe("PlayerSystem", () => {
  it("should move player forward (negative Y)", () => {
    const state = createGameState();
    const eid = setupPlayer(state);
    const initialY = state.positions.get(eid)!.y;

    playerSystem(state, 1 / 60);

    const newY = state.positions.get(eid)!.y;
    expect(newY).toBeLessThan(initialY);
  });

  it("should create bullet when enemy in range", () => {
    const state = createGameState();
    setupPlayer(state);

    // 范围内的敌人 (距离 100 < range 250)
    const enemyEid = state.world.createEntity();
    state.enemies.add(enemyEid);
    state.positions.set(enemyEid, { x: Config.screenWidth / 2, y: -100 });
    state.healths.set(enemyEid, { current: 50, max: 50 });

    playerSystem(state, 1 / 60);

    expect(state.bullets.size).toBe(1);
  });

  it("should not create bullet when no enemy in range", () => {
    const state = createGameState();
    setupPlayer(state);

    // 范围外的敌人 (距离 500 > range 250)
    const enemyEid = state.world.createEntity();
    state.enemies.add(enemyEid);
    state.positions.set(enemyEid, { x: Config.screenWidth / 2, y: -500 });

    playerSystem(state, 1 / 60);

    expect(state.bullets.size).toBe(0);
  });

  it("should respect attack cooldown", () => {
    const state = createGameState();
    setupPlayer(state);

    const enemyEid = state.world.createEntity();
    state.enemies.add(enemyEid);
    state.positions.set(enemyEid, { x: Config.screenWidth / 2, y: -100 });
    state.healths.set(enemyEid, { current: 200, max: 200 });

    // 第一发
    playerSystem(state, 1 / 60);
    expect(state.bullets.size).toBe(1);

    // 第二帧 — 冷却中，不应发射
    playerSystem(state, 1 / 60);
    expect(state.bullets.size).toBe(1);
  });

  it("should fire again after cooldown expires", () => {
    const state = createGameState();
    setupPlayer(state);

    const enemyEid = state.world.createEntity();
    state.enemies.add(enemyEid);
    state.positions.set(enemyEid, { x: Config.screenWidth / 2, y: -100 });
    state.healths.set(enemyEid, { current: 200, max: 200 });

    // 消耗冷却
    playerSystem(state, 1 / 60);
    expect(state.bullets.size).toBe(1);

    // 等待冷却结束
    const cooldownFrames = Math.ceil(Config.playerAttackCooldown * 60) + 1;
    for (let i = 0; i < cooldownFrames; i++) {
      playerSystem(state, 1 / 60);
    }

    expect(state.bullets.size).toBe(2);
  });
});
