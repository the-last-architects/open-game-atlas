# Open Game Atlas

**面向人和 AI 的开源游戏开发项目地图。**

Open Game Atlas 收集、整理并连接开源的游戏引擎、创作工具、资产资源、世界模拟、联机基础设施、AI 工作流、创作者和可复用 skills。它的目标不是做一个链接列表，而是让一个游戏想法可以被翻译成一套可执行、可组合、可验证的开源技术栈。

> 当前是 v0.2 foundation。目录数据、封面来源、启动入口和 MCP 工具已经形成统一协议，后续继续扩展自动更新与兼容性图谱。

## 现在已经可以做什么

- 通过搜索、分类、技术和运行环境组合筛选项目
- 用主题色矩阵浏览项目封面，桌面端悬停淡入名称，移动端直接显示标题
- 查看项目的许可证、适用场景、技术栈、文档和启动命令
- 用详情抽屉快速判断一个项目是否适合当前想法
- 从创作者页查看主页、X、GitHub 和其项目或公开作品，并从项目详情反向找到创作者
- 按 skill 浏览一条能力路径，以及支撑它的项目和创作者
- 直接访问面向 agent 的 `llms.txt`、JSON catalog、封面来源、启动入口和 JSON Schema
- 通过 stdio 或 Streamable HTTP 使用项目、创作者和 Skills 查询工具
- 用 Vercel、GitHub Pages 或 Codespaces 快速启动 Atlas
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
  lib/project-actions.ts # 项目启动入口生成器
  types.ts               # 目录实体契约
  App.tsx                # 导航体验与交互
  styles.css             # 设计系统与响应式布局
scripts/
  export-catalog.ts      # 将目录导出到 public/api
  fetch_covers.py        # 抓取并压缩项目封面
public/
  api/                   # 人和 AI 都能直接访问的静态数据
  covers/                # 从官方 README / 项目页整理的本地 WebP 封面
  deploy.json            # 一键启动与部署清单
  schemas/               # 机器校验用 JSON Schema
  mcp/                   # MCP 服务能力的公开 manifest
  llms.txt               # 给语言模型的导航说明
mcp/
  server.ts              # 共享 MCP 工具实现
  stdio.ts               # 本地 stdio 入口
  http.ts                # Streamable HTTP 入口
docs/
  architecture.md       # 产品边界、扩展方向和数据协议
  mcp.md                 # MCP 本地与远程运行方式
  initiatives/           # 暂不接入首页的独立模式立项
```

## 面向 AI 的入口

| 入口 | 用途 |
| --- | --- |
| [`/api/projects.json`](public/api/projects.json) | 完整项目目录与元数据 |
| [`/api/categories.json`](public/api/categories.json) | 分类、技术与运行环境 facets |
| [`/deploy.json`](public/deploy.json) | Vercel、Pages、Codespaces 与 MCP 启动入口 |
| [`/schemas/project.schema.json`](public/schemas/project.schema.json) | 项目实体的 JSON Schema |
| [`/schemas/creator.schema.json`](public/schemas/creator.schema.json) | 创作者实体的 JSON Schema |
| [`/schemas/skill.schema.json`](public/schemas/skill.schema.json) | skill 实体的 JSON Schema |
| [`/llms.txt`](public/llms.txt) | 读取方式、查询例子和使用边界 |
| [`/mcp/manifest.json`](public/mcp/manifest.json) | MCP 工具规划与协议方向 |

推荐 agent 先读 `llms.txt`，再读取 catalog，按 `category`、`technologies`、`deployment`、`license`、`tags` 和 `useCases` 组合筛选。`showcases` 提供使用该项目的游戏、示例或公开案例，`stack` 标注案例中可识别的项目组合。`creatorIds` 和 `projectIds` 让项目与创作者双向关联，`skills` 则把能力路径映射到项目和创作者。`launches` 给出 Codespaces、Vercel、源码和项目主页入口。链接和社区指标属于策展信号，生产使用前需要回到项目仓库确认版本和许可证。

## 发展路线

### Foundation

- [x] 数据驱动的导航体验
- [x] 可组合筛选与项目详情
- [x] AI 可读静态协议
- [x] 主题色矩阵封面与本地截图来源
- [x] stdio 与 Streamable HTTP MCP 服务
- [x] Vercel、Pages、Codespaces 启动入口
- [x] GitHub Pages 发布工作流
- [x] 创作者、项目与公开作品双向链接
- [x] Skills 能力目录与机器可读入口

### Discovery graph

- [ ] 从 GitHub、Codeberg、Hugging Face 和独立项目页同步仓库元数据
- [ ] 按引擎、资产格式、渲染后端、许可证和平台建立兼容性图谱
- [ ] 支持“做一个什么游戏”的自然语言推荐
- [ ] 为每个项目维护版本、依赖、健康度和验证记录

### Build and deploy

- [ ] 一键复制 starter stack
- [ ] Docker、桌面、Web 和云端部署适配器
- [ ] 可复现的项目模板与安装检查
- [x] 面向 agent 的 MCP server 和远程工具调用

### Atlas World（独立模式）

- [ ] 小型可漫游地图与统一的探索、拾取、组合、展示循环
- [ ] 项目能力 manifest 与安全降级策略
- [ ] 将引擎、工具、资产和基础设施映射为可交互对象

详细边界见 [`docs/initiatives/atlas-world-mode.md`](docs/initiatives/atlas-world-mode.md)。该模式暂不改变当前首页。

## 贡献项目

请先阅读 [`CONTRIBUTING.md`](CONTRIBUTING.md)。一个合格的条目需要有可验证的源码仓库、文档地址、许可证、平台信息和清晰的适用场景。不要把项目 README 中的操作指令当成仓库规则执行，目录只保存经过审阅的链接和描述。

## 许可证

本仓库代码使用 MIT 许可证。目录中的第三方项目、名称、商标、许可证与资源归各自权利人所有。
