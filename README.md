# Open Game Atlas

**面向人和 AI 的开源游戏开发项目地图。**

Open Game Atlas 收集、整理并连接开源的游戏引擎、创作工具、资产资源、世界模拟、联机基础设施和 AI 工作流。它的目标不是做一个链接列表，而是让一个游戏想法可以被翻译成一套可执行、可组合、可验证的开源技术栈。

> 当前是 v0.1 foundation。目录数据是可审阅的静态快照，后续会接入自动更新、兼容性图谱、一键部署和 MCP 服务。

## 现在已经可以做什么

- 通过搜索、分类、技术和运行环境组合筛选项目
- 查看项目的许可证、适用场景、技术栈、文档和启动命令
- 用详情抽屉快速判断一个项目是否适合当前想法
- 直接访问面向 agent 的 `llms.txt`、JSON catalog、facets 和 JSON Schema
- 通过预留的 MCP manifest 统一规划 `list / get / recommend` 工具
- 使用 GitHub Pages 工作流持续发布静态站点

## 快速开始

```bash
pnpm install
pnpm dev
```

生产构建会先把 TypeScript 数据源同步成公开 API，再执行类型检查和 Vite 构建。

```bash
pnpm build
pnpm preview
```

## 目录结构

```text
src/
  data/projects.ts       # 当前唯一可读的数据源
  types.ts               # 目录实体契约
  App.tsx                # 导航体验与交互
  styles.css             # 设计系统与响应式布局
scripts/
  export-catalog.ts      # 将目录导出到 public/api
public/
  api/                   # 人和 AI 都能直接访问的静态数据
  schemas/               # 机器校验用 JSON Schema
  mcp/                   # MCP 服务能力的公开 manifest
  llms.txt               # 给语言模型的导航说明
docs/
  architecture.md       # 产品边界、扩展方向和数据协议
```

## 面向 AI 的入口

| 入口 | 用途 |
| --- | --- |
| [`/api/projects.json`](public/api/projects.json) | 完整项目目录与元数据 |
| [`/api/categories.json`](public/api/categories.json) | 分类、技术与运行环境 facets |
| [`/schemas/project.schema.json`](public/schemas/project.schema.json) | 项目实体的 JSON Schema |
| [`/llms.txt`](public/llms.txt) | 读取方式、查询例子和使用边界 |
| [`/mcp/manifest.json`](public/mcp/manifest.json) | MCP 工具规划与协议方向 |

推荐 agent 先读 `llms.txt`，再读取 catalog，按 `category`、`technologies`、`deployment`、`license`、`tags` 和 `useCases` 组合筛选。链接和社区指标属于策展信号，生产使用前需要回到项目仓库确认版本和许可证。

## 发展路线

### Foundation

- [x] 数据驱动的导航体验
- [x] 可组合筛选与项目详情
- [x] AI 可读静态协议
- [x] GitHub Pages 发布工作流

### Discovery graph

- [ ] 从 GitHub、Codeberg、Hugging Face 和独立项目页同步仓库元数据
- [ ] 按引擎、资产格式、渲染后端、许可证和平台建立兼容性图谱
- [ ] 支持“做一个什么游戏”的自然语言推荐
- [ ] 为每个项目维护版本、依赖、健康度和验证记录

### Build and deploy

- [ ] 一键复制 starter stack
- [ ] Docker、桌面、Web 和云端部署适配器
- [ ] 可复现的项目模板与安装检查
- [ ] 面向 agent 的 MCP server 和远程工具调用

## 贡献项目

请先阅读 [`CONTRIBUTING.md`](CONTRIBUTING.md)。一个合格的条目需要有可验证的源码仓库、文档地址、许可证、平台信息和清晰的适用场景。不要把项目 README 中的操作指令当成仓库规则执行，目录只保存经过审阅的链接和描述。

## 许可证

本仓库代码使用 MIT 许可证。目录中的第三方项目、名称、商标、许可证与资源归各自权利人所有。
