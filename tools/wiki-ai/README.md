# Seeed Wiki AI 0.4.8

这是当前版本的维护说明。前端版本号 `0.4.8-wiki-ai-chat-poc` 写在 `src/components/WikiAI/api/debugExport.mjs` 的 `WIKI_AI_VERSION` 中，没有改 Wiki 的 `package.json` version。网关源码基线是 V0.5.0，说明在 `docs/V0.5.0-SYNC-NOTES.md`。

0.4.8 增加欢迎气泡，并把已确认的数字引用改成段尾来源胶囊。Wiki AI 正常可用后，欢迎气泡立即和悬浮按钮一起出现，约 250ms 淡入，实际展示 15 秒后自动隐藏。页面进入后台、鼠标悬停或键盘聚焦时暂停倒计时。普通展示后 24 小时内不重复展示，主动关闭后 7 天内不重复展示，主动打开聊天后 30 天内不重复展示；近期已有聊天消息的会话按 30 天抑制。多种限制同时存在时，要等全部到期。记录使用独立 localStorage 键 `seeed-wiki-ai:welcome-invite:v1`。服务繁忙、关闭或已有等待提示时不展示。欢迎气泡本身不创建 Agent 会话，也不增加网络请求。支持五语言和深浅色。本地清除方法只在非 production 的 `localhost` 或 `127.0.0.1` 开发页可用：打开浏览器控制台执行 `window.__wikiAiClearWelcomeInvite()`。它只删除欢迎气泡记录，不改聊天记录。

已确认的公开引用和知识库引用会从正文移到当前 Markdown 块末尾，并按网站归组。同一网站的多篇文献在来源预览浮层中分别展示，同一网页不同章节仍保留原来的完整跳转链接。点击公开胶囊打开来源预览；知识库胶囊不可点击，光标为默认样式，尺寸和位置与公开胶囊一致。回答底部不再显示 Sources 折叠区域，但消息里的原始 `wiki-agent-sources` 数据仍保留。没有在正文中作为已确认引用出现的来源不额外展示。编号和 URL 对不上、未知编号、代码、行内代码、普通链接和转义文本保持原样。复制回答时继续保留 Markdown 正文、普通链接、列表、表格和代码，并去掉已经和 sources 对上的文献引用，不复制胶囊名称或来源浮层内容，也不附带底部来源列表。0.4.7 曾把参考来源做成默认折叠的卡片列表，并在正文中保留数字引用；这些展示规则已由 0.4.8 的段尾胶囊替代。

网关投影仍在 `agentMock.cjs` 的 `publicAgentEvent`。有公开 URL 时保留合法证据编号和 URL。只有 `source` 精确等于 `Bazaar catalog`、URL 是 HTTPS 的 Seeed 公开商品页，并且标题通过长度、单行和内容检查时，才额外给出 `publicTitle`。SKU、HTML、邮箱、路径、内部文件名和其他来源的标题不会发出。`url` 为 null 且 `source` 属于已知知识库时，投影为 `{"id","kind":"knowledge-base","url":null}`，不转发标题、`publicTitle`、source、needId 或 provenance。白名单包含精确来源 `Agent knowledge · legacy`。`Agent knowledge` 不在白名单里。0.4.8 只更新前端展示和本地维护说明，不需要额外部署或重启正式网关。模型、鉴权、额度、限流和地区策略没有变化。

正式网关默认关闭。本仓库的测试不部署、不监听公网，也不连接真实写入接口。浏览器不持有 API Key 或 conversationToken。

## 1. 架构与目录

Wiki 页面里的悬浮聊天在 `src/components/WikiAI/`。五个语言站的 `docusaurus.config.js` 只把 `wikiAiPocEnabled` 和 `wikiAiApiOrigin` 传给前端。入口是否显示由网关的 `GET /api/wiki-ai/availability` 决定，紧急关闭不需要重新构建 Wiki。

本地开发和正式服务是两个进程：

