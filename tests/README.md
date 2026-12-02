# 单元测试

- 只放 `*.test.ts`，用 `npm test`（vitest）跑。测试文件必须在 `assets/` 之外，才不会被 Cocos 资源库收集、打进构建产物。
- 只测**不 import `cc` 的纯逻辑**（数值公式、存档迁移、协议编解码等，建议放在 `assets/scripts/core/`）。依赖引擎运行时的组件脚本没法在 Node 里实例化，改用 `python skills/cocos-skill/check-compile.py` 做 `tsc --noEmit` 类型校验。
- 示例：见 `tests/example.test.ts`。
