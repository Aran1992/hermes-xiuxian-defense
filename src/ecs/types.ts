import { World, EntityId } from "./World";

// ===== Component Data =====

export interface PositionData {
  x: number;
  y: number;
}

export interface VelocityData {
  x: number;
  y: number;
}

export interface HealthData {
  current: number;
  max: number;
}

export interface AttackData {
  damage: number;
  range: number;
  cooldown: number;
  timer: number;
}

export interface BulletData {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  targetEid: EntityId;
  progress: number;   // 0 → 1
  duration: number;
  damage: number;
  maxHeight: number;  // 弧线视觉高度
}

export interface EnemyAIData {
  speed: number;
  attackRange: number;
  attackDamage: number;
  attackCooldown: number;
  attackTimer: number;
}

export type EntityType = "player" | "enemy" | "bullet";

export interface RenderableData {
  type: EntityType;
  width: number;
  height: number;
  color: number;
}

// ===== Game State =====

export interface GameState {
  world: World;

  // Component stores
  positions: Map<EntityId, PositionData>;
  velocities: Map<EntityId, VelocityData>;
  healths: Map<EntityId, HealthData>;
  attacks: Map<EntityId, AttackData>;
  bulletDatas: Map<EntityId, BulletData>;
  enemyAIs: Map<EntityId, EnemyAIData>;
  renderables: Map<EntityId, RenderableData>;

  // Tag sets (entity IDs that have this "tag")
  players: Set<EntityId>;
  enemies: Set<EntityId>;
  bullets: Set<EntityId>;

  // Runtime
  camera: { y: number };
  time: number;
  spawnTimer: number;
  score: number;
  gameOver: boolean;
}

export function createGameState(): GameState {
  return {
    world: new World(),
    positions: new Map(),
    velocities: new Map(),
    healths: new Map(),
    attacks: new Map(),
    bulletDatas: new Map(),
    enemyAIs: new Map(),
    renderables: new Map(),
    players: new Set(),
    enemies: new Set(),
    bullets: new Set(),
    camera: { y: 0 },
    time: 0,
    spawnTimer: 1.0, // 首次生成延迟
    score: 0,
    gameOver: false,
  };
}

/** 清理实体的所有组件数据 */
export function removeEntity(state: GameState, eid: EntityId): void {
  state.world.destroyEntity(eid);
  state.positions.delete(eid);
  state.velocities.delete(eid);
  state.healths.delete(eid);
  state.attacks.delete(eid);
  state.bulletDatas.delete(eid);
  state.enemyAIs.delete(eid);
  state.renderables.delete(eid);
  state.players.delete(eid);
  state.enemies.delete(eid);
  state.bullets.delete(eid);
}