- `proxy.cjs` 只监听 `127.0.0.1:18765`，供本机 Mock、Search API 和联调。不要把它暴露到公网。
- `gateway.cjs` 是正式网关。它按配置绑定一个具体 IPv4 地址，不提供 Search API、Mock 或调试路由。公网健康检查是 `GET /healthz`。有可用上游时返回 200，正文包含 `ok`、`ready`、`open`、`accepting`、`pressure`、`inflight`、`queued`、`limit`、`capacity` 和 `waitSeconds`，不包含密钥或上游地址。没有可用上游时返回 503。`GET /metrics` 只接受直连到绑定地址的请求，带公开主机名访问会得到 404。

两者共用 `agentUpstream.cjs` 做 NDJSON、评价和工单转发。`agentMock.cjs` 里的模拟会话只给本地代理使用，但正式进程启动时也会加载这个文件：网关和上游适配需要其中的 `publicAgentEvent`、`createPublicEventStream`、`BUSY_MESSAGE` 和 `SESSION_MESSAGE`。复制正式程序时要带上它，正式进程并没有 Mock 路由。0.4.5 的 Thinking 改动在 `gateway.cjs`、`agentUpstream.cjs` 和 `agentMock.cjs`。增量更新时替换这三个文件并重启网关进程，不要覆盖私有配置。旧客户端省略 `model` 时仍走后端 default，不把它当成 Flash。

```text
tools/wiki-ai/
├── proxy.cjs                         本地代理，只监听 127.0.0.1
├── proxy.config.example.json         本地配置模板，不含密钥
├── agentMock.cjs                     模拟上游，以及正式进程要用的协议投影
├── agentUpstream.cjs                 真实 Wiki Agent 适配
├── gateway.cjs                       正式网关
├── gatewayScheduler.cjs              多上游、动态并发和排队
├── gatewayMetrics.cjs                分钟计数与延迟样本
├── gatewayPolicy.cjs                 开关、国家、IP 白名单和限额
├── gatewayStore.cjs                  SQLite 中的访客、会话和额度
├── visitorToken.cjs                  X-Wiki-Ai-Visitor 签名
├── mmdbCountry.cjs                   本地 MaxMind DB 国家查询
├── rollout.cjs                       国家放量脚本，网关进程不加载它
├── gateway.config.example.json       网关配置模板，进程拒绝直接用它启动
├── patch-docsearch-keydown.cjs       安装后修补 DocSearch 键盘监听
├── deploy/wiki-ai-gateway.service.example
├── deploy/gateway.env.example        密钥环境文件模板，值留空
├── WIDGET-INSTRUCTIONS.md            V0.5.0 协议说明，前端会显示排队位置和繁忙状态
├── docs/V0.5.0-SYNC-NOTES.md
├── README.md
├── test/gateway.test.cjs             V0.5.0 网关测试
└── tests/

src/components/WikiAI/                前端，位置不变
```

本地代理的 Wiki Agent 路径：

```text
POST /api/wiki-ai/agent/sessions
POST /api/wiki-ai/agent/chat
POST /api/wiki-ai/agent/feedback
GET  /api/wiki-ai/agent/answer-actions
POST /api/wiki-ai/agent/support-tickets
```

Search API 仍是 `POST /api/wiki-ai/chat`，只存在于本地代理。正式网关使用同一组 `/api/wiki-ai/agent/` 路径，另外提供 `GET /api/wiki-ai/availability` 和 `GET /healthz`。

上游地址不能由浏览器指定。真实上游只访问：

```text
POST {Agent 起源}/api/v1/sessions
POST {Agent 起源}/api/v1/chat
GET  {Agent 起源}/api/v1/answer-actions
```

评价和工单路径只有对应写入开关打开后才会转发。代理和网关都不访问 trace、history、preview 或 operator 路由。

直接依赖仍是 `@assistant-ui/react` 0.15.38、`@assistant-ui/react-markdown` 0.14.26 和 `remark-gfm` 4.0.1。

## 2. 本地开发与 Mock

标题栏里的 Test 只在本地开发页出现，可以切换：

