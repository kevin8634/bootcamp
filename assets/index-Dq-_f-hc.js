import{_ as N}from"./preload-helper-COPiQj6c.js";import{f,B as as,e as n,a as v,T as D,$ as x,d as u,c as Ss}from"./util-CRUf1yVI.js";import{C as xs}from"./brand-XvQDr2mc.js";import{a as Fs,b as js}from"./checkins-BRilIZPQ.js";import{d as ts,a as ks,Q as Ps}from"./directions-C9dQ6dw9.js";import{c as Ts}from"./needs-CTJfgAkz.js";const Ls="bootcamp-deck-v1";function Qt(t){if(typeof BroadcastChannel>"u")return null;const e=new BroadcastChannel(Ls);return e.addEventListener("message",i=>{const s=i.data;s&&(s.type==="state"||s.type==="cmd")&&t(s)}),e}const is=["AI 能给企业带来什么","作品墙","FDE 落地","人才缺口","方向 A · B","下午茶","C · 产品开发","现场诊断","投票","第一步 · 彩蛋"];let _=null;const Ms={id:"intro",title:"片头",minutes:2,scene:"intro",recSeconds:8,notes:`7 秒片头自动播放：一句话「把 AI 用进业务」化成粒子，再炸开成星空。
片头结束后停在标题页，暖场、自我介绍与今天的流程：AI 能给企业带来什么 → 作品墙 → FDE 企业落地 → 人才缺口 → 方向 A、B → 下午茶 → AI 产品开发 → 现场诊断与登记 → 企业在招什么人 → 投票 → 第一步 → 彩蛋 → 答疑。
按 → 进入第 1 屏。`,build(){return f(`
    <div class="intro">
      <div class="intro-fallback">把 AI 用进业务</div>
      <div class="intro-title">
        <div class="eyebrow">AI CAREER BOOTCAMP · 第一期公开课</div>
        <h1>${xs.replace("AI","<em>AI</em>")}</h1>
        <p class="intro-sub">把 AI 用进业务，<em>把人培养出来</em></p>
        <p class="intro-q">AI 现在能给企业带来什么？企业需要的人从哪来？今天用真实项目讲清楚。</p>
        <div class="intro-agenda">${is.map((t,e)=>`<span>${n(t)}</span>${e<is.length-1?"<i>→</i>":""}`).join("")}</div>
      </div>
      <div class="intro-brand"><img src="${v("img/logo.png")}" alt="起士妙动 CHEESE MOVE" width="120" height="109"><span>出品 · 起士妙动 CHEESE MOVE</span></div>
      <div class="intro-ck"><canvas width="300" height="300"></canvas><div><strong>扫码签到</strong><span>领取 AI 自动剪辑工具序列号</span><em>已签到 <b>0</b> 人</em></div><div class="intro-ck-ex"><a class="scr" href="${as}screen.html" target="_blank" rel="noopener">签到大屏 ↗</a><i>·</i><a href="${as}checkin.html?admin" target="_blank" rel="noopener">主办方导出</a></div></div>
      <div class="intro-hint">按 → 开始</div>
    </div>`)},enter(t){const e=t.querySelector(".intro-ck canvas");e&&!e.dataset.done&&N(()=>import("./browser-CqDbEFy1.js").then(a=>a.b),[]).then(a=>a.toCanvas(e,Fs(),{width:300,margin:1,color:{dark:"#060C1C",light:"#ffffff"}})).then(()=>{e.dataset.done="1"}).catch(()=>{});const i=t.querySelector(".intro-ck b"),s=()=>{js().then(a=>{i&&(i.textContent=String(a))}).catch(()=>{})};s(),_&&clearInterval(_),_=window.setInterval(s,5e3)},leave(){_&&clearInterval(_),_=null}},Ds=[["11 年","Bestseller 福建省 IT 经理","在一线服装零售企业做了 11 年的信息化，懂门店、懂系统，也懂老板要什么"],["PMP","项目管理专业人士认证","做 AI 项目也一样：先定范围、排期和验收标准，再动手"],["2026-10","开始 Vibe Coding","用自然语言让 AI 写代码，今天屏上的这套课件也是这样做出来的"],["第 55 名","Aholo 全球黑客松","全球参赛作品中排名第 55"]],Rs={id:"me",title:"主讲人 · 王磊",minutes:2,scene:"value",recSeconds:8,notes:`30 秒讲来历：11 年零售企业 IT，PMP；今年 10 月开始 Vibe Coding，参加 Aholo 全球黑客松拿到第 55 名。
重点一句：我不是 AI 圈的人，是从企业里走出来的——所以今天讲的都是企业能落地的事。`,build(){const t=Ds.map(([i,s,a],o)=>`
      <li class="me-row" data-a style="--d:${(.45+o*.16).toFixed(2)}s">
        <b class="me-k">${n(i)}</b><div><div class="me-t">${n(s)}</div><p class="me-d">${n(a)}</p></div>
      </li>`).join("");return f(`
      <div class="me">
        <div class="me-left">
          <div class="eyebrow" data-a style="--d:.05s">主讲人 · 2 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">王磊 <em>Rhett</em></h1>
          <p class="lead" data-a style="--d:.25s">深圳市起士妙动科技有限公司 · 联合创始人 · CTO</p>
          <p class="me-quote" data-a style="--d:.35s">从企业 IT 走到 AI 落地：<br>我知道企业卡在哪，也知道 AI 现在能做到哪。</p>
          <ul class="me-list">${t}</ul>
        </div>
        <figure class="me-photo" data-a style="--d:.3s"><img src="${v("img/wl_photo.webp")}" alt="主讲人王磊" width="448" height="1170" decoding="async"></figure>
      </div>`)}},M="中国百货商业协会 2026-08 [35]",_s=[{k:"营销内容生成",v:"73%",gain:"海报、主图、短视频批量出，按品牌规范统一风格",ours:"起士妙动宣传片 · MV · 双鼠 IP 短视频"},{k:"办公知识库 / 员工助手",v:"65%",gain:"制度、产品手册、FAQ 一问就答，新人上手更快",ours:"知识库问答助手，可做 1 个月试点"},{k:"智能客服 / 导购",v:"62%",gain:"7×24 回复常见问题，答不了再转人工",ours:"带权限与人工兜底的客服智能体"},{k:"数据问答 / 自动报表",v:"约 50%",gain:"周报、日报自动出，用说话的方式查数据",ours:"流程自动化智能体，对接表格与飞书 / 企微"}],Os=[{text:"85% 希望 AI 嵌入现有业务系统，而不是另起一套",src:M},{text:"62% 想要能自主调用工具的智能体",src:M},{text:"59% 偏好「先试用、达标再采购」",src:M},{text:"61% 要求 6 个月内见效",src:M}],Ns=["没有数据基础的经营决策","不经人工确认就执行的高风险操作","需要专业资质判断的决策，仍要人来把关"],qs=[{text:"85% 的零售企业缺少清晰、可量化的 AI 场景",src:M},{text:"62% 数据基础薄弱",src:M}],ds=[{k:"场景诊断",v:"访谈与流程梳理，找出 1–3 个最痛、可量化的场景"},{k:"1 个月试点",v:"选一个场景做出能用的工具，用数据说话"},{k:"推广与制度",v:"扩到更多部门，定使用规范与数据权限"},{k:"培养接手的人",v:"高管工作坊、员工训练营、内部 AI 负责人"},{k:"运维陪跑",v:"按月维护、评测、升级，迭代新场景"}],Bs=[{id:"P1",k:"技术选型 / FAE 助手",v:"客户问替代型号、参数够不够，销售不用每次转工程师",demo:!0},{id:"P2",k:"文档与认证助手",v:"规格书、认证与审核材料、客户问卷（RoHS / REACH 等）自动整理与填写"},{id:"P3",k:"多语言询报价与客户沟通",v:"中 / 英 / 繁 / 越南语邮件、报价草稿、跟进"},{id:"P4",k:"AIGC 内容工厂",v:"电商主图、详情页、短视频、海外 listing"}],Us=["数据留在境内","AI 起草、人来确认","先诊断再试点","看业务指标验收"];function es(t,e={}){const i=t.chips.map((s,a)=>`<span class="chip" data-a style="--d:${(1.1+a*.12).toFixed(2)}s">${n(s)}</span>${a<t.chips.length-1?'<i class="arr" data-a style="--d:'+(1.15+a*.12).toFixed(2)+'s">→</i>':""}`).join("");return`
  <div class="dir-text">
    <div class="eyebrow" data-a style="--d:.05s">${n(e.eyebrow??`企业需要的人 · 方向 ${t.id}`)}</div>
    <div class="tag-row" data-a style="--d:.12s"><div class="tag">${n(e.tagLabel??`方向 ${t.id}`)}<b>｜</b>${n(e.name??t.name)}</div>${e.badge?`<span class="badge">${n(e.badge)}</span>`:""}</div>
    <h1 class="h1" data-a style="--d:.22s">${n(t.headPrefix)}<br>${n(t.headline[0])}<em>${n(t.headline[1])}</em></h1>
    <div class="lines" data-a style="--d:.45s">${(e.lines??t.lines).map(s=>`<p>${n(s)}</p>`).join("")}</div>
    <p class="jobs" data-a style="--d:.6s">能接的活：${n(e.jobs??t.jobs)}</p>
    <div class="chips">${i}</div>
  </div>`}function C(t){return`<span class="src">${n(t)}</span>`}const Gs={id:"value",title:"AI 现在能给企业带来什么",minutes:13,scene:"value",recSeconds:12,notes:`今天的主角是企业。先讲 AI 已经能用的四类场景（百分比是零售企业最想先做的比例），每类配一个我们做过的东西。
右边讲企业真实的期望：嵌入现有系统、先试用再买、6 个月内见效——所以我们不做大而全，先做小试点。
最后一句诚实话：哪些事 AI 现在还做不好，别为了 AI 而 AI。`,build(){const t=_s.map((s,a)=>`
      <div class="vcard" data-a style="--d:${(.35+a*.18).toFixed(2)}s">
        <div class="vc-top"><span class="vc-k">${n(s.k)}</span><b class="vc-v">${n(s.v)}</b></div>
        <p class="vc-gain">${n(s.gain)}</p>
        <p class="vc-ours"><em>我们能做</em>${n(s.ours)}</p>
      </div>`).join(""),e=Os.map((s,a)=>`<li data-a style="--d:${(1.2+a*.15).toFixed(2)}s">${n(s.text)}</li>`).join(""),i=Ns.map(s=>`<span>${n(s)}</span>`).join("");return f(`
      <div class="value">
        <div class="value-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 1 · 给企业 · AI 能带来什么 · 13 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">AI 现在能给企业<em>带来什么</em>？</h1>
          <p class="lead" data-a style="--d:.25s">零售企业最想先用 AI 做的四件事 ${C(M)}</p>
        </div>
        <div class="vgrid">${t}</div>
        <div class="vside">
          <div class="vs-title" data-a style="--d:1.1s">企业要的不是「上 AI」，是<em>见效</em></div>
          <ul class="vs-list">${e}</ul>
          <div class="vs-no" data-a style="--d:1.9s"><small>现在还做不好的</small>${i}</div>
        </div>
      </div>`)}},V=[{title:"起士妙动企业宣传片",tag:"AI 视频",poster:"media/promo.jpg",media:{kind:"video",src:"media/promo.mp4",poster:"media/promo.jpg",title:"起士妙动企业宣传片"}},{title:"FDE 企业 AI 驻场服务",tag:"企业落地",poster:"media/fde.jpg",media:{kind:"video",src:"media/fde.mp4",poster:"media/fde.jpg",title:"FDE 企业 AI 驻场服务介绍"}},{title:"MV《星海问道》《一光日》",tag:"AI MV",poster:"media/mv.jpg",media:{kind:"video",src:"media/mv.mp4",poster:"media/mv.jpg",title:"AI MV 连播：深空 2.0 主题曲《星海问道》+《一光日》（各 1 分钟）"}},{title:"AI 电影级短片",tag:"AI 视频",poster:"media/aifilm.jpg",media:{kind:"video",src:"media/aifilm.mp4",poster:"media/aifilm.jpg",title:"AI 电影级短片"}},{title:"《暗夜入侵》白模预演→成片",tag:"AI 视频",poster:"media/night.jpg",media:{kind:"video",src:"media/night.mp4",poster:"media/night.jpg",title:"《暗夜入侵》：路线图 + 白模预演 → AI 成片"}},{title:"AI 游戏开发",tag:"AI 游戏",poster:"media/game.jpg",media:{kind:"video",src:"media/game.mp4",poster:"media/game.jpg",title:"AI 游戏开发"}},{title:"企业 AI 赋能方案",tag:"企业落地",poster:"img/e_office.webp",goto:"dirE"}],Hs=t=>({...t,src:t.kind==="iframe"?t.src:v(t.src),poster:t.poster?v(t.poster):void 0,fallback:t.fallback?v(t.fallback):void 0}),ns=new D;let z=0;const Ws={id:"wall",title:"我们用 AI 真做出来的",minutes:12,scene:"wall",recSeconds:10,notes:`先放起士妙动宣传片（点第一张卡，全屏带声音）。
然后逐张点开：FDE、MV 连播（2 分钟）、AI 电影级短片、《暗夜入侵》白模预演→成片、AI 游戏开发；最后一张「企业 AI 赋能方案」跳到 FDE 段。
要点：今天看到的每个画面，都是团队用 AI 真做出来的项目，不是素材网的图。
鼠标停在环上会暂停旋转。`,build(t){const e=V.length,i=V.map((a,o)=>`
      <button class="wcard" data-i="${o}" style="--i:${o};--n:${e}">
        <img src="${v(a.poster)}" alt="${n(a.title)}" loading="lazy" width="480" height="270">
        <span class="wtag">${n(a.tag)}</span>
        <span class="wtitle">${n(a.title)}</span>
        <span class="wplay">${a.goto!==void 0?"查看 →":"▶"}</span>
      </button>`).join(""),s=f(`
      <div class="wall">
        <div class="wall-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 1 · 开场 · 真实作品 · 12 分钟</div>
          <h1 class="h1" data-a style="--d:.15s">我们用 AI <em>真做出来的</em></h1>
          <p class="lead" data-a style="--d:.3s">下面每一个画面，都是我们团队用 AI 真做出来的项目。点开任意一张，全屏播放。</p>
        </div>
        <div class="ring-wrap"><div class="ring">${i}</div></div>
      </div>`);return x(s,".wcard").forEach(a=>a.addEventListener("click",()=>{const o=V[Number(a.dataset.i)];o&&(o.goto!==void 0?t.gotoId(o.goto):o.media&&t.openMedia(Hs(o.media)))})),s},enter(t,e){const i=t.querySelector(".ring"),s=x(t,".wcard");let a=!1;i.onmouseenter=()=>{a=!0},i.onmouseleave=()=>{a=!1};const o=e.portrait?300:700,m=s.length;let l=performance.now();z=-18,ns.loop(d=>{const c=Math.min(.05,(d-l)/1e3);l=d,a||(z+=c*(e.rec?9:6)),s.forEach((p,y)=>{const r=(y/m*360+z)*Math.PI/180,h=Math.sin(r)*o,w=(Math.cos(r)-1)*(e.portrait?520:760),g=(Math.cos(r)+1)/2;p.style.transform=`translate(-50%,-50%) translate3d(${h.toFixed(1)}px,${((1-g)*-60).toFixed(1)}px,${w.toFixed(1)}px) rotateY(${(-Math.sin(r)*24).toFixed(1)}deg)`,p.style.zIndex=String(Math.round(g*100)),p.style.opacity=(.35+g*.65).toFixed(3),p.style.filter=`brightness(${(.45+g*.6).toFixed(3)})`})})},leave(){ns.clear()}},ls=[["01","企业诊断",["组织与岗位","业务流程","现有系统与数据","AI 使用现状"]],["02","机会识别",["关键问题","价值与可行性","场景优先级","效果指标"]],["03","流程与系统设计",["人机分工","Agent 与 Skill","工作流","权限与审核"]],["04","项目实施",["方案设计","开发与集成","测试部署","团队协作交付"]],["05","运营与验证",["使用反馈","效果对比","持续优化","能力沉淀"]]],Vs=[["研发管理与协作","任务流、项目进度、评审交接"],["企业知识与流程","知识沉淀、文档管理、流程自动化"],["Agent 与工作流","Agent 执行任务、调用 Skill、提交成果、人审闭环"],["经营与管理辅助","信息汇总、风险提示、管理决策支持"]],zs=["企业诊断顾问","AI 工作坊与能力建设","专项试点","系统集成与持续优化"],Ks={id:"service",title:"企业 AI 转型与落地服务",minutes:6,scene:"value",recSeconds:12,notes:`我们关注的不是企业用了多少 AI 工具，而是 AI 有没有真正进入企业的业务流程。
从经营和研发管理问题出发：先诊断，再识别适合 AI 改造的场景，设计人和 Agent 的协作机制，组织团队实施，最后用实际业务指标验证效果。
要帮企业建立的不是几个孤立的 AI 应用，而是一套能持续演进的人机协作能力。`,build(){const t=ls.map(([i,s,a],o)=>`
      <div class="sv-step" data-a style="--d:${(.35+o*.16).toFixed(2)}s">
        <div class="sv-n"><b>${i}</b>${n(s)}</div>
        <ul>${a.map(m=>`<li>${n(m)}</li>`).join("")}</ul>
      </div>${o<ls.length-1?`<i class="sv-ar" data-a style="--d:${(.45+o*.16).toFixed(2)}s">›</i>`:""}`).join(""),e=Vs.map(([i,s],a)=>`<div class="sv-cap" data-a style="--d:${(1.3+a*.12).toFixed(2)}s"><b>${n(i)}</b><span>${n(s)}</span></div>`).join("");return f(`
      <div class="svc">
        <div class="eyebrow" data-a style="--d:.05s">PART 1 · 给企业 · 我们怎么帮企业落地</div>
        <h1 class="h1 sm" data-a style="--d:.15s">企业 AI <em>转型与落地服务</em></h1>
        <p class="lead" data-a style="--d:.25s">从员工个人使用 AI，到企业建立<em>人机协同</em>的业务能力</p>
        <div class="sv-flow">${t}</div>
        <div class="sv-mid" data-a style="--d:1.2s"><span>我们的核心业务能力</span></div>
        <div class="sv-caps">${e}</div>
        <div class="sv-foot">
          <div class="sv-way" data-a style="--d:1.8s"><b>服务方式</b>${zs.map(i=>`<span>${n(i)}</span>`).join("<i>|</i>")}</div>
          <div class="sv-val" data-a style="--d:1.95s"><b>长期价值</b><span>真实业务问题驱动 · 项目交付沉淀通用模块 · 逐步构建企业 AI 原生工作系统</span></div>
          <div class="sv-now" data-a style="--d:2.1s"><small>首个技术型企业项目</small>研发流程诊断与人机协作试点<em>进行中</em></div>
        </div>
      </div>`)}},Ys={id:"loop",title:"企业怎么落地：我们的闭环",minutes:3,scene:"loop",recSeconds:12,notes:`先讲为什么企业自己做不起来：缺清晰可量化的场景、数据基础薄弱，需要有人进场「翻译」需求（这就是 FDE，前线部署工程师）。
再讲闭环五步：诊断 → 1 个月试点 → 推广 → 培养接手的人 → 运维陪跑。重点是第 4 步：我们不只帮你做，还帮你培养以后能维护的人。
右下是正在进行的案例：首个 FDE 客户 12 月启动调研。客户名称未获同意前不要说。
一句话：我们帮企业把 AI 用进业务，再把能接手的人培养出来。`,build(){const t=ds.length,e=268,i=360,s=360,a=ds.map((m,l)=>{const d=(-90+l*360/t)*Math.PI/180,c=i+Math.cos(d)*e,p=s+Math.sin(d)*e;return`<div class="lnode${l===3?" gold":""}" data-a style="left:${c.toFixed(0)}px;top:${p.toFixed(0)}px;--d:${(.5+l*.3).toFixed(2)}s"><b>${l+1}</b><strong>${n(m.k)}</strong><span>${n(m.v)}</span></div>`}).join(""),o=qs.map(m=>`<p>${n(m.text)}${C(m.src)}</p>`).join("")+'<p class="gap-w">FDE 效果参差的根子：驻场的是技术，不是业务责任人——做了演示、没进流程，人一走就停。</p>';return f(`
      <div class="loop split">
        <div class="loop-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 2 · 给企业 · FDE · 落地闭环 · 3 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">企业怎么落地？<br><em>帮你做，也帮你培养人</em></h1>
          <div class="gap" data-a style="--d:.35s"><small>为什么企业自己做不起来</small>${o}<p class="gap-k">所以需要有人进场，把业务需求「翻译」成能用的 AI——这就是 FDE（前线部署工程师）。</p></div>
          <div class="case" data-a style="--d:2.2s">
            <div class="case-tag">进行中的案例</div>
            <strong>一个正在进行的案例 · 2026 年 12 月启动调研</strong>
            <p>按闭环五步推进：先诊断，再做 1 个月试点，用省下的时间和人力说话。结果择期公布。</p>
          </div>
        </div>
        <div class="loop-vis">
          <svg class="loop-ring" viewBox="0 0 720 720" width="720" height="720"><circle cx="360" cy="360" r="268"/></svg>
          <div class="loop-core" data-a style="--d:.3s"><small>起士妙动 × 训练营</small><strong>企业场景</strong><i>⇆</i><strong>人才供给</strong></div>
          ${a}
        </div>
      </div>`)}},q=t=>t.map(e=>/^[A-Za-z]+$/.test(e)?new RegExp(`(^|[^A-Za-z])${e}([^A-Za-z]|$)`,"i"):new RegExp(e,"i")),Qs=[{id:"P1",name:"技术选型 / FAE 助手",desc:"AI 读询盘、查型号库、起草推荐与回复；工程师最后核对。",step:"先把规格书和选型表整理进型号库",metrics:["询盘响应时长","工程师被打断次数","人审通过率"],kw:q(["选型","替代","参数","FAE","技术问答"])},{id:"P2",name:"文档与认证助手",desc:"AI 从资料库找文件、预填问卷与审核材料；负责人确认后提交。",step:"先把常用认证文件和历史问卷整理成资料库",metrics:["文件准备工时","退回补件次数","人审通过率"],kw:q(["规格书","认证","UL","RoHS","问卷","审核","承认书"])},{id:"P3",name:"多语言询报价与客户沟通",desc:"AI 起草多语言邮件、报价草稿与跟进提醒；价格由业务确认。",step:"先把常用询报价邮件整理成模板和话术库",metrics:["询盘首次回复时长","跟进遗漏次数","人审通过率"],kw:q(["询价","报价","邮件","英文","越南","翻译","跟进"])},{id:"P4",name:"AIGC 内容工厂",desc:"AI 按卖点批量出主图、详情页、短视频初稿；运营挑选和修改。",step:"先挑一组商品，把卖点和素材整理成标准资料",metrics:["素材出稿时长","返工次数","人审通过率"],kw:q(["主图","详情页","短视频","listing","电商","内容"])}],os={id:"G",name:"通用流程助手（客服 / 内部问答 / 报表整理）",desc:"AI 按资料回答常见问题、整理报表初稿；负责人抽查确认。",step:"先把最常被问的问题和标准答案整理成一份清单",metrics:["问题处理时长","重复提问次数","人审通过率"],kw:[]},Zs=[{k:"有资料可学",words:["资料","文档","表","记录","规格书","历史"]},{k:"规则清楚",words:["规则","标准","流程","模板","固定","选型表","选型指南","对照表","替代表","参数表"]},{k:"有人把关",words:["审核","确认","工程师","主管","把关"]}];function Xs(t,e,i){const s=Qs.map((g,I)=>({s:g,i:I,n:g.kw.filter(S=>S.test(t)).length})).filter(g=>g.n>0);s.sort((g,I)=>I.n-g.n||g.i-I.i);const a=s.length?s.slice(0,2).map(g=>g.s):[os],o=g=>{let I=e.indexOf(g);for(;I>=0;){if(!/(没有|没|无|缺|不)[^，。,；;]{0,2}$/.test(e.slice(Math.max(0,I-4),I)))return!0;I=e.indexOf(g,I+1)}return!1},m=Zs.map(g=>{const I=[...g.words].sort((S,k)=>k.length-S.length).find(o)??null;return{k:g.k,ok:I!==null,hit:I}}),l=m[0]?.ok??!1,d=m[1]?.ok??!1,c=m[2]?.ok??!1;let p,y;l?d?(p="适合先试点",y=c?"资料、规则、把关人都在，可以挑这件事做 1 个月试点。":"资料和规则都在；试点前先定好由谁来最后确认。"):(p="先理清规则",y="资料有了，先把判断规则写清楚（哪些是硬条件、什么情况转人工），再开始试点。"):(p="先补资料",y="AI 要有东西可学：先把散在各处的文件、表格、历史记录收拢起来。");const r=a[0]??os,h=i.trim(),w=[];for(const g of[...r.metrics.slice(0,2),...a[1]?.metrics??[],...r.metrics])!w.includes(g)&&w.length<3&&w.push(g);return{scenes:a,fit:m,verdict:p,verdictNote:y,step:h||r.step,stepFromUser:!!h,metrics:w}}const Js=[{k:"哪件事最花时间？",hint:"每天、每周重复做，最占人力的一件事"},{k:"能不能交给 AI？",hint:"有没有资料可学、规则清不清楚、出错谁把关"},{k:"先做哪一步？",hint:"1 个月试点，第一步先做什么"}],B="bootcamp-diag-v1",st=[{name:"替代料询问",a:["每天回客户替代料询问","有规格书和选型表，最后工程师确认","先把规格书整理进去"]},{name:"海外询报价",a:["每天用英文回海外询价邮件、跟进报价","有历史报价单和邮件模板，业务主管审核","先把常见询价整理成模板"]}];let P=null;const tt={id:"diag",title:"现场诊断",minutes:8,scene:"diag",recSeconds:8,notes:`请一位企业主现场回答三问，主讲点栏位直接打字记录（Esc 退出输入，翻页键恢复）。
若现场没人愿意上台：点「载入演示案例」（替代料询问）或「案例 2 · 询报价」，三栏自动填好，再点「生成诊断」演示一遍。
问完点「生成诊断」（或按 D），用 1 分钟读结果卡，再引导扫码登记。
结果卡是本机规则生成的现场初步判断：不报价、不承诺效果。记录只存在这台电脑浏览器里；「清空记录」可擦掉。`,build(t){const e=Js.map((i,s)=>`
      <div class="dg-col" data-a style="--d:${(.3+s*.18).toFixed(2)}s">
        <div class="dg-q"><b>${s+1}</b><strong>${n(i.k)}</strong></div>
        <p class="dg-hint">${n(i.hint)}</p>
        <textarea class="dg-in" data-i="${s}" placeholder="现场记录…" spellcheck="false" ${t.preview?'readonly tabindex="-1"':""}></textarea>
      </div>`).join("");return f(`
      <div class="diag">
        <div class="dg-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 6 · 给企业 · 现场诊断 · 8 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">现场诊断：<em>三个问题</em></h1>
          <p class="lead" data-a style="--d:.25s">FDE 进企业第一天问的，就是这三件事。</p>
        </div>
        <div class="dg-body"><div class="dg-cols">${e}</div><div class="dg-res" hidden></div></div>
        <div class="dg-tools"><span class="dg-msg" aria-live="polite"></span><button class="dg-case" type="button" data-c="0" title="填入演示案例 1：替代料询问">载入演示案例</button><button class="dg-case alt" type="button" data-c="1" title="填入演示案例 2：海外询报价">案例 2 · 询报价</button><button class="dg-go" type="button" title="快捷键 D">生成诊断 <kbd>D</kbd></button><button class="dg-clear" type="button">清空记录</button></div>
      </div>`)},enter(t,e){const i=x(t,".dg-in"),s=u(t,".dg-res"),a=u(t,".dg-msg");let o=[];try{o=JSON.parse(localStorage.getItem(B)??"[]")}catch{o=[]}const m=()=>{s.hidden=!0,s.innerHTML="",t.classList.remove("dg-showing")};i.forEach((d,c)=>{d.value=o[c]??"",d.oninput=()=>{a.textContent="",a.classList.remove("ok");try{localStorage.setItem(B,JSON.stringify(i.map(p=>p.value)))}catch{}},d.onkeydown=p=>{p.key==="Escape"&&(p.stopPropagation(),d.blur())}}),m(),a.textContent="";const l=()=>{const d=i.map(g=>g.value.trim()),[c="",p="",y=""]=d,r=[0,1].filter(g=>!d[g]);if(r.length){a.classList.remove("ok"),a.textContent=`先填写第 ${r.map(g=>g+1).join("、")} 栏，再生成诊断`,i[r[0]??0]?.focus();return}a.textContent="",a.classList.remove("ok");const h=Xs(c,p,y),w=h.verdict==="适合先试点"?"go":"wait";s.innerHTML=`
        <div class="dr-head" data-a style="--d:0s"><strong>初步诊断</strong><span class="dr-flag">现场初步判断，需面谈确认</span><button class="dr-close" type="button">返回三问</button></div>
        <div class="dr-grid">
          <div class="dr-box" data-a style="--d:.08s"><h3><b>1</b>场景归类</h3>
            ${h.scenes.map((g,I)=>`<div class="dr-scene${I?" sub":""}">${g.id==="G"?"":`<em>${g.id}</em>`}<span>${n(g.name)}</span></div>`).join("")}
            <p class="dr-desc">${n(h.scenes[0]?.desc??"")}</p>
            <p class="dr-src">依据第 1 栏：「${n(c.slice(0,40))}${c.length>40?"…":""}」</p></div>
          <div class="dr-box" data-a style="--d:.16s"><h3><b>2</b>AI 适合度</h3>
            <ul class="dr-fit">${h.fit.map(g=>`<li class="${g.ok?"ok":"tbd"}"><i>${g.ok?"✓":"?"}</i><span>${n(g.k)}</span><small>${g.ok?"提到「"+n(g.hit??"")+"」":"待确认"}</small></li>`).join("")}</ul>
            <p class="dr-verdict ${w}"><strong>${n(h.verdict)}</strong>${n(h.verdictNote)}</p></div>
          <div class="dr-box gold" data-a style="--d:.24s"><h3><b>3</b>建议的 1 个月试点</h3>
            <p class="dr-step"><small>第一步${h.stepFromUser?"（企业主原话）":"（建议）"}</small>${n(h.step)}</p>
            <ol class="dr-plan"><li><b>第 1 周</b>整理资料、写清规则</li><li><b>第 2–3 周</b>AI 起草、人来确认，边用边调</li><li><b>第 4 周</b>按下面的指标复盘，决定扩不扩</li></ol></div>
        </div>
        <div class="dr-foot" data-a style="--d:.32s">
          <div class="dr-metrics"><h3><b>4</b>验收看什么</h3><div>${h.metrics.map(g=>`<span>${n(g)}</span>`).join("")}</div></div>
          <div class="dr-next"><h3><b>5</b>下一步</h3><button class="dr-go" type="button">扫码登记，预约 2 周场景诊断 →</button></div>
        </div>`,s.hidden=!1,t.classList.add("dg-showing"),u(s,".dr-close").onclick=m,u(s,".dr-go").onclick=()=>e.gotoId("need")};u(t,".dg-go").onclick=l,x(t,".dg-case").forEach(d=>{d.onclick=()=>{const c=st[Number(d.dataset.c)];if(c){i.forEach((p,y)=>{p.value=c.a[y]??""});try{localStorage.setItem(B,JSON.stringify(i.map(p=>p.value)))}catch{}m(),a.textContent=`已载入演示案例：${c.name} → 点「生成诊断」`,a.classList.add("ok")}}}),u(t,".dg-clear").onclick=()=>{i.forEach(d=>{d.value=""}),m(),a.textContent="";try{localStorage.removeItem(B)}catch{}},P&&window.removeEventListener("keydown",P),P=d=>{if(e.preview||d.metaKey||d.ctrlKey||d.altKey)return;const c=d.target;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA"||c.isContentEditable)||(d.key==="d"||d.key==="D")&&(d.preventDefault(),s.hidden?l():m())},e.preview?P=null:window.addEventListener("keydown",P)},leave(t){t.querySelector(".dg-in:focus")?.blur(),P&&(window.removeEventListener("keydown",P),P=null)}},et={id:"packs",title:"企业可以先做的四件事",minutes:3,scene:"pack",recSeconds:10,notes:`四个标准化产品包，企业挑一件先做，按闭环「先诊断、再 1 个月试点」推进。
P1 就是下午产品开发要演示的选型助手，可点卡上「打开演示」。
不报价、不点名任何企业；交付原则念一遍：数据留在境内、AI 起草人来确认、先诊断再试点、看业务指标验收。`,build(){const t=Bs.map((i,s)=>`
      <div class="pk-card${i.demo?" on":""}" data-n="${String(s+1).padStart(2,"0")}" data-a style="--d:${(.35+s*.18).toFixed(2)}s">
        <div class="pk-top"><b>${n(i.id)}</b>${i.demo?`<a class="pk-demo" href="${v("demo.html")}" target="_blank" rel="noopener">打开演示 ↗</a>`:""}</div>
        <strong>${n(i.k)}</strong>
        <p>${n(i.v)}</p>
      </div>`).join(""),e=Us.map(i=>`<span>${n(i)}</span>`).join("<i>·</i>");return f(`
      <div class="packs">
        <div class="pk-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 2 · 给企业 · 先做的四件事 · 3 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">企业可以<em>先做的四件事</em></h1>
          <p class="lead" data-a style="--d:.25s">四个标准化产品包：挑一件，先诊断，再做 1 个月试点。</p>
        </div>
        <div class="pk-grid">${t}</div>
        <div class="pk-rules" data-a style="--d:1.2s"><em>交付原则</em>${e}</div>
      </div>`)}},K={title:"重心从「造模型」转向「用模型」",src:"脉脉 2026.1–7 · 每经网 2026-09-16 [1]",rows:[{k:"行业落地 / FDE",v:"+1522.73%",note:"前线部署工程师岗位量同比增速，AI 技术类扩招第一",gold:!0},{k:"AI 应用开发",v:"60.97%",note:"占新发 AI 岗位比例；Agent 开发工程师最热招",gold:!0},{k:"技术底座（算力 / 模型）",v:"24.55%",note:"占新发 AI 岗位比例",gold:!1}]},cs={text:"北上深杭合计贡献近 74% 的 AI 行业岗位需求",src:"猎聘 2026-07 [7]"},H=[{name:"北京",lon:116.4,lat:39.9,core:!0,dx:18,dy:-14,facts:[{text:"新发岗位 AI 渗透率 30.17%，全国第一",src:"脉脉 2026 春招 [3]"},{text:"AI 核心产业规模预计 4,500 亿元（2025）",src:"北京市经信局 2026-01 [14]"}]},{name:"上海",lon:121.47,lat:31.23,core:!0,dx:18,dy:14,facts:[{text:"AI 新发职位占比 18.99%，全国首位",src:"猎聘 2026-07 [7]"},{text:"AI 求职投递占比 24.74%，求职意向超过北京",src:"猎聘 2026-07 [7]"}]},{name:"杭州",lon:120.15,lat:30.27,core:!0,dx:16,dy:26,facts:[{text:"新发岗位 AI 渗透率 28.54%，全国第二",src:"脉脉 2026 春招 [3]"},{text:"AI+OPC 创业政策 2026-12-22 起施行",src:"杭州市政府办公厅 2026-11 [24]"}]},{name:"广州",lon:113.26,lat:23.13,core:!0,dx:-64,dy:-6,facts:[{text:"备案大模型 73 个，全国第三、全省第一",src:"大洋网 2026-05 [18]"},{text:"AI 相关企业超 2,100 家",src:"大洋网 2026-05 [18]"}]},{name:"深圳",lon:114.06,lat:22.54,core:!0,dx:18,dy:22,facts:[{text:"规上 AI 企业超 2,600 家；AI 核心产业营收约 2,200 亿元（2025）",src:"深圳政府在线 2026-04 [15]"},{text:"在深就业创业的台湾青年，符合规定的同等适用港澳青年就业创业细则",src:"深圳市人社局等 2026-01 [27]"}]},{name:"合肥",lon:117.27,lat:31.86,core:!1,dx:-58,dy:-8,facts:[{text:"新发 AI 岗位增速 +1570.37%，TOP10 城市最高",src:"脉脉 2026.1–7 [1]"}]},{name:"成都",lon:104.07,lat:30.67,core:!1,dx:-10,dy:26,facts:[{text:"新发 AI 岗位增速 +1159%，全国第二",src:"脉脉 2026.1–7 [1]"},{text:"建成 24 个 OPC 社区，入驻团队超 500 个",src:"川观新闻 2026-11 [19]"}]},{name:"苏州",lon:120.62,lat:31.3,core:!1,dx:-8,dy:-22,facts:[{text:"新发 AI 岗位增速 +1068%，全国第三",src:"脉脉 2026.1–7 [1]"}]},{name:"南京",lon:118.8,lat:32.06,core:!1,dx:-24,dy:-16,facts:[{text:"AI 相关企业 3,600 余家；约 30 个 OPC 社区",src:"南京市政府 2026-07 [20]"}]},{name:"武汉",lon:114.3,lat:30.59,core:!1,dx:-56,dy:4,facts:[{text:"AI 招聘增速 38.5%（2026H1）",src:"智联 2026-07 [5]"}]},{name:"长沙",lon:112.94,lat:28.23,core:!1,dx:-56,dy:4,facts:[{text:"AI 招聘增速 67.6%，新一线第一（2026H1）",src:"智联 2026-07 [5]"}]},{name:"福州",lon:119.3,lat:26.08,core:!1,dx:16,dy:4,facts:[{text:"发放算力消费券，支持两岸青年用 AI 做微短剧、直播电商",src:"福建省台办 2026-08 [32]"}]},{name:"厦门",lon:118.09,lat:24.48,core:!1,dx:16,dy:6,facts:[{text:"市级以上台青就业创业基地 26 家",src:"中国台湾网 2026-05 [31]"}]}],at=[{id:"job",name:"找工作",who:"应届生、转行者",facts:[{text:"新发 AI 岗位里，AI 应用开发岗占 60.97%",src:"脉脉 2026.1–7 [1]"},{text:"深圳 2026 面向台青：1,920 个实习岗、2,492 个就业岗",src:"深圳政府在线 2026-04 [25]"}],warn:{text:"入门岗在收窄：游戏行业要求 3 年以上经验的岗位占 73.34%",src:"四川在线 2026-09 [41]"}},{id:"gig",name:"接单",who:"有作品、有客户来源的人",facts:[{text:"零售企业最想先用 AI 做：营销内容 73% · 知识库 65% · 智能客服 62%",src:"中国百货商业协会 2026-08 [35]"},{text:"59% 的企业偏好「先试用、达标再采购」",src:"中国百货商业协会 2026-08 [35]"}],warn:{text:"有从业者称小团队接单「七八成收不到尾款」：先学合同和分期收款",src:"每经网 2026-11 [10]"}},{id:"opc",name:"一人公司",who:"有行业资源、能承受风险的人",facts:[{text:"深圳 OPC 行动计划：建 10 个以上 OPC 社区，培育超千家 AI 创业企业",src:"深圳市工信局 2026-01 [23]"},{text:"人社部新工种「智能体开发员」已发布",src:"上海市政府 2026-09 [42]"}],warn:{text:"小微经营者 58.5% 因价格放弃或停止续费 AI：先做 1–2 个标杆客户",src:"赛迪智库×网商银行 2026-06 [34]"}}],rs={text:"零售企业最想先用 AI 做的三件事：营销内容生成 73% · 办公知识库 65% · 智能客服 62%",src:"中国百货商业协会 2026-08 [35]"},it=[{k:"定义问题",v:"知道要什么、为谁做、怎么算成功"},{k:"判断与审美",v:"能分辨好坏、真假、对错，敢否定 AI 的结果"},{k:"懂行",v:"领域知识决定 AI 能帮你走多远"},{k:"拆解与验收",v:"把大任务拆给 AI，再一步步检查和修正"},{k:"交付与负责",v:"把作品做完、交到客户手上，并承担结果"},{k:"学习速度和连接",v:"持续跟上新工具；有人脉、有信任、有客户"}],ps=["AI 能替你做事，但不能替你负责；","能给你答案，但不能替你提问。"],vs={text:"自 2022 年起，美国要求「AI 流畅度」的招聘岗位增长约 11 倍",src:"麦肯锡 MGI《Workforce in motion》2026-09"},ms=102,dt=124,gs=21,nt=41.5,O=760,L=760,U=t=>(t-ms)/(dt-ms)*O,G=t=>L-(t-gs)/(nt-gs)*L*.92-30,Y=new D;function hs(t){const e=H[t];return e?`<div class="cp-name">${n(e.name)}<small>${e.core?"存量核心":"增量城市"}</small></div>`+e.facts.map(i=>`<p class="cp-fact">${n(i.text)}${C(i.src)}</p>`).join(""):""}const lt={id:"map",title:"人才缺口在哪一层",minutes:8,scene:"map",recSeconds:12,notes:`先讲左边城市星图：北上广深杭依次点亮，是 AI 岗位的存量核心；合肥、成都、苏州是增速最快的增量城市。点任一城市看数据。
再讲右边三层：重心已经从「造模型」转向「用模型」，应用开发占新发 AI 岗位六成，FDE 增速第一。
湾区机会：硬件终端、电商、游戏、出海、企业服务。
所有数字都标了来源；口径不同的数字不要横比。`,build(){const t=H.find(l=>l.name==="深圳"),e=t?U(t.lon):0,i=t?G(t.lat):0,s=H.filter(l=>l.name!=="深圳").map((l,d)=>`<path class="ml${l.core?" core":""}" style="--d:${(.6+d*.08).toFixed(2)}s" d="M${e.toFixed(0)},${i.toFixed(0)} Q${((e+U(l.lon))/2+40).toFixed(0)},${((i+G(l.lat))/2-60).toFixed(0)} ${U(l.lon).toFixed(0)},${G(l.lat).toFixed(0)}"/>`).join(""),a=Array.from({length:6},(l,d)=>`<line x1="0" x2="${O}" y1="${(d*L/5).toFixed(0)}" y2="${(d*L/5).toFixed(0)}"/>`).join("")+Array.from({length:6},(l,d)=>`<line y1="0" y2="${L}" x1="${(d*O/5).toFixed(0)}" x2="${(d*O/5).toFixed(0)}"/>`).join(""),o=H.map((l,d)=>`
      <g class="city${l.core?" core":""}" data-i="${d}" transform="translate(${U(l.lon).toFixed(0)},${G(l.lat).toFixed(0)})" style="--d:${(l.core?.3+d*.35:2.2+d*.1).toFixed(2)}s">
        <circle class="halo" r="${l.core?30:18}"/><circle class="dot" r="${l.core?9:5.5}"/>
        <text x="${l.dx}" y="${l.dy}">${n(l.name)}</text>
      </g>`).join(""),m=K.rows.map((l,d)=>`
      <div class="layer${l.gold?" gold":""}" data-a style="--d:${(.5+d*.25).toFixed(2)}s">
        <div class="lk">${n(l.k)}</div><div class="lv">${n(l.v)}</div><div class="ln">${n(l.note)}</div>
      </div>`).join("");return f(`
      <div class="map split">
        <div class="map-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 3 · 人才缺口 · 8 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">人才缺口在<em>哪一层</em>？</h1>
          <svg class="starmap" viewBox="-40 -20 ${O+80} ${L+40}" width="${O+80}" height="${L+40}" aria-label="城市星图（示意位置）">
            <g class="grid">${a}</g>
            <g class="mlines">${s}</g>
            ${o}
          </svg>
          <div class="map-note">城市星图 · 按经纬度示意位置，点城市看数据</div>
        </div>
        <div class="map-right">
          <div class="layers-title" data-a style="--d:.3s">${n(K.title)}</div>
          <div class="layers">${m}</div>
          <div class="layers-src" data-a style="--d:1.2s">${C(K.src)}</div>
          <div class="bay" data-a style="--d:1.4s"><b>${n(cs.text)}</b>${C(cs.src)}</div>
          <div class="city-panel" data-a style="--d:1.6s">${hs(4)}</div>
          <div class="bay-chips" data-a style="--d:1.8s"><span>湾区机会</span>硬件终端 · 电商 · 游戏 · 出海 · 企业服务</div>
        </div>
      </div>`)},enter(t,e){const i=t.querySelector(".city-panel"),s=x(t,".city"),a=l=>{s.forEach(d=>d.classList.toggle("sel",Number(d.dataset.i)===l)),i.classList.remove("swap"),i.offsetWidth,i.classList.add("swap"),i.innerHTML=hs(l)};s.forEach(l=>{l.onclick=()=>{Y.clear(),a(Number(l.dataset.i))}}),a(4);const o=[4,0,1,3,2,5,6];let m=0;Y.every(e.rec?1600:4500,()=>{m=(m+1)%o.length,a(o[m]??4)})},leave(){Y.clear()}},bs=ts("A"),us=new D,ot={id:"dirA",title:"方向 A · AIGC 视觉与 ComfyUI",minutes:20,scene:"A",recSeconds:10,notes:`拖动中间滑杆：左边是 AI 过程（线稿 / 结构），右边是成品商业视觉。
右下角小屏是 AIGC 视觉作品连播（ComfyUI 工作流、纹样设计等，1 分 19 秒），点开全屏带声音。
现场演示：10 分钟出一张电商主图 + 一套能反复用的出图工作流。
提醒：纯「出图」岗在被压价，要会工作流、角色一致性和商业交付规范。
左下角是正式课讲师夏影老师（资深 AIGC 设计师，12 年设计经验，电商资深设计师），点开看课程海报。正式课：初级线下 2 天 12 节（FLUX 文生图、图生图、LoRA、局部编辑、海报、人像、高清放大）；高级线上 12 节电商实战（POD 图案与 LoRA 训练、批量扩尺寸、异形变形、印刷级放大、白底图转场景、详情页、WAN2.2 与 MiniMax 营销视频）。公开课不讲价格。`,build(t){const e=f(`
      <div class="dir split">
        <div class="a-left">
        ${es(bs,{eyebrow:"PART 4 · 给想转行的人 · 方向 A · 20 分钟"})}
        <button type="button" class="a-teacher" data-a style="--d:1.9s" aria-label="查看夏影老师课程海报">
          <img src="${v("img/xy_avatar.webp")}" alt="夏影老师" width="240" height="240">
          <div class="at-body">
            <div class="at-name"><span>正式课讲师</span><b>夏影</b></div>
            <div class="at-tags">资深 AIGC 设计师 · 12 年专业设计经验 · ComfyUI 实战导师 · 电商资深设计师</div>
            <div class="at-course"><span><b>初级</b>线下 2 天 · 12 节：从安装到出图、修图、放大</span><span><b>高级</b>线上 12 节电商实战：POD 图案 · 详情页 · 营销视频</span></div>
          </div>
        </button>
        </div>
        <div class="dir-vis">
          <div class="compare" data-a style="--d:.3s">
            <img class="cmp-final" src="${v("img/a_final.webp")}" alt="商业视觉成品" width="1312" height="816">
            <div class="cmp-line"><img src="${v("img/a_line.webp")}" alt="AI 过程线稿" width="1312" height="816"></div>
            <div class="cmp-bar"><i></i><b>⇆</b></div>
            <span class="cmp-l">AI 过程</span><span class="cmp-r">商业成品</span>
          </div>
          <button class="a-screen" data-a style="--d:.8s" aria-label="全屏播放 AIGC 视觉作品"><video data-auto src="${v("media/aigc.mp4")}" poster="${v("media/aigc.jpg")}" muted loop playsinline preload="none"></video><span>AIGC 视觉作品 · 点开全屏（有声）</span></button>
          <p class="live" data-a style="--d:1s">${bs.live}</p>
        </div>
      </div>`);return e.querySelector(".a-teacher")?.addEventListener("click",()=>t.openMedia({kind:"image",src:v("img/xy_poster.webp"),title:"方向 A 正式课 · ComfyUI 电商实战工作流课程 · 主讲 夏影"})),e.querySelector(".a-screen")?.addEventListener("click",()=>t.openMedia({kind:"video",src:v("media/aigc.mp4"),poster:v("media/aigc.jpg"),title:"方向 A · AIGC 视觉作品（ComfyUI 工作流、纹样设计、商业视觉）"})),e},enter(t,e){const i=t.querySelector(".compare"),s=c=>{i.style.setProperty("--p",(Ss(c,0,1)*100).toFixed(2)+"%")};let a=!1,o=!0;const m=c=>{const p=i.getBoundingClientRect();s((c.clientX-p.left)/p.width)};i.onpointerdown=c=>{a=!0,o=!1,i.setPointerCapture(c.pointerId),m(c)},i.onpointermove=c=>{a&&m(c)},i.onpointerup=()=>{a=!1},s(1);const l=performance.now(),d=e.rec?7e3:4200;us.loop(c=>{if(!o)return!1;const p=(c-l)/d;if(p>=1)return s(.5),!1;const y=p<.15?1:p<.6?1-(p-.15)/.45:(p-.6)/.4*.5;return s(.02+y*.96*(p<.6,1)),!0})},leave(){us.clear()}},ct=ts("B"),F=[{title:"起士妙动企业宣传片",src:"media/promo.mp4",poster:"media/promo.jpg"},{title:"AI MV 连播",src:"media/mv.mp4",poster:"media/mv.jpg"},{title:"AI 电影级短片",src:"media/aifilm.mp4",poster:"media/aifilm.jpg"},{title:"《暗夜入侵》白模预演→成片",src:"media/night.mp4",poster:"media/night.jpg",contain:!0},{title:"AI 高燃打斗戏 · Agent 工作流",src:"media/fight.mp4",poster:"media/fight.jpg"}],$s=new D,rt={id:"dirB",title:"方向 B · AI 视频、短视频与数字人",minutes:20,scene:"B",recSeconds:10,notes:`鼠标停在下方胶片上，大屏就切到那支片子（静音）。点大屏可全屏带声音播放。
现场拆解：起士妙动宣传片从一句创意到成片的五步。
提醒：AI 漫剧低端承制在打价格战，有价值的是导演 / 分镜 / 叙事能力和企业营销视频。不要说「零基础接单月入过万」。
左下角是正式课讲师梁斌老师（Abin，AIGC 短剧全流程导演，深耕短剧与影视制作 6 年，操盘 100+ 部海内外短剧），点开看介绍。正式课：初级线下 2 天 10 节（镜头语言与光影、多工具出图、角色一致、分镜关键帧、运镜与首尾帧、配音口型与剪辑、对话戏，带走 1 部完整短片）；高级 2 周内线下 4 天 16 节（导演思维与电影美学、三维白模预演与控机、人物站位调度、微表情与大场面控片、精剪修补、调色混音、1v1 逐帧审片，打磨 1 部代表作）。公开课不讲价格。`,build(t){const e=[...F,...F].map((a,o)=>`
      <div class="fcell" data-i="${o%F.length}"><img src="${v(a.poster)}" alt="${n(a.title)}" loading="lazy" width="320" height="180"><span>${n(a.title)}</span></div>`).join(""),i=f(`
      <div class="dir split">
        ${es(ct,{eyebrow:"PART 4 · 给想转行的人 · 方向 B · 20 分钟"})}
        <div class="dir-vis">
          <div class="monitor" data-a style="--d:.3s">
            <video class="mon-v" data-auto muted loop playsinline preload="none" src="${v(F[0].src)}" poster="${v(F[0].poster)}"></video>
            <div class="mon-cap"><i>●</i> <span>${n(F[0].title)}</span><b>点击全屏播放（有声）</b></div>
          </div>
          <button type="button" class="a-teacher b-teacher" data-a style="--d:1.2s" aria-label="查看梁斌老师介绍">
            <img src="${v("img/lb_avatar.webp")}" alt="梁斌老师" width="240" height="240">
            <div class="at-body">
              <div class="at-name"><span>正式课讲师</span><b>梁斌</b><em>Abin · AIGC 短剧全流程导演 · 6 年 · 操盘 100+ 部海内外短剧</em></div>
              <div class="at-course"><span><b>初级</b>线下 2 天 10 节，带走 1 部短片</span><span><b>高级</b>线下 4 天 16 节，打磨 1 部代表作</span></div>
            </div>
          </button>
        </div>
        <div class="filmstrip" data-a style="--d:.7s"><div class="ftrack">${e}</div></div>
      </div>`);i.querySelector(".b-teacher")?.addEventListener("click",()=>t.openMedia({kind:"image",src:v("img/lb_poster.webp"),title:"方向 B 正式课讲师 · 梁斌 Abin · AIGC 短剧全流程导演"}));const s=u(i,".monitor");return s.addEventListener("click",()=>{const a=Number(s.dataset.i??0),o=F[a];o&&t.openMedia({kind:"video",src:v(o.src),poster:v(o.poster),title:o.title,vertical:o.vertical})}),i},enter(t,e){const i=u(t,".monitor"),s=u(t,".mon-v"),a=u(t,".mon-cap span"),o=x(t,".fcell");let m=0;const l=d=>{if(d===m&&s.getAttribute("src"))return;const c=F[d];c&&(m=d,i.dataset.i=String(d),i.classList.toggle("vert",!!(c.vertical||c.contain)),s.poster=v(c.poster),s.src=v(c.src),s.muted=!0,s.play().catch(()=>{}),a.textContent=c.title,o.forEach(p=>p.classList.toggle("on",Number(p.dataset.i)===d)))};if(i.dataset.i="0",o.forEach(d=>{d.onmouseenter=()=>l(Number(d.dataset.i)),d.onclick=()=>l(Number(d.dataset.i))}),o.forEach(d=>d.classList.toggle("on",Number(d.dataset.i)===0)),e.rec){let d=0;$s.every(2500,()=>{d=(d+1)%F.length,l(d)})}},leave(){$s.clear()}},pt=()=>new URL(v("need.html"),location.href).href,Q=[{src:"media/promo.mp4",poster:"media/promo.jpg",t:"起士妙动企业宣传片"},{src:"media/fde.mp4",poster:"media/fde.jpg",t:"FDE 企业 AI 驻场服务"},{src:"media/mv.mp4",poster:"media/mv.jpg",t:"MV《星海问道》《一光日》"},{src:"media/aifilm.mp4",poster:"media/aifilm.jpg",t:"AI 电影级短片"},{src:"media/night.mp4",poster:"media/night.jpg",t:"《暗夜入侵》白模预演→成片"},{src:"media/game.mp4",poster:"media/game.jpg",t:"AI 游戏开发"}],ys=new D,vt={id:"tea",title:"下午茶 15:50–16:20",minutes:30,scene:"tea",recSeconds:8,isBreak:!0,notes:`茶歇等待屏：作品墙 6 支视频自动连播，循环，默认静音，点画面开声音；右侧常驻企业需求登记二维码。
王磊在场边与企业主一对一。16:15 提醒回座，16:20 接 AI 产品开发。`,build(){return f(`
      <div class="tea">
        <div class="tea-show"><video class="tea-v" muted playsinline preload="auto"></video><span class="tea-cap"></span><span class="tea-snd">🔇 点画面开声音</span></div>
        <div class="tea-text">
          <div class="eyebrow" data-a style="--d:.05s">茶歇 · 15:50–16:20</div>
          <h1 class="h1" data-a style="--d:.15s">下午茶<em>时间</em></h1>
          <p class="lead" data-a style="--d:.3s">这些都是我们用 AI 真做出来的项目。</p>
          <div class="tea-need" data-a style="--d:.4s"><canvas class="tea-qr" width="150" height="150"></canvas><div><b>企业主：扫码登记一件想先做的事</b><span>1 分钟填完 · 本场限 3 家免费诊断 · 茶歇可当面聊</span></div></div>
          <div class="tea-next" data-a style="--d:.5s"><small>16:20 继续</small><strong>AI 产品开发 → 现场诊断 → 需求登记</strong></div>
        </div>
      </div>`)},enter(t){const e=t.querySelector(".tea-v"),i=t.querySelector(".tea-cap"),s=t.querySelector(".tea-snd");let a=-1;const o=()=>{a=(a+1)%Q.length;const l=Q[a];e.classList.remove("on"),ys.after(250,()=>{e.poster=v(l.poster),e.src=v(l.src),i.textContent=`${a+1} / ${Q.length} · ${l.t}`,e.play().catch(()=>{e.muted=!0,e.play().catch(()=>{})}),e.classList.add("on")})};e.onended=o,e.onerror=o,t.querySelector(".tea-show").onclick=()=>{e.muted=!e.muted,s.textContent=e.muted?"🔇 点画面开声音":"🔊 点画面静音",e.paused&&e.play().catch(()=>{})},o();const m=t.querySelector(".tea-qr");m.dataset.done||N(()=>import("./browser-CqDbEFy1.js").then(l=>l.b),[]).then(l=>l.toCanvas(m,pt(),{width:150,margin:1,color:{dark:"#060C1C",light:"#ffffff"}})).then(()=>{m.dataset.done="1"}).catch(()=>{})},leave(t){ys.clear();const e=t?.querySelector(".tea-v");e&&(e.pause(),e.removeAttribute("src"),e.load())}},mt=[{k:"把业务需求做成工具",v:"内部助手、小程序、数据看板，接进现有系统"},{k:"搭会干活的智能体",v:"接知识库和表格，能调用工具；答不了的转给人"},{k:"做互动内容与小游戏",v:"品牌互动页、培训小游戏、浏览器里就能打开的 3D 展示"}],fs="https://kevin8634.github.io/neural-workbench/",gt="ZTczcS02dnp6LTYzOWMteWh6aw==",ht=()=>atob(gt).split("").reverse().join(""),bt="Yjk4amtrbWM=",ut=()=>atob(bt).split("").reverse().join(""),$t=v("case/paint/"),yt=async t=>{try{return await navigator.clipboard.writeText(t),!0}catch{const e=document.createElement("textarea");e.value=t,e.setAttribute("readonly",""),e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select();const i=document.execCommand("copy");return e.remove(),i}},Z=new D,X=[{tab:"AI 游戏开发",src:"media/game.mp4",poster:"media/game.jpg",title:"AI 游戏开发",live:!0},{tab:"3D 建模 · 27 个模型",src:"media/n4d.mp4",poster:"media/n4d.jpg",title:"用文字生成 27 个 3D 模型，搭了一个能逛的云南秋天（Neural4D × 浏览器实时 3D）",live:!1},{tab:"黑客松作品",src:"media/hack.mp4",poster:"media/hack.jpg",title:"黑客松作品：铸造台——法杖从熔岩里烧铸成形（Lux3D 武器库）",live:!1}],ft=["企业数字化 / IT 部门","AI 应用与软件外包公司","游戏与互动内容公司","自己做产品、接项目"],At=[{who:"q",t:"客户询盘：要替代某品牌 4.7µH 功率电感，Isat ≥3A，4×4 以内，车规优先。"},{who:"a",t:"已提取 5 项参数，库里 3 款符合，对比表已生成，不符合项标红。"},{who:"q",t:"客户还问了价格和交期。"},{who:"a",t:"资料里没有，已标「需业务确认」，不编造。回复草稿请工程师确认后发送。"}],It={id:"product",title:"AI 产品开发",minutes:25,scene:"product",recSeconds:12,notes:`主线：一个小团队用 AI 做出能上线的产品——应用、智能体、游戏是同一套本事。
左卡三个标签：① 元器件选型与替代料助手，点「打开演示」在新标签打开 demo.html（示例数据，断网可用）；② 我自己用的工作台（kevin8634.github.io/neural-workbench，卡里三张工作台截图自动轮播，点画面或「新窗口打开」进入实时网页，有访问验证：点右上「复制密码」再在工作台里粘贴即可，密码不在屏上显示；需联网）；③ 前端设计 · 智能上色：出海手办漆品牌的 AI 上色 Demo（经合作方对接），选风格或上传手办 → AI 给上色方案 → 3D 手办实时换色 → 按部位列出色号 → 一键加购；液态玻璃 UI，桌面和手机两端适配。卡里是截图（底漆与上色后交替），点画面放大；点「打开演示」进在线 Demo（混淆版，带密码和水印），先点「复制密码」再粘贴；需联网，不说客户名、不报价。
右卡：AI 游戏开发三个作品，点下方标签切换——① AI 游戏开发实机画面；② 3D 建模：用文字生成 27 个 3D 模型、搭出能逛的云南秋天（Neural4D，1 分 43 秒）；③ 黑客松作品：铸造台，法杖从熔岩里烧铸成形（4 分 37 秒）。点画面或「全屏」带声音播放当前作品。
底部：企业需要这种人做什么 + 去哪工作。提醒：讲工程方法，不要讲成「玩工具」。`,build(t){const e=At.map((r,h)=>`<div class="pa-msg ${r.who}" data-a style="--d:${(.7+h*.25).toFixed(2)}s">${n(r.t)}</div>`).join(""),i=mt.map((r,h)=>`<div class="pd-item" data-a style="--d:${(1.4+h*.12).toFixed(2)}s"><b>${h+1}</b><div><strong>${n(r.k)}</strong><span>${n(r.v)}</span></div></div>`).join(""),s=ft.map(r=>`<span>${n(r)}</span>`).join(""),a=f(`
      <div class="product">
        <div class="pr-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 企业需要的人 · 方向 C · AI 产品开发 · 25 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">一个小团队，用 AI 做出<em>能上线的产品</em></h1>
        </div>
        <div class="pr-works">
          <div class="pw pw-agent" data-a style="--d:.35s">
            <div class="pw-top"><span class="pw-tag">作品 1 · 智能体与工具</span><strong class="pa-title">元器件选型与替代料助手</strong><button class="btn ghost wb-copy" hidden>复制密码</button><a class="btn pw-open" href="${v("demo.html")}" target="_blank" rel="noopener">打开演示 ↗</a></div>
            <div class="pa-stage">
            <div class="pa-screen pa-pane on" data-p="0">
              <div class="pa-side"><b>选型助手</b><span class="on">询盘解析</span><span>型号比对</span><span>回复草稿</span><span>转工程师</span></div>
              <div class="pa-chat">${e}<div class="pa-note">提取参数 → 比对型号库 → 工程师确认后发送 · 示例数据，非真实厂商型号</div></div>
            </div>
            <div class="wb-pane pa-pane" data-p="1" role="button" tabindex="0" aria-label="新窗口打开工作台">${[1,2,3].map(r=>`<img class="wb-f${r===1?" on":""}" src="${v(`img/wb${r}.webp`)}" alt="我自己用的 AI 工作台截图 ${r}" loading="lazy" width="1600" height="900">`).join("")}<span class="wb-dots">${[1,2,3].map(r=>`<i${r===1?' class="on"':""}></i>`).join("")}</span></div>
            <div class="gh-pane pa-pane" data-p="2" role="button" tabindex="0" aria-label="放大查看智能上色截图"><img class="gh-f on" src="${v("img/gh1.webp")}" alt="智能上色 Demo：白色底漆状态" loading="lazy" width="1440" height="900"><img class="gh-f" src="${v("img/gh2.webp")}" alt="智能上色 Demo：AI 上色后 Cyberpunk Neon" loading="lazy" width="1440" height="900"><span class="gh-cap">底漆 → AI 上色</span></div>
            </div>
            <div class="pg-tabs pa-tabs">
              <button class="pg-tab on" data-pa="0"><b>1</b>选型助手 · 智能体</button>
              <button class="pg-tab" data-pa="1"><b>2</b>我自己用的工作台</button>
              <button class="pg-tab" data-pa="2"><b>3</b>前端设计 · 智能上色</button>
            </div>
          </div>
          <div class="pw pw-game" data-a style="--d:.5s">
            <div class="pw-top"><span class="pw-tag">作品 2 · 游戏</span><strong>AI 游戏开发 · 三个作品</strong></div>
            <div class="pg-screen" role="button" tabindex="0" aria-label="全屏播放当前作品">
              ${X.map((r,h)=>`<div class="pg-pane${h===0?" on":""}" data-p="${h}">${r.live?`<video data-auto src="${v(r.src)}" poster="${v(r.poster)}" muted loop playsinline preload="none" width="1280" height="720"></video>`:`<img src="${v(r.poster)}" alt="${n(r.title)}" loading="lazy" width="1280" height="720">`}<i class="pg-play">▶</i></div>`).join("")}
            </div>
            <div class="pg-tabs">
              ${X.map((r,h)=>`<button class="pg-tab${h===0?" on":""}" data-t="${h}"><b>${h+1}</b>${n(r.tab)}</button>`).join("")}
              <button class="btn pg-full">▶ 全屏（有声）</button>
            </div>
          </div>
        </div>
        <div class="pr-do">
          <div class="pd-title" data-a style="--d:1.3s">企业需要这种人做什么</div>
          <div class="pd-list">${i}</div>
        </div>
        <div class="pr-where" data-a style="--d:1.8s"><em>去哪工作</em>${s}</div>
      </div>`),o=u(a,".pw-open"),m=u(a,".pa-title"),l=u(a,".wb-pane"),d=()=>{window.open(fs,"_blank","noopener")};l.addEventListener("click",d),u(a,".gh-pane").addEventListener("click",()=>{const r=a.querySelector(".gh-f.on");r&&t.openMedia({kind:"image",src:r.src,title:"手办漆品牌 · AI 智能上色（液态玻璃 UI，桌面与手机两端适配）"})});const c=u(a,".wb-copy");c.addEventListener("click",()=>{yt(a.querySelector('.pa-tabs .pg-tab.on[data-pa="2"]')?ut():ht()).then(r=>{c.textContent=r?"已复制 ✓":"复制失败",window.setTimeout(()=>{c.textContent="复制密码"},1800)})}),x(a,".pa-tabs .pg-tab").forEach(r=>r.addEventListener("click",()=>{const h=Number(r.dataset.pa);x(a,".pa-tabs .pg-tab").forEach(w=>w.classList.toggle("on",w===r)),x(a,".pa-pane").forEach(w=>w.classList.toggle("on",Number(w.dataset.p)===h)),c.hidden=h===0,h===1?(m.textContent="我自己用的 AI 工作台",o.href=fs,o.textContent="新窗口打开 ↗"):h===2?(m.textContent="手办漆品牌 · AI 智能上色",o.href=$t,o.textContent="打开演示 ↗"):(m.textContent="元器件选型与替代料助手",o.href=v("demo.html"),o.textContent="打开演示 ↗")}));let p=0;const y=()=>{const r=X[p];r&&t.openMedia({kind:"video",src:v(r.src),poster:v(r.poster),title:r.title})};return x(a,".pw-game .pg-tab").forEach(r=>r.addEventListener("click",()=>{p=Number(r.dataset.t),x(a,".pw-game .pg-tab").forEach(h=>h.classList.toggle("on",h===r)),x(a,".pg-pane").forEach(h=>h.classList.toggle("on",Number(h.dataset.p)===p))})),u(a,".pg-full").addEventListener("click",y),u(a,".pg-screen").addEventListener("click",y),a},enter(t){const e=x(t,".wb-f"),i=x(t,".wb-dots i"),s=x(t,".gh-f");let a=0;Z.every(2600,()=>{s[a]?.classList.remove("on"),a=(a+1)%s.length,s[a]?.classList.add("on")});let o=0;Z.every(3500,()=>{e[o]?.classList.remove("on"),i[o]?.classList.remove("on"),o=(o+1)%e.length,e[o]?.classList.add("on"),i[o]?.classList.add("on")})},leave(){Z.clear()}},wt=ts("D"),As=["产品手册","客服记录","合同","报价单","会议纪要","销售表格","制度文件","员工 FAQ"],Is=["7×24 客服回复","自动周报","营销图文","知识库问答","培训讲解视频","数据看板"],xt=[["一个算得出来的业务结果","例：替代料询问，响应从几小时到几分钟"],["一套员工自己能维护的新工作方式","包括人审关口和 SOP，不依赖外部顾问"]],ws=new D,kt={id:"dirE",title:"FDE · 企业 AI 实施顾问",minutes:5,scene:"E",recSeconds:10,notes:`金句：FAE 帮你把芯片用进产品，FDE 帮你把 AI 用进业务（台系电子厂人人熟悉 FAE）。
FDE = 前线部署工程师：懂业务、能动手、推落地；对业务指标负责，不只对系统上线负责。
底部两样交付：一个算得出来的业务结果 + 一套员工自己能维护的新工作方式——顾问走了，效果还在。
左下小屏是第 2 页那支「FDE 企业 AI 驻场服务」视频（静音循环），点开全屏带声音。
中间的「文档球」：左边企业的零散资料（青色）被吸进去，右边吐出成品（金色）。
数据：零售企业最想先用 AI 做营销内容、知识库、智能客服。
提醒：要讲清风险——尾款难收、不要变成「AI 总裁班」式空讲。`,build(t){const e=xt.map((s,a)=>`<div class="edel" data-a style="--d:${(.9+a*.18).toFixed(2)}s"><b>${a+1}</b><strong>${n(s[0]??"")}</strong><span>${n(s[1]??"")}</span></div>`).join(""),i=f(`
      <div class="dir split">
        ${es(wt,{eyebrow:"PART 2 · 给企业 · 方向 D · FDE · 5 分钟",tagLabel:"方向 D · FDE",name:"企业 AI 实施顾问",lines:["FAE + 项目经理 + 产品经理，三合一。","对业务指标负责，不只对系统上线负责。"],jobs:"AI 实施顾问（FDE） · AI 训练师 · 内部 AI 负责人"})}
        <div class="dir-vis">
          <p class="fae-line" data-a style="--d:.25s"><em>FAE</em> 帮你把芯片用进产品，<em>FDE</em> 帮你把 AI 用进业务。</p>
          <div class="orb" data-a style="--d:.3s">
            <img src="${v("img/e_office.webp")}" alt="" width="1920" height="1071">
            <canvas width="1560" height="840"></canvas>
            <span class="orb-l">企业的零散资料</span><span class="orb-r">交付的成品</span>
          </div>
          <div class="edeliv">${e}<p class="edel-k" data-a style="--d:1.3s">真正有效的 FDE 留下这两样：顾问走了，效果还在。</p></div>
          <p class="efact" data-a style="--d:1.5s">${n(rs.text)}${C(rs.src)}</p>
        </div>
        <button class="a-screen e-screen" data-a style="--d:1.2s" aria-label="全屏播放 FDE 企业 AI 驻场服务介绍"><video data-auto src="${v("media/fde.mp4")}" poster="${v("media/fde.jpg")}" muted loop playsinline preload="none"></video><span>FDE 企业 AI 驻场服务 · 点开全屏（有声）</span></button>
      </div>`);return i.querySelector(".e-screen")?.addEventListener("click",()=>t.openMedia({kind:"video",src:v("media/fde.mp4"),poster:v("media/fde.jpg"),title:"FDE 企业 AI 驻场服务介绍"})),i},enter(t,e){const i=u(t,".orb canvas"),s=i.getContext("2d");if(!s)return;const a=1040,o=560,m=i.width/a,l=a*.5,d=o*.5,c=[];let p=0,y=0,r=0,h=0;const w=performance.now(),g=S=>`600 ${S}px "NotoSC","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif`,I=(S,k,W,E,T,$)=>{s.save(),s.globalAlpha=E,s.translate(S,k),s.scale(T,T),s.font=g(20);const b=s.measureText(W).width+34;s.fillStyle=$?"rgba(40,30,6,0.85)":"rgba(8,24,52,0.85)",s.strokeStyle=$?"#FFC72C":"#6EC8FF",s.lineWidth=1.5,s.beginPath(),s.roundRect(-b/2,-19,b,38,10),s.fill(),s.stroke(),s.fillStyle=$?"#FFE08A":"#CFEBFF",s.textAlign="center",s.textBaseline="middle",s.fillText(W,0,1),s.restore()};ws.loop(S=>{const k=(S-w)/1e3;s.setTransform(m,0,0,m,0,0),s.clearRect(0,0,a,o),k-p>(e.rec?.38:.55)&&(p=k,c.push({born:k,label:As[r++%As.length]??"",y0:40+Math.random()*(o-80),lane:0,kind:"in"})),k>1.4&&k-y>(e.rec?.75:1.05)&&(y=k,c.push({born:k,label:Is[h++%Is.length]??"",y0:0,lane:h%5,kind:"out"})),s.globalCompositeOperation="lighter";for(const $ of c){const b=(k-$.born)/2.6;if($.kind==="in"){const A=(1-b)*1.6,R=30+(l-30)*b+Math.cos(b*6+$.y0)*40*(1-b)*A,j=$.y0+(d-$.y0)*b*b+Math.sin(b*6+$.y0)*30*(1-b);s.strokeStyle=`rgba(110,200,255,${(.25*(1-b)).toFixed(3)})`,s.lineWidth=2,s.beginPath(),s.moveTo(R,j),s.quadraticCurveTo((R+l)/2,(j+d)/2-30,l,d),s.stroke()}}const E=96*(1+Math.sin(k*2.4)*.04),T=s.createRadialGradient(l,d,8,l,d,E*2.3);T.addColorStop(0,"rgba(255,240,200,0.9)"),T.addColorStop(.25,"rgba(110,200,255,0.55)"),T.addColorStop(1,"rgba(110,200,255,0)"),s.fillStyle=T,s.beginPath(),s.arc(l,d,E*2.3,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(180,230,255,0.55)",s.lineWidth=1.2;for(let $=0;$<6;$++){const b=Math.abs(Math.cos(k*.8+$*.52))*E;s.beginPath(),s.ellipse(l,d,b,E,0,0,Math.PI*2),s.stroke()}for(let $=1;$<5;$++){const b=-E+2*E*$/5,A=Math.sqrt(E*E-b*b);s.beginPath(),s.ellipse(l,d+b,A,A*.18,0,0,Math.PI*2),s.stroke()}s.globalCompositeOperation="source-over";for(let $=c.length-1;$>=0;$--){const b=c[$],A=(k-b.born)/2.6;if(A>=1){c.splice($,1);continue}if(b.kind==="in"){const R=30+(l-30)*A+Math.cos(A*6+b.y0)*40*(1-A)*(1-A)*1.6,j=b.y0+(d-b.y0)*A*A+Math.sin(A*6+b.y0)*30*(1-A);I(R+40,j,b.label,Math.min(1,A*5)*(1-Math.pow(A,5)),1.15-A*.6,!1)}else{const R=70+b.lane*((o-140)/4),j=1-Math.pow(1-A,2),Es=l+(a-130-l)*j,Cs=d+(R-d)*j;I(Es,Cs,b.label,Math.min(1,A*4)*(A>.85?(1-A)/.15:1),.5+j*.5,!0)}}})},leave(){ws.clear()}},Et=[["全国 3,000+ 门店，年销售百亿元级","绫致 LinkedIn 2026-01-13"],["小程序 + 导购专属码，会员标签 300→600+","腾讯大会分享 2025-09-17"],["美团闪购 1,400+ 店","2025-06 公开报道"]],Ct=[{k:"断码补货",prob:"店多码多，补货调拨靠经验，断码常常事后才发现",fix:"分店分码预测，自动出调拨单，区域确认后执行",est:"断码损失降 10–20%",when:"2–3 个月见效"},{k:"订货压货",prob:"首单深度凭经验定，翻单慢，季末压货",fix:"按历史售罄给首单深度和翻单建议，买手拍板",est:"售罄率 +2–5 个点",when:"1–2 季见效"},{k:"导购内容",prob:"会员标签已有 600+，导购内容还靠手工",fix:"按标签生成搭配图和话术，导购挑过再发",est:"制作时间降 60–80%",when:"1 个月见效"}],St=[["断码","缺料 / 替代料"],["订货压货","呆滞备料"],["导购话术","FAE 选型"],["电商内容","规格书 / 多语询报价"]],Ft={id:"fdeCase",title:"模拟演示：用 AI 分析 Bestseller",minutes:5,scene:"pack",recSeconds:12,notes:`模拟演示：假设我们现在借助 AI 分析 Bestseller 绫致中国。只用公开资料，不用任何内部数据；不是该公司委托项目。
上排：AI 读公开资料后的判断——不缺数字化（记录），缺数智化（决策）；库存与人效是主战场。
三张卡：AI 找出的问题 → 方案 → 预估效果。效果是按行业经验的模拟估计，念时说「估计」。
底部翻译成电子话。`,build(){const t=Et.map(([s,a])=>`<li>${n(s)}${C(a)}</li>`).join(""),e=Ct.map((s,a)=>`
      <div class="fc-card" data-a style="--d:${(.8+a*.2).toFixed(2)}s">
        <strong>${n(s.k)}</strong>
        <p><em>问题</em>${n(s.prob)}</p>
        <p class="go"><em>方案</em>${n(s.fix)}</p>
        <div class="fc-est"><b>${n(s.est)}</b><span>${n(s.when)} · 估计</span></div>
      </div>`).join(""),i=St.map(([s,a])=>`<span><b>${n(s)}</b><i>→</i>${n(a)}</span>`).join("");return f(`
      <div class="fcase">
        <div class="fc-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 2 · 给企业 · FDE 模拟演示 · 5 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">用 AI 分析 <em>Bestseller 绫致中国</em></h1>
          <p class="lead" data-a style="--d:.25s">只用公开资料：AI 怎么找出问题、给出方案、估算效果</p>
        </div>
        <div class="fc-dd" data-a style="--d:.4s">
          <div><small>AI 读到的公开资料</small><ul class="fc-facts">${t}</ul></div>
          <i>→</i>
          <div class="on"><small>AI 的判断</small><b>不缺数字化，缺的是数智化</b><span>从「记录」到「决策」：库存与人效是主战场</span></div>
        </div>
        <div class="fc-grid">${e}</div>
        <div class="fc-map" data-a style="--d:1.5s"><em>翻译成电子话</em>${i}</div>
        <p class="fc-note" data-a style="--d:1.6s">模拟演示：基于公开报道和行业经验估计，未经企业数据验证，非该公司委托项目。</p>
      </div>`)}},jt=[["销售与客户",["多语询报价自动回复","客户邮件分类与跟进"]],["研发与工程",["按规格书回答选型","技术文档与认证资料"]],["采购与供应链",["缺料预警与替代料","呆滞备料分析"]],["生产与品质",["排产建议、视觉质检","老师傅经验沉淀"]],["财务与管理",["对账、发票核对","经营报表与解读"]],["人事与行政",["制度问答","新人培训与考核"]]],Pt=["员工入口与人审","流程自动化","企业知识库","接 ERP 等系统","规矩与技能","大模型 · 敏感数据本地","机器人自动化","预测与视觉"],Tt=[["诊断","找出 1–2 个痛点，先量基线"],["单点试点","一个部门、一个场景，按指标验收"],["复制","同一平台扩到更多部门"],["平台化","内部接手人自己维护、自己加场景"]],Lt={id:"fdeMap",title:"企业 AI 赋能全景",minutes:2,scene:"pack",recSeconds:10,notes:"企业 AI 赋能全景，从上往下读四层：老板定方向 → 各部门找「带判断的重复工作」→ 全公司共用一个 AI 平台 → 接上已有系统和老师傅经验。右边是推进路径：先赢一仗，再铺开。",build(){const t=jt.map(([s,a],o)=>`<div class="am-dept" data-a style="--d:${(.5+o*.08).toFixed(2)}s"><b>${n(s)}</b>${a.map(m=>`<span>${n(m)}</span>`).join("")}</div>`).join(""),e=Pt.map(s=>`<span>${n(s)}</span>`).join(""),i=Tt.map(([s,a],o)=>`<li data-a style="--d:${(1.3+o*.12).toFixed(2)}s"><i>${o+1}</i><div><b>${n(s)}</b><span>${n(a)}</span></div></li>`).join("");return f(`
      <div class="amap">
        <div class="am-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 2 · 给企业 · 企业 AI 赋能全景 · 2 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">企业 AI 赋能，<em>四层一起搭</em></h1>
          <p class="lead" data-a style="--d:.25s">老板定方向 → 各部门找「带判断的重复工作」→ 共用一个 AI 平台 → 接上已有系统和老师傅经验</p>
        </div>
        <div class="am-main">
          <div class="am-l am-top" data-a style="--d:.35s"><em>①</em><b>战略与组织：一把手亲自要</b><span>定 1–2 个能算钱的目标（少缺料、快报价、少返工），指定内部接手人，按业务指标验收，不按「系统上线」验收</span></div>
          <div class="am-l"><em>②</em><b>业务场景：每个部门找「高频 + 要判断 + 能算钱」的活</b><div class="am-depts">${t}</div></div>
          <div class="am-l" data-a style="--d:1s"><em>③</em><b>AI 能力平台：全公司共用一套，不每个部门各买一个</b><div class="am-caps">${e}</div></div>
          <div class="am-l am-base" data-a style="--d:1.15s"><em>④</em><b>数据与系统底座</b><span>ERP、MES、仓储、CRM、Excel 与共享盘、邮件、图纸规格书；还有最值钱却没数字化的：<strong>老师傅脑子里的经验</strong></span></div>
        </div>
        <div class="am-side" data-a style="--d:1.2s">
          <small>推进路径</small><b class="am-st">先赢一仗，再铺开</b>
          <ol>${i}</ol>
          <p>数据脱敏与权限、评测、成本核算，<br>贯穿全程</p>
        </div>
      </div>`)}},Mt={id:"paths",title:"企业到底在招什么人",minutes:7,scene:"paths",recSeconds:12,notes:`三条光轨从「你」分叉：找工作 / 接单 / 一人公司。每条讲：适合谁、数据、现实提醒。
对企业讲：三种用人方式——招人、外包项目、送员工来学——各自适合什么阶段。
要点：企业看作品，不只看证书；需要的人可由训练营定向培养。
台青相关：深圳 2026 年面向台青的实习 / 就业岗位，和「同等适用港澳青年政策」。`,build(t){const e=t.portrait,i=e?90:150,s=e?470:623,a=e?[700,1080,1460]:[387,623,859],o=e?90:520,m=a.map((d,c)=>e?`<path class="track" style="--d:${(.4+c*.25).toFixed(2)}s" d="M${i},${s} C${i},${(s+d)/2} ${i-30},${d-60} ${o},${d-150}"/>`:`<path class="track" style="--d:${(.4+c*.25).toFixed(2)}s" d="M${i},${s} C${i+200},${s} ${o-220},${d} ${o},${d}"/>`).join(""),l=at.map((d,c)=>`
      <div class="pcard" data-a style="--d:${(.9+c*.25).toFixed(2)}s">
        <div class="pc-name"><b>${String(c+1).padStart(2,"0")}</b>${n(d.name)}<small>适合：${n(d.who)}</small></div>
        <div class="pc-facts">${d.facts.map(p=>`<p>${n(p.text)}${C(p.src)}</p>`).join("")}</div>
        <div class="pc-warn"><em>现实提醒</em><p>${n(d.warn.text)}${C(d.warn.src)}</p></div>
      </div>`).join("");return f(`
      <div class="paths">
        <div class="paths-head">
          <div>
            <div class="eyebrow" data-a style="--d:.05s">PART 7 · 给想转行的人 · 企业在招什么人 · 7 分钟</div>
            <h1 class="h1 sm" data-a style="--d:.15s">企业到底在<em>招什么人</em>？</h1>
            <p class="lead" data-a style="--d:.3s">对个人是三条出路，对企业是三种用人方式：招人 · 外包项目 · 送员工来学。</p>
          </div>
          
        </div>
        <svg class="tracks" viewBox="0 0 ${e?1080:1920} ${e?1920:1080}" width="${e?1080:1920}" height="${e?1920:1080}">
          <defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#6EC8FF"/><stop offset="1" stop-color="#FFC72C"/></linearGradient></defs>
          ${m}
          <circle class="you-dot" cx="${i}" cy="${s}" r="16"/>
        </svg>
        <div class="you" style="left:${i}px;top:${s}px">你</div>
        <div class="pcards">${l}</div>
        <div class="paths-foot" data-a style="--d:1.8s">企业看<em>作品</em>，不只看证书 · 企业需要的人，可由训练营<em>定向培养</em> · 本页数字均来自公开报告，口径见来源</div>
      </div>`)}};let J=null;function Dt(){const t=new URL(v("need.html"),location.href),e=new URLSearchParams(location.search).get("session");return e&&t.searchParams.set("session",e),t.href}const Rt={id:"need",title:"企业需求登记",minutes:5,scene:"need",recSeconds:10,notes:`请在场的企业主扫码登记：公司、行业、最想先用 AI 解决的一件事、是否愿意接受免费诊断、需要哪类人才。约 1 分钟。
联系方式只有我们后台能看到，不会公开。
免费诊断名额本场限 3 家，按登记先后和场景匹配度联系。
右边数字实时显示已登记企业数（不显示公司名）。`,build(){return f(`
      <div class="need split">
        <div>
          <div class="eyebrow" data-a style="--d:.05s">PART 6 · 给企业 · 企业需求登记 · 5 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">你的企业，<br>先从<em>哪一件事</em>开始？</h1>
          <p class="lead" data-a style="--d:.3s">扫码 1 分钟，登记最想先用 AI 解决的事和需要的人才。</p>
          <ul class="need-list" data-a style="--d:.45s"><li>本场限 <em>3 家</em> 免费 AI 场景诊断</li><li>需要的人才，可由训练营定向培养</li><li>联系方式仅后台可见，不公开</li></ul>
        </div>
        <div class="need-right">
          <div class="qr-card big" data-a style="--d:.4s">
            <canvas class="qr" width="420" height="420"></canvas>
            <div><strong>企业需求登记</strong><span>手机扫码 · 约 1 分钟</span><code class="need-url"></code></div>
          </div>
          <div class="need-count" data-a style="--d:.7s">已登记企业 <b>0</b> 家</div>
        </div>
      </div>`)},enter(t){const e=Dt();u(t,".need-url").textContent=e.replace(/^https?:\/\//,"");const i=u(t,".qr");i.dataset.done||N(()=>import("./browser-CqDbEFy1.js").then(a=>a.b),[]).then(a=>a.toCanvas(i,e,{width:420,margin:1,color:{dark:"#060C1C",light:"#ffffff"}})).then(()=>{i.dataset.done="1"}).catch(()=>{});const s=u(t,".need-count b");J=Ts(a=>{s.textContent=String(a)})},leave(){J?.(),J=null}},_t={id:"core",title:"AI 时代的核心竞争力",minutes:6,scene:"core",recSeconds:12,notes:`三条路不管走哪条，靠的都是这六项。每项一句话 + 一个今天屏上出现过的例子（选型助手的「工程师已核对」= 判断与负责）。
最后停在金句上，念一遍再翻页。
依据一行：麦肯锡 MGI 2026-09 报告，美国招聘数据，口径说清楚。`,build(){const t=it.map((e,i)=>`
      <div class="core-card" data-a style="--d:${(.3+i*.14).toFixed(2)}s">
        <b>${i+1}</b>
        <div><strong>${n(e.k)}</strong><p>${n(e.v)}</p></div>
      </div>`).join("");return f(`
      <div class="core">
        <div class="core-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 7 · 给想转行的人 · 核心竞争力 · 6 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">AI 时代的<em>核心竞争力</em></h1>
        </div>
        <div class="core-grid">${t}</div>
        <div class="core-quote" data-a style="--d:1.4s"><p>${n(ps[0])}<br><em>${n(ps[1])}</em></p></div>
        <p class="core-src" data-a style="--d:1.8s">依据：${n(vs.text)}${C(vs.src)}</p>
      </div>`)}};let ss=null;function Ot(){const t=new URL(v("vote.html"),location.href),e=new URLSearchParams(location.search);for(const i of["session","vote"]){const s=e.get(i);s&&t.searchParams.set(i,s)}return t.href}const Nt={id:"vote",title:"哪个方向适合我",minutes:8,scene:"vote",recSeconds:10,notes:`请大家扫码：手机上 4 道题自测，然后投一票。
右边四颗星球（A AIGC 视觉 · B AI 视频与数字人 · C AI 产品开发 · D FDE）随票数实时变亮、变大；票数越多越亮。
边等投票边念 4 道题，让大家对号入座。
投票结果决定第一批正式课教什么。`,build(){const t=ks.map(i=>`
      <div class="planet-cell" data-id="${i.id}" style="--c:${i.color}">
        <div class="planet"><i></i></div>
        <div class="pl-count">0</div>
        <div class="pl-name"><b>${i.id}</b>${n(i.short)}</div>
      </div>`).join(""),e=Ps.map((i,s)=>`<li data-a style="--d:${(.5+s*.12).toFixed(2)}s"><b>${s+1}</b>${n(i.q)}</li>`).join("");return f(`
      <div class="vote">
        <div class="vote-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 8 · 方向投票 · 8 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">哪个方向<em>适合我</em>？</h1>
          <div class="qr-card" data-a style="--d:.3s">
            <canvas class="qr" width="360" height="360"></canvas>
            <div><strong>手机扫码</strong><span>4 道题自测 + 投一票</span><code class="vote-url"></code></div>
          </div>
          <ol class="quiz">${e}</ol>
        </div>
        <div class="vote-right">
          <div class="vote-total" data-a style="--d:.4s">已投 <b>0</b> 票 · 结果决定第一批正式课</div>
          <div class="planets" data-a style="--d:.5s">${t}</div>
        </div>
      </div>`)},enter(t,e){const i=Ot();u(t,".vote-url").textContent=i.replace(/^https?:\/\//,"");const s=u(t,".qr");s.dataset.done||N(()=>import("./browser-CqDbEFy1.js").then(l=>l.b),[]).then(l=>l.toCanvas(s,i,{width:360,margin:1,color:{dark:"#060C1C",light:"#ffffff"}})).then(()=>{s.dataset.done="1"}).catch(()=>{});const a=x(t,".planet-cell"),o=u(t,".vote-total b"),m=l=>{const d=Object.values(l).reduce((p,y)=>p+y,0),c=Math.max(1,...Object.values(l));o.textContent=String(d),a.forEach(p=>{const y=p.dataset.id,r=l[y]??0,h=r/c;p.style.setProperty("--k",h.toFixed(3)),u(p,".pl-count").textContent=String(r),p.classList.toggle("lead",d>0&&r===c)})};ss=e.onVotes(m)},leave(){ss?.(),ss=null}},qt={id:"route",title:"第一步怎么走",minutes:10,scene:"route",recSeconds:12,notes:`四颗星连成一条航线：每个方向给一个「明天就能开始」的第一步。
最后定格海报：一句话收尾「我们帮企业把 AI 用进业务，再把能接手的人培养出来」；宣布彩蛋：参会即免费领取 AI 自动剪辑课。
答疑。`,build(){const t=[[250,330],[700,230],[1150,330],[1600,230]],e=ks.map((s,a)=>{const o=t[a]??[0,0];return`<div class="rstar" style="left:${o[0]}px;top:${o[1]}px;--c:${s.color};--d:${(.5+a*.35).toFixed(2)}s">
        <i></i><div class="rs-card"><b>${s.id} · ${n(s.short)}</b><p>${n(s.firstStep)}</p></div></div>`}).join(""),i=t.map(s=>s.join(",")).join(" ");return f(`
      <div class="route">
        <div class="route-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 9 · 第一步 · 10 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">第一步<em>怎么走</em>？</h1>
        </div>
        <div class="route-map">
          <svg viewBox="0 0 1840 520" width="1840" height="520"><polyline class="rline" points="${i}"/></svg>
          ${e}
        </div>
        <div class="poster" data-a style="--d:2.4s">
          <img class="poster-logo" src="${v("img/logo.png")}" alt="起士妙动 CHEESE MOVE" width="150" height="136">
          <div class="poster-text">
            <h2>${xs.replace("AI","<em>AI</em>")}</h2>
            <p class="poster-sub">我们帮企业把 AI <em>用进业务</em>，再把能接手的人<em>培养出来</em>。</p>
            <p>2026 年 12 月 19 日（周六）14:00–18:00 · 南山 深圳灣科技生態園 12座B棟3樓</p>
          </div>
          <div class="egg"><span class="egg-tag">彩蛋</span><small>参会即免费领取</small><strong>AI 自动剪辑课</strong></div>
        </div>
      </div>`)}};function Bt(){return new URL(v("openfilm.html"),location.href).href}const Ut={id:"egg",title:"彩蛋 · AI 剪的片子",minutes:4,scene:"route",recSeconds:12,notes:`彩蛋：这支 1 分钟的片子，选片、卡点、字幕、调色、配乐都是 AI 做的。
点画面全屏有声播放。
下面扫码：手机打开 OpenFilm 安装和使用教程。在豆包（工作任务·本地电脑）、腾讯 WorkBuddy 或 DeepSeek 的 DSH 里说一句「帮我安装 OpenFilm 这个 Skill」就能装好。
OpenFilm 开源免费（MIT）；电脑需要 Node 22.2+ 和 ffmpeg，AI 助手会帮你装。`,build(){return f(`
      <div class="egg-page">
        <div class="egg-head">
          <div class="eyebrow" data-a style="--d:.05s">彩蛋 · 参会即免费领取</div>
          <h1 class="h1 sm" data-a style="--d:.15s">这支片子，是 <em>AI 剪的</em></h1>
        </div>
        <button class="egg-screen" data-a style="--d:.3s" aria-label="全屏播放 AI 剪辑演示（有声）"><video data-auto src="${v("media/egg.mp4")}" poster="${v("media/egg.jpg")}" muted loop playsinline preload="none"></video><span>▶ 点开全屏（有声）</span></button>
        <div class="egg-strip" data-a style="--d:.5s">
          <div class="es-title"><b>OpenFilm</b><small>开源 AI 视频工具 · 免费</small></div>
          <ol class="es-steps">
            <li><i>1</i><div><b>打开国产 AI 助手</b><span>豆包工作任务 · WorkBuddy · DSH</span></div></li>
            <li><i>2</i><div><b>说一句就装好</b><span>「帮我安装 OpenFilm 这个 Skill」</span></div></li>
            <li><i>3</i><div><b>再说一句就开剪</b><span>「把这些素材剪成 1 分钟短片」</span></div></li>
          </ol>
          <div class="es-qr"><canvas class="qr" width="200" height="200"></canvas><div><strong>扫码领取</strong><span>手机看安装教程</span></div></div>
        </div>
      </div>`)},enter(t,e){const i=u(t,".qr");i.dataset.done||N(()=>import("./browser-CqDbEFy1.js").then(a=>a.b),[]).then(a=>a.toCanvas(i,Bt(),{width:200,margin:1,color:{dark:"#060C1C",light:"#ffffff"}})).then(()=>{i.dataset.done="1"}).catch(()=>{});const s=u(t,".egg-screen");s.dataset.bound||(s.dataset.bound="1",s.addEventListener("click",()=>e.openMedia({kind:"video",src:v("media/egg.mp4"),poster:v("media/egg.jpg"),title:"AI 剪辑演示"})))}},Gt=[["s00",Ms],["s00b",Rs],["s01b",Gs],["s01s",Ks],["s01",Ws],["s07",kt],["s07m",Lt],["s07b",Ft],["s01c",Ys],["s01e",et],["s02",lt],["s03",ot],["s04",rt],["s04b",vt],["s05cd",It],["s01d",tt],["s08b",Rt],["s08",Mt],["s08c",_t],["s09",Nt],["s10",qt],["s11",Ut]],Zt=Gt.map(([t,e])=>(e.key=t,e));export{Zt as S,Qt as o};
