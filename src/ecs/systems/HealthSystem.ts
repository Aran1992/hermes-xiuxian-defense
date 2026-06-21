import { GameState } from "../types";
import { removeEntity } from "../types";
import { Config } from "../../config/GameConfig";

export function healthSystem(state: GameState): void {
  const toRemove: number[] = [];

  for (const [eid, hp] of state.healths) {
    if (hp.current <= 0) {
      // 玩家死亡 → 标记 gameOver，不移除实体
      if (state.players.has(eid)) {
        state.gameOver = true;
        continue;
      }
      toRemove.push(eid);
    }
  }

  // 敌人被击杀 → 加分
  for (const eid of toRemove) {
    if (state.enemies.has(eid)) {
      state.score++;
    }
  }

  // 清除超出屏幕的敌人 (防止内存泄漏)
  for (const eid of state.enemies) {
    if (toRemove.includes(eid)) continue;
    const pos = state.positions.get(eid);
    if (pos) {
      const screenY = pos.y - state.camera.y;
      if (screenY > Config.screenHeight + Config.offScreenCleanup) {
        toRemove.push(eid);
      }
    }
  }

  for (const eid of toRemove) {
    removeEntity(state, eid);
  }
}