- Mock API：浏览器内模拟。输入上限 512 字符。连续 5 次正常完成的回答后，界面进入对话次数上限。
- Search API：走本地代理的 `POST /api/wiki-ai/chat` 和 OpenAI SSE。只发送最新一个问题，上限 512 字符。
- Wiki Agent：走本地代理的 Agent 路径。输入上限 12000 字符。不发送历史 messages、locale、Prompt、邮箱或评价。每次正式问答显式发送 `model` 为 `flash` 或 `pro`。Thinking 关闭是 Flash，开启是 Pro。`default` 只留给省略模型的旧客户端，不等同于 Flash。

已有 Mock 或 Search 记录不会自动变成 Wiki Agent 会话。切换模式且已有记录时，先确认再清空。

启动英文站：

```powershell
$env:WIKI_AI_POC = "1"
yarn start:en
```

其他语言站是 `yarn start:cn`、`yarn start:ja`、`yarn start:es`、`yarn start:pt`，端口为 3001 到 3004。请用 `http://127.0.0.1` 打开。生产构建即使带上 `WIKI_AI_POC=1` 也不会打开测试窗口。界面语言来自当前站点，不根据浏览器语言、IP 或 URL 猜测。

另开一个终端启动本地代理：

```powershell
node tools/wiki-ai/proxy.cjs
```

代理只绑定 `127.0.0.1`，默认端口 `18765`。没有 `tools/wiki-ai/proxy.config.local.json` 时，它回退到示例配置。示例里的 Search 地址是 `http://127.0.0.1:9/v1/chat/completions`，模型名是 `example-search`。这是占位，不会连到真实 Search 服务。真实 Search 地址、模型名和 API Key 只写在未跟踪的本地文件里：

```json
{
  "upstreamUrl": "http://127.0.0.1:9/v1/chat/completions",
  "model": "example-search",
  "apiKey": "",
  "agent": {
    "enabled": false,
    "upstreamUrl": "",
    "apiKey": "",
    "feedbackEnabled": false,
    "supportEnabled": false
  }
}
```

`apiKey` 留空。把实际 Key 放进 `proxy.config.local.json`，或只放进当前进程的环境变量。不要写进浏览器代码、示例配置、日志或截图。示例文件里的 Agent Key 不会被读取。`agent.enabled` 为 false 时使用进程内模拟上游。

真实 Wiki Agent 必须显式打开。环境变量可以代替本地文件里的对应字段。当前进程把 `WIKI_AI_AGENT_ENABLED` 设为 `0` 时，即使文件写了 enabled，也回到模拟上游。

```powershell
$env:WIKI_AI_AGENT_ENABLED = "1"
$env:WIKI_AI_AGENT_UPSTREAM_URL = "http://127.0.0.1:18787"
$env:WIKI_AI_AGENT_API_KEY = "paste-the-key-here"
$env:WIKI_AI_AGENT_FEEDBACK_ENABLED = "0"
$env:WIKI_AI_AGENT_SUPPORT_ENABLED = "0"
node tools/wiki-ai/proxy.cjs
```

`paste-the-key-here` 只是占位。不要执行 `echo`、`Write-Host`，也不要把这些变量打印出来。真实模式已打开但 URL 或 Key 缺失时，代理会启动，并在 Agent 路由返回 `agent_upstream_not_configured`，不会改用模拟回答。

需要连到部署环境里的 Agent 时，由拿到访问权限的人建立 SSH 本地转发，把本机端口转到那台机器上 Agent 的回环地址。SSH 主机、端口和登录方式不写进本仓库。隧道窗口保持打开。代理不会在启动时主动访问上游。

```powershell
ssh -N -L 127.0.0.1:18787:127.0.0.1:<agent-port> <ssh-user>@<ssh-host>
```

先检查本机转发地址上的健康状态。失败时先停止，不要打开真实上游。结束后把 `WIKI_AI_AGENT_ENABLED` 设为 `0`，从当前进程移除 Key 和上游 URL，再重启代理。确认日志里的 `agentUpstream` 为 `mock`，然后关掉隧道。

本地代理重启后，内存里的会话映射会丢失。浏览器里的旧记录仍可查看；再次发送时提示新建对话。

