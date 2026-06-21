import * as PIXI from "pixi.js";
import { Config } from "../config/GameConfig";

export class Renderer {
  readonly app: PIXI.Application;
  readonly worldContainer: PIXI.Container;

  constructor() {
    this.app = new PIXI.Application({
      width: Config.screenWidth,
      height: Config.screenHeight,
      backgroundColor: Config.backgroundColor,
      antialias: true,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true,
    });

    this.worldContainer = new PIXI.Container();
    this.app.stage.addChild(this.worldContainer);
  }

  get view(): HTMLCanvasElement {
    return this.app.view as HTMLCanvasElement;
  }

  setCameraY(y: number): void {
    this.worldContainer.y = -y;
  }

  showGameOver(score: number): void {
    const overlay = new PIXI.Graphics();
    overlay.beginFill(0x000000, 0.6);
    overlay.drawRect(0, 0, Config.screenWidth, Config.screenHeight);
    overlay.endFill();
    this.app.stage.addChild(overlay);

    const title = new PIXI.Text("GAME OVER", {
      fontFamily: "Arial",
      fontSize: 40,
      fontWeight: "bold",
      fill: 0xff4444,
      align: "center",
    });
    title.anchor.set(0.5);
    title.x = Config.screenWidth / 2;
    title.y = Config.screenHeight / 2 - 40;
    this.app.stage.addChild(title);

    const scoreText = new PIXI.Text(`Score: ${score}`, {
      fontFamily: "Arial",
      fontSize: 24,
      fill: 0xffffff,
      align: "center",
    });
    scoreText.anchor.set(0.5);
    scoreText.x = Config.screenWidth / 2;
    scoreText.y = Config.screenHeight / 2 + 20;
    this.app.stage.addChild(scoreText);
  }

  destroy(): void {
    this.app.destroy(true);
  }
}
