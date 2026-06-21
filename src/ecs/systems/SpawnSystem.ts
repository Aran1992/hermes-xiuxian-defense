import { GameState } from "../types";
import { Config } from "../../config/GameConfig";
import { createEnemy } from "../../entities/EnemyFactory";
import { randomRange } from "../../utils/math";

export function spawnSystem(state: GameState, dt: number): void {
  if (state.gameOver) return;

  state.spawnTimer -= dt;
  if (state.spawnTimer > 0) return;

  state.spawnTimer = Config.spawnInterval;

  // 在可见区域顶部随机 X 位置生成
  const halfW = Config.screenWidth / 2;
  const x = randomRange(halfW - 150, halfW + 150);
  const y = state.camera.y - Config.spawnBuffer;

  createEnemy(state, x, y);
}