真实 Wiki Agent 的 `POST /api/v1/chat` 会追加 `activity` 里程碑，并在终止 `result.activity` 里给出不含 `type` 的完整快照。`elapsedMs` 是该里程碑距离本次尝试开始的毫秒数。网关只转发 `understand`、`docs`、`verify`、`write`，每个阶段最多一次，并丢掉 trace、plan、过长或无法校验的字段。无效活动不会取消正常回答。流式 `error` 若带 `error` 字段，网关只返回安全的公开错误文案。

界面在收到活动后显示规划中，默认展开。收到 `write` 或第一段回答后显示正在生成，默认折叠。完成后标题是 Seeed Wiki 活动，耗时用本次请求在浏览器里实际测得的时间。没有 activity 的旧回答仍使用原来的等待提示。本地模拟上游的普通问题也会发出这四个阶段。下面这些消息用来核对边界：

- `simulate-activity`：四个阶段、回答正文和终止快照。
- `simulate-activity-partial`：只有 understand 和 verify，verify 没有 description。
- `simulate-activity-reset`：活动之后清空回答正文，活动保留。
- `simulate-activity-replay`：第一次是完整流，同一 turnId 再次发送只返回 result。
- `simulate-activity-invalid`：重复、未知阶段和非法 `elapsedMs` 被丢掉，回答仍然完成。
- `simulate-activity-error`：上游 `error` 字段里的路径和堆栈不会传到浏览器。
- `simulate-sources-wiki`：只有公开 Wiki 链接，正文确认引用会变成段尾来源胶囊。
- `simulate-sources-knowledge`：只有无公开链接的知识库引用，显示不可点击的知识库胶囊。
- `simulate-sources-mixed`：同一条回答里同时有公开链接和知识库胶囊。
- `simulate-sources-many`：约 20 个引用。同一 Markdown 块内按网站归组；同一 Grove 页面的不同章节在浮层中分别保留原跳转链接，带查询参数的地址不并进无参数页面。可信的 Bazaar 商品名可在浮层标题中显示，SKU、邮箱和内部文件名不会显示。无链接知识库合成一枚不可点击胶囊。正文里有普通链接、连续引用和代码块，用来核对复制结果。未在正文确认出现的来源不会额外生成胶囊。

验收欢迎气泡、来源胶囊和复制时，先按上面的方式启动英文站和本地代理，确认代理仍是模拟上游。欢迎气泡应在 Wiki AI 可用后立即出现，不创建会话。需要重新看到气泡时，只在本地开发页控制台执行 `window.__wikiAiClearWelcomeInvite()`。打开页面后进入 Test，选择 Wiki Agent，发送 `simulate-sources-many`。回答底部没有 Sources 折叠区域。已确认引用出现在对应段尾：同一网站合成一枚胶囊，点击后可分别打开各篇文献和章节链接；知识库胶囊不可点击。未知编号 `[E99]`、普通教程链接和代码块中的引用保持原样。点复制后，正文仍有加粗、教程链接、表格和代码块，散文里的 `[E1]`、`[E14]` 这类已确认引用不在剪贴板里，胶囊名称和浮层内容也不在剪贴板里。刷新后同一条回答仍按胶囊展示，原始 sources 数据仍在。

输入框和发送按钮之间有 Thinking 胶囊按钮，默认关闭。生成回答时不能切换。切换只改变下一次请求的 `model`，不新建会话，不清空历史、当前输入或五轮额度。刷新后保留当前会话里的选择，新建会话回到 Flash。同一 `turnId` 的失败重试继续使用原来的 `message` 和 `model`。旧版本地记录里没有 `model` 的未完成请求按 default 处理，不会被当成 Flash 并复用原来的 `turnId`。本地 Mock 不连接真实 Agent 就能验证 Flash 和 Pro：`result.model` 只保留 `default`、`flash`、`pro`，活动、评价和工单仍然可用。

## 3. 正式 Wiki 构建

生产构建要带上公开 API 源。构建之后，入口仍由网关实时决定：

```bash
WIKI_AI_API_ORIGIN=https://omega-agent.seeed.cc yarn build
```

未设置时，生产页面没有正式 API 地址。`WIKI_AI_POC` 在生产构建里保持关闭。

