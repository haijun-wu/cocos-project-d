import { describe, expect, it } from 'vitest';

// 示例：纯逻辑测试。真实测试请按模块建文件，被测代码从 ../assets/scripts/core/ 引入。
describe('example', () => {
  it('runs in node without the cocos runtime', () => {
    expect(1 + 1).toBe(2);
  });
});
