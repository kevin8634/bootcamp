# 深圳台商協會南山聯誼會AI訓練營 · 第一期公开课动效演讲网站 v0.1

Vite + TypeScript(strict) + three.js（3D 背景懒加载）。舞台按 1920×1080 设计、等比缩放，1280×720 投影同样版式。

## 本地运行
```bash
npm install
npm run dev          # http://localhost:5173/bootcamp/   （开发模式投票默认本机模拟）
npm run build        # tsc --noEmit + vite build → dist/
npm run preview      # http://localhost:4173/bootcamp/   （生产构建，投票连 Supabase）
```
页面：`index.html`（大屏）· `presenter.html`（讲者窗口，主屏按 P 打开）· `vote.html`（学员手机投票）· `need.html`（企业需求登记）· `demo.html`（元器件选型与替代料助手演示，示例数据，断网可用；`?ex=zh|en|tw` 直接载入示例）。

## 讲课操作
- ← → / PageUp PageDown / 空格：翻页；数字键直跳（连按 1 0 跳第 10 屏）；Home/End
- B 或 . ：黑屏；F：全屏；P：讲者窗口；Esc：关闭全屏播放层
- 讲者窗口：当前屏备注、下一屏预览、按大纲时长倒计时（剩 2 分钟变金色、超时变红）、全场计时；可在讲者窗口直接翻页（BroadcastChannel，需同一浏览器）。

## URL 参数
| 参数 | 作用 |
|---|---|
| `?rec=16x9` / `?rec=9x16` | 录屏模式：隐藏控件与鼠标，按每屏 recSeconds 自动播完；结束时 `window.__recDone=true` |
| `&from=3` / `&only=3` | 录屏从第 3 屏开始 / 只录第 3 屏 |
| `?layout=portrait` | 竖屏版式预览（不自动播放） |
| `?session=xxx` | 投票场次（大屏与二维码同步带上）；默认 `lesson1` |
| `?vote=local` / `?vote=supabase` | 强制投票后端 |
| `?demovotes` | 大屏假票数动画（不写库） |
| `?offline` | 强制离线：创世计划 iframe 换本地录屏 |
| `?no3d` | 关闭 3D 背景 |

## 投票（src/lib/vote/）
`interface VoteBackend { session; submit(direction, meta?); subscribe(cb) }`
- `SupabaseBackend`（生产默认）：insert `{direction, answers, session}`；首屏按场次逐方向 head count，之后 `postgres_changes` INSERT 订阅（`session=eq.<场次>` 过滤），每 20 秒全量校准。supabase-js 动态加载。
- `LocalMockBackend`：localStorage + BroadcastChannel，同机多标签可演示实时。
- 选择顺序：URL `?vote=` > `VITE_VOTE_BACKEND` > 有 `VITE_SUPABASE_URL` 则 supabase，否则 local。
- 环境变量见 `.env.example`；`.env.production` 已写入 Supabase URL 与 publishable key（可公开）。建表/RLS：`supabase.sql`。
- 课前清测试数据：`delete from public.votes where session like 'selftest-%' or session = 'dev';`

## 部署（GitHub Pages 子路径）
`base` 默认 `/bootcamp/`，可用 `VITE_BASE=/xxx/ npm run build` 覆盖。把 `dist/` 内容发布到 Pages 的 `/bootcamp/` 目录即可。报名二维码：设置 `VITE_SIGNUP_URL` 后第 10 屏自动生成，否则显示占位框。

## 素材
- `src/assets/media/`（v0.3.2 起从 public/ 移入，构建时文件名带 hash、可长缓存；代码里仍写 `asset('media/xx.mp4')`，由 lib/util.ts 的 import.meta.glob 映射）：H.264 720p faststart，每段 ≤ 8MB，附同名 poster jpg（由 `../media.sh` 从 OneDrive 原片切出）。
- `src/assets/img/`：WebP；`a_line.webp`、`game1_line.webp` 为青色线稿（由 `../img.py` 从成品图边缘提取，表示“AI 过程”）。Logo 为原图 PNG，未改动。
- `src/assets/fonts/noto-sc-sub.woff2`（CSS 相对引用，构建带 hash）：Noto Sans SC 可变字体子集（含繁体标题字），改文案后重跑 `python3 scripts_font.py`。
- 所有数字来自 `work/research/中国AI就业与企业需求分析_v1.md`，页面上标来源简称与原文编号。
