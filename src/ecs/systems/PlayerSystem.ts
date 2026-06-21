import { GameState } from "../types";
import { Config } from "../../config/GameConfig";
import { distance } from "../../utils/math";
import { createBullet } from "../../entities/BulletFactory";

export function playerSystem(state: GameState, dt: number): void {
  if (state.gameOver) return;

  for (const eid of state.players) {
    const pos = state.positions.get(eid)!;
    const atk = state.attacks.get(eid)!;

    // 自动前进 (-Y = 向上/向前)
    pos.y -= Config.playerSpeed * dt;

    // 自动锁定最近敌人
    let nearestEid = -1;
    let nearestDist = Infinity;

    for (const enemyEid of state.enemies) {
      const ep = state.positions.get(enemyEid);
      if (!ep) continue;
      const d = distance(pos, ep);
      if (d < nearestDist) {
        nearestDist = d;
        nearestEid = enemyEid;
      }
    }

    // 冷却计时
    atk.timer -= dt;

    // 范围内有敌人且冷却就绪 → 发射子弹
    if (nearestEid >= 0 && nearestDist <= atk.range && atk.timer <= 0) {
      const target = state.positions.get(nearestEid)!;
      createBullet(
        state,
        pos.x,
        pos.y,
        target.x,
        target.y,
        nearestEid,
        atk.damage
      );
      atk.timer = atk.cooldown;
    }
  }
}
