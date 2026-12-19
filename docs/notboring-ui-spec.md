# notboring 风格 UI 规范 · aividcost.com

> 来源说明：2026-12-19 尝试接入 `https://notboring.dev/api/mcp` 时，本机网络对该域名的 CONNECT 隧道返回 502（不可达），
> **notboring MCP 实际调用次数：0 / 6**。本规范依据需求文档给出的 notboring 极简科技黑设计语言落盘，
> 供后续所有页面改造、修 Bug、加新工具直接读取，零外部依赖（无 React / Tailwind / 外部字体 / 外部动效包）。

## 1. 设计原则

- 科技黑底（`#09090B`）+ 极细暗色边框（`1px solid rgba(255,255,255,.08)`）+ 高对比等宽数字。
- 克制：页面只靠层级、留白、细边与一个翡翠绿强调色说话；不使用阴影堆叠、渐变按钮、霓虹光晕。
- 数字优先：价格、倍率、日期一律 `font-variant-numeric: tabular-nums`，滑块拖动时数字不抖动。
- 双语同构：英文平均比中文宽 1.6–2.2 倍，所有控件用上限 + 截断/换行规则锁死，不允许出现"中文齐、英文崩"。
- 静态优先：所有卡片、雷达、首屏算账的默认状态在构建期写进 HTML；JS 只做显示/隐藏、实时计算与交互增强。

## 2. Design Tokens（`public/assets/css/ds.css` 的 `:root`）

| Token | 值 | 用途 |
| --- | --- | --- |
| `--bg` | `#09090B` | 页面底色（科技黑） |
| `--bg-2` | `#0C0C0E` | 次级面、粘性顶栏半透明底 |
| `--card` | `#111113` | 卡片底 |
| `--card-2` | `#16161A` | 卡内嵌块 / 表格头 / 悬浮态 |
| `--card-3` | `#1C1C21` | 更高一档悬浮 |
| `--bd` | `rgba(255,255,255,.08)` | 默认极细边框 |
| `--bd-2` | `rgba(255,255,255,.16)` | hover / 强调边框 |
| `--bd-3` | `rgba(255,255,255,.26)` | active / focus 边 |
| `--tx` | `#F4F4F5` | 主文本（冷白） |
| `--tx-2` | `#A1A1AA` | 次文本 |
| `--tx-3` | `#71717A` | 弱文本 / 元信息 |
| `--ac` | `#10B981` | 翡翠绿主强调（价格、主按钮、品牌 `cost`） |
| `--ac-2` | `#34D399` | hover 档 |
| `--ac-soft` | `rgba(16,185,129,.12)` | 强调底 |
| `--ac-bd` | `rgba(16,185,129,.35)` | 福利胶囊细边 |
| `--ok` / `--ok-soft` | `#10B981` / `rgba(16,185,129,.10)` | 官网新人福利、已核验 |
| `--warn` / `--warn-soft` | `#F59E0B` / `rgba(245,158,11,.12)` | 避坑、未检测、警示 |
| `--r-lg / --r / --r-sm` | `16px / 12px / 8px` | 圆角阶梯 |
| `--f` | `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif` | 全站字体栈（Inter 未安装时回退系统字体，不加载网络字体） |
| `--mono` | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | 价格 / 日期 / 等宽数字 |
| `--ease` | `cubic-bezier(.2,.7,.2,1)` | 统一缓动 |
| `--t` | `.16s` | 统一过渡时长 |

动效红线：只动 `opacity / transform / border-color / background-color / color`，时长 140–220ms；`prefers-reduced-motion: reduce` 时全部关闭动画与平滑滚动。

## 3. 字体与数字阶梯