`package.json` 的 `postinstall` 会运行 `tools/wiki-ai/patch-docsearch-keydown.cjs`。它给已安装的 `typesense-docsearch-react` 补上“`event.key` 必须是字符串”的判断，避免技术支持表单自动填充时抛出 `toLowerCase` 错误。补丁写进 ESM 和 UMD 两份构建，不升级 Typesense，也不拦截页面上的其它键盘事件。Ctrl+K、Cmd+K、Esc 和 `/` 仍按原来的规则工作。

技术支持邮箱使用 `autoComplete="email"`。自动填充写入输入框后，通过 `input`、`change` 和自动填充动画同步到 React 状态。

## 4. 网关部署与配置

仓库里的配置和 systemd 文件都是模板。`deploy/wiki-ai-gateway.service.example` 中的 `/opt/wiki-ai-gateway`、`/etc/wiki-ai-gateway`、`/var/lib/wiki-ai-gateway` 和用户 `wiki-ai`，以及示例配置里的 `listenHost` `192.0.2.10`、状态文件路径，只为了让这一份示例自己能够对上。`192.0.2.10` 属于文档地址段，不能拿去绑定。这些都不是某台正在运行的服务器的路径或地址。

正式网关需要 Node.js 22。状态使用内置 `node:sqlite`，不要安装额外依赖，也不要加 `--experimental-sqlite`。Node.js 18 和 20 没有这个模块。启动时会打印 ExperimentalWarning。SQLite 路径默认是把 `stateFile` 的 `.json` 换成 `.sqlite`，也可以用 `stateDb` 指定。库以 WAL 打开。SQLite 文件还不存在、旁边有兼容的 `state.json` 时，会导入一次，并把 JSON 改名为 `state.json.migrated-<时间戳>`。分钟级请求计数只在内存里，重启后丢失。会话、访客凭证、按小时和按天的限额，以及工单计数写在 SQLite 里。`metrics.jsonl` 是运行数据，不要提交。

实际监听地址、配置文件位置、状态目录、国家库路径、可信代理和客户端 IP 头，只写在那台服务器的私有配置和环境变量里，不要提交回仓库。下面的命令使用示例里的目录名，安装时改成该服务器自己的目录。不要把改好的私有配置或已经安装的 unit 拷回仓库。

正式进程需要这些程序文件：

```text
tools/wiki-ai/gateway.cjs
tools/wiki-ai/gatewayScheduler.cjs
tools/wiki-ai/gatewayMetrics.cjs
tools/wiki-ai/gatewayPolicy.cjs
tools/wiki-ai/mmdbCountry.cjs
tools/wiki-ai/gatewayStore.cjs
tools/wiki-ai/visitorToken.cjs
tools/wiki-ai/agentUpstream.cjs
tools/wiki-ai/agentMock.cjs
```

不要复制 `proxy.cjs` 或 `proxy.config.example.json`。示例 unit 在配置、状态目录、访客密钥和 Agent API Key 就绪之前不要安装。

```bash
sudo mkdir -p /etc/wiki-ai-gateway /var/lib/wiki-ai-gateway /opt/wiki-ai-gateway
sudo cp tools/wiki-ai/gateway.cjs tools/wiki-ai/gatewayScheduler.cjs \
  tools/wiki-ai/gatewayMetrics.cjs tools/wiki-ai/gatewayPolicy.cjs \
  tools/wiki-ai/mmdbCountry.cjs \
  tools/wiki-ai/gatewayStore.cjs tools/wiki-ai/visitorToken.cjs \
  tools/wiki-ai/agentUpstream.cjs tools/wiki-ai/agentMock.cjs \
  /opt/wiki-ai-gateway/
```

私有配置从示例复制一次，然后只在服务器上修改。以后更新程序时，不要再次用示例覆盖已经填过的私有配置。

```bash
sudo cp tools/wiki-ai/gateway.config.example.json /etc/wiki-ai-gateway/gateway.config.json
```

