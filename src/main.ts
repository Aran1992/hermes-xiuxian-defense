import { createGameState } from "./ecs/types";
import { createPlayer } from "./entities/PlayerFactory";
import { GameLoop } from "./core/GameLoop";
import { Renderer } from "./rendering/Renderer";
import { SpriteManager } from "./rendering/SpriteManager";
import { spawnSystem } from "./ecs/systems/SpawnSystem";
import { playerSystem } from "./ecs/systems/PlayerSystem";
import { enemyAISystem } from "./ecs/systems/EnemyAISystem";
import { bulletSystem } from "./ecs/systems/BulletSystem";
import { healthSystem } from "./ecs/systems/HealthSystem";
import { cameraSystem } from "./ecs/systems/CameraSystem";
import { renderSync } from "./bridge/RenderSync";

// ===== 逻辑层 (零 PixiJS 依赖) =====
const state = createGameState();
const playerEid = createPlayer(state);

// ===== 渲染层 =====
const renderer = new Renderer();
const spriteManager = new SpriteManager(renderer.worldContainer);
document.getElementById("app")!.appendChild(renderer.view);

// ===== 游戏循环 =====
let gameOverShown = false;

const loop = new GameLoop(
  // 逻辑更新 (固定时间步长)
  (dt: number) => {
    if (state.gameOver) return;

    state.time += dt;
    spawnSystem(state, dt);
    playerSystem(state, dt);
    enemyAISystem(state, dt);
    bulletSystem(state, dt);
    healthSystem(state);
    cameraSystem(state);
  },
  // 渲染 (每帧)
  (_interp: number) => {
    renderSync(state, renderer, spriteManager);

    if (state.gameOver && !gameOverShown) {
      gameOverShown = true;
      renderer.showGameOver(state.score);
    }
  }
);

loop.start();

// 清理
window.addEventListener("beforeunload", () => {
  loop.stop();
  renderer.destroy();
});