| 角色 | 字号 | 字重 | 备注 |
| --- | --- | --- | --- |
| H1（首页） | 40px / 移动 28px | 650 | `letter-spacing:-.03em`；每页唯一 H1 |
| H1（内页） | 30px / 移动 24px | 650 | |
| 区块 H2 | 19–20px | 600 | 下挂 `1px --bd` 分隔 |
| 卡名 | 15px | 600 | |
| 正文 | 15px / 行高 1.65 | 400 | |
| 辅助 | 12–13px | 400 | `--tx-2/3` |
| 价格（卡右上） | 12.5px | 650 | `--mono` + `tabular-nums`；`--ac` 或 `--tx` |
| 算账数字 | 15–22px | 650 | `--mono` + `tabular-nums` |

品牌字标：全小写 `aividcost`，`Inter/系统无衬线` 700，`letter-spacing:-.03em`；`aivid`=`#F4F4F5`，`cost`=`#10B981`。
Logo 图标：32×32 viewBox，深黑圆角方框（`#111113` + 玻璃细边）、白色播放三角、翡翠绿刻度尺，源码见 `public/favicon.svg` 与各模板 `.brand-logo`。

## 4. 页面架构（首页，从上到下）

1. **顶栏**（sticky，`.hd`）：Logo → 空隙 → `比价 / Pricing` → `Seedance` → 搜索胶囊（`Search` + `⌘K`/`Ctrl K`）→ 中/英切换。去掉主题切换按钮（全站暗色）。
2. **首屏 Hero**（`.hero-grid` 双列）：左侧 eyebrow / H1 / 一句话收录统计 / 深度页胶囊；右侧 **「3 秒场景活算账」**（`.calc-hero`）：4 场景 Tabs（`3分钟漫剧 / 15秒带货 / 4K空镜 / 最省API`）＋ `1×–5×` 抽卡倍率滑块 ＋ 实时 Top 3 单集账单与差价。
3. **7 日更新雷达**（`.radar-grid`）：从 `data.js` 取 `lu.date` 距今 0–7 天的前 3 条，3 列微卡片，绿点微弱呼吸；全部过期时前端切换为预渲染的「本周最低单秒成本速览」（`[data-radar-fallback]`），不留空洞。
4. **筛选栏**（`.filterbar`）：分类 Tabs（`data-f="cat"`）＋ `🎁 官网新人免费额度` 开关（`.switch[data-f="gift"]`）＋ 地区分段（全部/国内/海外）＋ `只看已核验`。全部纯 DOM 显隐，不重绘 HTML。
5. **4 层决策卡网格**（`.card`）：
   - L1 身份 + 价格锚点：`.ico` + 工具名 + 核验徽标 + 厂商；右上 `.pr-lg` 等宽价格。
   - L2 福利 + 能力微标：`.c-l2`，有未过期官网福利时显示翡翠绿细边胶囊 `.of[data-exp]`；右侧最多 2 个 `.micro`。
   - L3 一句话避坑：`.bt`，`-webkit-line-clamp:2` + `min-height:2.8em` 锁两行（无 `bt` 数据的站回退显示「擅长」）。
   - L4 动态 + 双按钮：`.upd[data-update-date]` 单行绿点快报（超 7 天由 JS 隐藏）；`.c-act` 左次按钮 `算细账 / Details`、右主按钮 `领官网额度 ↗ / Free Credits ↗`（无福利时 `访问官网 ↗`），外链统一 `target="_blank" rel="noopener nofollow sponsored" data-track-out`。
6. **声明 + 页脚**（`.ft`）：独立人工核验说明卡（`.ft-note`）、FTC 联盟披露（`.ft-disc`）、`hello@aividcost.com` 与 `partners@aividcost.com`、合规链接组。

## 5. 六个核心组件状态机（原生 JS，`public/assets/js/app.js`）

