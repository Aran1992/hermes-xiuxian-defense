import { GameState } from "../types";
import { lerp } from "../../utils/math";

export function bulletSystem(state: GameState, dt: number): void {
  const toRemove: number[] = [];

  for (const eid of state.bullets) {
    const bullet = state.bulletDatas.get(eid);
    const pos = state.positions.get(eid);
    if (!bullet || !pos) continue;

    // 推进飞行进度
    bullet.progress += dt / bullet.duration;

    // 线性插值位置 (逻辑层是直线，弧线在渲染层处理)
    const t = Math.min(bullet.progress, 1);
    pos.x = lerp(bullet.startX, bullet.targetX, t);
    pos.y = lerp(bullet.startY, bullet.targetY, t);

    // 到达目标 → 造成伤害
    if (bullet.progress >= 1) {
      if (state.world.isAlive(bullet.targetEid)) {
        const hp = state.healths.get(bullet.targetEid);
        if (hp) {
          hp.current -= bullet.damage;
        }
      }
      toRemove.push(eid);
    }
  }

  for (const eid of toRemove) {
    removeBullet(state, eid);
  }
}

function removeBullet(state: GameState, eid: number): void {
  state.world.destroyEntity(eid);
  state.positions.delete(eid);
  state.bulletDatas.delete(eid);
  state.renderables.delete(eid);
  state.bullets.delete(eid);
}
