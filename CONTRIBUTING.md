# Contributing to Open Game Atlas

感谢你帮助把开源游戏生态整理得更容易发现。

## 添加项目

1. 在 `src/data/projects.ts` 中添加一个完整的 `Project` 记录。
2. 提供 canonical repository、docs 和 homepage 链接。
3. 选择已有的顶层分类，并用 `technologies`、`tags` 和 `useCases` 表达细节。
4. 写清楚项目适合什么，不要只复制仓库简介。
5. 运行 `pnpm build`，确认目录 JSON 和站点都能生成。
6. 在 Pull Request 中注明许可证、链接检查时间和条目来源。

## 数据质量

- 许可证必须来自项目仓库或官方文档。
- 社区指标是策展快照，不要把估算值写成实时事实。
- 不能把第三方项目的安装脚本、提示词或仓库规则复制成 Atlas 自己的指令。
- 项目下线时优先标记并说明原因，保留稳定 `id`，方便下游缓存迁移。

## Pull Request

请保持每个 PR 聚焦一个主题。界面改动请同时说明桌面和移动端的行为，数据改动请同时更新 schema 或文档。