| 组件 | 触发 | 状态 | 行为 / 类名 |
| --- | --- | --- | --- |
| **Pricing / 算账** | 加载 / 切场景 / 拖滑块 / 改时长 / 改重试 | `scene`, `mult`, `sec`, `retry` | 单价表按 `data-smin/smax` 重算 `.calc-ep/.calc-ret`；首页 `data-hero-calc` 用 `window.SCENES` 的 `sec` 与 `ps:[min,max]` 计算 `sec × ps × mult`；`Math.round` + `toLocaleString` |
| **Slider** | `input` | `mult ∈ [1,5]` 步进 0.5 | 输出 `1.0×`；`tabular-nums`；结果按最低成本升序取 Top3，标注 `+¥xx vs 最低` |
| **Tabs** | `click` / 键盘 | `sceneId` | `.calc-tab.on` 切换，`aria-selected`；重算结果卡 |
| **Command（⌘K）** | `⌘K` / `Ctrl K` / 点击胶囊 / `/`（非输入态） | `open|closed`, `query`, `activeIdx` | 懒建 `.cmdk` 子树；搜 68 站（中英名/厂商/标签）+ 页面直达 + 操作（含官网新人福利）；`↑↓` 移动、`Enter` 执行、`Esc` / 点遮罩关闭；打开时 `body.style.overflow=hidden` 并记录 `activeElement`，关闭恢复焦点与滚动 |
| **Hover Card** | 仅 `@media (hover:hover) and (pointer:fine)` + `pointerover(pointerType==="mouse")` | `hidden|visible` | 70ms 防抖；内容取卡片 `data-tip-*`（定价 HTML、避坑、免费额度、擅长）；下方贴边、越界翻上；`scroll/resize` 即隐藏；`@media (hover:none)` 下 `.tip{display:none}` 且 JS 不绑定 |
| **Stats / 雷达** | 加载 | `validItems` | 北京时间不参与计算：`parseUtcDate` 用 `Date.UTC(y,m-1,d)` 拆 `YYYY-MM-DD`，与本地"今天"的 Y-M-D 做 UTC 零点差，`0 ≤ diff ≤ 7` 才显示；否则隐藏 `.rd-item` 并显示 fallback；过期福利 `.of[data-exp]` 隐藏并回退卡片 CTA 文案与 `data-of` |

### 日期与可访问性硬约束

- 禁止 `new Date("YYYY-MM-DD")`（Safari / 时区漂移）；统一 `utcDays(s) = Math.round((Date.UTC(ty,tm,td) - Date.UTC(y,m-1,d)) / 864e5)`。
- 弹窗：`role="dialog" aria-modal="true"`，输入 `aria-controls`，结果 `role="option" aria-selected`；`Esc` 关闭；不劫持输入框内的快捷键。
- 触摸端不绑定 hover 浮层（防 iOS "点两次才跳"）；按钮最小高度 34px。

## 6. 双语防变形红线

| 控件 | 中文上限 | 英文上限 | CSS 兜底 |
| --- | --- | --- | --- |
| 场景 Tab | 8 字（`3分钟漫剧`） | 16 字符（`3-min Anime`） | `white-space:nowrap`；容器 `overflow-x:auto` 横滚 |
| 福利胶囊 | 14 字 | 26 字符 | 单行 `ellipsis`，`max-width:100%` |
| 一句话避坑 | 24 字 | 65 字符 | `-webkit-line-clamp:2` + `min-height:2.8em` |
| 7 日快报 | 18 字 | 40 字符 | 单行 `ellipsis` |
| 底部双按钮 | `算细账` / `领官网额度 ↗` | `Details` / `Free Credits ↗` | `flex-shrink:0`；`html[lang="en"] .btn-cta{font-size:.8125rem}` |
| 雷达/卡片价格 | — | — | `--mono` + `tabular-nums` + `white-space:nowrap` |

## 7. 零 Bug 验收清单

1. `node scripts/seo-audit.mjs` → `ALL PASS (0 FIX)`；
2. `node --check public/assets/js/app.js`；
3. 生成页里不得出现 `undefined` / `NaN` / `null` 文本泄露；
4. 无头 Chrome 1280 与 390 两档下，中英文首页、价格页、详情页、Seedance 页控制台 0 报错且 `document.documentElement.scrollWidth === window.innerWidth`；
5. `⌘K` 弹窗：打开锁滚动、`Esc` 关闭、焦点归还触发元素；触摸端无 hover 浮层节点显示。
