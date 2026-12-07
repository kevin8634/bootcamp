import{f as $,e as n,a as p,T,$ as C,d as u,c as bs}from"./util-BEnUst-d.js";import{C as gs,_ as hs}from"./brand-sDV137zi.js";import{d as z,a as $s,Q as fs}from"./directions-DZeF9G9g.js";import{c as As}from"./needs-HKFu94_H.js";const xs="bootcamp-deck-v1";function vt(t){if(typeof BroadcastChannel>"u")return null;const a=new BroadcastChannel(xs);return a.addEventListener("message",e=>{const s=e.data;s&&(s.type==="state"||s.type==="cmd")&&t(s)}),a}const K=["开场 · 企业价值","人才缺口","方向 A · B","下午茶","C · AI 产品开发","D · FDE 企业落地 · 四件事","三条路 · 核心竞争力","投票","第一步"],Is={id:"intro",title:"片头",minutes:2,scene:"intro",recSeconds:8,notes:`7 秒片头自动播放：一句话「把 AI 用进业务」化成粒子，再炸开成星空。
片头结束后停在标题页，暖场、介绍讲师与今天的流程：开场（AI 能给企业带来什么 + 真实作品）→ 人才缺口 → 方向 A、B（合作讲师）→ 下午茶 → 方向 C · AI 产品开发 → 方向 D · FDE 企业落地（含企业可以先做的四件事）→ 三条路 → AI 时代的核心竞争力 → 投票 → 第一步。
按 → 进入第 1 屏。`,build(){return $(`
    <div class="intro">
      <div class="intro-fallback">把 AI 用进业务</div>
      <div class="intro-title">
        <div class="eyebrow">AI CAREER BOOTCAMP · 第一期公开课</div>
        <h1>${gs.replace("AI","<em>AI</em>")}</h1>
        <p class="intro-sub">把 AI 用进业务，<em>把人培养出来</em></p>
        <p class="intro-q">AI 现在能给企业带来什么？企业需要的人从哪来？今天用真实项目讲清楚。</p>
        <div class="intro-agenda">${K.map((t,a)=>`<span>${n(t)}</span>${a<K.length-1?"<i>→</i>":""}`).join("")}</div>
      </div>
      <div class="intro-brand"><img src="${p("img/logo.png")}" alt="起士妙动 CHEESE MOVE" width="120" height="109"><span>出品 · 起士妙动 CHEESE MOVE</span></div>
      <div class="intro-hint">按 → 开始</div>
    </div>`)}},F="中国百货商业协会 2026-08 [35]",ws=[{k:"营销内容生成",v:"73%",gain:"海报、主图、短视频批量出，按品牌规范统一风格",ours:"起士妙动宣传片 · MV · 双鼠 IP 短视频"},{k:"办公知识库 / 员工助手",v:"65%",gain:"制度、产品手册、FAQ 一问就答，新人上手更快",ours:"知识库问答助手，可做 1 个月试点"},{k:"智能客服 / 导购",v:"62%",gain:"7×24 回复常见问题，答不了再转人工",ours:"带权限与人工兜底的客服智能体"},{k:"数据问答 / 自动报表",v:"约 50%",gain:"周报、日报自动出，用说话的方式查数据",ours:"流程自动化智能体，对接表格与飞书 / 企微"}],ks=[{text:"85% 希望 AI 嵌入现有业务系统，而不是另起一套",src:F},{text:"62% 想要能自主调用工具的智能体",src:F},{text:"59% 偏好「先试用、达标再采购」",src:F},{text:"61% 要求 6 个月内见效",src:F}],Es=["没有数据基础的经营决策","不经人工确认就执行的高风险操作","需要专业资质判断的决策，仍要人来把关"],Fs=[{text:"85% 的零售企业缺少清晰、可量化的 AI 场景",src:F},{text:"62% 数据基础薄弱",src:F}],J=[{k:"场景诊断",v:"访谈与流程梳理，找出 1–3 个最痛、可量化的场景"},{k:"1 个月试点",v:"选一个场景做出能用的工具，用数据说话"},{k:"推广与制度",v:"扩到更多部门，定使用规范与数据权限"},{k:"培养接手的人",v:"高管工作坊、员工训练营、内部 AI 负责人"},{k:"运维陪跑",v:"按月维护、评测、升级，迭代新场景"}],Cs=[{id:"P1",k:"技术选型 / FAE 助手",v:"客户问替代型号、参数够不够，销售不用每次转工程师",demo:!0},{id:"P2",k:"文档与认证助手",v:"规格书、认证与审核材料、客户问卷（RoHS / REACH 等）自动整理与填写"},{id:"P3",k:"多语言询报价与客户沟通",v:"中 / 英 / 繁 / 越南语邮件、报价草稿、跟进"},{id:"P4",k:"AIGC 内容工厂",v:"电商主图、详情页、短视频、海外 listing"}],Ss=["数据留在境内","AI 起草、人来确认","先诊断再试点","看业务指标验收"];function Q(t,a={}){const e=t.chips.map((s,o)=>`<span class="chip" data-a style="--d:${(1.1+o*.12).toFixed(2)}s">${n(s)}</span>${o<t.chips.length-1?'<i class="arr" data-a style="--d:'+(1.15+o*.12).toFixed(2)+'s">→</i>':""}`).join("");return`
  <div class="dir-text">
    <div class="eyebrow" data-a style="--d:.05s">${n(a.eyebrow??`企业需要的人 · 方向 ${t.id}`)}</div>
    <div class="tag-row" data-a style="--d:.12s"><div class="tag">${n(a.tagLabel??`方向 ${t.id}`)}<b>｜</b>${n(a.name??t.name)}</div>${a.badge?`<span class="badge">${n(a.badge)}</span>`:""}</div>
    <h1 class="h1" data-a style="--d:.22s">${n(t.headPrefix)}<br>${n(t.headline[0])}<em>${n(t.headline[1])}</em></h1>
    <div class="lines" data-a style="--d:.45s">${(a.lines??t.lines).map(s=>`<p>${n(s)}</p>`).join("")}</div>
    <p class="jobs" data-a style="--d:.6s">能接的活：${n(a.jobs??t.jobs)}</p>
    <div class="chips">${e}</div>
  </div>`}function I(t){return`<span class="src">${n(t)}</span>`}const Ps={id:"value",title:"AI 现在能给企业带来什么",minutes:18,scene:"value",recSeconds:12,notes:`今天的主角是企业。先讲 AI 已经能用的四类场景（百分比是零售企业最想先做的比例），每类配一个我们做过的东西。
右边讲企业真实的期望：嵌入现有系统、先试用再买、6 个月内见效——所以我们不做大而全，先做小试点。
最后一句诚实话：哪些事 AI 现在还做不好，别为了 AI 而 AI。`,build(){const t=ws.map((s,o)=>`
      <div class="vcard" data-a style="--d:${(.35+o*.18).toFixed(2)}s">
        <div class="vc-top"><span class="vc-k">${n(s.k)}</span><b class="vc-v">${n(s.v)}</b></div>
        <p class="vc-gain">${n(s.gain)}</p>
        <p class="vc-ours"><em>我们能做</em>${n(s.ours)}</p>
      </div>`).join(""),a=ks.map((s,o)=>`<li data-a style="--d:${(1.2+o*.15).toFixed(2)}s">${n(s.text)}</li>`).join(""),e=Es.map(s=>`<span>${n(s)}</span>`).join("");return $(`
      <div class="value">
        <div class="value-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 1 · 开场 · 企业价值 · 18 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">AI 现在能给企业<em>带来什么</em>？</h1>
          <p class="lead" data-a style="--d:.25s">零售企业最想先用 AI 做的四件事 ${I(F)}</p>
        </div>
        <div class="vgrid">${t}</div>
        <div class="vside">
          <div class="vs-title" data-a style="--d:1.1s">企业要的不是「上 AI」，是<em>见效</em></div>
          <ul class="vs-list">${a}</ul>
          <div class="vs-no" data-a style="--d:1.9s"><small>现在还做不好的</small>${e}</div>
        </div>
      </div>`)}},U=[{title:"起士妙动宣传片",tag:"AI 视频",poster:"media/promo.jpg",media:{kind:"video",src:"media/promo.mp4",poster:"media/promo.jpg",title:"起士妙动宣传片（片段）"}},{title:"MV《One Light》",tag:"AI MV",poster:"img/mv1.webp",media:{kind:"video",src:"media/mv.mp4",poster:"media/mv.jpg",title:"MV《One Light》（片段）"}},{title:"《暗岩秘典》浏览器 3D 游戏",tag:"AI 游戏",poster:"img/game1.webp",media:{kind:"video",src:"media/game.mp4",poster:"media/game.jpg",title:"《暗岩秘典》实机画面"}},{title:"暗岩传说 · UE",tag:"AI 游戏",poster:"media/ue.jpg",media:{kind:"video",src:"media/ue.mp4",poster:"media/ue.jpg",title:"暗岩传说 · UE 画面",vertical:!0}},{title:"创世计划 · 七个学习世界",tag:"AI 网站",poster:"img/starhelm.webp",media:{kind:"iframe",src:"https://kevin8634.github.io/",fallback:"media/genesis.mp4",poster:"media/genesis.jpg",title:"创世计划 · kevin8634.github.io"}},{title:"AI 短视频 · 双鼠 IP",tag:"AI 视频",poster:"media/shortvideo.jpg",media:{kind:"video",src:"media/shortvideo.mp4",poster:"media/shortvideo.jpg",title:"AI 短视频创作（ComfyUI / LibTV 工作流）"}},{title:"《暗岩秘典》AI 游戏创作课",tag:"AI 教学",poster:"img/edu1.webp",media:{kind:"video",src:"media/course.mp4",poster:"media/course.jpg",title:"《暗岩秘典》AI 游戏创作课",vertical:!0}},{title:"企业 AI 赋能方案",tag:"企业落地",poster:"img/e_office.webp",goto:"dirE"}],js=t=>({...t,src:t.kind==="iframe"?t.src:p(t.src),poster:t.poster?p(t.poster):void 0,fallback:t.fallback?p(t.fallback):void 0}),X=new T;let B=0;const Ms={id:"wall",title:"我们用 AI 真做出来的",minutes:15,scene:"wall",recSeconds:10,notes:`先放起士妙动宣传片（点第一张卡，全屏带声音）。
然后逐张点开：MV、暗岩秘典、UE、创世计划（联网时现场打开，断网自动换录屏）。
要点：今天看到的每个画面，都是团队用 AI 真做出来的项目，不是素材网的图。
鼠标停在环上会暂停旋转。`,build(t){const a=U.length,e=U.map((o,l)=>`
      <button class="wcard" data-i="${l}" style="--i:${l};--n:${a}">
        <img src="${p(o.poster)}" alt="${n(o.title)}" loading="lazy" width="480" height="270">
        <span class="wtag">${n(o.tag)}</span>
        <span class="wtitle">${n(o.title)}</span>
        <span class="wplay">${o.goto!==void 0?"查看 →":"▶"}</span>
      </button>`).join(""),s=$(`
      <div class="wall">
        <div class="wall-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 1 · 开场 · 真实作品 · 15 分钟</div>
          <h1 class="h1" data-a style="--d:.15s">我们用 AI <em>真做出来的</em></h1>
          <p class="lead" data-a style="--d:.3s">下面每一个画面，都是我们团队用 AI 真做出来的项目。点开任意一张，全屏播放。</p>
        </div>
        <div class="ring-wrap"><div class="ring">${e}</div></div>
      </div>`);return C(s,".wcard").forEach(o=>o.addEventListener("click",()=>{const l=U[Number(o.dataset.i)];l&&(l.goto!==void 0?t.gotoId(l.goto):l.media&&t.openMedia(js(l.media)))})),s},enter(t,a){const e=t.querySelector(".ring"),s=C(t,".wcard");let o=!1;e.onmouseenter=()=>{o=!0},e.onmouseleave=()=>{o=!1};const l=a.portrait?300:700,v=s.length;let d=performance.now();B=-18,X.loop(i=>{const c=Math.min(.05,(i-d)/1e3);d=i,o||(B+=c*(a.rec?9:6)),s.forEach((r,b)=>{const f=(b/v*360+B)*Math.PI/180,S=Math.sin(f)*l,_=(Math.cos(f)-1)*(a.portrait?520:760),P=(Math.cos(f)+1)/2;r.style.transform=`translate(-50%,-50%) translate3d(${S.toFixed(1)}px,${((1-P)*-60).toFixed(1)}px,${_.toFixed(1)}px) rotateY(${(-Math.sin(f)*24).toFixed(1)}deg)`,r.style.zIndex=String(Math.round(P*100)),r.style.opacity=(.35+P*.65).toFixed(3),r.style.filter=`brightness(${(.45+P*.6).toFixed(3)})`})})},leave(){X.clear()}},Ts={id:"loop",title:"企业怎么落地：我们的闭环",minutes:6,scene:"loop",recSeconds:12,notes:`先讲为什么企业自己做不起来：缺清晰可量化的场景、数据基础薄弱，需要有人进场「翻译」需求（这就是 FDE，前线部署工程师）。
再讲闭环五步：诊断 → 1 个月试点 → 推广 → 培养接手的人 → 运维陪跑。重点是第 4 步：我们不只帮你做，还帮你培养以后能维护的人。
右下是正在进行的案例：首个 FDE 客户 12 月启动调研。客户名称未获同意前不要说。
一句话：我们帮企业把 AI 用进业务，再把能接手的人培养出来。`,build(){const t=J.length,a=268,e=360,s=360,o=J.map((v,d)=>{const i=(-90+d*360/t)*Math.PI/180,c=e+Math.cos(i)*a,r=s+Math.sin(i)*a;return`<div class="lnode${d===3?" gold":""}" data-a style="left:${c.toFixed(0)}px;top:${r.toFixed(0)}px;--d:${(.5+d*.3).toFixed(2)}s"><b>${d+1}</b><strong>${n(v.k)}</strong><span>${n(v.v)}</span></div>`}).join(""),l=Fs.map(v=>`<p>${n(v.text)}${I(v.src)}</p>`).join("");return $(`
      <div class="loop split">
        <div class="loop-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 方向 D · FDE · 落地闭环 · 6 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">企业怎么落地？<br><em>帮你做，也帮你培养人</em></h1>
          <div class="gap" data-a style="--d:.35s"><small>为什么企业自己做不起来</small>${l}<p class="gap-k">所以需要有人进场，把业务需求「翻译」成能用的 AI——这就是 FDE（前线部署工程师）。</p></div>
          <div class="case" data-a style="--d:2.2s">
            <div class="case-tag">进行中的案例</div>
            <strong>首个 FDE 企业客户 · 2026 年 12 月启动调研</strong>
            <p>按闭环五步推进：先诊断，再做 1 个月试点，用省下的时间和人力说话。结果择期公布。</p>
          </div>
        </div>
        <div class="loop-vis">
          <svg class="loop-ring" viewBox="0 0 720 720" width="720" height="720"><circle cx="360" cy="360" r="268"/></svg>
          <div class="loop-core" data-a style="--d:.3s"><small>起士妙动 × 训练营</small><strong>企业场景</strong><i>⇆</i><strong>人才供给</strong></div>
          ${o}
        </div>
      </div>`)}},Rs=[{k:"哪件事最花时间？",hint:"每天、每周重复做，最占人力的一件事"},{k:"能不能交给 AI？",hint:"有没有资料可学、规则清不清楚、出错谁把关"},{k:"先做哪一步？",hint:"1 个月试点，第一步先做什么"}],q="bootcamp-diag-v1",Ds={id:"diag",title:"现场诊断",minutes:5,scene:"diag",recSeconds:8,notes:`请一位企业主现场回答三问，主讲点栏位直接打字记录（Esc 退出输入，翻页键恢复）。
只问不评：记下原话，不当场报价、不承诺效果。
记录只存在这台电脑浏览器里；右下「清空」可擦掉。`,build(t){const a=Rs.map((e,s)=>`
      <div class="dg-col" data-a style="--d:${(.3+s*.18).toFixed(2)}s">
        <div class="dg-q"><b>${s+1}</b><strong>${n(e.k)}</strong></div>
        <p class="dg-hint">${n(e.hint)}</p>
        <textarea class="dg-in" data-i="${s}" placeholder="现场记录…" spellcheck="false" ${t.preview?'readonly tabindex="-1"':""}></textarea>
      </div>`).join("");return $(`
      <div class="diag">
        <div class="dg-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 方向 D · FDE · 现场诊断 · 5 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">现场诊断：<em>三个问题</em></h1>
          <p class="lead" data-a style="--d:.25s">FDE 进企业第一天问的，就是这三件事。</p>
        </div>
        <div class="dg-cols">${a}</div>
        <button class="dg-clear" type="button">清空记录</button>
      </div>`)},enter(t){const a=C(t,".dg-in");let e=[];try{e=JSON.parse(localStorage.getItem(q)??"[]")}catch{e=[]}a.forEach((s,o)=>{s.value=e[o]??"",s.oninput=()=>{try{localStorage.setItem(q,JSON.stringify(a.map(l=>l.value)))}catch{}},s.onkeydown=l=>{l.key==="Escape"&&(l.stopPropagation(),s.blur())}}),u(t,".dg-clear").onclick=()=>{a.forEach(s=>{s.value=""});try{localStorage.removeItem(q)}catch{}}},leave(t){t.querySelector(".dg-in:focus")?.blur()}},Ls={id:"packs",title:"企业可以先做的四件事",minutes:4,scene:"pack",recSeconds:10,notes:`四个标准化产品包，企业挑一件先做，按闭环「先诊断、再 1 个月试点」推进。
P1 就是刚才演示的选型助手，可点卡上「打开演示」。
不报价、不点名任何企业；交付原则念一遍：数据留在境内、AI 起草人来确认、先诊断再试点、看业务指标验收。`,build(){const t=Cs.map((e,s)=>`
      <div class="pk-card${e.demo?" on":""}" data-n="${String(s+1).padStart(2,"0")}" data-a style="--d:${(.35+s*.18).toFixed(2)}s">
        <div class="pk-top"><b>${n(e.id)}</b>${e.demo?`<a class="pk-demo" href="${p("demo.html")}" target="_blank" rel="noopener">刚才演示的就是这个 ↗</a>`:""}</div>
        <strong>${n(e.k)}</strong>
        <p>${n(e.v)}</p>
      </div>`).join(""),a=Ss.map(e=>`<span>${n(e)}</span>`).join("<i>·</i>");return $(`
      <div class="packs">
        <div class="pk-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 方向 D · FDE · 先做的四件事 · 4 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">企业可以<em>先做的四件事</em></h1>
          <p class="lead" data-a style="--d:.25s">四个标准化产品包：挑一件，先诊断，再做 1 个月试点。</p>
        </div>
        <div class="pk-grid">${t}</div>
        <div class="pk-rules" data-a style="--d:1.2s"><em>交付原则</em>${a}</div>
      </div>`)}},H={title:"重心从「造模型」转向「用模型」",src:"脉脉 2026.1–7 · 每经网 2026-09-16 [1]",rows:[{k:"行业落地 / FDE",v:"+1522.73%",note:"前线部署工程师岗位量同比增速，AI 技术类扩招第一",gold:!0},{k:"AI 应用开发",v:"60.97%",note:"占新发 AI 岗位比例；Agent 开发工程师最热招",gold:!0},{k:"技术底座（算力 / 模型）",v:"24.55%",note:"占新发 AI 岗位比例",gold:!1}]},Z={text:"北上深杭合计贡献近 74% 的 AI 行业岗位需求",src:"猎聘 2026-07 [7]"},O=[{name:"北京",lon:116.4,lat:39.9,core:!0,dx:18,dy:-14,facts:[{text:"新发岗位 AI 渗透率 30.17%，全国第一",src:"脉脉 2026 春招 [3]"},{text:"AI 核心产业规模预计 4,500 亿元（2025）",src:"北京市经信局 2026-01 [14]"}]},{name:"上海",lon:121.47,lat:31.23,core:!0,dx:18,dy:14,facts:[{text:"AI 新发职位占比 18.99%，全国首位",src:"猎聘 2026-07 [7]"},{text:"AI 求职投递占比 24.74%，求职意向超过北京",src:"猎聘 2026-07 [7]"}]},{name:"杭州",lon:120.15,lat:30.27,core:!0,dx:16,dy:26,facts:[{text:"新发岗位 AI 渗透率 28.54%，全国第二",src:"脉脉 2026 春招 [3]"},{text:"AI+OPC 创业政策 2026-12-22 起施行",src:"杭州市政府办公厅 2026-11 [24]"}]},{name:"广州",lon:113.26,lat:23.13,core:!0,dx:-64,dy:-6,facts:[{text:"备案大模型 73 个，全国第三、全省第一",src:"大洋网 2026-05 [18]"},{text:"AI 相关企业超 2,100 家",src:"大洋网 2026-05 [18]"}]},{name:"深圳",lon:114.06,lat:22.54,core:!0,dx:18,dy:22,facts:[{text:"规上 AI 企业超 2,600 家；AI 核心产业营收约 2,200 亿元（2025）",src:"深圳政府在线 2026-04 [15]"},{text:"在深就业创业的台湾青年，符合规定的同等适用港澳青年就业创业细则",src:"深圳市人社局等 2026-01 [27]"}]},{name:"合肥",lon:117.27,lat:31.86,core:!1,dx:-58,dy:-8,facts:[{text:"新发 AI 岗位增速 +1570.37%，TOP10 城市最高",src:"脉脉 2026.1–7 [1]"}]},{name:"成都",lon:104.07,lat:30.67,core:!1,dx:-10,dy:26,facts:[{text:"新发 AI 岗位增速 +1159%，全国第二",src:"脉脉 2026.1–7 [1]"},{text:"建成 24 个 OPC 社区，入驻团队超 500 个",src:"川观新闻 2026-11 [19]"}]},{name:"苏州",lon:120.62,lat:31.3,core:!1,dx:-8,dy:-22,facts:[{text:"新发 AI 岗位增速 +1068%，全国第三",src:"脉脉 2026.1–7 [1]"}]},{name:"南京",lon:118.8,lat:32.06,core:!1,dx:-24,dy:-16,facts:[{text:"AI 相关企业 3,600 余家；约 30 个 OPC 社区",src:"南京市政府 2026-07 [20]"}]},{name:"武汉",lon:114.3,lat:30.59,core:!1,dx:-56,dy:4,facts:[{text:"AI 招聘增速 38.5%（2026H1）",src:"智联 2026-07 [5]"}]},{name:"长沙",lon:112.94,lat:28.23,core:!1,dx:-56,dy:4,facts:[{text:"AI 招聘增速 67.6%，新一线第一（2026H1）",src:"智联 2026-07 [5]"}]},{name:"福州",lon:119.3,lat:26.08,core:!1,dx:16,dy:4,facts:[{text:"发放算力消费券，支持两岸青年用 AI 做微短剧、直播电商",src:"福建省台办 2026-08 [32]"}]},{name:"厦门",lon:118.09,lat:24.48,core:!1,dx:16,dy:6,facts:[{text:"市级以上台青就业创业基地 26 家",src:"中国台湾网 2026-05 [31]"}]}],Os=[{id:"job",name:"找工作",who:"应届生、转行者",facts:[{text:"新发 AI 岗位里，AI 应用开发岗占 60.97%",src:"脉脉 2026.1–7 [1]"},{text:"深圳 2026 面向台青：1,920 个实习岗、2,492 个就业岗",src:"深圳政府在线 2026-04 [25]"}],warn:{text:"入门岗在收窄：游戏行业要求 3 年以上经验的岗位占 73.34%",src:"四川在线 2026-09 [41]"}},{id:"gig",name:"接单",who:"有作品、有客户来源的人",facts:[{text:"零售企业最想先用 AI 做：营销内容 73% · 知识库 65% · 智能客服 62%",src:"中国百货商业协会 2026-08 [35]"},{text:"59% 的企业偏好「先试用、达标再采购」",src:"中国百货商业协会 2026-08 [35]"}],warn:{text:"有从业者称小团队接单「七八成收不到尾款」：先学合同和分期收款",src:"每经网 2026-11 [10]"}},{id:"opc",name:"一人公司",who:"有行业资源、能承受风险的人",facts:[{text:"深圳 OPC 行动计划：建 10 个以上 OPC 社区，培育超千家 AI 创业企业",src:"深圳市工信局 2026-01 [23]"},{text:"人社部新工种「智能体开发员」已发布",src:"上海市政府 2026-09 [42]"}],warn:{text:"小微经营者 58.5% 因价格放弃或停止续费 AI：先做 1–2 个标杆客户",src:"赛迪智库×网商银行 2026-06 [34]"}}],ss={text:"零售企业最想先用 AI 做的三件事：营销内容生成 73% · 办公知识库 65% · 智能客服 62%",src:"中国百货商业协会 2026-08 [35]"},_s=[{k:"定义问题",v:"知道要什么、为谁做、怎么算成功"},{k:"判断与审美",v:"能分辨好坏、真假、对错，敢否定 AI 的结果"},{k:"懂行",v:"领域知识决定 AI 能帮你走多远"},{k:"拆解与验收",v:"把大任务拆给 AI，再一步步检查和修正"},{k:"交付与负责",v:"把作品做完、交到客户手上，并承担结果"},{k:"学习速度和连接",v:"持续跟上新工具；有人脉、有信任、有客户"}],ts=["AI 能替你做事，但不能替你负责；","能给你答案，但不能替你提问。"],es={text:"自 2022 年起，美国要求「AI 流畅度」的招聘岗位增长约 11 倍",src:"麦肯锡 MGI《Workforce in motion》2026-09"},as=102,Ns=124,is=21,Us=41.5,M=760,E=760,D=t=>(t-as)/(Ns-as)*M,L=t=>E-(t-is)/(Us-is)*E*.92-30,V=new T;function ds(t){const a=O[t];return a?`<div class="cp-name">${n(a.name)}<small>${a.core?"存量核心":"增量城市"}</small></div>`+a.facts.map(e=>`<p class="cp-fact">${n(e.text)}${I(e.src)}</p>`).join(""):""}const Bs={id:"map",title:"人才缺口在哪一层",minutes:10,scene:"map",recSeconds:12,notes:`先讲左边城市星图：北上广深杭依次点亮，是 AI 岗位的存量核心；合肥、成都、苏州是增速最快的增量城市。点任一城市看数据。
再讲右边三层：重心已经从「造模型」转向「用模型」，应用开发占新发 AI 岗位六成，FDE 增速第一。
湾区机会：硬件终端、电商、游戏、出海、企业服务。
所有数字都标了来源；口径不同的数字不要横比。`,build(){const t=O.find(d=>d.name==="深圳"),a=t?D(t.lon):0,e=t?L(t.lat):0,s=O.filter(d=>d.name!=="深圳").map((d,i)=>`<path class="ml${d.core?" core":""}" style="--d:${(.6+i*.08).toFixed(2)}s" d="M${a.toFixed(0)},${e.toFixed(0)} Q${((a+D(d.lon))/2+40).toFixed(0)},${((e+L(d.lat))/2-60).toFixed(0)} ${D(d.lon).toFixed(0)},${L(d.lat).toFixed(0)}"/>`).join(""),o=Array.from({length:6},(d,i)=>`<line x1="0" x2="${M}" y1="${(i*E/5).toFixed(0)}" y2="${(i*E/5).toFixed(0)}"/>`).join("")+Array.from({length:6},(d,i)=>`<line y1="0" y2="${E}" x1="${(i*M/5).toFixed(0)}" x2="${(i*M/5).toFixed(0)}"/>`).join(""),l=O.map((d,i)=>`
      <g class="city${d.core?" core":""}" data-i="${i}" transform="translate(${D(d.lon).toFixed(0)},${L(d.lat).toFixed(0)})" style="--d:${(d.core?.3+i*.35:2.2+i*.1).toFixed(2)}s">
        <circle class="halo" r="${d.core?30:18}"/><circle class="dot" r="${d.core?9:5.5}"/>
        <text x="${d.dx}" y="${d.dy}">${n(d.name)}</text>
      </g>`).join(""),v=H.rows.map((d,i)=>`
      <div class="layer${d.gold?" gold":""}" data-a style="--d:${(.5+i*.25).toFixed(2)}s">
        <div class="lk">${n(d.k)}</div><div class="lv">${n(d.v)}</div><div class="ln">${n(d.note)}</div>
      </div>`).join("");return $(`
      <div class="map split">
        <div class="map-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 2 · 人才缺口 · 10 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">人才缺口在<em>哪一层</em>？</h1>
          <svg class="starmap" viewBox="-40 -20 ${M+80} ${E+40}" width="${M+80}" height="${E+40}" aria-label="城市星图（示意位置）">
            <g class="grid">${o}</g>
            <g class="mlines">${s}</g>
            ${l}
          </svg>
          <div class="map-note">城市星图 · 按经纬度示意位置，点城市看数据</div>
        </div>
        <div class="map-right">
          <div class="layers-title" data-a style="--d:.3s">${n(H.title)}</div>
          <div class="layers">${v}</div>
          <div class="layers-src" data-a style="--d:1.2s">${I(H.src)}</div>
          <div class="bay" data-a style="--d:1.4s"><b>${n(Z.text)}</b>${I(Z.src)}</div>
          <div class="city-panel" data-a style="--d:1.6s">${ds(4)}</div>
          <div class="bay-chips" data-a style="--d:1.8s"><span>湾区机会</span>硬件终端 · 电商 · 游戏 · 出海 · 企业服务</div>
        </div>
      </div>`)},enter(t,a){const e=t.querySelector(".city-panel"),s=C(t,".city"),o=d=>{s.forEach(i=>i.classList.toggle("sel",Number(i.dataset.i)===d)),e.classList.remove("swap"),e.offsetWidth,e.classList.add("swap"),e.innerHTML=ds(d)};s.forEach(d=>{d.onclick=()=>{V.clear(),o(Number(d.dataset.i))}}),o(4);const l=[4,0,1,3,2,5,6];let v=0;V.every(a.rec?1600:4500,()=>{v=(v+1)%l.length,o(l[v]??4)})},leave(){V.clear()}},os=z("A"),ns=new T,qs={id:"dirA",title:"方向 A · AIGC 视觉与 ComfyUI",minutes:25,scene:"A",recSeconds:10,notes:`拖动中间滑杆：左边是 AI 过程（线稿 / 结构），右边是成品商业视觉。
右下角小屏是 ComfyUI 工作流界面。
现场演示：10 分钟出一张电商主图 + 一套能反复用的出图工作流。
提醒：纯「出图」岗在被压价，要会工作流、角色一致性和商业交付规范。`,build(){return $(`
      <div class="dir split">
        ${Q(os,{eyebrow:"PART 3 · 方向 A · 合作讲师 · 25 分钟",badge:"合作讲师主讲"})}
        <div class="dir-vis">
          <div class="compare" data-a style="--d:.3s">
            <img class="cmp-final" src="${p("img/a_final.webp")}" alt="商业视觉成品" width="1312" height="816">
            <div class="cmp-line"><img src="${p("img/a_line.webp")}" alt="AI 过程线稿" width="1312" height="816"></div>
            <div class="cmp-bar"><i></i><b>⇆</b></div>
            <span class="cmp-l">AI 过程</span><span class="cmp-r">商业成品</span>
          </div>
          <div class="phone a-phone" data-a style="--d:.8s"><video data-auto src="${p("media/comfy.mp4")}" poster="${p("media/comfy.jpg")}" muted loop playsinline preload="none"></video><span>ComfyUI 工作流</span></div>
          <p class="live" data-a style="--d:1s">${os.live}</p>
        </div>
      </div>`)},enter(t,a){const e=t.querySelector(".compare"),s=c=>{e.style.setProperty("--p",(bs(c,0,1)*100).toFixed(2)+"%")};let o=!1,l=!0;const v=c=>{const r=e.getBoundingClientRect();s((c.clientX-r.left)/r.width)};e.onpointerdown=c=>{o=!0,l=!1,e.setPointerCapture(c.pointerId),v(c)},e.onpointermove=c=>{o&&v(c)},e.onpointerup=()=>{o=!1},s(1);const d=performance.now(),i=a.rec?7e3:4200;ns.loop(c=>{if(!l)return!1;const r=(c-d)/i;if(r>=1)return s(.5),!1;const b=r<.15?1:r<.6?1-(r-.15)/.45:(r-.6)/.4*.5;return s(.02+b*.96*(r<.6,1)),!0})},leave(){ns.clear()}},ls=z("B"),x=[{title:"起士妙动宣传片",src:"media/promo.mp4",poster:"media/promo.jpg"},{title:"MV《One Light》",src:"media/mv.mp4",poster:"media/mv.jpg"},{title:"AI 短视频 · 双鼠 IP",src:"media/shortvideo.mp4",poster:"media/shortvideo.jpg"},{title:"LibTV 分镜工作台",src:"media/libtv.mp4",poster:"media/libtv.jpg",vertical:!0},{title:"网站开发宣传段落",src:"media/web.mp4",poster:"media/web.jpg"},{title:"《暗岩秘典》课程片",src:"media/course.mp4",poster:"media/course.jpg",vertical:!0}],cs=new T,Hs={id:"dirB",title:"方向 B · AI 视频、短视频与数字人",minutes:25,scene:"B",recSeconds:10,notes:`鼠标停在下方胶片上，大屏就切到那支片子（静音）。点大屏可全屏带声音播放。
现场拆解：起士妙动宣传片从一句创意到成片的五步。
提醒：AI 漫剧低端承制在打价格战，有价值的是导演 / 分镜 / 叙事能力和企业营销视频。不要说「零基础接单月入过万」。`,build(t){const a=[...x,...x].map((o,l)=>`
      <div class="fcell" data-i="${l%x.length}"><img src="${p(o.poster)}" alt="${n(o.title)}" loading="lazy" width="320" height="180"><span>${n(o.title)}</span></div>`).join(""),e=$(`
      <div class="dir split">
        ${Q(ls,{eyebrow:"PART 3 · 方向 B · 合作讲师 · 25 分钟",badge:"合作讲师主讲"})}
        <div class="dir-vis">
          <div class="monitor" data-a style="--d:.3s">
            <video class="mon-v" data-auto muted loop playsinline preload="none" src="${p(x[0].src)}" poster="${p(x[0].poster)}"></video>
            <div class="mon-cap"><i>●</i> <span>${n(x[0].title)}</span><b>点击全屏播放（有声）</b></div>
          </div>
          <p class="live" data-a style="--d:1s">${ls.live}</p>
        </div>
        <div class="filmstrip" data-a style="--d:.7s"><div class="ftrack">${a}</div></div>
      </div>`),s=u(e,".monitor");return s.addEventListener("click",()=>{const o=Number(s.dataset.i??0),l=x[o];l&&t.openMedia({kind:"video",src:p(l.src),poster:p(l.poster),title:l.title,vertical:l.vertical})}),e},enter(t,a){const e=u(t,".monitor"),s=u(t,".mon-v"),o=u(t,".mon-cap span"),l=C(t,".fcell");let v=0;const d=i=>{if(i===v&&s.getAttribute("src"))return;const c=x[i];c&&(v=i,e.dataset.i=String(i),e.classList.toggle("vert",!!c.vertical),s.poster=p(c.poster),s.src=p(c.src),s.muted=!0,s.play().catch(()=>{}),o.textContent=c.title,l.forEach(r=>r.classList.toggle("on",Number(r.dataset.i)===i)))};if(e.dataset.i="0",l.forEach(i=>{i.onmouseenter=()=>d(Number(i.dataset.i)),i.onclick=()=>d(Number(i.dataset.i))}),l.forEach(i=>i.classList.toggle("on",Number(i.dataset.i)===0)),a.rec){let i=0;cs.every(2500,()=>{i=(i+1)%x.length,d(i)})}},leave(){cs.clear()}},Vs=[{img:"media/promo.jpg",t:"起士妙动宣传片"},{img:"img/mv1.webp",t:"MV《One Light》"},{img:"img/game1.webp",t:"《暗岩秘典》浏览器 3D 游戏"},{img:"img/starhelm.webp",t:"创世计划 · 七个学习世界"},{img:"media/shortvideo.jpg",t:"AI 短视频 · 双鼠 IP"},{img:"media/ue.jpg",t:"暗岩传说 · UE"}],rs=new T,Gs={id:"tea",title:"下午茶 15:50–16:20",minutes:30,scene:"tea",recSeconds:8,isBreak:!0,notes:`茶歇等待屏，作品循环播放（无声）。
16:15 提醒大家回座，16:20 接 AI 产品开发。`,build(){const t=Vs.map((a,e)=>`<figure class="tea-f${e===0?" on":""}"><img src="${p(a.img)}" alt="${n(a.t)}" loading="lazy" width="1280" height="720"><figcaption>${n(a.t)}</figcaption></figure>`).join("");return $(`
      <div class="tea">
        <div class="tea-show">${t}</div>
        <div class="tea-text">
          <div class="eyebrow" data-a style="--d:.05s">茶歇 · 15:50–16:20</div>
          <h1 class="h1" data-a style="--d:.15s">下午茶<em>时间</em></h1>
          <p class="lead" data-a style="--d:.3s">这些都是我们用 AI 真做出来的项目。</p>
          <div class="tea-next" data-a style="--d:.5s"><small>16:20 继续</small><strong>C · AI 产品开发 → D · FDE 企业落地</strong></div>
        </div>
      </div>`)},enter(t){const a=C(t,".tea-f");let e=0;a.forEach((s,o)=>s.classList.toggle("on",o===0)),rs.every(5e3,()=>{a[e]?.classList.remove("on"),e=(e+1)%a.length,a[e]?.classList.add("on")})},leave(){rs.clear()}},Ws=[{k:"把业务需求做成工具",v:"内部助手、小程序、数据看板，接进现有系统"},{k:"搭会干活的智能体",v:"接知识库和表格，能调用工具；答不了的转给人"},{k:"做互动内容与小游戏",v:"品牌互动页、培训小游戏、浏览器里就能打开的 3D 展示"}],zs=["企业数字化 / IT 部门","AI 应用与软件外包公司","游戏与互动内容公司","自己做产品、接项目"],Qs=[{who:"q",t:"客户询盘：要替代某品牌 4.7µH 功率电感，Isat ≥3A，4×4 以内，车规优先。"},{who:"a",t:"已提取 5 项参数，库里 3 款符合，对比表已生成，不符合项标红。"},{who:"q",t:"客户还问了价格和交期。"},{who:"a",t:"资料里没有，已标「需业务确认」，不编造。回复草稿请工程师确认后发送。"}],Ys={id:"product",title:"AI 产品开发",minutes:25,scene:"product",recSeconds:12,notes:`主线：一个小团队用 AI 做出能上线的产品——应用、智能体、游戏是同一套本事。
左卡：元器件选型与替代料助手，点「打开演示」在新标签打开 demo.html（示例数据，断网可用）。
右卡：《暗岩秘典》实机画面，点「全屏播放」带声音；UE 画面可补充。
底部：企业需要这种人做什么 + 去哪工作。提醒：讲工程方法，不要讲成「玩工具」。`,build(t){const a=Qs.map((l,v)=>`<div class="pa-msg ${l.who}" data-a style="--d:${(.7+v*.25).toFixed(2)}s">${n(l.t)}</div>`).join(""),e=Ws.map((l,v)=>`<div class="pd-item" data-a style="--d:${(1.4+v*.12).toFixed(2)}s"><b>${v+1}</b><div><strong>${n(l.k)}</strong><span>${n(l.v)}</span></div></div>`).join(""),s=zs.map(l=>`<span>${n(l)}</span>`).join(""),o=$(`
      <div class="product">
        <div class="pr-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 4 · 企业需要的人 · 方向 C · AI 产品开发 · 25 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">一个小团队，用 AI 做出<em>能上线的产品</em></h1>
        </div>
        <div class="pr-works">
          <div class="pw pw-agent" data-a style="--d:.35s">
            <div class="pw-top"><span class="pw-tag">作品 1 · 智能体</span><strong>元器件选型与替代料助手</strong><a class="btn pw-open" href="${p("demo.html")}" target="_blank" rel="noopener">打开演示 ↗</a></div>
            <div class="pa-screen">
              <div class="pa-side"><b>选型助手</b><span class="on">询盘解析</span><span>型号比对</span><span>回复草稿</span><span>转工程师</span></div>
              <div class="pa-chat">${a}<div class="pa-note">示例数据 · 非真实厂商型号 · 对话为示意</div></div>
            </div>
            <div class="pw-chips"><span>提取参数</span><span>比对型号库</span><span>工程师确认后发送</span></div>
          </div>
          <div class="pw pw-game" data-a style="--d:.5s">
            <div class="pw-top"><span class="pw-tag">作品 2 · 游戏</span><strong>《暗岩秘典》浏览器 3D 游戏</strong></div>
            <div class="pg-screen">
              <video data-auto src="${p("media/game.mp4")}" poster="${p("media/game.jpg")}" muted loop playsinline preload="none" width="1280" height="720"></video>
              <span class="pg-cap">实机画面 · 打开浏览器就能玩</span>
            </div>
            <div class="pw-btns">
              <button class="btn" data-v="game">▶ 全屏播放（有声）</button>
              <button class="btn ghost" data-v="ue">▶ 暗岩传说 · UE 画面</button>
            </div>
          </div>
        </div>
        <div class="pr-do">
          <div class="pd-title" data-a style="--d:1.3s">企业需要这种人做什么</div>
          <div class="pd-list">${e}</div>
        </div>
        <div class="pr-where" data-a style="--d:1.8s"><em>去哪工作</em>${s}</div>
      </div>`);return u(o,'[data-v="game"]').addEventListener("click",()=>t.openMedia({kind:"video",src:p("media/game.mp4"),poster:p("media/game.jpg"),title:"《暗岩秘典》实机画面"})),u(o,'[data-v="ue"]').addEventListener("click",()=>t.openMedia({kind:"video",src:p("media/ue.mp4"),poster:p("media/ue.jpg"),title:"暗岩传说 · UE 画面",vertical:!0})),o}},Ks=z("D"),vs=["产品手册","客服记录","合同","报价单","会议纪要","销售表格","制度文件","员工 FAQ"],ps=["7×24 客服回复","自动周报","营销图文","知识库问答","培训讲解视频","数据看板"],Js=[["需求诊断","挑最费人力的流程"],["1 个月试点","做出能用的工具"],["培训上手","员工自己会用、会改"],["复盘推广","对比数据再推广"]],ms=new T,Xs={id:"dirE",title:"FDE · 企业 AI 实施顾问",minutes:8,scene:"E",recSeconds:10,notes:`FDE = 前线部署工程师：进企业现场，把业务需求做成能用的 AI。
中间的「文档球」：左边企业的零散资料（青色）被吸进去，右边吐出成品（金色）。
下方是起士妙动企业 AI 赋能方案的四步：诊断 → 试点 → 培训 → 推广。不做大而全的转型，先挑一个流程，做 1 个月试点。
数据：零售企业最想先用 AI 做营销内容、知识库、智能客服。
提醒：要讲清风险——尾款难收、不要变成「AI 总裁班」式空讲。`,build(){const t=Js.map((a,e)=>`<div class="estep" data-a style="--d:${(.9+e*.15).toFixed(2)}s"><b>${e+1}</b><div><strong>${n(a[0]??"")}</strong><span>${n(a[1]??"")}</span></div></div>`).join("");return $(`
      <div class="dir split">
        ${Q(Ks,{eyebrow:"PART 5 · 企业需要的人 · 方向 D · FDE · 8 分钟",tagLabel:"方向 D · FDE",name:"企业 AI 实施顾问",lines:["进场看业务，把需求「翻译」成能用的 AI 工具。","先挑一个流程做试点，再带员工上手、持续运维。"],jobs:"AI 实施顾问（FDE） · AI 训练师 · 内部 AI 负责人"})}
        <div class="dir-vis">
          <div class="orb" data-a style="--d:.3s">
            <img src="${p("img/e_office.webp")}" alt="" width="1920" height="1071">
            <canvas width="1560" height="840"></canvas>
            <span class="orb-l">企业的零散资料</span><span class="orb-r">交付的成品</span>
          </div>
          <div class="esteps">${t}</div>
          <p class="efact" data-a style="--d:1.5s">${n(ss.text)}${I(ss.src)}</p>
        </div>
      </div>`)},enter(t,a){const e=u(t,".orb canvas"),s=e.getContext("2d");if(!s)return;const o=1040,l=560,v=e.width/o,d=o*.5,i=l*.5,c=[];let r=0,b=0,f=0,S=0;const _=performance.now(),P=R=>`600 ${R}px "NotoSC","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif`,Y=(R,y,N,A,k,g)=>{s.save(),s.globalAlpha=A,s.translate(R,y),s.scale(k,k),s.font=P(20);const m=s.measureText(N).width+34;s.fillStyle=g?"rgba(40,30,6,0.85)":"rgba(8,24,52,0.85)",s.strokeStyle=g?"#FFC72C":"#6EC8FF",s.lineWidth=1.5,s.beginPath(),s.roundRect(-m/2,-19,m,38,10),s.fill(),s.stroke(),s.fillStyle=g?"#FFE08A":"#CFEBFF",s.textAlign="center",s.textBaseline="middle",s.fillText(N,0,1),s.restore()};ms.loop(R=>{const y=(R-_)/1e3;s.setTransform(v,0,0,v,0,0),s.clearRect(0,0,o,l),y-r>(a.rec?.38:.55)&&(r=y,c.push({born:y,label:vs[f++%vs.length]??"",y0:40+Math.random()*(l-80),lane:0,kind:"in"})),y>1.4&&y-b>(a.rec?.75:1.05)&&(b=y,c.push({born:y,label:ps[S++%ps.length]??"",y0:0,lane:S%5,kind:"out"})),s.globalCompositeOperation="lighter";for(const g of c){const m=(y-g.born)/2.6;if(g.kind==="in"){const h=(1-m)*1.6,j=30+(d-30)*m+Math.cos(m*6+g.y0)*40*(1-m)*h,w=g.y0+(i-g.y0)*m*m+Math.sin(m*6+g.y0)*30*(1-m);s.strokeStyle=`rgba(110,200,255,${(.25*(1-m)).toFixed(3)})`,s.lineWidth=2,s.beginPath(),s.moveTo(j,w),s.quadraticCurveTo((j+d)/2,(w+i)/2-30,d,i),s.stroke()}}const A=96*(1+Math.sin(y*2.4)*.04),k=s.createRadialGradient(d,i,8,d,i,A*2.3);k.addColorStop(0,"rgba(255,240,200,0.9)"),k.addColorStop(.25,"rgba(110,200,255,0.55)"),k.addColorStop(1,"rgba(110,200,255,0)"),s.fillStyle=k,s.beginPath(),s.arc(d,i,A*2.3,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(180,230,255,0.55)",s.lineWidth=1.2;for(let g=0;g<6;g++){const m=Math.abs(Math.cos(y*.8+g*.52))*A;s.beginPath(),s.ellipse(d,i,m,A,0,0,Math.PI*2),s.stroke()}for(let g=1;g<5;g++){const m=-A+2*A*g/5,h=Math.sqrt(A*A-m*m);s.beginPath(),s.ellipse(d,i+m,h,h*.18,0,0,Math.PI*2),s.stroke()}s.globalCompositeOperation="source-over";for(let g=c.length-1;g>=0;g--){const m=c[g],h=(y-m.born)/2.6;if(h>=1){c.splice(g,1);continue}if(m.kind==="in"){const j=30+(d-30)*h+Math.cos(h*6+m.y0)*40*(1-h)*(1-h)*1.6,w=m.y0+(i-m.y0)*h*h+Math.sin(h*6+m.y0)*30*(1-h);Y(j+40,w,m.label,Math.min(1,h*5)*(1-Math.pow(h,5)),1.15-h*.6,!1)}else{const j=70+m.lane*((l-140)/4),w=1-Math.pow(1-h,2),us=d+(o-130-d)*w,ys=i+(j-i)*w;Y(us,ys,m.label,Math.min(1,h*4)*(h>.85?(1-h)/.15:1),.5+w*.5,!0)}}})},leave(){ms.clear()}},Zs={id:"paths",title:"企业到底在招什么人",minutes:8,scene:"paths",recSeconds:12,notes:`三条光轨从「你」分叉：找工作 / 接单 / 一人公司。每条讲：适合谁、数据、现实提醒。
对企业讲：三种用人方式——招人、外包项目、送员工来学——各自适合什么阶段。
要点：企业看作品，不只看证书；需要的人可由训练营定向培养。
台青相关：深圳 2026 年面向台青的实习 / 就业岗位，和「同等适用港澳青年政策」。`,build(t){const a=t.portrait,e=a?90:150,s=a?470:623,o=a?[700,1080,1460]:[387,623,859],l=a?90:520,v=o.map((i,c)=>a?`<path class="track" style="--d:${(.4+c*.25).toFixed(2)}s" d="M${e},${s} C${e},${(s+i)/2} ${e-30},${i-60} ${l},${i-150}"/>`:`<path class="track" style="--d:${(.4+c*.25).toFixed(2)}s" d="M${e},${s} C${e+200},${s} ${l-220},${i} ${l},${i}"/>`).join(""),d=Os.map((i,c)=>`
      <div class="pcard" data-a style="--d:${(.9+c*.25).toFixed(2)}s">
        <div class="pc-name"><b>${String(c+1).padStart(2,"0")}</b>${n(i.name)}<small>适合：${n(i.who)}</small></div>
        <div class="pc-facts">${i.facts.map(r=>`<p>${n(r.text)}${I(r.src)}</p>`).join("")}</div>
        <div class="pc-warn"><em>现实提醒</em><p>${n(i.warn.text)}${I(i.warn.src)}</p></div>
      </div>`).join("");return $(`
      <div class="paths">
        <div class="paths-head">
          <div>
            <div class="eyebrow" data-a style="--d:.05s">PART 6 · 三条路 · 8 分钟</div>
            <h1 class="h1 sm" data-a style="--d:.15s">企业到底在<em>招什么人</em>？</h1>
            <p class="lead" data-a style="--d:.3s">对个人是三条出路，对企业是三种用人方式：招人 · 外包项目 · 送员工来学。</p>
          </div>
          
        </div>
        <svg class="tracks" viewBox="0 0 ${a?1080:1920} ${a?1920:1080}" width="${a?1080:1920}" height="${a?1920:1080}">
          <defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#6EC8FF"/><stop offset="1" stop-color="#FFC72C"/></linearGradient></defs>
          ${v}
          <circle class="you-dot" cx="${e}" cy="${s}" r="16"/>
        </svg>
        <div class="you" style="left:${e}px;top:${s}px">你</div>
        <div class="pcards">${d}</div>
        <div class="paths-foot" data-a style="--d:1.8s">企业看<em>作品</em>，不只看证书 · 企业需要的人，可由训练营<em>定向培养</em> · 本页数字均来自公开报告，口径见来源</div>
      </div>`)}};let G=null;function st(){const t=new URL(p("need.html"),location.href),a=new URLSearchParams(location.search).get("session");return a&&t.searchParams.set("session",a),t.href}const tt={id:"need",title:"企业需求登记",minutes:7,scene:"need",recSeconds:10,notes:`请在场的企业主扫码登记：公司、行业、最想先用 AI 解决的一件事、是否愿意接受免费诊断、需要哪类人才。约 1 分钟。
联系方式只有我们后台能看到，不会公开。
免费诊断名额本场限 3 家，按登记先后和场景匹配度联系。
右边数字实时显示已登记企业数（不显示公司名）。`,build(){return $(`
      <div class="need split">
        <div>
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 方向 D · FDE · 企业需求登记 · 7 分钟</div>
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
      </div>`)},enter(t){const a=st();u(t,".need-url").textContent=a.replace(/^https?:\/\//,"");const e=u(t,".qr");e.dataset.done||hs(()=>import("./browser-CqDbEFy1.js").then(o=>o.b),[]).then(o=>o.toCanvas(e,a,{width:420,margin:1,color:{dark:"#060C1C",light:"#ffffff"}})).then(()=>{e.dataset.done="1"}).catch(()=>{});const s=u(t,".need-count b");G=As(o=>{s.textContent=String(o)})},leave(){G?.(),G=null}},et={id:"core",title:"AI 时代的核心竞争力",minutes:7,scene:"core",recSeconds:12,notes:`三条路不管走哪条，靠的都是这六项。每项一句话 + 一个今天屏上出现过的例子（选型助手的「工程师已核对」= 判断与负责）。
最后停在金句上，念一遍再翻页。
依据一行：麦肯锡 MGI 2026-09 报告，美国招聘数据，口径说清楚。`,build(){const t=_s.map((a,e)=>`
      <div class="core-card" data-a style="--d:${(.3+e*.14).toFixed(2)}s">
        <b>${e+1}</b>
        <div><strong>${n(a.k)}</strong><p>${n(a.v)}</p></div>
      </div>`).join("");return $(`
      <div class="core">
        <div class="core-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 6 · 三条路 · 核心竞争力 · 7 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">AI 时代的<em>核心竞争力</em></h1>
        </div>
        <div class="core-grid">${t}</div>
        <div class="core-quote" data-a style="--d:1.4s"><p>${n(ts[0])}<br><em>${n(ts[1])}</em></p></div>
        <p class="core-src" data-a style="--d:1.8s">依据：${n(es.text)}${I(es.src)}</p>
      </div>`)}};let W=null;function at(){const t=new URL(p("vote.html"),location.href),a=new URLSearchParams(location.search);for(const e of["session","vote"]){const s=a.get(e);s&&t.searchParams.set(e,s)}return t.href}const it={id:"vote",title:"哪个方向适合我",minutes:10,scene:"vote",recSeconds:10,notes:`请大家扫码：手机上 4 道题自测，然后投一票。
右边四颗星球（A AIGC 视觉 · B AI 视频与数字人 · C AI 产品开发 · D FDE）随票数实时变亮、变大；票数越多越亮。
边等投票边念 4 道题，让大家对号入座。
投票结果决定第一批正式课教什么。`,build(){const t=$s.map(e=>`
      <div class="planet-cell" data-id="${e.id}" style="--c:${e.color}">
        <div class="planet"><i></i></div>
        <div class="pl-count">0</div>
        <div class="pl-name"><b>${e.id}</b>${n(e.short)}</div>
      </div>`).join(""),a=fs.map((e,s)=>`<li data-a style="--d:${(.5+s*.12).toFixed(2)}s"><b>${s+1}</b>${n(e.q)}</li>`).join("");return $(`
      <div class="vote">
        <div class="vote-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 7 · 方向投票 · 10 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">哪个方向<em>适合我</em>？</h1>
          <div class="qr-card" data-a style="--d:.3s">
            <canvas class="qr" width="360" height="360"></canvas>
            <div><strong>手机扫码</strong><span>4 道题自测 + 投一票</span><code class="vote-url"></code></div>
          </div>
          <ol class="quiz">${a}</ol>
        </div>
        <div class="vote-right">
          <div class="vote-total" data-a style="--d:.4s">已投 <b>0</b> 票 · 结果决定第一批正式课</div>
          <div class="planets" data-a style="--d:.5s">${t}</div>
        </div>
      </div>`)},enter(t,a){const e=at();u(t,".vote-url").textContent=e.replace(/^https?:\/\//,"");const s=u(t,".qr");s.dataset.done||hs(()=>import("./browser-CqDbEFy1.js").then(d=>d.b),[]).then(d=>d.toCanvas(s,e,{width:360,margin:1,color:{dark:"#060C1C",light:"#ffffff"}})).then(()=>{s.dataset.done="1"}).catch(()=>{});const o=C(t,".planet-cell"),l=u(t,".vote-total b"),v=d=>{const i=Object.values(d).reduce((r,b)=>r+b,0),c=Math.max(1,...Object.values(d));l.textContent=String(i),o.forEach(r=>{const b=r.dataset.id,f=d[b]??0,S=f/c;r.style.setProperty("--k",S.toFixed(3)),u(r,".pl-count").textContent=String(f),r.classList.toggle("lead",i>0&&f===c)})};W=a.onVotes(v)},leave(){W?.(),W=null}},dt={id:"route",title:"第一步怎么走",minutes:15,scene:"route",recSeconds:12,notes:`四颗星连成一条航线：每个方向给一个「明天就能开始」的第一步。
最后定格海报：一句话收尾「我们帮企业把 AI 用进业务，再把能接手的人培养出来」；宣布彩蛋：参会即免费领取 AI 自动剪辑课。
答疑。`,build(){const t=[[250,330],[700,230],[1150,330],[1600,230]],a=$s.map((s,o)=>{const l=t[o]??[0,0];return`<div class="rstar" style="left:${l[0]}px;top:${l[1]}px;--c:${s.color};--d:${(.5+o*.35).toFixed(2)}s">
        <i></i><div class="rs-card"><b>${s.id} · ${n(s.short)}</b><p>${n(s.firstStep)}</p></div></div>`}).join(""),e=t.map(s=>s.join(",")).join(" ");return $(`
      <div class="route">
        <div class="route-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 8 · 第一步 + 答疑 · 15 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">第一步<em>怎么走</em>？</h1>
        </div>
        <div class="route-map">
          <svg viewBox="0 0 1840 520" width="1840" height="520"><polyline class="rline" points="${e}"/></svg>
          ${a}
        </div>
        <div class="poster" data-a style="--d:2.4s">
          <img class="poster-logo" src="${p("img/logo.png")}" alt="起士妙动 CHEESE MOVE" width="150" height="136">
          <div class="poster-text">
            <h2>${gs.replace("AI","<em>AI</em>")}</h2>
            <p class="poster-sub">我们帮企业把 AI <em>用进业务</em>，再把能接手的人<em>培养出来</em>。</p>
            <p>2026 年 12 月 19 日（周六）14:00–18:00 · 南山 深圳灣科技生態園 12座B棟3樓</p>
          </div>
          <div class="egg"><span class="egg-tag">彩蛋</span><small>参会即免费领取</small><strong>AI 自动剪辑课</strong></div>
        </div>
      </div>`)}},ot=[["s00",Is],["s01b",Ps],["s01",Ms],["s02",Bs],["s03",qs],["s04",Hs],["s04b",Gs],["s05cd",Ys],["s07",Xs],["s01c",Ts],["s01e",Ls],["s01d",Ds],["s08b",tt],["s08",Zs],["s08c",et],["s09",it],["s10",dt]],pt=ot.map(([t,a])=>(a.key=t,a));export{pt as S,vt as o};
