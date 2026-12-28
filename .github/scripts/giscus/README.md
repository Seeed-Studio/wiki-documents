# Giscus 重复标题映射

评论组件按页面决定 Giscus 讨论标识：

- 默认使用页面的 `document.title`。保留页继续沿用这个标识，从而保留原来的评论。
- `src/utils/giscus-dup.json` 的 `usePathnameTerm` 中的页面使用 `` `${document.title} (${pathname})` ``。这些是标题重复的非保留页，单独打开评论区。
- 保留页由 `gen-giscus-dup.mjs` 选择：在仓库 `Seeed-Studio/wiki-documents` 的 Q&A Discussion 中找同标题讨论，优先评论最多、其次创建更早的讨论，并采用正文里第一个能对上的 `wiki.seeedstudio.com` 链接。没有可对上的链接时，脚本内部仍会用该组最短的 pathname 作为预览结果。

自动维护不会改这套选择规则，也不会迁移已有 Discussion。它只在写回时拦住可能改挂历史评论的结果。

## 手动更新

在仓库根目录执行。脚本里的 `build` 目录和 `src/utils/giscus-dup.json` 都按当前工作目录解析，不要在脚本目录里运行。`gh auth token` 只放进环境变量，不要打印。

```powershell
$env:GITHUB_TOKEN = (gh auth token).Trim()
New-Item -ItemType Directory -Force -Path tmp | Out-Null
node .github/scripts/giscus/gen-giscus-dup.mjs --build-dir build --out tmp/giscus-dup.preview.json --scan-out tmp/giscus-scan.json
node .github/scripts/giscus/guard-giscus-dup.mjs --base src/utils/giscus-dup.json --preview tmp/giscus-dup.preview.json --scan tmp/giscus-scan.json --build-dir build --out src/utils/giscus-dup.json --summary tmp/giscus-summary.json --markdown tmp/giscus-summary.md
Remove-Item Env:GITHUB_TOKEN
```

`--build-dir` 需要已经构建好的五语言站点，或者 `gh-pages` 的发布目录。发布目录至少要有：

- `sitemap.xml`、`cn/sitemap.xml`、`ja/sitemap.xml`、`es/sitemap.xml`、`pt-br/sitemap.xml`
- 各语言页面的 `index.html`

`guard-giscus-dup.mjs` 会拒绝不完整的扫描，并且不会覆盖原映射。退出码 `2` 表示没有写文件。比较结果在 `tmp/giscus-summary.md`。

以下变化不会自动写回：

- 已有标题组的保留页被换成另一页。
- 旧保留页已经不在扫描结果里，脚本却准备指定新的保留页。
- 有同标题 Discussion，但正文对不上组内页面时，保持旧映射。
- 查询结果没有带上 Discussion 数量时，也保持旧映射。
- 已经使用 pathname 的页面，在标题组消失后被改回标题讨论。
- sitemap 里已经没有、但构建目录里还能找到 HTML 的旧路径。这些路径继续保留。

会自动写回的情况：

- 已确认不存在的路径会从映射中去掉。
- 已有标题组的保留页不变，且该标题没有无法确认归属的 Discussion 时，新的重复页会写回。
- 新标题组如果查询确认没有同标题 Discussion，按原脚本的最短路径拆分，让新页面在产生评论前分开。
- Discussion 已指明保留页、且不会改动旧页面归属时，新组的非保留页也会写回。

## 自动更新

工作流：`.github/workflows/update-giscus-mapping.yml`

- 合并到默认分支 `docusaurus-version` 之后才会按计划运行。GitHub 只在默认分支上触发 `schedule`。
- 时间是每周一 02:17 UTC，即北京时间 10:17。GitHub 可能推迟几分钟到几十分钟。
- 手动运行：打开 GitHub 仓库的 Actions，选择 **Update Giscus mapping**，点击 **Run workflow**，分支选 `docusaurus-version`。
- Dry run：在手动运行时勾选 dry run。这次只生成并上传摘要，不推送 `giscus-mapping-update`，也不创建或更新 PR。
- 定时运行和手动运行使用同一个并发组，后一次会等待前一次结束，不会同时改维护分支。
- 工作流从 `gh-pages` 稀疏取出 HTML 和 sitemap，再运行上面的两个脚本。检出目录是仓库根目录下的 `build`。它不构建网站，也不修改部署工作流。
- 只有映射内容相对 `docusaurus-version` 有变化时，才处理维护分支。内容与现有维护分支不同才推送；内容相同且已有开放 PR 时，不重复提交，也不改 PR。内容相同但开放 PR 缺失时，只补建 PR，不再推送。`generatedAt` 和单纯的数组顺序变化不会产生 PR。
- 五语言 sitemap 不完整、标题读取失败过多，或将要删除的旧映射过多时，作业失败，不覆盖映射文件，也不应用删除。
- PR 正文包含新旧数量、增删页面和未自动应用的风险。

权限使用本仓库的 `GITHUB_TOKEN`：`contents: write`、`pull-requests: write`、`discussions: read`。不需要新增 PAT。定时任务必须放在 `docusaurus-version`，因为这是仓库默认分支。

## 查看结果和失败处理

- 有 PR 时，在 Pull requests 中搜索“更新 Giscus 评论区映射”，或查看分支 `giscus-mapping-update`。风险提示写在 PR 正文里，未自动应用的条目仍保持旧映射。
- 没有 PR 时，打开该工作流最近一次运行的 Summary，或下载 artifact `giscus-mapping-summary`。
- 运行失败、语言扫描不完整或 GitHub API 失败时，作业会失败，并且不会覆盖 `src/utils/giscus-dup.json`。处理完站点发布或接口问题后，用手动运行再试一次。
- 暂停自动更新：在 Actions 的 **Update Giscus mapping** 页面打开右上角菜单，选择 **Disable workflow**。恢复时选择 **Enable workflow**。不要删除部署工作流。

工作流不会自动合并，也不会推送 `docusaurus-version`。`docusaurus-version` 需要至少 1 个批准。

用 `GITHUB_TOKEN` 创建或更新 PR 时，`pull_request` 工作流会进入等待批准的状态。有写权限的维护者需要在 PR 合并框中选择 **Approve workflows to run**，才会启动 **Deploy to GitHub Pages** 等检查。不需要为此新增 PAT 或修改仓库权限。说明见 [Triggering a workflow](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow)。
