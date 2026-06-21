import { describe, it, expect } from "vitest";
import { createGameState } from "../../src/ecs/types";
import { bulletSystem } from "../../src/ecs/systems/BulletSystem";
import { createBullet } from "../../src/entities/BulletFactory";
import { Config } from "../../src/config/GameConfig";

describe("BulletSystem", () => {
  it("should move bullet toward target", () => {
    const state = createGameState();

    // 创建目标敌人
    const enemyEid = state.world.createEntity();
    state.enemies.add(enemyEid);
    state.positions.set(enemyEid, { x: 200, y: -200 });
    state.healths.set(enemyEid, { current: 100, max: 100 });

    // 从玩家位置发射
    const bulletEid = createBullet(state, 195, 0, 200, -200, enemyEid, 25);

    const initialPos = { ...state.positions.get(bulletEid)! };
    bulletSystem(state, 1 / 60);
    const newPos = state.positions.get(bulletEid);

    // 子弹应该向目标移动 (Y 减小)
    expect(newPos!.y).toBeLessThan(initialPos.y);
  });

  it("should deal damage when reaching target", () => {
    const state = createGameState();

    const enemyEid = state.world.createEntity();
    state.enemies.add(enemyEid);
    state.positions.set(enemyEid, { x: 200, y: -50 });
    state.healths.set(enemyEid, { current: 100, max: 100 });

    const bulletEid = createBullet(state, 200, 0, 200, -50, enemyEid, 25);
    const initialHp = state.healths.get(enemyEid)!.current;

    // 推进直到子弹到达
    const duration = state.bulletDatas.get(bulletEid)!.duration;
    const frames = Math.ceil(duration * 60) + 2;
    for (let i = 0; i < frames; i++) {
      bulletSystem(state, 1 / 60);
    }

    // 子弹应该已命中并被移除
    expect(state.bullets.has(bulletEid)).toBe(false);

    // 敌人应该受伤
    expect(state.healths.get(enemyEid)!.current).toBe(initialHp - 25);
  });

  it("should handle target dying before bullet arrives", () => {
    const state = createGameState();

    const enemyEid = state.world.createEntity();
    state.enemies.add(enemyEid);
    state.positions.set(enemyEid, { x: 200, y: -50 });
    state.healths.set(enemyEid, { current: 100, max: 100 });

    const bulletEid = createBullet(state, 200, 0, 200, -50, enemyEid, 25);

    // 敌人在子弹到达前死亡
    state.world.destroyEntity(enemyEid);
    state.healths.delete(enemyEid);
    state.enemies.delete(enemyEid);

    // 子弹到达 — 不应报错
    const duration = state.bulletDatas.get(bulletEid)!.duration;
    const frames = Math.ceil(duration * 60) + 2;
    for (let i = 0; i < frames; i++) {
      bulletSystem(state, 1 / 60);
    }

    expect(state.bullets.has(bulletEid)).toBe(false);
  });
});
