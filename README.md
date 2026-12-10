# FIELD NOTES · 个人手记

网站发布在 [deepyami.github.io](https://deepyami.github.io)。

## 从 GitHub 更新内容

- **个人介绍**：打开 [关于我的 Issue](https://github.com/deepyami/deepyami.github.io/issues/1)，编辑标题或 Markdown 正文。
- **个人项目**：使用[项目模板](https://github.com/deepyami/deepyami.github.io/issues/new?template=project.md)发布作品。第一段作为卡片简介。
- **日记杂谈**：使用[杂谈模板](https://github.com/deepyami/deepyami.github.io/issues/new?template=journal.md)发布文章。书架按日期倒序排列。
- **编辑或下架**：编辑原 Issue 即可更新；关闭 Issue 会将该篇移出网站，重新打开即可恢复。

每条内容保留一个栏目标签（`about`、`projects` 或 `journal`）。网站收录 deepyami 发布的文章。可直接在正文中使用 Markdown 图片、列表和链接。项目和杂谈的正文顶部可选填一行元数据，例如：

```
<!-- field-notes {"tags":["Python","GIS"],"source":"https://github.com/deepyami/仓库名","date":"2026-12-10"} -->
```

`demo` 为演示网址，`image` 为封面图片地址，`caption` 为图片说明。保存后在 [Actions](https://github.com/deepyami/deepyami.github.io/actions/workflows/pages.yml) 查看发布状态。Gmeek 读取 Issues 并渲染 GitHub Markdown，Pages 工作流把正文放入本站原有版式。

本地静态预览可打开 `index.html`。Expo 和离线网页使用 `content/catalog.json` 的随仓快照。
