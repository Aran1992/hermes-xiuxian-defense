# 肉鸽塔防 (Rogue Tower Defense)

竖屏肉鸽塔防游戏 — PixiJS + TypeScript + Vite

## 架构

- **逻辑层**: 纯 TypeScript ECS，零渲染依赖，可独立运行/测试
- **渲染层**: PixiJS，仅负责绘制
- **桥接层**: 同步 ECS 状态到渲染

## 开发

```bash
npm install
npm run dev
```

## 测试

```bash
npm run test:run
```
