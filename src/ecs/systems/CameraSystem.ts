import { GameState } from "../types";
import { Config } from "../../config/GameConfig";

export function cameraSystem(state: GameState): void {
  for (const eid of state.players) {
    const pos = state.positions.get(eid);
    if (pos) {
      // 镜头跟随：玩家始终在屏幕 80% 高度处
      state.camera.y = pos.y - Config.screenHeight * Config.cameraPlayerOffsetY;
      break;
    }
  }
}
