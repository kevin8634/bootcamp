import{f as I,e as o,a as m,T as N,$ as E,d as $,c as ks}from"./util-BfqkHnNa.js";import{C as bs,_ as fs}from"./brand-sDV137zi.js";import{d as J,a as As,Q as ws}from"./directions-C9dQ6dw9.js";import{c as Es}from"./needs-HKFu94_H.js";const Cs="bootcamp-deck-v1";function bt(t){if(typeof BroadcastChannel>"u")return null;const e=new BroadcastChannel(Cs);return e.addEventListener("message",i=>{const s=i.data;s&&(s.type==="state"||s.type==="cmd")&&t(s)}),e}const ss=["开场 · 企业价值","人才缺口","方向 A · B","下午茶","C · AI 产品开发","D · FDE 企业落地 · 四件事","三条路 · 核心竞争力","投票","第一步"],Fs={id:"intro",title:"片头",minutes:2,scene:"intro",recSeconds:8,notes:`7 秒片头自动播放：一句话「把 AI 用进业务」化成粒子，再炸开成星空。
片头结束后停在标题页，暖场、介绍讲师与今天的流程：开场（AI 能给企业带来什么 + 真实作品）→ 人才缺口 → 方向 A、B（合作讲师）→ 下午茶 → 方向 C · AI 产品开发 → 方向 D · FDE 企业落地（含企业可以先做的四件事）→ 三条路 → AI 时代的核心竞争力 → 投票 → 第一步。
按 → 进入第 1 屏。`,build(){return I(`
    <div class="intro">
      <div class="intro-fallback">把 AI 用进业务</div>
      <div class="intro-title">
        <div class="eyebrow">AI CAREER BOOTCAMP · 第一期公开课</div>
        <h1>${bs.replace("AI","<em>AI</em>")}</h1>
        <p class="intro-sub">把 AI 用进业务，<em>把人培养出来</em></p>
        <p class="intro-q">AI 现在能给企业带来什么？企业需要的人从哪来？今天用真实项目讲清楚。</p>
        <div class="intro-agenda">${ss.map((t,e)=>`<span>${o(t)}</span>${e<ss.length-1?"<i>→</i>":""}`).join("")}</div>
      </div>
      <div class="intro-brand"><img src="${m("img/logo.png")}" alt="起士妙动 CHEESE MOVE" width="120" height="109"><span>出品 · 起士妙动 CHEESE MOVE</span></div>
      <div class="intro-hint">按 → 开始</div>
    </div>`)}},T="中国百货商业协会 2026-08 [35]",Ss=[{k:"营销内容生成",v:"73%",gain:"海报、主图、短视频批量出，按品牌规范统一风格",ours:"起士妙动宣传片 · MV · 双鼠 IP 短视频"},{k:"办公知识库 / 员工助手",v:"65%",gain:"制度、产品手册、FAQ 一问就答，新人上手更快",ours:"知识库问答助手，可做 1 个月试点"},{k:"智能客服 / 导购",v:"62%",gain:"7×24 回复常见问题，答不了再转人工",ours:"带权限与人工兜底的客服智能体"},{k:"数据问答 / 自动报表",v:"约 50%",gain:"周报、日报自动出，用说话的方式查数据",ours:"流程自动化智能体，对接表格与飞书 / 企微"}],js=[{text:"85% 希望 AI 嵌入现有业务系统，而不是另起一套",src:T},{text:"62% 想要能自主调用工具的智能体",src:T},{text:"59% 偏好「先试用、达标再采购」",src:T},{text:"61% 要求 6 个月内见效",src:T}],Ps=["没有数据基础的经营决策","不经人工确认就执行的高风险操作","需要专业资质判断的决策，仍要人来把关"],Ds=[{text:"85% 的零售企业缺少清晰、可量化的 AI 场景",src:T},{text:"62% 数据基础薄弱",src:T}],ts=[{k:"场景诊断",v:"访谈与流程梳理，找出 1–3 个最痛、可量化的场景"},{k:"1 个月试点",v:"选一个场景做出能用的工具，用数据说话"},{k:"推广与制度",v:"扩到更多部门，定使用规范与数据权限"},{k:"培养接手的人",v:"高管工作坊、员工训练营、内部 AI 负责人"},{k:"运维陪跑",v:"按月维护、评测、升级，迭代新场景"}],Ms=[{id:"P1",k:"技术选型 / FAE 助手",v:"客户问替代型号、参数够不够，销售不用每次转工程师",demo:!0},{id:"P2",k:"文档与认证助手",v:"规格书、认证与审核材料、客户问卷（RoHS / REACH 等）自动整理与填写"},{id:"P3",k:"多语言询报价与客户沟通",v:"中 / 英 / 繁 / 越南语邮件、报价草稿、跟进"},{id:"P4",k:"AIGC 内容工厂",v:"电商主图、详情页、短视频、海外 listing"}],Ts=["数据留在境内","AI 起草、人来确认","先诊断再试点","看业务指标验收"];function X(t,e={}){const i=t.chips.map((s,n)=>`<span class="chip" data-a style="--d:${(1.1+n*.12).toFixed(2)}s">${o(s)}</span>${n<t.chips.length-1?'<i class="arr" data-a style="--d:'+(1.15+n*.12).toFixed(2)+'s">→</i>':""}`).join("");return`
  <div class="dir-text">
    <div class="eyebrow" data-a style="--d:.05s">${o(e.eyebrow??`企业需要的人 · 方向 ${t.id}`)}</div>
    <div class="tag-row" data-a style="--d:.12s"><div class="tag">${o(e.tagLabel??`方向 ${t.id}`)}<b>｜</b>${o(e.name??t.name)}</div>${e.badge?`<span class="badge">${o(e.badge)}</span>`:""}</div>
    <h1 class="h1" data-a style="--d:.22s">${o(t.headPrefix)}<br>${o(t.headline[0])}<em>${o(t.headline[1])}</em></h1>
    <div class="lines" data-a style="--d:.45s">${(e.lines??t.lines).map(s=>`<p>${o(s)}</p>`).join("")}</div>
    <p class="jobs" data-a style="--d:.6s">能接的活：${o(e.jobs??t.jobs)}</p>
    <div class="chips">${i}</div>
  </div>`}function S(t){return`<span class="src">${o(t)}</span>`}const Ls={id:"value",title:"AI 现在能给企业带来什么",minutes:18,scene:"value",recSeconds:12,notes:`今天的主角是企业。先讲 AI 已经能用的四类场景（百分比是零售企业最想先做的比例），每类配一个我们做过的东西。
右边讲企业真实的期望：嵌入现有系统、先试用再买、6 个月内见效——所以我们不做大而全，先做小试点。
最后一句诚实话：哪些事 AI 现在还做不好，别为了 AI 而 AI。`,build(){const t=Ss.map((s,n)=>`
      <div class="vcard" data-a style="--d:${(.35+n*.18).toFixed(2)}s">
        <div class="vc-top"><span class="vc-k">${o(s.k)}</span><b class="vc-v">${o(s.v)}</b></div>
        <p class="vc-gain">${o(s.gain)}</p>
        <p class="vc-ours"><em>我们能做</em>${o(s.ours)}</p>
      </div>`).join(""),e=js.map((s,n)=>`<li data-a style="--d:${(1.2+n*.15).toFixed(2)}s">${o(s.text)}</li>`).join(""),i=Ps.map(s=>`<span>${o(s)}</span>`).join("");return I(`
      <div class="value">
        <div class="value-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 1 · 开场 · 企业价值 · 18 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">AI 现在能给企业<em>带来什么</em>？</h1>
          <p class="lead" data-a style="--d:.25s">零售企业最想先用 AI 做的四件事 ${S(T)}</p>
        </div>
        <div class="vgrid">${t}</div>
        <div class="vside">
          <div class="vs-title" data-a style="--d:1.1s">企业要的不是「上 AI」，是<em>见效</em></div>
          <ul class="vs-list">${e}</ul>
          <div class="vs-no" data-a style="--d:1.9s"><small>现在还做不好的</small>${i}</div>
        </div>
      </div>`)}},U=[{title:"起士妙动企业宣传片",tag:"AI 视频",poster:"media/promo.jpg",media:{kind:"video",src:"media/promo.mp4",poster:"media/promo.jpg",title:"起士妙动企业宣传片"}},{title:"FDE 企业 AI 驻场服务",tag:"企业落地",poster:"media/fde.jpg",media:{kind:"video",src:"media/fde.mp4",poster:"media/fde.jpg",title:"FDE 企业 AI 驻场服务介绍"}},{title:"MV《星海问道》《一光日》",tag:"AI MV",poster:"media/mv.jpg",media:{kind:"video",src:"media/mv.mp4",poster:"media/mv.jpg",title:"AI MV 连播：深空 2.0 主题曲《星海问道》+《一光日》（各 1 分钟）"}},{title:"AI 电影级短片",tag:"AI 视频",poster:"media/aifilm.jpg",media:{kind:"video",src:"media/aifilm.mp4",poster:"media/aifilm.jpg",title:"AI 电影级短片"}},{title:"《暗夜入侵》白模预演→成片",tag:"AI 视频",poster:"media/night.jpg",media:{kind:"video",src:"media/night.mp4",poster:"media/night.jpg",title:"《暗夜入侵》：路线图 + 白模预演 → AI 成片"}},{title:"AI 游戏开发",tag:"AI 游戏",poster:"media/game.jpg",media:{kind:"video",src:"media/game.mp4",poster:"media/game.jpg",title:"AI 游戏开发"}},{title:"企业 AI 赋能方案",tag:"企业落地",poster:"img/e_office.webp",goto:"dirE"}],Rs=t=>({...t,src:t.kind==="iframe"?t.src:m(t.src),poster:t.poster?m(t.poster):void 0,fallback:t.fallback?m(t.fallback):void 0}),es=new N;let V=0;const Ns={id:"wall",title:"我们用 AI 真做出来的",minutes:15,scene:"wall",recSeconds:10,notes:`先放起士妙动宣传片（点第一张卡，全屏带声音）。
然后逐张点开：FDE、MV 连播（2 分钟）、AI 电影级短片、《暗夜入侵》白模预演→成片、AI 游戏开发；最后一张「企业 AI 赋能方案」跳到 FDE 段。
要点：今天看到的每个画面，都是团队用 AI 真做出来的项目，不是素材网的图。
鼠标停在环上会暂停旋转。`,build(t){const e=U.length,i=U.map((n,l)=>`
      <button class="wcard" data-i="${l}" style="--i:${l};--n:${e}">
        <img src="${m(n.poster)}" alt="${o(n.title)}" loading="lazy" width="480" height="270">
        <span class="wtag">${o(n.tag)}</span>
        <span class="wtitle">${o(n.title)}</span>
        <span class="wplay">${n.goto!==void 0?"查看 →":"▶"}</span>
      </button>`).join(""),s=I(`
      <div class="wall">
        <div class="wall-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 1 · 开场 · 真实作品 · 15 分钟</div>
          <h1 class="h1" data-a style="--d:.15s">我们用 AI <em>真做出来的</em></h1>
          <p class="lead" data-a style="--d:.3s">下面每一个画面，都是我们团队用 AI 真做出来的项目。点开任意一张，全屏播放。</p>
        </div>
        <div class="ring-wrap"><div class="ring">${i}</div></div>
      </div>`);return E(s,".wcard").forEach(n=>n.addEventListener("click",()=>{const l=U[Number(n.dataset.i)];l&&(l.goto!==void 0?t.gotoId(l.goto):l.media&&t.openMedia(Rs(l.media)))})),s},enter(t,e){const i=t.querySelector(".ring"),s=E(t,".wcard");let n=!1;i.onmouseenter=()=>{n=!0},i.onmouseleave=()=>{n=!1};const l=e.portrait?300:700,p=s.length;let d=performance.now();V=-18,es.loop(a=>{const c=Math.min(.05,(a-d)/1e3);d=a,n||(V+=c*(e.rec?9:6)),s.forEach((r,y)=>{const f=(y/p*360+V)*Math.PI/180,b=Math.sin(f)*l,k=(Math.cos(f)-1)*(e.portrait?520:760),v=(Math.cos(f)+1)/2;r.style.transform=`translate(-50%,-50%) translate3d(${b.toFixed(1)}px,${((1-v)*-60).toFixed(1)}px,${k.toFixed(1)}px) rotateY(${(-Math.sin(f)*24).toFixed(1)}deg)`,r.style.zIndex=String(Math.round(v*100)),r.style.opacity=(.35+v*.65).toFixed(3),r.style.filter=`brightness(${(.45+v*.6).toFixed(3)})`})})},leave(){es.clear()}},Os={id:"loop",title:"企业怎么落地：我们的闭环",minutes:6,scene:"loop",recSeconds:12,notes:`先讲为什么企业自己做不起来：缺清晰可量化的场景、数据基础薄弱，需要有人进场「翻译」需求（这就是 FDE，前线部署工程师）。
再讲闭环五步：诊断 → 1 个月试点 → 推广 → 培养接手的人 → 运维陪跑。重点是第 4 步：我们不只帮你做，还帮你培养以后能维护的人。
右下是正在进行的案例：首个 FDE 客户 12 月启动调研。客户名称未获同意前不要说。
一句话：我们帮企业把 AI 用进业务，再把能接手的人培养出来。`,build(){const t=ts.length,e=268,i=360,s=360,n=ts.map((p,d)=>{const a=(-90+d*360/t)*Math.PI/180,c=i+Math.cos(a)*e,r=s+Math.sin(a)*e;return`<div class="lnode${d===3?" gold":""}" data-a style="left:${c.toFixed(0)}px;top:${r.toFixed(0)}px;--d:${(.5+d*.3).toFixed(2)}s"><b>${d+1}</b><strong>${o(p.k)}</strong><span>${o(p.v)}</span></div>`}).join(""),l=Ds.map(p=>`<p>${o(p.text)}${S(p.src)}</p>`).join("");return I(`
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
          ${n}
        </div>
      </div>`)}},O=t=>t.map(e=>/^[A-Za-z]+$/.test(e)?new RegExp(`(^|[^A-Za-z])${e}([^A-Za-z]|$)`,"i"):new RegExp(e,"i")),_s=[{id:"P1",name:"技术选型 / FAE 助手",desc:"AI 读询盘、查型号库、起草推荐与回复；工程师最后核对。",step:"先把规格书和选型表整理进型号库",metrics:["询盘响应时长","工程师被打断次数","人审通过率"],kw:O(["选型","替代","参数","FAE","技术问答"])},{id:"P2",name:"文档与认证助手",desc:"AI 从资料库找文件、预填问卷与审核材料；负责人确认后提交。",step:"先把常用认证文件和历史问卷整理成资料库",metrics:["文件准备工时","退回补件次数","人审通过率"],kw:O(["规格书","认证","UL","RoHS","问卷","审核","承认书"])},{id:"P3",name:"多语言询报价与客户沟通",desc:"AI 起草多语言邮件、报价草稿与跟进提醒；价格由业务确认。",step:"先把常用询报价邮件整理成模板和话术库",metrics:["询盘首次回复时长","跟进遗漏次数","人审通过率"],kw:O(["询价","报价","邮件","英文","越南","翻译","跟进"])},{id:"P4",name:"AIGC 内容工厂",desc:"AI 按卖点批量出主图、详情页、短视频初稿；运营挑选和修改。",step:"先挑一组商品，把卖点和素材整理成标准资料",metrics:["素材出稿时长","返工次数","人审通过率"],kw:O(["主图","详情页","短视频","listing","电商","内容"])}],as={id:"G",name:"通用流程助手（客服 / 内部问答 / 报表整理）",desc:"AI 按资料回答常见问题、整理报表初稿；负责人抽查确认。",step:"先把最常被问的问题和标准答案整理成一份清单",metrics:["问题处理时长","重复提问次数","人审通过率"],kw:[]},qs=[{k:"有资料可学",words:["资料","文档","表","记录","规格书","历史"]},{k:"规则清楚",words:["规则","标准","流程","模板","固定","选型表","选型指南","对照表","替代表","参数表"]},{k:"有人把关",words:["审核","确认","工程师","主管","把关"]}];function Bs(t,e,i){const s=_s.map((v,A)=>({s:v,i:A,n:v.kw.filter(C=>C.test(t)).length})).filter(v=>v.n>0);s.sort((v,A)=>A.n-v.n||v.i-A.i);const n=s.length?s.slice(0,2).map(v=>v.s):[as],l=v=>{let A=e.indexOf(v);for(;A>=0;){if(!/(没有|没|无|缺|不)[^，。,；;]{0,2}$/.test(e.slice(Math.max(0,A-4),A)))return!0;A=e.indexOf(v,A+1)}return!1},p=qs.map(v=>{const A=[...v.words].sort((C,x)=>x.length-C.length).find(l)??null;return{k:v.k,ok:A!==null,hit:A}}),d=p[0]?.ok??!1,a=p[1]?.ok??!1,c=p[2]?.ok??!1;let r,y;d?a?(r="适合先试点",y=c?"资料、规则、把关人都在，可以挑这件事做 1 个月试点。":"资料和规则都在；试点前先定好由谁来最后确认。"):(r="先理清规则",y="资料有了，先把判断规则写清楚（哪些是硬条件、什么情况转人工），再开始试点。"):(r="先补资料",y="AI 要有东西可学：先把散在各处的文件、表格、历史记录收拢起来。");const f=n[0]??as,b=i.trim(),k=[];for(const v of[...f.metrics.slice(0,2),...n[1]?.metrics??[],...f.metrics])!k.includes(v)&&k.length<3&&k.push(v);return{scenes:n,fit:p,verdict:r,verdictNote:y,step:b||f.step,stepFromUser:!!b,metrics:k}}const Hs=[{k:"哪件事最花时间？",hint:"每天、每周重复做，最占人力的一件事"},{k:"能不能交给 AI？",hint:"有没有资料可学、规则清不清楚、出错谁把关"},{k:"先做哪一步？",hint:"1 个月试点，第一步先做什么"}],_="bootcamp-diag-v1",Gs=[{name:"替代料询问",a:["每天回客户替代料询问","有规格书和选型表，最后工程师确认","先把规格书整理进去"]},{name:"海外询报价",a:["每天用英文回海外询价邮件、跟进报价","有历史报价单和邮件模板，业务主管审核","先把常见询价整理成模板"]}];let P=null;const Us={id:"diag",title:"现场诊断",minutes:5,scene:"diag",recSeconds:8,notes:`请一位企业主现场回答三问，主讲点栏位直接打字记录（Esc 退出输入，翻页键恢复）。
若现场没人愿意上台：点「载入演示案例」（替代料询问）或「案例 2 · 询报价」，三栏自动填好，再点「生成诊断」演示一遍。
问完点「生成诊断」（或按 D），用 1 分钟读结果卡，再引导扫码登记。
结果卡是本机规则生成的现场初步判断：不报价、不承诺效果。记录只存在这台电脑浏览器里；「清空记录」可擦掉。`,build(t){const e=Hs.map((i,s)=>`
      <div class="dg-col" data-a style="--d:${(.3+s*.18).toFixed(2)}s">
        <div class="dg-q"><b>${s+1}</b><strong>${o(i.k)}</strong></div>
        <p class="dg-hint">${o(i.hint)}</p>
        <textarea class="dg-in" data-i="${s}" placeholder="现场记录…" spellcheck="false" ${t.preview?'readonly tabindex="-1"':""}></textarea>
      </div>`).join("");return I(`
      <div class="diag">
        <div class="dg-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 方向 D · FDE · 现场诊断 · 5 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">现场诊断：<em>三个问题</em></h1>
          <p class="lead" data-a style="--d:.25s">FDE 进企业第一天问的，就是这三件事。</p>
        </div>
        <div class="dg-body"><div class="dg-cols">${e}</div><div class="dg-res" hidden></div></div>
        <div class="dg-tools"><span class="dg-msg" aria-live="polite"></span><button class="dg-case" type="button" data-c="0" title="填入演示案例 1：替代料询问">载入演示案例</button><button class="dg-case alt" type="button" data-c="1" title="填入演示案例 2：海外询报价">案例 2 · 询报价</button><button class="dg-go" type="button" title="快捷键 D">生成诊断 <kbd>D</kbd></button><button class="dg-clear" type="button">清空记录</button></div>
      </div>`)},enter(t,e){const i=E(t,".dg-in"),s=$(t,".dg-res"),n=$(t,".dg-msg");let l=[];try{l=JSON.parse(localStorage.getItem(_)??"[]")}catch{l=[]}const p=()=>{s.hidden=!0,s.innerHTML="",t.classList.remove("dg-showing")};i.forEach((a,c)=>{a.value=l[c]??"",a.oninput=()=>{n.textContent="",n.classList.remove("ok");try{localStorage.setItem(_,JSON.stringify(i.map(r=>r.value)))}catch{}},a.onkeydown=r=>{r.key==="Escape"&&(r.stopPropagation(),a.blur())}}),p(),n.textContent="";const d=()=>{const a=i.map(v=>v.value.trim()),[c="",r="",y=""]=a,f=[0,1].filter(v=>!a[v]);if(f.length){n.classList.remove("ok"),n.textContent=`先填写第 ${f.map(v=>v+1).join("、")} 栏，再生成诊断`,i[f[0]??0]?.focus();return}n.textContent="",n.classList.remove("ok");const b=Bs(c,r,y),k=b.verdict==="适合先试点"?"go":"wait";s.innerHTML=`
        <div class="dr-head" data-a style="--d:0s"><strong>初步诊断</strong><span class="dr-flag">现场初步判断，需面谈确认</span><button class="dr-close" type="button">返回三问</button></div>
        <div class="dr-grid">
          <div class="dr-box" data-a style="--d:.08s"><h3><b>1</b>场景归类</h3>
            ${b.scenes.map((v,A)=>`<div class="dr-scene${A?" sub":""}">${v.id==="G"?"":`<em>${v.id}</em>`}<span>${o(v.name)}</span></div>`).join("")}
            <p class="dr-desc">${o(b.scenes[0]?.desc??"")}</p>
            <p class="dr-src">依据第 1 栏：「${o(c.slice(0,40))}${c.length>40?"…":""}」</p></div>
          <div class="dr-box" data-a style="--d:.16s"><h3><b>2</b>AI 适合度</h3>
            <ul class="dr-fit">${b.fit.map(v=>`<li class="${v.ok?"ok":"tbd"}"><i>${v.ok?"✓":"?"}</i><span>${o(v.k)}</span><small>${v.ok?"提到「"+o(v.hit??"")+"」":"待确认"}</small></li>`).join("")}</ul>
            <p class="dr-verdict ${k}"><strong>${o(b.verdict)}</strong>${o(b.verdictNote)}</p></div>
          <div class="dr-box gold" data-a style="--d:.24s"><h3><b>3</b>建议的 1 个月试点</h3>
            <p class="dr-step"><small>第一步${b.stepFromUser?"（企业主原话）":"（建议）"}</small>${o(b.step)}</p>
            <ol class="dr-plan"><li><b>第 1 周</b>整理资料、写清规则</li><li><b>第 2–3 周</b>AI 起草、人来确认，边用边调</li><li><b>第 4 周</b>按下面的指标复盘，决定扩不扩</li></ol></div>
        </div>
        <div class="dr-foot" data-a style="--d:.32s">
          <div class="dr-metrics"><h3><b>4</b>验收看什么</h3><div>${b.metrics.map(v=>`<span>${o(v)}</span>`).join("")}</div></div>
          <div class="dr-next"><h3><b>5</b>下一步</h3><button class="dr-go" type="button">扫码登记，预约 2 周场景诊断 →</button></div>
        </div>`,s.hidden=!1,t.classList.add("dg-showing"),$(s,".dr-close").onclick=p,$(s,".dr-go").onclick=()=>e.gotoId("need")};$(t,".dg-go").onclick=d,E(t,".dg-case").forEach(a=>{a.onclick=()=>{const c=Gs[Number(a.dataset.c)];if(c){i.forEach((r,y)=>{r.value=c.a[y]??""});try{localStorage.setItem(_,JSON.stringify(i.map(r=>r.value)))}catch{}p(),n.textContent=`已载入演示案例：${c.name} → 点「生成诊断」`,n.classList.add("ok")}}}),$(t,".dg-clear").onclick=()=>{i.forEach(a=>{a.value=""}),p(),n.textContent="";try{localStorage.removeItem(_)}catch{}},P&&window.removeEventListener("keydown",P),P=a=>{if(e.preview||a.metaKey||a.ctrlKey||a.altKey)return;const c=a.target;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA"||c.isContentEditable)||(a.key==="d"||a.key==="D")&&(a.preventDefault(),s.hidden?d():p())},e.preview?P=null:window.addEventListener("keydown",P)},leave(t){t.querySelector(".dg-in:focus")?.blur(),P&&(window.removeEventListener("keydown",P),P=null)}},Vs={id:"packs",title:"企业可以先做的四件事",minutes:4,scene:"pack",recSeconds:10,notes:`四个标准化产品包，企业挑一件先做，按闭环「先诊断、再 1 个月试点」推进。
P1 就是刚才演示的选型助手，可点卡上「打开演示」。
不报价、不点名任何企业；交付原则念一遍：数据留在境内、AI 起草人来确认、先诊断再试点、看业务指标验收。`,build(){const t=Ms.map((i,s)=>`
      <div class="pk-card${i.demo?" on":""}" data-n="${String(s+1).padStart(2,"0")}" data-a style="--d:${(.35+s*.18).toFixed(2)}s">
        <div class="pk-top"><b>${o(i.id)}</b>${i.demo?`<a class="pk-demo" href="${m("demo.html")}" target="_blank" rel="noopener">刚才演示的就是这个 ↗</a>`:""}</div>
        <strong>${o(i.k)}</strong>
        <p>${o(i.v)}</p>
      </div>`).join(""),e=Ts.map(i=>`<span>${o(i)}</span>`).join("<i>·</i>");return I(`
      <div class="packs">
        <div class="pk-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 方向 D · FDE · 先做的四件事 · 4 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">企业可以<em>先做的四件事</em></h1>
          <p class="lead" data-a style="--d:.25s">四个标准化产品包：挑一件，先诊断，再做 1 个月试点。</p>
        </div>
        <div class="pk-grid">${t}</div>
        <div class="pk-rules" data-a style="--d:1.2s"><em>交付原则</em>${e}</div>
      </div>`)}},z={title:"重心从「造模型」转向「用模型」",src:"脉脉 2026.1–7 · 每经网 2026-09-16 [1]",rows:[{k:"行业落地 / FDE",v:"+1522.73%",note:"前线部署工程师岗位量同比增速，AI 技术类扩招第一",gold:!0},{k:"AI 应用开发",v:"60.97%",note:"占新发 AI 岗位比例；Agent 开发工程师最热招",gold:!0},{k:"技术底座（算力 / 模型）",v:"24.55%",note:"占新发 AI 岗位比例",gold:!1}]},is={text:"北上深杭合计贡献近 74% 的 AI 行业岗位需求",src:"猎聘 2026-07 [7]"},H=[{name:"北京",lon:116.4,lat:39.9,core:!0,dx:18,dy:-14,facts:[{text:"新发岗位 AI 渗透率 30.17%，全国第一",src:"脉脉 2026 春招 [3]"},{text:"AI 核心产业规模预计 4,500 亿元（2025）",src:"北京市经信局 2026-01 [14]"}]},{name:"上海",lon:121.47,lat:31.23,core:!0,dx:18,dy:14,facts:[{text:"AI 新发职位占比 18.99%，全国首位",src:"猎聘 2026-07 [7]"},{text:"AI 求职投递占比 24.74%，求职意向超过北京",src:"猎聘 2026-07 [7]"}]},{name:"杭州",lon:120.15,lat:30.27,core:!0,dx:16,dy:26,facts:[{text:"新发岗位 AI 渗透率 28.54%，全国第二",src:"脉脉 2026 春招 [3]"},{text:"AI+OPC 创业政策 2026-12-22 起施行",src:"杭州市政府办公厅 2026-11 [24]"}]},{name:"广州",lon:113.26,lat:23.13,core:!0,dx:-64,dy:-6,facts:[{text:"备案大模型 73 个，全国第三、全省第一",src:"大洋网 2026-05 [18]"},{text:"AI 相关企业超 2,100 家",src:"大洋网 2026-05 [18]"}]},{name:"深圳",lon:114.06,lat:22.54,core:!0,dx:18,dy:22,facts:[{text:"规上 AI 企业超 2,600 家；AI 核心产业营收约 2,200 亿元（2025）",src:"深圳政府在线 2026-04 [15]"},{text:"在深就业创业的台湾青年，符合规定的同等适用港澳青年就业创业细则",src:"深圳市人社局等 2026-01 [27]"}]},{name:"合肥",lon:117.27,lat:31.86,core:!1,dx:-58,dy:-8,facts:[{text:"新发 AI 岗位增速 +1570.37%，TOP10 城市最高",src:"脉脉 2026.1–7 [1]"}]},{name:"成都",lon:104.07,lat:30.67,core:!1,dx:-10,dy:26,facts:[{text:"新发 AI 岗位增速 +1159%，全国第二",src:"脉脉 2026.1–7 [1]"},{text:"建成 24 个 OPC 社区，入驻团队超 500 个",src:"川观新闻 2026-11 [19]"}]},{name:"苏州",lon:120.62,lat:31.3,core:!1,dx:-8,dy:-22,facts:[{text:"新发 AI 岗位增速 +1068%，全国第三",src:"脉脉 2026.1–7 [1]"}]},{name:"南京",lon:118.8,lat:32.06,core:!1,dx:-24,dy:-16,facts:[{text:"AI 相关企业 3,600 余家；约 30 个 OPC 社区",src:"南京市政府 2026-07 [20]"}]},{name:"武汉",lon:114.3,lat:30.59,core:!1,dx:-56,dy:4,facts:[{text:"AI 招聘增速 38.5%（2026H1）",src:"智联 2026-07 [5]"}]},{name:"长沙",lon:112.94,lat:28.23,core:!1,dx:-56,dy:4,facts:[{text:"AI 招聘增速 67.6%，新一线第一（2026H1）",src:"智联 2026-07 [5]"}]},{name:"福州",lon:119.3,lat:26.08,core:!1,dx:16,dy:4,facts:[{text:"发放算力消费券，支持两岸青年用 AI 做微短剧、直播电商",src:"福建省台办 2026-08 [32]"}]},{name:"厦门",lon:118.09,lat:24.48,core:!1,dx:16,dy:6,facts:[{text:"市级以上台青就业创业基地 26 家",src:"中国台湾网 2026-05 [31]"}]}],zs=[{id:"job",name:"找工作",who:"应届生、转行者",facts:[{text:"新发 AI 岗位里，AI 应用开发岗占 60.97%",src:"脉脉 2026.1–7 [1]"},{text:"深圳 2026 面向台青：1,920 个实习岗、2,492 个就业岗",src:"深圳政府在线 2026-04 [25]"}],warn:{text:"入门岗在收窄：游戏行业要求 3 年以上经验的岗位占 73.34%",src:"四川在线 2026-09 [41]"}},{id:"gig",name:"接单",who:"有作品、有客户来源的人",facts:[{text:"零售企业最想先用 AI 做：营销内容 73% · 知识库 65% · 智能客服 62%",src:"中国百货商业协会 2026-08 [35]"},{text:"59% 的企业偏好「先试用、达标再采购」",src:"中国百货商业协会 2026-08 [35]"}],warn:{text:"有从业者称小团队接单「七八成收不到尾款」：先学合同和分期收款",src:"每经网 2026-11 [10]"}},{id:"opc",name:"一人公司",who:"有行业资源、能承受风险的人",facts:[{text:"深圳 OPC 行动计划：建 10 个以上 OPC 社区，培育超千家 AI 创业企业",src:"深圳市工信局 2026-01 [23]"},{text:"人社部新工种「智能体开发员」已发布",src:"上海市政府 2026-09 [42]"}],warn:{text:"小微经营者 58.5% 因价格放弃或停止续费 AI：先做 1–2 个标杆客户",src:"赛迪智库×网商银行 2026-06 [34]"}}],ds={text:"零售企业最想先用 AI 做的三件事：营销内容生成 73% · 办公知识库 65% · 智能客服 62%",src:"中国百货商业协会 2026-08 [35]"},Ws=[{k:"定义问题",v:"知道要什么、为谁做、怎么算成功"},{k:"判断与审美",v:"能分辨好坏、真假、对错，敢否定 AI 的结果"},{k:"懂行",v:"领域知识决定 AI 能帮你走多远"},{k:"拆解与验收",v:"把大任务拆给 AI，再一步步检查和修正"},{k:"交付与负责",v:"把作品做完、交到客户手上，并承担结果"},{k:"学习速度和连接",v:"持续跟上新工具；有人脉、有信任、有客户"}],ns=["AI 能替你做事，但不能替你负责；","能给你答案，但不能替你提问。"],os={text:"自 2022 年起，美国要求「AI 流畅度」的招聘岗位增长约 11 倍",src:"麦肯锡 MGI《Workforce in motion》2026-09"},ls=102,Ks=124,cs=21,Qs=41.5,R=760,M=760,q=t=>(t-ls)/(Ks-ls)*R,B=t=>M-(t-cs)/(Qs-cs)*M*.92-30,W=new N;function rs(t){const e=H[t];return e?`<div class="cp-name">${o(e.name)}<small>${e.core?"存量核心":"增量城市"}</small></div>`+e.facts.map(i=>`<p class="cp-fact">${o(i.text)}${S(i.src)}</p>`).join(""):""}const Ys={id:"map",title:"人才缺口在哪一层",minutes:10,scene:"map",recSeconds:12,notes:`先讲左边城市星图：北上广深杭依次点亮，是 AI 岗位的存量核心；合肥、成都、苏州是增速最快的增量城市。点任一城市看数据。
再讲右边三层：重心已经从「造模型」转向「用模型」，应用开发占新发 AI 岗位六成，FDE 增速第一。
湾区机会：硬件终端、电商、游戏、出海、企业服务。
所有数字都标了来源；口径不同的数字不要横比。`,build(){const t=H.find(d=>d.name==="深圳"),e=t?q(t.lon):0,i=t?B(t.lat):0,s=H.filter(d=>d.name!=="深圳").map((d,a)=>`<path class="ml${d.core?" core":""}" style="--d:${(.6+a*.08).toFixed(2)}s" d="M${e.toFixed(0)},${i.toFixed(0)} Q${((e+q(d.lon))/2+40).toFixed(0)},${((i+B(d.lat))/2-60).toFixed(0)} ${q(d.lon).toFixed(0)},${B(d.lat).toFixed(0)}"/>`).join(""),n=Array.from({length:6},(d,a)=>`<line x1="0" x2="${R}" y1="${(a*M/5).toFixed(0)}" y2="${(a*M/5).toFixed(0)}"/>`).join("")+Array.from({length:6},(d,a)=>`<line y1="0" y2="${M}" x1="${(a*R/5).toFixed(0)}" x2="${(a*R/5).toFixed(0)}"/>`).join(""),l=H.map((d,a)=>`
      <g class="city${d.core?" core":""}" data-i="${a}" transform="translate(${q(d.lon).toFixed(0)},${B(d.lat).toFixed(0)})" style="--d:${(d.core?.3+a*.35:2.2+a*.1).toFixed(2)}s">
        <circle class="halo" r="${d.core?30:18}"/><circle class="dot" r="${d.core?9:5.5}"/>
        <text x="${d.dx}" y="${d.dy}">${o(d.name)}</text>
      </g>`).join(""),p=z.rows.map((d,a)=>`
      <div class="layer${d.gold?" gold":""}" data-a style="--d:${(.5+a*.25).toFixed(2)}s">
        <div class="lk">${o(d.k)}</div><div class="lv">${o(d.v)}</div><div class="ln">${o(d.note)}</div>
      </div>`).join("");return I(`
      <div class="map split">
        <div class="map-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 2 · 人才缺口 · 10 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">人才缺口在<em>哪一层</em>？</h1>
          <svg class="starmap" viewBox="-40 -20 ${R+80} ${M+40}" width="${R+80}" height="${M+40}" aria-label="城市星图（示意位置）">
            <g class="grid">${n}</g>
            <g class="mlines">${s}</g>
            ${l}
          </svg>
          <div class="map-note">城市星图 · 按经纬度示意位置，点城市看数据</div>
        </div>
        <div class="map-right">
          <div class="layers-title" data-a style="--d:.3s">${o(z.title)}</div>
          <div class="layers">${p}</div>
          <div class="layers-src" data-a style="--d:1.2s">${S(z.src)}</div>
          <div class="bay" data-a style="--d:1.4s"><b>${o(is.text)}</b>${S(is.src)}</div>
          <div class="city-panel" data-a style="--d:1.6s">${rs(4)}</div>
          <div class="bay-chips" data-a style="--d:1.8s"><span>湾区机会</span>硬件终端 · 电商 · 游戏 · 出海 · 企业服务</div>
        </div>
      </div>`)},enter(t,e){const i=t.querySelector(".city-panel"),s=E(t,".city"),n=d=>{s.forEach(a=>a.classList.toggle("sel",Number(a.dataset.i)===d)),i.classList.remove("swap"),i.offsetWidth,i.classList.add("swap"),i.innerHTML=rs(d)};s.forEach(d=>{d.onclick=()=>{W.clear(),n(Number(d.dataset.i))}}),n(4);const l=[4,0,1,3,2,5,6];let p=0;W.every(e.rec?1600:4500,()=>{p=(p+1)%l.length,n(l[p]??4)})},leave(){W.clear()}},ps=J("A"),vs=new N,Zs={id:"dirA",title:"方向 A · AIGC 视觉与 ComfyUI",minutes:25,scene:"A",recSeconds:10,notes:`拖动中间滑杆：左边是 AI 过程（线稿 / 结构），右边是成品商业视觉。
右下角小屏是 AIGC 视觉作品连播（ComfyUI 工作流、纹样设计等，1 分 19 秒），点开全屏带声音。
现场演示：10 分钟出一张电商主图 + 一套能反复用的出图工作流。
提醒：纯「出图」岗在被压价，要会工作流、角色一致性和商业交付规范。`,build(t){const e=I(`
      <div class="dir split">
        ${X(ps,{eyebrow:"PART 3 · 方向 A · 合作讲师 · 25 分钟",badge:"合作讲师主讲"})}
        <div class="dir-vis">
          <div class="compare" data-a style="--d:.3s">
            <img class="cmp-final" src="${m("img/a_final.webp")}" alt="商业视觉成品" width="1312" height="816">
            <div class="cmp-line"><img src="${m("img/a_line.webp")}" alt="AI 过程线稿" width="1312" height="816"></div>
            <div class="cmp-bar"><i></i><b>⇆</b></div>
            <span class="cmp-l">AI 过程</span><span class="cmp-r">商业成品</span>
          </div>
          <button class="a-screen" data-a style="--d:.8s" aria-label="全屏播放 AIGC 视觉作品"><video data-auto src="${m("media/aigc.mp4")}" poster="${m("media/aigc.jpg")}" muted loop playsinline preload="none"></video><span>AIGC 视觉作品 · 点开全屏（有声）</span></button>
          <p class="live" data-a style="--d:1s">${ps.live}</p>
        </div>
      </div>`);return e.querySelector(".a-screen")?.addEventListener("click",()=>t.openMedia({kind:"video",src:m("media/aigc.mp4"),poster:m("media/aigc.jpg"),title:"方向 A · AIGC 视觉作品（ComfyUI 工作流、纹样设计、商业视觉）"})),e},enter(t,e){const i=t.querySelector(".compare"),s=c=>{i.style.setProperty("--p",(ks(c,0,1)*100).toFixed(2)+"%")};let n=!1,l=!0;const p=c=>{const r=i.getBoundingClientRect();s((c.clientX-r.left)/r.width)};i.onpointerdown=c=>{n=!0,l=!1,i.setPointerCapture(c.pointerId),p(c)},i.onpointermove=c=>{n&&p(c)},i.onpointerup=()=>{n=!1},s(1);const d=performance.now(),a=e.rec?7e3:4200;vs.loop(c=>{if(!l)return!1;const r=(c-d)/a;if(r>=1)return s(.5),!1;const y=r<.15?1:r<.6?1-(r-.15)/.45:(r-.6)/.4*.5;return s(.02+y*.96*(r<.6,1)),!0})},leave(){vs.clear()}},ms=J("B"),F=[{title:"起士妙动企业宣传片",src:"media/promo.mp4",poster:"media/promo.jpg"},{title:"AI MV 连播",src:"media/mv.mp4",poster:"media/mv.jpg"},{title:"AI 电影级短片",src:"media/aifilm.mp4",poster:"media/aifilm.jpg"},{title:"《暗夜入侵》白模预演→成片",src:"media/night.mp4",poster:"media/night.jpg",contain:!0}],gs=new N,Js={id:"dirB",title:"方向 B · AI 视频、短视频与数字人",minutes:25,scene:"B",recSeconds:10,notes:`鼠标停在下方胶片上，大屏就切到那支片子（静音）。点大屏可全屏带声音播放。
现场拆解：起士妙动宣传片从一句创意到成片的五步。
提醒：AI 漫剧低端承制在打价格战，有价值的是导演 / 分镜 / 叙事能力和企业营销视频。不要说「零基础接单月入过万」。`,build(t){const e=[...F,...F].map((n,l)=>`
      <div class="fcell" data-i="${l%F.length}"><img src="${m(n.poster)}" alt="${o(n.title)}" loading="lazy" width="320" height="180"><span>${o(n.title)}</span></div>`).join(""),i=I(`
      <div class="dir split">
        ${X(ms,{eyebrow:"PART 3 · 方向 B · 合作讲师 · 25 分钟",badge:"合作讲师主讲"})}
        <div class="dir-vis">
          <div class="monitor" data-a style="--d:.3s">
            <video class="mon-v" data-auto muted loop playsinline preload="none" src="${m(F[0].src)}" poster="${m(F[0].poster)}"></video>
            <div class="mon-cap"><i>●</i> <span>${o(F[0].title)}</span><b>点击全屏播放（有声）</b></div>
          </div>
          <p class="live" data-a style="--d:1s">${ms.live}</p>
        </div>
        <div class="filmstrip" data-a style="--d:.7s"><div class="ftrack">${e}</div></div>
      </div>`),s=$(i,".monitor");return s.addEventListener("click",()=>{const n=Number(s.dataset.i??0),l=F[n];l&&t.openMedia({kind:"video",src:m(l.src),poster:m(l.poster),title:l.title,vertical:l.vertical})}),i},enter(t,e){const i=$(t,".monitor"),s=$(t,".mon-v"),n=$(t,".mon-cap span"),l=E(t,".fcell");let p=0;const d=a=>{if(a===p&&s.getAttribute("src"))return;const c=F[a];c&&(p=a,i.dataset.i=String(a),i.classList.toggle("vert",!!(c.vertical||c.contain)),s.poster=m(c.poster),s.src=m(c.src),s.muted=!0,s.play().catch(()=>{}),n.textContent=c.title,l.forEach(r=>r.classList.toggle("on",Number(r.dataset.i)===a)))};if(i.dataset.i="0",l.forEach(a=>{a.onmouseenter=()=>d(Number(a.dataset.i)),a.onclick=()=>d(Number(a.dataset.i))}),l.forEach(a=>a.classList.toggle("on",Number(a.dataset.i)===0)),e.rec){let a=0;gs.every(2500,()=>{a=(a+1)%F.length,d(a)})}},leave(){gs.clear()}},K=[{src:"media/promo.mp4",poster:"media/promo.jpg",t:"起士妙动企业宣传片"},{src:"media/fde.mp4",poster:"media/fde.jpg",t:"FDE 企业 AI 驻场服务"},{src:"media/mv.mp4",poster:"media/mv.jpg",t:"MV《星海问道》《一光日》"},{src:"media/aifilm.mp4",poster:"media/aifilm.jpg",t:"AI 电影级短片"},{src:"media/night.mp4",poster:"media/night.jpg",t:"《暗夜入侵》白模预演→成片"},{src:"media/game.mp4",poster:"media/game.jpg",t:"AI 游戏开发"}],hs=new N,Xs={id:"tea",title:"下午茶 15:50–16:20",minutes:30,scene:"tea",recSeconds:8,isBreak:!0,notes:`茶歇等待屏：第 2 页作品墙 6 支视频自动连播，约 12 分 45 秒一轮，循环。默认静音，点画面开声音。
16:15 提醒大家回座，16:20 接 AI 产品开发。`,build(){return I(`
      <div class="tea">
        <div class="tea-show"><video class="tea-v" muted playsinline preload="auto"></video><span class="tea-cap"></span><span class="tea-snd">🔇 点画面开声音</span></div>
        <div class="tea-text">
          <div class="eyebrow" data-a style="--d:.05s">茶歇 · 15:50–16:20</div>
          <h1 class="h1" data-a style="--d:.15s">下午茶<em>时间</em></h1>
          <p class="lead" data-a style="--d:.3s">这些都是我们用 AI 真做出来的项目。</p>
          <div class="tea-next" data-a style="--d:.5s"><small>16:20 继续</small><strong>C · AI 产品开发 → D · FDE 企业落地</strong></div>
        </div>
      </div>`)},enter(t){const e=t.querySelector(".tea-v"),i=t.querySelector(".tea-cap"),s=t.querySelector(".tea-snd");let n=-1;const l=()=>{n=(n+1)%K.length;const p=K[n];e.classList.remove("on"),hs.after(250,()=>{e.poster=m(p.poster),e.src=m(p.src),i.textContent=`${n+1} / ${K.length} · ${p.t}`,e.play().catch(()=>{e.muted=!0,e.play().catch(()=>{})}),e.classList.add("on")})};e.onended=l,e.onerror=l,t.querySelector(".tea-show").onclick=()=>{e.muted=!e.muted,s.textContent=e.muted?"🔇 点画面开声音":"🔊 点画面静音",e.paused&&e.play().catch(()=>{})},l()},leave(t){hs.clear();const e=t?.querySelector(".tea-v");e&&(e.pause(),e.removeAttribute("src"),e.load())}},st=[{k:"把业务需求做成工具",v:"内部助手、小程序、数据看板，接进现有系统"},{k:"搭会干活的智能体",v:"接知识库和表格，能调用工具；答不了的转给人"},{k:"做互动内容与小游戏",v:"品牌互动页、培训小游戏、浏览器里就能打开的 3D 展示"}],Q=[{tab:"AI 游戏开发",src:"media/game.mp4",poster:"media/game.jpg",title:"AI 游戏开发",live:!0},{tab:"3D 建模 · 27 个模型",src:"media/n4d.mp4",poster:"media/n4d.jpg",title:"用文字生成 27 个 3D 模型，搭了一个能逛的云南秋天（Neural4D × 浏览器实时 3D）",live:!1},{tab:"黑客松作品",src:"media/hack.mp4",poster:"media/hack.jpg",title:"黑客松作品：铸造台——法杖从熔岩里烧铸成形（Lux3D 武器库）",live:!1}],tt=["企业数字化 / IT 部门","AI 应用与软件外包公司","游戏与互动内容公司","自己做产品、接项目"],et=[{who:"q",t:"客户询盘：要替代某品牌 4.7µH 功率电感，Isat ≥3A，4×4 以内，车规优先。"},{who:"a",t:"已提取 5 项参数，库里 3 款符合，对比表已生成，不符合项标红。"},{who:"q",t:"客户还问了价格和交期。"},{who:"a",t:"资料里没有，已标「需业务确认」，不编造。回复草稿请工程师确认后发送。"}],at={id:"product",title:"AI 产品开发",minutes:25,scene:"product",recSeconds:12,notes:`主线：一个小团队用 AI 做出能上线的产品——应用、智能体、游戏是同一套本事。
左卡：元器件选型与替代料助手，点「打开演示」在新标签打开 demo.html（示例数据，断网可用）。
右卡：AI 游戏开发三个作品，点下方标签切换——① AI 游戏开发实机画面；② 3D 建模：用文字生成 27 个 3D 模型、搭出能逛的云南秋天（Neural4D，1 分 43 秒）；③ 黑客松作品：铸造台，法杖从熔岩里烧铸成形（4 分 37 秒）。点画面或「全屏」带声音播放当前作品。
底部：企业需要这种人做什么 + 去哪工作。提醒：讲工程方法，不要讲成「玩工具」。`,build(t){const e=et.map((d,a)=>`<div class="pa-msg ${d.who}" data-a style="--d:${(.7+a*.25).toFixed(2)}s">${o(d.t)}</div>`).join(""),i=st.map((d,a)=>`<div class="pd-item" data-a style="--d:${(1.4+a*.12).toFixed(2)}s"><b>${a+1}</b><div><strong>${o(d.k)}</strong><span>${o(d.v)}</span></div></div>`).join(""),s=tt.map(d=>`<span>${o(d)}</span>`).join(""),n=I(`
      <div class="product">
        <div class="pr-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 4 · 企业需要的人 · 方向 C · AI 产品开发 · 25 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">一个小团队，用 AI 做出<em>能上线的产品</em></h1>
        </div>
        <div class="pr-works">
          <div class="pw pw-agent" data-a style="--d:.35s">
            <div class="pw-top"><span class="pw-tag">作品 1 · 智能体</span><strong>元器件选型与替代料助手</strong><a class="btn pw-open" href="${m("demo.html")}" target="_blank" rel="noopener">打开演示 ↗</a></div>
            <div class="pa-screen">
              <div class="pa-side"><b>选型助手</b><span class="on">询盘解析</span><span>型号比对</span><span>回复草稿</span><span>转工程师</span></div>
              <div class="pa-chat">${e}<div class="pa-note">示例数据 · 非真实厂商型号 · 对话为示意</div></div>
            </div>
            <div class="pw-chips"><span>提取参数</span><span>比对型号库</span><span>工程师确认后发送</span></div>
          </div>
          <div class="pw pw-game" data-a style="--d:.5s">
            <div class="pw-top"><span class="pw-tag">作品 2 · 游戏</span><strong>AI 游戏开发 · 三个作品</strong></div>
            <div class="pg-screen" role="button" tabindex="0" aria-label="全屏播放当前作品">
              ${Q.map((d,a)=>`<div class="pg-pane${a===0?" on":""}" data-p="${a}">${d.live?`<video data-auto src="${m(d.src)}" poster="${m(d.poster)}" muted loop playsinline preload="none" width="1280" height="720"></video>`:`<img src="${m(d.poster)}" alt="${o(d.title)}" loading="lazy" width="1280" height="720">`}<i class="pg-play">▶</i></div>`).join("")}
            </div>
            <div class="pg-tabs">
              ${Q.map((d,a)=>`<button class="pg-tab${a===0?" on":""}" data-t="${a}"><b>${a+1}</b>${o(d.tab)}</button>`).join("")}
              <button class="btn pg-full">▶ 全屏（有声）</button>
            </div>
          </div>
        </div>
        <div class="pr-do">
          <div class="pd-title" data-a style="--d:1.3s">企业需要这种人做什么</div>
          <div class="pd-list">${i}</div>
        </div>
        <div class="pr-where" data-a style="--d:1.8s"><em>去哪工作</em>${s}</div>
      </div>`);let l=0;const p=()=>{const d=Q[l];d&&t.openMedia({kind:"video",src:m(d.src),poster:m(d.poster),title:d.title})};return E(n,".pg-tab").forEach(d=>d.addEventListener("click",()=>{l=Number(d.dataset.t),E(n,".pg-tab").forEach(a=>a.classList.toggle("on",a===d)),E(n,".pg-pane").forEach(a=>a.classList.toggle("on",Number(a.dataset.p)===l))})),$(n,".pg-full").addEventListener("click",p),$(n,".pg-screen").addEventListener("click",p),n}},it=J("D"),us=["产品手册","客服记录","合同","报价单","会议纪要","销售表格","制度文件","员工 FAQ"],$s=["7×24 客服回复","自动周报","营销图文","知识库问答","培训讲解视频","数据看板"],dt=[["需求诊断","挑最费人力的流程"],["1 个月试点","做出能用的工具"],["培训上手","员工自己会用、会改"],["复盘推广","对比数据再推广"]],ys=new N,nt={id:"dirE",title:"FDE · 企业 AI 实施顾问",minutes:8,scene:"E",recSeconds:10,notes:`FDE = 前线部署工程师：进企业现场，把业务需求做成能用的 AI。
左下小屏是第 2 页那支「FDE 企业 AI 驻场服务」视频（静音循环），点开全屏带声音。
中间的「文档球」：左边企业的零散资料（青色）被吸进去，右边吐出成品（金色）。
下方是起士妙动企业 AI 赋能方案的四步：诊断 → 试点 → 培训 → 推广。不做大而全的转型，先挑一个流程，做 1 个月试点。
数据：零售企业最想先用 AI 做营销内容、知识库、智能客服。
提醒：要讲清风险——尾款难收、不要变成「AI 总裁班」式空讲。`,build(t){const e=dt.map((s,n)=>`<div class="estep" data-a style="--d:${(.9+n*.15).toFixed(2)}s"><b>${n+1}</b><div><strong>${o(s[0]??"")}</strong><span>${o(s[1]??"")}</span></div></div>`).join(""),i=I(`
      <div class="dir split">
        ${X(it,{eyebrow:"PART 5 · 企业需要的人 · 方向 D · FDE · 8 分钟",tagLabel:"方向 D · FDE",name:"企业 AI 实施顾问",lines:["进场看业务，把需求「翻译」成能用的 AI 工具。","先挑一个流程做试点，再带员工上手、持续运维。"],jobs:"AI 实施顾问（FDE） · AI 训练师 · 内部 AI 负责人"})}
        <div class="dir-vis">
          <div class="orb" data-a style="--d:.3s">
            <img src="${m("img/e_office.webp")}" alt="" width="1920" height="1071">
            <canvas width="1560" height="840"></canvas>
            <span class="orb-l">企业的零散资料</span><span class="orb-r">交付的成品</span>
          </div>
          <div class="esteps">${e}</div>
          <p class="efact" data-a style="--d:1.5s">${o(ds.text)}${S(ds.src)}</p>
        </div>
        <button class="a-screen e-screen" data-a style="--d:1.2s" aria-label="全屏播放 FDE 企业 AI 驻场服务介绍"><video data-auto src="${m("media/fde.mp4")}" poster="${m("media/fde.jpg")}" muted loop playsinline preload="none"></video><span>FDE 企业 AI 驻场服务 · 点开全屏（有声）</span></button>
      </div>`);return i.querySelector(".e-screen")?.addEventListener("click",()=>t.openMedia({kind:"video",src:m("media/fde.mp4"),poster:m("media/fde.jpg"),title:"FDE 企业 AI 驻场服务介绍"})),i},enter(t,e){const i=$(t,".orb canvas"),s=i.getContext("2d");if(!s)return;const n=1040,l=560,p=i.width/n,d=n*.5,a=l*.5,c=[];let r=0,y=0,f=0,b=0;const k=performance.now(),v=C=>`600 ${C}px "NotoSC","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif`,A=(C,x,G,w,D,h)=>{s.save(),s.globalAlpha=w,s.translate(C,x),s.scale(D,D),s.font=v(20);const g=s.measureText(G).width+34;s.fillStyle=h?"rgba(40,30,6,0.85)":"rgba(8,24,52,0.85)",s.strokeStyle=h?"#FFC72C":"#6EC8FF",s.lineWidth=1.5,s.beginPath(),s.roundRect(-g/2,-19,g,38,10),s.fill(),s.stroke(),s.fillStyle=h?"#FFE08A":"#CFEBFF",s.textAlign="center",s.textBaseline="middle",s.fillText(G,0,1),s.restore()};ys.loop(C=>{const x=(C-k)/1e3;s.setTransform(p,0,0,p,0,0),s.clearRect(0,0,n,l),x-r>(e.rec?.38:.55)&&(r=x,c.push({born:x,label:us[f++%us.length]??"",y0:40+Math.random()*(l-80),lane:0,kind:"in"})),x>1.4&&x-y>(e.rec?.75:1.05)&&(y=x,c.push({born:x,label:$s[b++%$s.length]??"",y0:0,lane:b%5,kind:"out"})),s.globalCompositeOperation="lighter";for(const h of c){const g=(x-h.born)/2.6;if(h.kind==="in"){const u=(1-g)*1.6,L=30+(d-30)*g+Math.cos(g*6+h.y0)*40*(1-g)*u,j=h.y0+(a-h.y0)*g*g+Math.sin(g*6+h.y0)*30*(1-g);s.strokeStyle=`rgba(110,200,255,${(.25*(1-g)).toFixed(3)})`,s.lineWidth=2,s.beginPath(),s.moveTo(L,j),s.quadraticCurveTo((L+d)/2,(j+a)/2-30,d,a),s.stroke()}}const w=96*(1+Math.sin(x*2.4)*.04),D=s.createRadialGradient(d,a,8,d,a,w*2.3);D.addColorStop(0,"rgba(255,240,200,0.9)"),D.addColorStop(.25,"rgba(110,200,255,0.55)"),D.addColorStop(1,"rgba(110,200,255,0)"),s.fillStyle=D,s.beginPath(),s.arc(d,a,w*2.3,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(180,230,255,0.55)",s.lineWidth=1.2;for(let h=0;h<6;h++){const g=Math.abs(Math.cos(x*.8+h*.52))*w;s.beginPath(),s.ellipse(d,a,g,w,0,0,Math.PI*2),s.stroke()}for(let h=1;h<5;h++){const g=-w+2*w*h/5,u=Math.sqrt(w*w-g*g);s.beginPath(),s.ellipse(d,a+g,u,u*.18,0,0,Math.PI*2),s.stroke()}s.globalCompositeOperation="source-over";for(let h=c.length-1;h>=0;h--){const g=c[h],u=(x-g.born)/2.6;if(u>=1){c.splice(h,1);continue}if(g.kind==="in"){const L=30+(d-30)*u+Math.cos(u*6+g.y0)*40*(1-u)*(1-u)*1.6,j=g.y0+(a-g.y0)*u*u+Math.sin(u*6+g.y0)*30*(1-u);A(L+40,j,g.label,Math.min(1,u*5)*(1-Math.pow(u,5)),1.15-u*.6,!1)}else{const L=70+g.lane*((l-140)/4),j=1-Math.pow(1-u,2),Is=d+(n-130-d)*j,xs=a+(L-a)*j;A(Is,xs,g.label,Math.min(1,u*4)*(u>.85?(1-u)/.15:1),.5+j*.5,!0)}}})},leave(){ys.clear()}},ot={id:"paths",title:"企业到底在招什么人",minutes:8,scene:"paths",recSeconds:12,notes:`三条光轨从「你」分叉：找工作 / 接单 / 一人公司。每条讲：适合谁、数据、现实提醒。
对企业讲：三种用人方式——招人、外包项目、送员工来学——各自适合什么阶段。
要点：企业看作品，不只看证书；需要的人可由训练营定向培养。
台青相关：深圳 2026 年面向台青的实习 / 就业岗位，和「同等适用港澳青年政策」。`,build(t){const e=t.portrait,i=e?90:150,s=e?470:623,n=e?[700,1080,1460]:[387,623,859],l=e?90:520,p=n.map((a,c)=>e?`<path class="track" style="--d:${(.4+c*.25).toFixed(2)}s" d="M${i},${s} C${i},${(s+a)/2} ${i-30},${a-60} ${l},${a-150}"/>`:`<path class="track" style="--d:${(.4+c*.25).toFixed(2)}s" d="M${i},${s} C${i+200},${s} ${l-220},${a} ${l},${a}"/>`).join(""),d=zs.map((a,c)=>`
      <div class="pcard" data-a style="--d:${(.9+c*.25).toFixed(2)}s">
        <div class="pc-name"><b>${String(c+1).padStart(2,"0")}</b>${o(a.name)}<small>适合：${o(a.who)}</small></div>
        <div class="pc-facts">${a.facts.map(r=>`<p>${o(r.text)}${S(r.src)}</p>`).join("")}</div>
        <div class="pc-warn"><em>现实提醒</em><p>${o(a.warn.text)}${S(a.warn.src)}</p></div>
      </div>`).join("");return I(`
      <div class="paths">
        <div class="paths-head">
          <div>
            <div class="eyebrow" data-a style="--d:.05s">PART 6 · 三条路 · 8 分钟</div>
            <h1 class="h1 sm" data-a style="--d:.15s">企业到底在<em>招什么人</em>？</h1>
            <p class="lead" data-a style="--d:.3s">对个人是三条出路，对企业是三种用人方式：招人 · 外包项目 · 送员工来学。</p>
          </div>
          
        </div>
        <svg class="tracks" viewBox="0 0 ${e?1080:1920} ${e?1920:1080}" width="${e?1080:1920}" height="${e?1920:1080}">
          <defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#6EC8FF"/><stop offset="1" stop-color="#FFC72C"/></linearGradient></defs>
          ${p}
          <circle class="you-dot" cx="${i}" cy="${s}" r="16"/>
        </svg>
        <div class="you" style="left:${i}px;top:${s}px">你</div>
        <div class="pcards">${d}</div>
        <div class="paths-foot" data-a style="--d:1.8s">企业看<em>作品</em>，不只看证书 · 企业需要的人，可由训练营<em>定向培养</em> · 本页数字均来自公开报告，口径见来源</div>
      </div>`)}};let Y=null;function lt(){const t=new URL(m("need.html"),location.href),e=new URLSearchParams(location.search).get("session");return e&&t.searchParams.set("session",e),t.href}const ct={id:"need",title:"企业需求登记",minutes:7,scene:"need",recSeconds:10,notes:`请在场的企业主扫码登记：公司、行业、最想先用 AI 解决的一件事、是否愿意接受免费诊断、需要哪类人才。约 1 分钟。
联系方式只有我们后台能看到，不会公开。
免费诊断名额本场限 3 家，按登记先后和场景匹配度联系。
右边数字实时显示已登记企业数（不显示公司名）。`,build(){return I(`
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
      </div>`)},enter(t){const e=lt();$(t,".need-url").textContent=e.replace(/^https?:\/\//,"");const i=$(t,".qr");i.dataset.done||fs(()=>import("./browser-CqDbEFy1.js").then(n=>n.b),[]).then(n=>n.toCanvas(i,e,{width:420,margin:1,color:{dark:"#060C1C",light:"#ffffff"}})).then(()=>{i.dataset.done="1"}).catch(()=>{});const s=$(t,".need-count b");Y=Es(n=>{s.textContent=String(n)})},leave(){Y?.(),Y=null}},rt={id:"core",title:"AI 时代的核心竞争力",minutes:7,scene:"core",recSeconds:12,notes:`三条路不管走哪条，靠的都是这六项。每项一句话 + 一个今天屏上出现过的例子（选型助手的「工程师已核对」= 判断与负责）。
最后停在金句上，念一遍再翻页。
依据一行：麦肯锡 MGI 2026-09 报告，美国招聘数据，口径说清楚。`,build(){const t=Ws.map((e,i)=>`
      <div class="core-card" data-a style="--d:${(.3+i*.14).toFixed(2)}s">
        <b>${i+1}</b>
        <div><strong>${o(e.k)}</strong><p>${o(e.v)}</p></div>
      </div>`).join("");return I(`
      <div class="core">
        <div class="core-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 6 · 三条路 · 核心竞争力 · 7 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">AI 时代的<em>核心竞争力</em></h1>
        </div>
        <div class="core-grid">${t}</div>
        <div class="core-quote" data-a style="--d:1.4s"><p>${o(ns[0])}<br><em>${o(ns[1])}</em></p></div>
        <p class="core-src" data-a style="--d:1.8s">依据：${o(os.text)}${S(os.src)}</p>
      </div>`)}};let Z=null;function pt(){const t=new URL(m("vote.html"),location.href),e=new URLSearchParams(location.search);for(const i of["session","vote"]){const s=e.get(i);s&&t.searchParams.set(i,s)}return t.href}const vt={id:"vote",title:"哪个方向适合我",minutes:10,scene:"vote",recSeconds:10,notes:`请大家扫码：手机上 4 道题自测，然后投一票。
右边四颗星球（A AIGC 视觉 · B AI 视频与数字人 · C AI 产品开发 · D FDE）随票数实时变亮、变大；票数越多越亮。
边等投票边念 4 道题，让大家对号入座。
投票结果决定第一批正式课教什么。`,build(){const t=As.map(i=>`
      <div class="planet-cell" data-id="${i.id}" style="--c:${i.color}">
        <div class="planet"><i></i></div>
        <div class="pl-count">0</div>
        <div class="pl-name"><b>${i.id}</b>${o(i.short)}</div>
      </div>`).join(""),e=ws.map((i,s)=>`<li data-a style="--d:${(.5+s*.12).toFixed(2)}s"><b>${s+1}</b>${o(i.q)}</li>`).join("");return I(`
      <div class="vote">
        <div class="vote-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 7 · 方向投票 · 10 分钟</div>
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
      </div>`)},enter(t,e){const i=pt();$(t,".vote-url").textContent=i.replace(/^https?:\/\//,"");const s=$(t,".qr");s.dataset.done||fs(()=>import("./browser-CqDbEFy1.js").then(d=>d.b),[]).then(d=>d.toCanvas(s,i,{width:360,margin:1,color:{dark:"#060C1C",light:"#ffffff"}})).then(()=>{s.dataset.done="1"}).catch(()=>{});const n=E(t,".planet-cell"),l=$(t,".vote-total b"),p=d=>{const a=Object.values(d).reduce((r,y)=>r+y,0),c=Math.max(1,...Object.values(d));l.textContent=String(a),n.forEach(r=>{const y=r.dataset.id,f=d[y]??0,b=f/c;r.style.setProperty("--k",b.toFixed(3)),$(r,".pl-count").textContent=String(f),r.classList.toggle("lead",a>0&&f===c)})};Z=e.onVotes(p)},leave(){Z?.(),Z=null}},mt={id:"route",title:"第一步怎么走",minutes:15,scene:"route",recSeconds:12,notes:`四颗星连成一条航线：每个方向给一个「明天就能开始」的第一步。
最后定格海报：一句话收尾「我们帮企业把 AI 用进业务，再把能接手的人培养出来」；宣布彩蛋：参会即免费领取 AI 自动剪辑课。
答疑。`,build(){const t=[[250,330],[700,230],[1150,330],[1600,230]],e=As.map((s,n)=>{const l=t[n]??[0,0];return`<div class="rstar" style="left:${l[0]}px;top:${l[1]}px;--c:${s.color};--d:${(.5+n*.35).toFixed(2)}s">
        <i></i><div class="rs-card"><b>${s.id} · ${o(s.short)}</b><p>${o(s.firstStep)}</p></div></div>`}).join(""),i=t.map(s=>s.join(",")).join(" ");return I(`
      <div class="route">
        <div class="route-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 8 · 第一步 + 答疑 · 15 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">第一步<em>怎么走</em>？</h1>
        </div>
        <div class="route-map">
          <svg viewBox="0 0 1840 520" width="1840" height="520"><polyline class="rline" points="${i}"/></svg>
          ${e}
        </div>
        <div class="poster" data-a style="--d:2.4s">
          <img class="poster-logo" src="${m("img/logo.png")}" alt="起士妙动 CHEESE MOVE" width="150" height="136">
          <div class="poster-text">
            <h2>${bs.replace("AI","<em>AI</em>")}</h2>
            <p class="poster-sub">我们帮企业把 AI <em>用进业务</em>，再把能接手的人<em>培养出来</em>。</p>
            <p>2026 年 12 月 19 日（周六）14:00–18:00 · 南山 深圳灣科技生態園 12座B棟3樓</p>
          </div>
          <div class="egg"><span class="egg-tag">彩蛋</span><small>参会即免费领取</small><strong>AI 自动剪辑课</strong></div>
        </div>
      </div>`)}},gt=[["s00",Fs],["s01b",Ls],["s01",Ns],["s02",Ys],["s03",Zs],["s04",Js],["s04b",Xs],["s05cd",at],["s07",nt],["s01c",Os],["s01e",Vs],["s01d",Us],["s08b",ct],["s08",ot],["s08c",rt],["s09",vt],["s10",mt]],ft=gt.map(([t,e])=>(e.key=t,e));export{ft as S,bt as o};
