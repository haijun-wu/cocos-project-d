import { defineConfig } from 'vitest/config';

// 单测只跑 tests/ 下的文件：测试代码不进 assets/（Cocos 资源库），也就不会被打进构建产物。
// 只有不 import 'cc' 的纯逻辑模块可以在 Node 里直接测；依赖引擎运行时的组件脚本用 tsc --noEmit 做类型校验。
// 用 .mts 是因为工程 package.json 没有 "type": "module"（Cocos 工程不需要），ESM 配置只能靠扩展名声明。
export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
});
