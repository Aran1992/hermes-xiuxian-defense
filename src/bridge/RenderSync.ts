import { GameState } from "../ecs/types";
import { Renderer } from "../rendering/Renderer";
import { SpriteManager } from "../rendering/SpriteManager";

export function renderSync(
  state: GameState,
  renderer: Renderer,
  spriteManager: SpriteManager
): void {
  // 同步镜头
  renderer.setCameraY(state.camera.y);

  // 同步所有可渲染实体
  for (const eid of state.world.entities) {
    const rend = state.renderables.get(eid);
    if (!rend) continue;

    // 没有精灵就创建
    if (!spriteManager.hasSprite(eid)) {
      spriteManager.createSprite(
        eid,
        rend.type,
        rend.width,
        rend.height,
        rend.color
      );
    }

    // 更新位置
    const pos = state.positions.get(eid);
    if (pos) {
      let visualY = pos.y;

      // 子弹弧线偏移: h(t) = maxHeight * 4t(1-t)
      if (state.bullets.has(eid)) {
        const bullet = state.bulletDatas.get(eid);
        if (bullet) {
          const t = Math.min(bullet.progress, 1);
          visualY -= bullet.maxHeight * 4 * t * (1 - t);
        }
      }

      spriteManager.updatePosition(eid, pos.x, visualY);
    }

    // 更新血条
    const hp = state.healths.get(eid);
    if (hp) {
      spriteManager.updateHealthBar(eid, hp.current / hp.max);
    }
  }

  // 清理已销毁实体的精灵
  for (const eid of [...spriteManager.getSpriteIds()]) {
    if (!state.world.isAlive(eid) || !state.renderables.has(eid)) {
      spriteManager.removeSprite(eid);
    }
  }
}