进程拒绝直接拿仓库里的示例文件启动，也拒绝配置文件里出现密钥。`listenHost` 必须是一个具体 IPv4，不能是 `0.0.0.0`。Agent 上游必须是 `http://127.0.0.1` 加上该机器上 Agent 的实际端口；不是回环地址时进程会拒绝启动。示例里的 `http://127.0.0.1:8787` 只说明格式。

密钥只放在环境变量里，也可以放进从 `deploy/gateway.env.example` 复制出来的未跟踪环境文件。示例文件里的值是空的。不要把填过的环境文件提交回仓库。

```bash
export WIKI_AI_GATEWAY_CONFIG=/etc/wiki-ai-gateway/gateway.config.json
export WIKI_AI_AGENT_API_KEY='来自 Agent 的密钥'
export WIKI_AI_VISITOR_SECRET='至少 32 位的随机字符串'
node /opt/wiki-ai-gateway/gateway.cjs
```

本机健康检查在有可用上游时返回 200，并且 `ok` 为 true。没有可用上游时返回 503。检查地址使用私有配置里的监听地址，不要假设示例里的 `192.0.2.10`。

浏览器和网关不同站。正式环境不依赖第三方 Cookie。网关签发 `X-Wiki-Ai-Visitor`，放在响应头里，由 Wiki 源站的 `sessionStorage` 保存，后续请求放回同一个请求头。凭证有有效期，并且必须能在状态文件里对上。不要把凭证放进 URL 或日志。

国家库不放进仓库。`countryMode` 为 `geoip` 时，网关只用本地 MaxMind DB，把已经通过可信代理校验的那一个客户端 IP 解析成 `country.iso_code`。解析不发生在不可信连接上，也不接受逗号或空白分隔的多个 IP。请求过程中不访问外部 IP 查询接口。数据库缺失、打不开、超过 32MB、记录无法解码、IP 无效、没有国家代码、代码为 `ZZ`，或不在白名单中，都拒绝访问。没有内置国家表，失败时也不改用请求头里的国家。

`countryMode` 省略时仍是 `header`：可信代理覆盖一个 ISO 3166-1 alpha-2 头，并且该头属于 `countryAllow` 才放行。GeoIP 模式不再要求 `countryHeader`。`registered_country` 不作为落点国家。

优先使用 DB-IP 的 IP to Country Lite。授权是 Creative Commons Attribution 4.0。本组件不向访客展示国家，也不分发数据库。在服务器上保存下面的说明；真正对访客展示地理位置时再加上指向 <https://db-ip.com> 的署名。

```text
IP Geolocation by DB-IP
https://db-ip.com/
Database: IP to Country Lite
License: Creative Commons Attribution 4.0 International
https://creativecommons.org/licenses/by/4.0/
```

把当月文件放到私有配置里的 `geoipDatabase`。先写到临时文件并核对发布页上的校验值，再移动覆盖。网关看到大小或修改时间变化后自行重新打开，不必为了换库重启，也不必重新构建 Wiki。不要把下载放进请求处理。

`X-Forwarded-For` 不能配置成客户端 IP 头。`clientIpHeader` 必须是反向代理覆盖后的单个 IP。具体头名称只写在服务器的私有配置里。`trustedProxies` 只填写连到网关的那一个代理地址，并且要先确认它只来自这台代理。这两项没有确认之前，保持 `open` 为 false，并保持两个数组为空。

在可信代理、客户端 IP 头、国家来源、国家白名单、Origin、密钥和限额没有齐之前，策略不完整，可用性接口返回 `{"enabled":false}`，业务接口返回 403。无法识别国家时默认关闭。确认邮件提示由 `supportEmailNotice` 单独控制，默认 false。后端邮件验证通过后改为 true 即可，不必重新构建 Wiki。

