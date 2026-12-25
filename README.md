# 🍎 dsh-apple

DeepSeek Harness Web GUI 的苹果装饰插件：页面里飘落红苹果和叶子，右上角一个 🍎 徽章。

## 功能
- 26 个飘落的苹果 / 叶子（随机大小、速度、横向漂移，会旋转）
- 右上角 🍎 徽章：单击弹一条苹果祝福并累加计数，双击隐藏 / 显示果子
- 支持 `prefers-reduced-motion`

## 安装
```sh
# 在 DSH 插件管理里安装 @local/dsh-apple（指向本目录）
# 或：
dsh plugin --profile web add .
```
装好后刷新页面即可看到效果。

## 文件
- `client.js` — 客户端插件（果子/祝福/徽章）
- `index.js` — Host 侧空壳
- `cordis.patch.yml` — 插入行
- `icon.svg` — 图标
