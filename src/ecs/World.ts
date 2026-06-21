export type EntityId = number;

export class World {
  private nextId = 0;
  private alive = new Set<EntityId>();

  createEntity(): EntityId {
    const eid = this.nextId++;
    this.alive.add(eid);
    return eid;
  }

  destroyEntity(eid: EntityId): void {
    this.alive.delete(eid);
  }

  isAlive(eid: EntityId): boolean {
    return this.alive.has(eid);
  }

  get entities(): Set<EntityId> {
    return this.alive;
  }

  get entityCount(): number {
    return this.alive.size;
  }
}