可用性接口返回三种状态。`open` 时 `enabled` 为 true，并带 `waitSeconds`。`busy` 时 `enabled` 为 false，并带 `retryAfterSeconds`。国家未开放或服务关闭时是 `closed`，`enabled` 为 false。当前前端按这三种状态显示：`busy` 时按钮提示需求较高且不能开始会话，`closed` 时仍隐藏按钮。聊天请求发送 `X-Wiki-AI-Features: queue`，等待时显示排队位置和取消按钮。可用性在页面加载时检查一次；打开面板时若上次检查超过 60 秒会再查；其余时间在页面可见时最多每 4 到 6 分钟查一次，回答流式传输期间不查。可用性响应使用 `Cache-Control: private, max-age=15`，CDN 仍然是 `CDN-Cache-Control: no-store` 和 `Surrogate-Control: no-store`。会话、评价、工单、回答状态和这些路径上的错误响应继续使用 `Cache-Control: private, no-store`。聊天的 NDJSON 另外带 `no-cache`、`no-transform` 和 `X-Accel-Buffering: no`。公开源 `omega-agent.seeed.cc` 若由 CDN 转发，需要让它遵循源站或不缓存 `/api/wiki-ai/`。

## 5. 灰度、限流、访客隔离和五轮限制

`open` 不是 `true`，或 `emergencyClosed` 为 `true` 时，所有业务请求关闭。保存配置后下一次请求生效，不需要重启网关，也不需要重新构建 Wiki。

每个正式会话默认最多 5 次成功完成的回答。私有配置可以用 `limits.turnsPerConversation` 改成 1 到 50，客户端要读 `quota.limit`，不要写死 5。失败、取消、中途断开和同一个 `turnId` 的重试不重复计数。新会话重新获得额度。额度写在 SQLite 里，重启后仍有效。达到上限后仍可评价和提交技术支持。上限后的按钮顺序是先新对话，再联系技术支持。新建对话不会被描述成解除访客每日额度或 IP 限流。

访客凭证和会话互相隔离。凭证与 API Key、conversationToken 分开。

示例里的限额是建议的初始值：

| 项目 | 建议值 |
|---|---|
| 每个 IP 每分钟请求 | 30 |
| 每个访客每分钟请求 | 20 |
| 可用性查询每分钟 | 120 |
| 每个 IP 每小时新会话 | 6 |
| 每个 IP 每天新会话 | 20 |
| 每个 IP 每小时新访客凭证 | 10 |
| 全局每分钟新会话 | 60 |
| 每个访客同时回答 | 1 |
| 全局同时回答 | 20 |
| 每个 IP 每小时工单 | 10 |
| 每个访客每小时工单 | 5 |
| 问题长度 | 12000 字符 |
| 请求体 | 65536 字节 |

`clientIpAllow` 不写，或写成空数组时，只按国家白名单放行。需要在正式灰度前用指定公网地址联调时，把那些地址精确写进私有配置，不要写进仓库。列表里有地址时，请求必须同时落在 IP 白名单和国家白名单里。它不能代替可信代理、国家识别、访客隔离、限流或紧急关闭。

名单必须是字符串数组，每一项都是一个精确 IP。IPv4、IPv6 以及 `::ffff:` 映射地址会先规范成同一种写法再比较。出现网段、域名、逗号分隔列表、空字符串或其他无法识别的值时，整份策略视为不完整，所有请求保持关闭。不会把非法名单当成空名单。

内部测试结束时，先把 `open` 设为 false，或把 `emergencyClosed` 设为 true，确认可用性接口返回 `{"enabled":false}`。然后再删除 `clientIpAllow` 里的测试地址。顺序不能反过来：业务仍然打开时清空名单，会按 `countryAllow` 向整个国家开放。

## 6. 评价与工单开关

评价和工单是两项独立开关，互不影响。

- `1`、`true`、`real` 为打开。
- `0`、`false`、`mock` 为关闭。未识别的值按未设置处理。
- 环境变量优先于配置文件。本地代理在变量未设置时看文件里的 `feedbackEnabled` 或 `supportEnabled`，示例里两者都是 false。正式网关在变量未设置时也看文件；示例里两者都是 true，但这份示例不能直接启动。私有配置要显式写出所需的值。

模拟上游不看这两个开关。真实模式下开关关闭时，代理或网关返回 `agent_write_disabled`，不会改用模拟结果，也不会伪装成提交成功。

正式技术支持只关联最新一条已经完成、并且 `supportAvailable` 为 true 的回答。表单只有邮箱、姓名和补充说明。邮箱必填，姓名最多 100 字符，补充说明最多 2000 字符。请求不上传聊天记录。界面会说明支持团队收到的是问题和 AI 回答的摘要，以及用户填写的补充说明，摘要不一定包含全部对话。

