export const Config = {
  // Screen (竖屏)
  screenWidth: 390,
  screenHeight: 844,

  // Player
  playerSpeed: 60,           // 往前走的速度 (world units/sec)
  playerHealth: 100,
  playerAttackDamage: 25,
  playerAttackRange: 250,
  playerAttackCooldown: 0.5, // 秒
  playerSize: { width: 32, height: 42 },
  playerColor: 0x4488ff,

  // Enemy
  enemySpeed: 40,
  enemyHealth: 50,
  enemyAttackDamage: 10,
  enemyAttackRange: 35,
  enemyAttackCooldown: 1.0,
  enemySize: { width: 26, height: 26 },
  enemyColor: 0xff4444,

  // Bullet
  bulletSpeed: 350,          // 直线速度 (用于计算飞行时间)
  bulletMaxHeight: 80,       // 弧线视觉高度
  bulletSize: { width: 8, height: 8 },
  bulletColor: 0xffdd00,

  // Spawn
  spawnInterval: 1.5,        // 秒
  spawnBuffer: 80,           // 在可见区域上方多远生成

  // Camera
  cameraPlayerOffsetY: 0.8,  // 主角在屏幕 80% 高度处

  // Cleanup
  offScreenCleanup: 400,     // 超出屏幕底部多少像素后清除

  // Background
  backgroundColor: 0x111122,
};
