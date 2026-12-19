import{e}from"./util-IcRDlxvT.js";/* empty css             */import{C as c}from"./brand-XvQDr2mc.js";const n=document.getElementById("app"),s=i=>`<b class="lc-k">${e(i)}</b>`,o=i=>`<div class="lc-flow">${i.map(a=>`<span>${e(a)}</span>`).join("<i>→</i>")}</div>`;n.innerHTML=`<header class="vh"><span>${e(c)}</span><small>公开课彩蛋 · 灵剪 LingCut 安装教程</small></header>
<main class="vm of">
  <h1 class="qt">灵剪 LingCut <em>v2.5.1</em> 安装教程</h1>
  <p class="of-lead">Windows 10 / 11（64 位）· 不需要管理员权限 · 约 3 分钟装好</p>

  <section class="of-card hot"><h2><i>1</i>双击运行安装包</h2>
    <p>双击 ${s("LingCut_Setup_v2.5.1.exe")}。如果弹出蓝色的「Windows 已保护你的电脑」，点 ${s("更多信息")} → ${s("仍要运行")}（安装包没有购买微软签名证书，属于正常提示）。</p>
    <div class="lc-win">
      <div><header>Windows 已保护你的电脑</header><p>Microsoft Defender SmartScreen 阻止了无法识别的应用启动…</p><u>更多信息</u></div>
      <div><header>Windows 已保护你的电脑</header><p>应用：LingCut_Setup_v2.5.1.exe<br>发布者：未知发布者</p><span class="lc-btns"><em>仍要运行</em><s>不运行</s></span></div>
    </div>
    <p class="of-tip">↑ 示意图，实际窗口以你的 Windows 为准</p></section>

  <section class="of-card"><h2><i>2</i>跟着向导点下一步</h2>
    ${o(["欢迎 · 下一步","许可协议 · 我接受","选择安装位置","安装","完成"])}
    <p>安装位置${s("建议改成 D:\\LingCut")}（不占 C 盘，以后升级包也解压到这里）。装完桌面会出现「灵剪 LingCut」图标；开始菜单里还有「排错模式」和「卸载灵剪」。</p></section>

  <section class="of-card"><h2><i>3</i>首次打开：激活</h2>
    <p>双击桌面图标，弹出激活窗口：${s("复制本机机器码")} → 发给现场工作人员 → 把收到的${s("激活码")}粘贴进去 → 点${s("激活")}。</p>
    <p class="of-tip">激活码只适用于这台电脑。</p></section>

  <section class="of-card"><h2><i>4</i>开始剪辑</h2>
    <p>左边选模式（口播精剪、Vlog、高光集锦…）→ 导入或拖入素材 → 点${s("一键成片")}。时间线上能直接改，右侧 AI 助手说一句话就能调；满意后点右上角${s("渲染成片")}，或导出剪映草稿。</p></section>

  <section class="of-card"><h2><i>5</i>下载模型 · 填 AI 接口 <small class="lc-once">只需一次</small></h2>
    <p>第一次用到语音识别、配音等功能时，灵剪会提示要下载哪个模型、多大，点确认即可（走国内镜像）。写文案、看画面要用大模型：左下角 ${s("⚙ 设置")} 里选服务商、填 API Key，默认智谱 glm-4.7-flash。</p></section>

  <section class="of-card soft"><h2>常见问题</h2>
    <ul>
      <li><b>打不开 / 白屏？</b>Win10 请安装微软「Edge WebView2 运行时」后重开；仍不行用开始菜单的「排错模式」打开，把日志窗口截图发给工作人员。</li>
      <li><b>以后怎么升级？</b>关掉灵剪 → 把升级包 zip 解压到安装目录（如 D:\\LingCut）→ 全部替换 → 重新打开，激活状态会保留。</li>
    </ul></section>

  <p class="hint">参会即免费领取。安装包和激活方式请留意现场微信群。</p>
</main>`;
