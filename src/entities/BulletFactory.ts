import { EntityId } from "../ecs/World";
import { GameState } from "../ecs/types";
import { Config } from "../config/GameConfig";
import { distance } from "../utils/math";

export function createBullet(
  state: GameState,
  startX: number,
  startY: number,
  targetX: number,
  targetY: number,
  targetEid: EntityId,
  damage: number
): EntityId {
  const eid = state.world.createEntity();

  const dist = distance({ x: startX, y: startY }, { x: targetX, y: targetY });
  const duration = Math.max(0.15, dist / Config.bulletSpeed);

  state.positions.set(eid, { x: startX, y: startY });
  state.bulletDatas.set(eid, {
    startX,
    startY,
    targetX,
    targetY,
    targetEid,
    progress: 0,
    duration,
    damage,
    maxHeight: Config.bulletMaxHeight,
  });
  state.renderables.set(eid, {
    type: "bullet",
    width: Config.bulletSize.width,
    height: Config.bulletSize.height,
    color: Config.bulletColor,
  });
  state.bullets.add(eid);

  return eid;
}
