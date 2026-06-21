import { EntityId } from "../ecs/World";
import { GameState } from "../ecs/types";
import { Config } from "../config/GameConfig";

export function createPlayer(state: GameState): EntityId {
  const eid = state.world.createEntity();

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
  state.players.add(eid);

  return eid;
}
