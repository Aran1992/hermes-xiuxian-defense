import * as PIXI from "pixi.js";
import { EntityId } from "../ecs/World";

interface SpriteEntry {
  container: PIXI.Container;
  hpBg: PIXI.Graphics;
  hpFill: PIXI.Graphics;
  width: number;
  height: number;
  type: string;
}

export class SpriteManager {
  private sprites = new Map<EntityId, SpriteEntry>();
  private pools = new Map<string, PIXI.Container[]>();

  constructor(private worldContainer: PIXI.Container) {}

  hasSprite(eid: EntityId): boolean {
    return this.sprites.has(eid);
  }

  createSprite(
    eid: EntityId,
    type: string,
    width: number,
    height: number,
    color: number
  ): void {
    let container = this.popFromPool(type);
    if (!container) {
      container = this.buildSprite(type, width, height, color);
    } else {
      container.visible = true;
    }

    const children = container.children;
    this.sprites.set(eid, {
      container,
      hpBg: children[1] as PIXI.Graphics,
      hpFill: children[2] as PIXI.Graphics,
      width,
      height,
      type,
    });

    this.worldContainer.addChild(container);
  }

  removeSprite(eid: EntityId): void {
    const entry = this.sprites.get(eid);
    if (!entry) return;
    this.worldContainer.removeChild(entry.container);
    entry.container.visible = false;
    this.pushToPool(entry.type, entry.container);
    this.sprites.delete(eid);
  }

  updatePosition(eid: EntityId, x: number, y: number): void {
    const entry = this.sprites.get(eid);
    if (entry) {
      entry.container.x = x;
      entry.container.y = y;
    }
  }

  updateHealthBar(eid: EntityId, ratio: number): void {
    const entry = this.sprites.get(eid);
    if (!entry) return;

    const { hpFill, width, height } = entry;
    hpFill.clear();
    const color = ratio > 0.5 ? 0x44cc44 : ratio > 0.25 ? 0xcccc44 : 0xcc4444;
    hpFill.beginFill(color);
    hpFill.drawRect(
      -width / 2,
      -height / 2 - 10,
      width * Math.max(0, ratio),
      4
    );
    hpFill.endFill();
  }

  getSpriteIds(): IterableIterator<EntityId> {
    return this.sprites.keys();
  }

  removeAll(): void {
    for (const eid of [...this.sprites.keys()]) {
      this.removeSprite(eid);
    }
  }

  private buildSprite(
    type: string,
    width: number,
    height: number,
    color: number
  ): PIXI.Container {
    const container = new PIXI.Container();

    // 主体
    const body = new PIXI.Graphics();
    body.beginFill(color);
    if (type === "bullet") {
      body.drawCircle(0, 0, width / 2);
    } else {
      body.drawRoundedRect(-width / 2, -height / 2, width, height, 4);
    }
    body.endFill();
    container.addChild(body);

    // 血条底
    const hpBg = new PIXI.Graphics();
    hpBg.beginFill(0x333333);
    hpBg.drawRect(-width / 2, -height / 2 - 10, width, 4);
    hpBg.endFill();
    container.addChild(hpBg);

    // 血条填充
    const hpFill = new PIXI.Graphics();
    container.addChild(hpFill);

    if (type === "bullet") {
      hpBg.visible = false;
      hpFill.visible = false;
    }

    return container;
  }

  private popFromPool(type: string): PIXI.Container | null {
    const pool = this.pools.get(type);
    return pool?.pop() ?? null;
  }

  private pushToPool(type: string, container: PIXI.Container): void {
    if (!this.pools.has(type)) this.pools.set(type, []);
    this.pools.get(type)!.push(container);
  }
}
