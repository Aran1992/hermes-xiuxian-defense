import { GameState } from "../types";
import { distance } from "../../utils/math";
import { EntityId } from "../World";

export function enemyAISystem(state: GameState, dt: number): void {
  if (state.gameOver) return;

  // 找到玩家
  let playerEid: EntityId = -1;
  let playerPos: { x: number; y: number } | undefined;
  for (const eid of state.players) {
    playerEid = eid;
    playerPos = state.positions.get(eid);
    break;
  }
  if (!playerPos) return;

  for (const eid of state.enemies) {
    const pos = state.positions.get(eid);
    const ai = state.enemyAIs.get(eid);
    if (!pos || !ai) continue;

    const dist = distance(pos, playerPos);

    // 移向玩家
    if (dist > ai.attackRange) {
      const dx = playerPos.x - pos.x;
      const dy = playerPos.y - pos.y;
      const len = Math.sqrt(dx * dx + dy * dy);
      if (len > 0) {
        pos.x += (dx / len) * ai.speed * dt;
        pos.y += (dy / len) * ai.speed * dt;
      }
    }

    // 近战攻击
    ai.attackTimer -= dt;
    if (dist <= ai.attackRange && ai.attackTimer <= 0) {
      const hp = state.healths.get(playerEid);
      if (hp) {
        hp.current -= ai.attackDamage;
      }
      ai.attackTimer = ai.attackCooldown;
    }
  }
}