只有真实回执是 HTTP 200 且 status 为 `created` 并带有 `ticketNumber` 时才显示工单号。`needs_review` 显示 reference，不提供自动重复建单。`retryable` 需要用户再次确认，并使用同一回答和邮箱。503 里的 receipt 会按 status 解释，但 503 不会被显示成创建成功。

工单请求单独使用 90 秒超时。会话、评价和 `answer-actions` 是 30 秒。超时或连接中断时，页面先查询原来回答的 `answer-actions`。查到回执就显示对应状态；查不到就显示仍在提交，并按 2 秒间隔最多再查 30 秒。HTTP 500 且回执为 `created` 时不显示工单号，也不提供再次创建。

点赞发送 `like`，点踩发送 `dislike`。再次点击当前评价不会重复提交。失败时保留上一次已确认的评价。`attemptId` 以终止 result 里的值为准。Stop 只停止浏览器继续接收，不表示服务器上的任务已经停止。

## 7. 自动化测试

测试使用虚构凭证和临时端口，不访问真实 Agent，也不使用真实 Key。

```bash
node --test "tools/wiki-ai/tests/*.test.mjs" "tools/wiki-ai/test/gateway.test.cjs"
```

`tests/countryFixture.cjs` 会在临时目录生成合成 MMDB。测试不下载、不安装真实国家库。V0.5.0 的 `test/gateway.test.cjs` 使用临时目录、虚构密钥和模拟上游，覆盖 SQLite 迁移、多上游调度、排队、容量不足和 availability 三态。它不连接真实 Agent。本地 `node tools/wiki-ai/proxy.cjs` 仍然可以在不连接真实上游时使用进程内 Mock。

## 8. 安全注意事项与常见问题

不要提交这些文件。它们已写在 `.gitignore` 里：

```text
tools/wiki-ai/proxy.config.local.json
tools/wiki-ai/gateway.config.local.json
tools/wiki-ai/state/
tools/wiki-ai/*.mmdb
tools/wiki-ai/geoip/
tools/wiki-ai/*.sqlite
tools/wiki-ai/metrics.jsonl
```

也不要提交 API Key、访客密钥、SSH 目标、真实监听地址、可信代理地址、客户端 IP 头名称或测试出口地址。公开 API 地址是 `https://omega-agent.seeed.cc`。Wiki 源站是 `https://wiki.seeedstudio.com`。

正式问答不要把 `proxy.cjs` 暴露到公网。网关不要绑定 `0.0.0.0`。非回环的 Agent 上游会被拒绝。配置文件里出现密钥时进程拒绝启动；读配置失败或发现密钥时，策略按关闭处理。

聊天里的标准 Markdown 图片只允许 HTTPS，并且 hostname 必须精确等于 `files.seeedstudio.com` 或 `media-cdn.seeedstudio.com`。原始 HTML `img`、`javascript`、带用户信息的 URL 和非 443 端口都会拒绝。

常见情况：

- Search API 提示代理尚未配置：本地文件里没有 Search Key。Mock 和模拟 Agent 仍可使用。
- 页面提示本地代理不可达：先在本机运行 `node tools/wiki-ai/proxy.cjs`，并用 `http://127.0.0.1` 打开 Wiki。
- 可用性一直是 `{"enabled":false}`：`open` 不是 true、紧急关闭已打开，或可信代理、客户端 IP 头、国家来源、国家白名单、Origin、密钥、限额有一项缺失。这是预期的关闭状态。
- 真实评价或工单返回 `agent_write_disabled`：当前进程没有打开对应开关。
- 真实上游连接失败：不会自动改成模拟回答。
- 更换国家库后国家判断没有变：确认私有配置里的 `geoipDatabase` 指向新文件，并且文件大小或修改时间已经变化。
- 自动填充技术支持邮箱时页面报 `toLowerCase`：重新执行 `yarn run postinstall`，确认 DocSearch 补丁写进了当前的 `node_modules`。
