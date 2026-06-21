import { EntityId } from "../ecs/World";
import { GameState } from "../ecs/types";
import { Config } from "../config/GameConfig";

export function createEnemy(state: GameState, x: number, y: number): EntityId {
  const eid = state.world.createEntity();

  state.positions.set(eid, { x, y });
  state.velocities.set(eid, { x: 0, y: 0 });
  state.healths.set(eid, { current: Config.enemyHealth, max: Config.enemyHealth });
  state.enemyAIs.set(eid, {
    speed: Config.enemySpeed,
    attackRange: Config.enemyAttackRange,
    attackDamage: Config.enemyAttackDamage,
    attackCooldown: Config.enemyAttackCooldown,
    attackTimer: 0,
  });
  state.renderables.set(eid, {
    type: "enemy",
    width: Config.enemySize.width,
    height: Config.enemySize.height,
    color: Config.enemyColor,
  });
  state.enemies.add(eid);

  return eid;
}
