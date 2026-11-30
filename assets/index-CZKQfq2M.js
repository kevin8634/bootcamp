import{f as w,C as ht,b as p,T as F,$ as O,e as r,d as _,c as $t,g as u,_ as yt,h as gt,Q as bt}from"./brand-CqZICR_2.js";const xt="https://kevin8634.github.io/world-01.webp";let N=null;function wt(){return typeof navigator<"u"&&navigator.onLine===!1||new URLSearchParams(location.search).has("offline")?Promise.resolve(!1):N&&Date.now()-N.at<3e4?Promise.resolve(N.ok):new Promise(e=>{const a=new Image,s=o=>{window.clearTimeout(t),a.onload=a.onerror=null,N={at:Date.now(),ok:o},e(o)},t=window.setTimeout(()=>s(!1),3e3);a.onload=()=>s(a.naturalWidth>0),a.onerror=()=>s(!1),a.src=xt+"?t="+Date.now()})}const At="bootcamp-deck-v1";function Wt(e){if(typeof BroadcastChannel>"u")return null;const a=new BroadcastChannel(At);return a.addEventListener("message",s=>{const t=s.data;t&&(t.type==="state"||t.type==="cmd")&&e(t)}),a}const It={id:"intro",title:"片头",minutes:2,scene:"intro",recSeconds:8,notes:`7 秒片头自动播放：一句话「从会用到就业」化成粒子，再炸开成星空。
片头结束后停在标题页，暖场、介绍讲师与今天的流程（约 3 小时，6 个问题）。
按 → 进入第 1 屏。`,build(){return w(`
    <div class="intro">
      <div class="intro-fallback">从会用到就业</div>
      <div class="intro-title">
        <div class="eyebrow">AI CAREER BOOTCAMP · 第一期公开课</div>
        <h1>${ht.replace("AI","<em>AI</em>")}</h1>
        <p class="intro-sub">从会用，到<em>就业</em></p>
        <p class="intro-q">会用 AI 和靠 AI 就业，差在哪？今天用真实项目，讲清五个方向。</p>
      </div>
      <div class="intro-brand"><img src="${p("img/logo.png")}" alt="起士妙动 CHEESE MOVE" width="120" height="109"><span>出品 · 起士妙动 CHEESE MOVE</span></div>
      <div class="intro-hint">按 → 开始</div>
    </div>`)}},V=[{title:"起士妙动宣传片",tag:"AI 视频",poster:"media/promo.jpg",media:{kind:"video",src:"media/promo.mp4",poster:"media/promo.jpg",title:"起士妙动宣传片（片段）"}},{title:"MV《One Light》",tag:"AI MV",poster:"img/mv1.webp",media:{kind:"video",src:"media/mv.mp4",poster:"media/mv.jpg",title:"MV《One Light》（片段）"}},{title:"《暗岩秘典》浏览器 3D 游戏",tag:"AI 游戏",poster:"img/game1.webp",media:{kind:"video",src:"media/game.mp4",poster:"media/game.jpg",title:"《暗岩秘典》实机画面"}},{title:"暗岩传说 · UE",tag:"AI 游戏",poster:"media/ue.jpg",media:{kind:"video",src:"media/ue.mp4",poster:"media/ue.jpg",title:"暗岩传说 · UE 画面",vertical:!0}},{title:"创世计划 · 七个学习世界",tag:"AI 网站",poster:"img/starhelm.webp",media:{kind:"iframe",src:"https://kevin8634.github.io/",fallback:"media/genesis.mp4",poster:"media/genesis.jpg",title:"创世计划 · kevin8634.github.io"}},{title:"AI 短视频 · 双鼠 IP",tag:"AI 视频",poster:"media/shortvideo.jpg",media:{kind:"video",src:"media/shortvideo.mp4",poster:"media/shortvideo.jpg",title:"AI 短视频创作（ComfyUI / LibTV 工作流）"}},{title:"《暗岩秘典》AI 游戏创作课",tag:"AI 教学",poster:"img/edu1.webp",media:{kind:"video",src:"media/course.mp4",poster:"media/course.jpg",title:"《暗岩秘典》AI 游戏创作课",vertical:!0}},{title:"企业 AI 赋能方案",tag:"企业落地",poster:"img/e_office.webp",goto:7}],Et=e=>({...e,src:e.kind==="iframe"?e.src:p(e.src),poster:e.poster?p(e.poster):void 0,fallback:e.fallback?p(e.fallback):void 0}),K=new F;let W=0;const kt={id:"wall",title:"AI 到底能做出什么",minutes:15,scene:"wall",recSeconds:10,notes:`先放起士妙动宣传片（点第一张卡，全屏带声音）。
然后逐张点开：MV、暗岩秘典、UE、创世计划（联网时现场打开，断网自动换录屏）。
要点：今天看到的每个画面，都是团队用 AI 真做出来的项目，不是素材网的图。
鼠标停在环上会暂停旋转。`,build(e){const a=V.length,s=V.map((o,l)=>`
      <button class="wcard" data-i="${l}" style="--i:${l};--n:${a}">
        <img src="${p(o.poster)}" alt="${r(o.title)}" loading="lazy" width="480" height="270">
        <span class="wtag">${r(o.tag)}</span>
        <span class="wtitle">${r(o.title)}</span>
        <span class="wplay">${o.goto!==void 0?"查看 →":"▶"}</span>
      </button>`).join(""),t=w(`
      <div class="wall">
        <div class="wall-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 1 · 15 分钟</div>
          <h1 class="h1" data-a style="--d:.15s">AI 到底能<em>做出什么</em>？</h1>
          <p class="lead" data-a style="--d:.3s">下面每一个画面，都是我们团队用 AI 真做出来的项目。点开任意一张，全屏播放。</p>
        </div>
        <div class="ring-wrap"><div class="ring">${s}</div></div>
      </div>`);return O(t,".wcard").forEach(o=>o.addEventListener("click",()=>{const l=V[Number(o.dataset.i)];l&&(l.goto!==void 0?e.goto(l.goto):l.media&&e.openMedia(Et(l.media)))})),t},enter(e,a){const s=e.querySelector(".ring"),t=O(e,".wcard");let o=!1;s.onmouseenter=()=>{o=!0},s.onmouseleave=()=>{o=!1};const l=a.portrait?300:700,v=t.length;let i=performance.now();W=-18,K.loop(n=>{const d=Math.min(.05,(n-i)/1e3);i=n,o||(W+=d*(a.rec?9:6)),t.forEach((c,$)=>{const b=($/v*360+W)*Math.PI/180,A=Math.sin(b)*l,S=(Math.cos(b)-1)*(a.portrait?520:760),I=(Math.cos(b)+1)/2;c.style.transform=`translate(-50%,-50%) translate3d(${A.toFixed(1)}px,${((1-I)*-60).toFixed(1)}px,${S.toFixed(1)}px) rotateY(${(-Math.sin(b)*24).toFixed(1)}deg)`,c.style.zIndex=String(Math.round(I*100)),c.style.opacity=(.35+I*.65).toFixed(3),c.style.filter=`brightness(${(.45+I*.6).toFixed(3)})`})})},leave(){K.clear()}},z={title:"重心从「造模型」转向「用模型」",src:"脉脉 2026.1–7 · 每经网 2026-09-16 [1]",rows:[{k:"行业落地 / FDE",v:"+1522.73%",note:"前线部署工程师岗位量同比增速，AI 技术类扩招第一",gold:!0},{k:"AI 应用开发",v:"60.97%",note:"占新发 AI 岗位比例；Agent 开发工程师最热招",gold:!0},{k:"技术底座（算力 / 模型）",v:"24.55%",note:"占新发 AI 岗位比例",gold:!1}]},J={text:"北上深杭合计贡献近 74% 的 AI 行业岗位需求",src:"猎聘 2026-07 [7]"},H=[{name:"北京",lon:116.4,lat:39.9,core:!0,dx:18,dy:-14,facts:[{text:"新发岗位 AI 渗透率 30.17%，全国第一",src:"脉脉 2026 春招 [3]"},{text:"AI 核心产业规模预计 4,500 亿元（2025）",src:"北京市经信局 2026-01 [14]"}]},{name:"上海",lon:121.47,lat:31.23,core:!0,dx:18,dy:14,facts:[{text:"AI 新发职位占比 18.99%，全国首位",src:"猎聘 2026-07 [7]"},{text:"AI 求职投递占比 24.74%，求职意向超过北京",src:"猎聘 2026-07 [7]"}]},{name:"杭州",lon:120.15,lat:30.27,core:!0,dx:16,dy:26,facts:[{text:"新发岗位 AI 渗透率 28.54%，全国第二",src:"脉脉 2026 春招 [3]"},{text:"AI+OPC 创业政策 2026-12-22 起施行",src:"杭州市政府办公厅 2026-11 [24]"}]},{name:"广州",lon:113.26,lat:23.13,core:!0,dx:-64,dy:-6,facts:[{text:"备案大模型 73 个，全国第三、全省第一",src:"大洋网 2026-05 [18]"},{text:"AI 相关企业超 2,100 家",src:"大洋网 2026-05 [18]"}]},{name:"深圳",lon:114.06,lat:22.54,core:!0,dx:18,dy:22,facts:[{text:"规上 AI 企业超 2,600 家；AI 核心产业营收约 2,200 亿元（2025）",src:"深圳政府在线 2026-04 [15]"},{text:"在深就业创业的台湾青年，符合规定的同等适用港澳青年就业创业细则",src:"深圳市人社局等 2026-01 [27]"}]},{name:"合肥",lon:117.27,lat:31.86,core:!1,dx:-58,dy:-8,facts:[{text:"新发 AI 岗位增速 +1570.37%，TOP10 城市最高",src:"脉脉 2026.1–7 [1]"}]},{name:"成都",lon:104.07,lat:30.67,core:!1,dx:-10,dy:26,facts:[{text:"新发 AI 岗位增速 +1159%，全国第二",src:"脉脉 2026.1–7 [1]"},{text:"建成 24 个 OPC 社区，入驻团队超 500 个",src:"川观新闻 2026-11 [19]"}]},{name:"苏州",lon:120.62,lat:31.3,core:!1,dx:-8,dy:-22,facts:[{text:"新发 AI 岗位增速 +1068%，全国第三",src:"脉脉 2026.1–7 [1]"}]},{name:"南京",lon:118.8,lat:32.06,core:!1,dx:-24,dy:-16,facts:[{text:"AI 相关企业 3,600 余家；约 30 个 OPC 社区",src:"南京市政府 2026-07 [20]"}]},{name:"武汉",lon:114.3,lat:30.59,core:!1,dx:-56,dy:4,facts:[{text:"AI 招聘增速 38.5%（2026H1）",src:"智联 2026-07 [5]"}]},{name:"长沙",lon:112.94,lat:28.23,core:!1,dx:-56,dy:4,facts:[{text:"AI 招聘增速 67.6%，新一线第一（2026H1）",src:"智联 2026-07 [5]"}]},{name:"福州",lon:119.3,lat:26.08,core:!1,dx:16,dy:4,facts:[{text:"发放算力消费券，支持两岸青年用 AI 做微短剧、直播电商",src:"福建省台办 2026-08 [32]"}]},{name:"厦门",lon:118.09,lat:24.48,core:!1,dx:16,dy:6,facts:[{text:"市级以上台青就业创业基地 26 家",src:"中国台湾网 2026-05 [31]"}]}],Ct=[{id:"job",name:"找工作",who:"应届生、转行者",facts:[{text:"新发 AI 岗位里，AI 应用开发岗占 60.97%",src:"脉脉 2026.1–7 [1]"},{text:"深圳 2026 面向台青：1,920 个实习岗、2,492 个就业岗",src:"深圳政府在线 2026-04 [25]"}],warn:{text:"入门岗在收窄：游戏行业要求 3 年以上经验的岗位占 73.34%",src:"四川在线 2026-09 [41]"}},{id:"gig",name:"接单",who:"有作品、有客户来源的人",facts:[{text:"零售企业最想先用 AI 做：营销内容 73% · 知识库 65% · 智能客服 62%",src:"中国百货商业协会 2026-08 [35]"},{text:"59% 的企业偏好「先试用、达标再采购」",src:"中国百货商业协会 2026-08 [35]"}],warn:{text:"有从业者称小团队接单「七八成收不到尾款」：先学合同和分期收款",src:"每经网 2026-11 [10]"}},{id:"opc",name:"一人公司",who:"有行业资源、能承受风险的人",facts:[{text:"深圳 OPC 行动计划：建 10 个以上 OPC 社区，培育超千家 AI 创业企业",src:"深圳市工信局 2026-01 [23]"},{text:"人社部新工种「智能体开发员」已发布",src:"上海市政府 2026-09 [42]"}],warn:{text:"小微经营者 58.5% 因价格放弃或停止续费 AI：先做 1–2 个标杆客户",src:"赛迪智库×网商银行 2026-06 [34]"}}],St=[{name:"BOSS直聘",url:"https://www.zhipin.com/web/geek/job?query=AI%E6%99%BA%E8%83%BD%E4%BD%93&city=101280600"},{name:"猎聘",url:"https://www.liepin.com/zpaigcfxk82v"},{name:"智联招聘",url:"https://sou.zhaopin.com/?jl=765&kw=AI%E6%99%BA%E8%83%BD%E4%BD%93"}],X={text:"零售企业最想先用 AI 做的三件事：营销内容生成 73% · 办公知识库 65% · 智能客服 62%",src:"中国百货商业协会 2026-08 [35]"};function D(e){const a=e.chips.map((s,t)=>`<span class="chip" data-a style="--d:${(1.1+t*.12).toFixed(2)}s">${r(s)}</span>${t<e.chips.length-1?'<i class="arr" data-a style="--d:'+(1.15+t*.12).toFixed(2)+'s">→</i>':""}`).join("");return`
  <div class="dir-text">
    <div class="eyebrow" data-a style="--d:.05s">COURSE ${e.id} · AI CAREER BOOTCAMP</div>
    <div class="tag" data-a style="--d:.12s">方向 ${e.id}<b>｜</b>${r(e.name)}</div>
    <h1 class="h1" data-a style="--d:.22s">${r(e.headPrefix)}<br>${r(e.headline[0])}<em>${r(e.headline[1])}</em></h1>
    <div class="lines" data-a style="--d:.45s">${e.lines.map(s=>`<p>${r(s)}</p>`).join("")}</div>
    <p class="jobs" data-a style="--d:.6s">能接的活：${r(e.jobs)}</p>
    <div class="chips">${a}</div>
  </div>`}function R(e){return`<span class="src">${r(e)}</span>`}const Z=102,Mt=124,tt=21,Pt=41.5,T=760,P=760,U=e=>(e-Z)/(Mt-Z)*T,q=e=>P-(e-tt)/(Pt-tt)*P*.92-30,G=new F;function et(e){const a=H[e];return a?`<div class="cp-name">${r(a.name)}<small>${a.core?"存量核心":"增量城市"}</small></div>`+a.facts.map(s=>`<p class="cp-fact">${r(s.text)}${R(s.src)}</p>`).join(""):""}const Ft={id:"map",title:"机会在哪一层",minutes:20,scene:"map",recSeconds:12,notes:`先讲左边城市星图：北上广深杭依次点亮，是 AI 岗位的存量核心；合肥、成都、苏州是增速最快的增量城市。点任一城市看数据。
再讲右边三层：重心已经从「造模型」转向「用模型」，应用开发占新发 AI 岗位六成，FDE 增速第一。
湾区机会：硬件终端、电商、游戏、出海、企业服务。
所有数字都标了来源；口径不同的数字不要横比。`,build(){const e=H.find(i=>i.name==="深圳"),a=e?U(e.lon):0,s=e?q(e.lat):0,t=H.filter(i=>i.name!=="深圳").map((i,n)=>`<path class="ml${i.core?" core":""}" style="--d:${(.6+n*.08).toFixed(2)}s" d="M${a.toFixed(0)},${s.toFixed(0)} Q${((a+U(i.lon))/2+40).toFixed(0)},${((s+q(i.lat))/2-60).toFixed(0)} ${U(i.lon).toFixed(0)},${q(i.lat).toFixed(0)}"/>`).join(""),o=Array.from({length:6},(i,n)=>`<line x1="0" x2="${T}" y1="${(n*P/5).toFixed(0)}" y2="${(n*P/5).toFixed(0)}"/>`).join("")+Array.from({length:6},(i,n)=>`<line y1="0" y2="${P}" x1="${(n*T/5).toFixed(0)}" x2="${(n*T/5).toFixed(0)}"/>`).join(""),l=H.map((i,n)=>`
      <g class="city${i.core?" core":""}" data-i="${n}" transform="translate(${U(i.lon).toFixed(0)},${q(i.lat).toFixed(0)})" style="--d:${(i.core?.3+n*.35:2.2+n*.1).toFixed(2)}s">
        <circle class="halo" r="${i.core?30:18}"/><circle class="dot" r="${i.core?9:5.5}"/>
        <text x="${i.dx}" y="${i.dy}">${r(i.name)}</text>
      </g>`).join(""),v=z.rows.map((i,n)=>`
      <div class="layer${i.gold?" gold":""}" data-a style="--d:${(.5+n*.25).toFixed(2)}s">
        <div class="lk">${r(i.k)}</div><div class="lv">${r(i.v)}</div><div class="ln">${r(i.note)}</div>
      </div>`).join("");return w(`
      <div class="map split">
        <div class="map-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 2 · 20 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">机会在<em>哪一层</em>？</h1>
          <svg class="starmap" viewBox="-40 -20 ${T+80} ${P+40}" width="${T+80}" height="${P+40}" aria-label="城市星图（示意位置）">
            <g class="grid">${o}</g>
            <g class="mlines">${t}</g>
            ${l}
          </svg>
          <div class="map-note">城市星图 · 按经纬度示意位置，点城市看数据</div>
        </div>
        <div class="map-right">
          <div class="layers-title" data-a style="--d:.3s">${r(z.title)}</div>
          <div class="layers">${v}</div>
          <div class="layers-src" data-a style="--d:1.2s">${R(z.src)}</div>
          <div class="bay" data-a style="--d:1.4s"><b>${r(J.text)}</b>${R(J.src)}</div>
          <div class="city-panel" data-a style="--d:1.6s">${et(4)}</div>
          <div class="bay-chips" data-a style="--d:1.8s"><span>湾区机会</span>硬件终端 · 电商 · 游戏 · 出海 · 企业服务</div>
        </div>
      </div>`)},enter(e,a){const s=e.querySelector(".city-panel"),t=O(e,".city"),o=i=>{t.forEach(n=>n.classList.toggle("sel",Number(n.dataset.i)===i)),s.classList.remove("swap"),s.offsetWidth,s.classList.add("swap"),s.innerHTML=et(i)};t.forEach(i=>{i.onclick=()=>{G.clear(),o(Number(i.dataset.i))}}),o(4);const l=[4,0,1,3,2,5,6];let v=0;G.every(a.rec?1600:4500,()=>{v=(v+1)%l.length,o(l[v]??4)})},leave(){G.clear()}},st=_("A"),at=new F,jt={id:"dirA",title:"方向 A · AIGC 视觉与 ComfyUI",minutes:20,scene:"A",recSeconds:10,notes:`拖动中间滑杆：左边是 AI 过程（线稿 / 结构），右边是成品商业视觉。
右下角小屏是 ComfyUI 工作流界面。
现场演示：10 分钟出一张电商主图 + 一套能反复用的出图工作流。
提醒：纯「出图」岗在被压价，要会工作流、角色一致性和商业交付规范。`,build(){return w(`
      <div class="dir split">
        ${D(st)}
        <div class="dir-vis">
          <div class="compare" data-a style="--d:.3s">
            <img class="cmp-final" src="${p("img/a_final.webp")}" alt="商业视觉成品" width="1312" height="816">
            <div class="cmp-line"><img src="${p("img/a_line.webp")}" alt="AI 过程线稿" width="1312" height="816"></div>
            <div class="cmp-bar"><i></i><b>⇆</b></div>
            <span class="cmp-l">AI 过程</span><span class="cmp-r">商业成品</span>
          </div>
          <div class="phone a-phone" data-a style="--d:.8s"><video data-auto src="${p("media/comfy.mp4")}" poster="${p("media/comfy.jpg")}" muted loop playsinline preload="none"></video><span>ComfyUI 工作流</span></div>
          <p class="live" data-a style="--d:1s">${st.live}</p>
        </div>
      </div>`)},enter(e,a){const s=e.querySelector(".compare"),t=d=>{s.style.setProperty("--p",($t(d,0,1)*100).toFixed(2)+"%")};let o=!1,l=!0;const v=d=>{const c=s.getBoundingClientRect();t((d.clientX-c.left)/c.width)};s.onpointerdown=d=>{o=!0,l=!1,s.setPointerCapture(d.pointerId),v(d)},s.onpointermove=d=>{o&&v(d)},s.onpointerup=()=>{o=!1},t(1);const i=performance.now(),n=a.rec?7e3:4200;at.loop(d=>{if(!l)return!1;const c=(d-i)/n;if(c>=1)return t(.5),!1;const $=c<.15?1:c<.6?1-(c-.15)/.45:(c-.6)/.4*.5;return t(.02+$*.96*(c<.6,1)),!0})},leave(){at.clear()}},it=_("B"),k=[{title:"起士妙动宣传片",src:"media/promo.mp4",poster:"media/promo.jpg"},{title:"MV《One Light》",src:"media/mv.mp4",poster:"media/mv.jpg"},{title:"AI 短视频 · 双鼠 IP",src:"media/shortvideo.mp4",poster:"media/shortvideo.jpg"},{title:"LibTV 分镜工作台",src:"media/libtv.mp4",poster:"media/libtv.jpg",vertical:!0},{title:"网站开发宣传段落",src:"media/web.mp4",poster:"media/web.jpg"},{title:"《暗岩秘典》课程片",src:"media/course.mp4",poster:"media/course.jpg",vertical:!0}],nt=new F,Lt={id:"dirB",title:"方向 B · AI 视频、短视频与数字人",minutes:20,scene:"B",recSeconds:10,notes:`鼠标停在下方胶片上，大屏就切到那支片子（静音）。点大屏可全屏带声音播放。
现场拆解：起士妙动宣传片从一句创意到成片的五步。
提醒：AI 漫剧低端承制在打价格战，有价值的是导演 / 分镜 / 叙事能力和企业营销视频。不要说「零基础接单月入过万」。`,build(e){const a=[...k,...k].map((o,l)=>`
      <div class="fcell" data-i="${l%k.length}"><img src="${p(o.poster)}" alt="${r(o.title)}" loading="lazy" width="320" height="180"><span>${r(o.title)}</span></div>`).join(""),s=w(`
      <div class="dir split">
        ${D(it)}
        <div class="dir-vis">
          <div class="monitor" data-a style="--d:.3s">
            <video class="mon-v" data-auto muted loop playsinline preload="none" src="${p(k[0].src)}" poster="${p(k[0].poster)}"></video>
            <div class="mon-cap"><i>●</i> <span>${r(k[0].title)}</span><b>点击全屏播放（有声）</b></div>
          </div>
          <p class="live" data-a style="--d:1s">${it.live}</p>
        </div>
        <div class="filmstrip" data-a style="--d:.7s"><div class="ftrack">${a}</div></div>
      </div>`),t=u(s,".monitor");return t.addEventListener("click",()=>{const o=Number(t.dataset.i??0),l=k[o];l&&e.openMedia({kind:"video",src:p(l.src),poster:p(l.poster),title:l.title,vertical:l.vertical})}),s},enter(e,a){const s=u(e,".monitor"),t=u(e,".mon-v"),o=u(e,".mon-cap span"),l=O(e,".fcell");let v=0;const i=n=>{if(n===v&&t.getAttribute("src"))return;const d=k[n];d&&(v=n,s.dataset.i=String(n),s.classList.toggle("vert",!!d.vertical),t.poster=p(d.poster),t.src=p(d.src),t.muted=!0,t.play().catch(()=>{}),o.textContent=d.title,l.forEach(c=>c.classList.toggle("on",Number(c.dataset.i)===n)))};if(s.dataset.i="0",l.forEach(n=>{n.onmouseenter=()=>i(Number(n.dataset.i)),n.onclick=()=>i(Number(n.dataset.i))}),l.forEach(n=>n.classList.toggle("on",Number(n.dataset.i)===0)),a.rec){let n=0;nt.every(2500,()=>{n=(n+1)%k.length,i(n)})}},leave(){nt.clear()}},ot=_("C"),lt="https://kevin8634.github.io/",dt=[{name:"门户",path:""},{name:"星图 · 数学",path:"math-atlas/"},{name:"宙律 · 物理",path:"nomoverse/"},{name:"元素工坊 · 化学",path:"element-forge/"},{name:"生命源码 · 生物",path:"life-source/"},{name:"奇点前夜 · 智能",path:"pre-singularity/"},{name:"觉弈 · 认知",path:"ludoterra/"},{name:"天枢 · 天文",path:"starhelm/"}],Q="做一个网站：让中学生在 3D 星空里玩懂数学，每颗星是一个知识点，点开就能动手做实验。",ct=["const scene = new THREE.Scene();",'const stars = await loadAtlas("math/constellations.json");',"stars.forEach(s => sky.add(makeStar(s, { glow: true })));","onPick(star => openLab(star.topic));","export function openLab(topic) {","  return mountExperiment(topic, { hud: true, sound: false });","}","// build ✓  deploy → kevin8634.github.io"],L=new F,Tt={id:"dirC",title:"方向 C · AI 应用开发与智能体",minutes:20,scene:"C",recSeconds:12,notes:`屏幕里先演示「一句话需求 → AI 写代码 → 上线」（打字动画是示意）。
然后直接打开线上的创世计划：上方标签切换七个世界；「新窗口打开」可全屏操作。断网时自动换成本地录屏。
现场演示：15 分钟做一个网站并上线。
提醒：这个方向需求最强，但课时不够会变成浅层「玩工具」，要讲清工程方法。`,build(){const e=dt.map((a,s)=>`<button class="wtab${s===0?" on":""}" data-i="${s}">${r(a.name)}</button>`).join("");return w(`
      <div class="dir split">
        ${D(ot)}
        <div class="dir-vis">
          <div class="browser" data-a style="--d:.3s">
            <div class="b-bar"><i></i><i></i><i></i><span class="b-url">kevin8634.github.io</span><a class="b-open" target="_blank" rel="noopener" href="${lt}">新窗口打开 ↗</a></div>
            <div class="b-tabs">${e}</div>
            <div class="b-body">
              <div class="gen">
                <div class="gen-chat"><b>需求</b><p class="gen-prompt"></p></div>
                <pre class="gen-code"></pre>
                <div class="gen-status">AI 正在写代码…</div><span class="gen-tag">过程示意</span>
              </div>
              <div class="b-live"></div>
            </div>
          </div>
          <p class="live" data-a style="--d:1s">${ot.live}</p>
        </div>
      </div>`)},enter(e,a){const s=u(e,".gen-prompt"),t=u(e,".gen-code"),o=u(e,".gen-status"),l=u(e,".gen"),v=u(e,".b-live"),i=u(e,".b-url"),n=u(e,".b-open"),d=O(e,".wtab");l.classList.remove("done"),v.innerHTML="",s.textContent="",t.textContent="",o.textContent="AI 正在写代码…";let c=null;const $=wt().then(y=>(c=y,y)),b=async y=>{const f=dt[y];if(!f)return;d.forEach(E=>E.classList.toggle("on",Number(E.dataset.i)===y));const M=lt+f.path;i.textContent=M.replace("https://",""),n.href=M,(a.preview?!1:c??await $)?v.innerHTML=`<iframe src="${M}" title="${r(f.name)}" allow="autoplay; fullscreen" loading="eager"></iframe>`:v.innerHTML=`<div class="b-off"><video src="${p("media/genesis.mp4")}" poster="${p("media/genesis.jpg")}" autoplay muted loop playsinline></video><img src="${p("img/web_s3.webp")}" alt="" width="405" height="720"><img src="${p("img/web_s5.webp")}" alt="" width="405" height="720"><span>离线模式：播放本地录屏</span></div>`};d.forEach(y=>{y.onclick=()=>{L.clear(),l.classList.add("done"),b(Number(y.dataset.i))}});const A=a.rec?.7:1;let S=0;L.every(38*A,()=>{S<=Q.length&&(s.textContent=Q.slice(0,S),S+=1)});let I=0,B=!1;L.after(Q.length*38*A+300,()=>{L.every(260*A,()=>{I<ct.length?(t.textContent+=(ct[I]??"")+`
`,I+=1):B||(B=!0,o.textContent="已上线 ✓",L.after(500,()=>{l.classList.add("done"),b(1)}))})})},leave(e){L.clear();const a=e.querySelector(".b-live");a&&(a.innerHTML="")}},Ot=_("D"),rt=new F,Rt={id:"dirD",title:"方向 D · AI 游戏开发",minutes:20,scene:"D",recSeconds:10,notes:`入场时线框世界从左到右逐步上色：青色是 AI 过程，上色后是成品画面（《暗岩秘典》实机截图）。
点「▶ 实机画面」「▶ UE 画面」全屏播放。
现场看：《暗岩秘典》课程案例——一个人、不到一个月，做出浏览器就能玩的 3D RPG。
提醒：游戏岗集中在北上广深杭，入门岗在收窄；不要暗示「一个人就能做出爆款」。`,build(e){const a=w(`
      <div class="dir split">
        ${D(Ot)}
        <div class="dir-vis">
          <div class="world" data-a style="--d:.3s">
            <img class="w-final" src="${p("img/game1.webp")}" alt="《暗岩秘典》实机画面" width="1280" height="720">
            <div class="w-line"><img src="${p("img/game1_line.webp")}" alt="" width="1280" height="720"></div>
            <div class="w-scan"></div>
            <div class="w-label"><span class="cy">线框</span> → <span class="go">上色</span> · 《暗岩秘典》</div>
          </div>
          <div class="phone d-phone" data-a style="--d:.9s"><video data-auto src="${p("media/ue.mp4")}" poster="${p("media/ue.jpg")}" muted loop playsinline preload="none"></video><span>暗岩传说 · UE</span></div>
          <div class="d-btns" data-a style="--d:1.1s">
            <button class="btn" data-v="game">▶ 《暗岩秘典》实机画面</button>
            <button class="btn ghost" data-v="ue">▶ 暗岩传说 · UE 画面</button>
          </div>
        </div>
      </div>`);return u(a,'[data-v="game"]').addEventListener("click",()=>e.openMedia({kind:"video",src:p("media/game.mp4"),poster:p("media/game.jpg"),title:"《暗岩秘典》实机画面"})),u(a,'[data-v="ue"]').addEventListener("click",()=>e.openMedia({kind:"video",src:p("media/ue.mp4"),poster:p("media/ue.jpg"),title:"暗岩传说 · UE 画面",vertical:!0})),a},enter(e,a){const s=u(e,".world"),t=performance.now()+700,o=a.rec?5200:4200;s.style.setProperty("--p","0%"),rt.loop(l=>{const v=Math.max(0,Math.min(1,(l-t)/o)),i=v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2;return s.style.setProperty("--p",(i*112-6).toFixed(2)+"%"),v<1})},leave(){rt.clear()}},Bt=_("E"),pt=["产品手册","客服记录","合同","报价单","会议纪要","销售表格","制度文件","员工 FAQ"],vt=["7×24 客服回复","自动周报","营销图文","知识库问答","培训讲解视频","数据看板"],_t=[["需求诊断","挑一个最费人力的流程"],["试点交付","2–4 周做出能用工具"],["培训上手","员工自己会用、会改"],["复盘推广","对比数据，再复制推广"]],mt=new F,Dt={id:"dirE",title:"方向 E · 企业 AI 落地与一人公司",minutes:20,scene:"E",recSeconds:10,notes:`中间的「文档球」：左边企业的零散资料（青色）被吸进去，右边吐出成品（金色）。
下方是起士妙动企业 AI 赋能方案的四步：诊断 → 试点 → 培训 → 推广。不做大而全的转型，先挑一个流程，2–4 周见效。
数据：零售企业最想先用 AI 做营销内容、知识库、智能客服。
提醒：要讲清风险——尾款难收、不要变成「AI 总裁班」式空讲。`,build(){const e=_t.map((a,s)=>`<div class="estep" data-a style="--d:${(.9+s*.15).toFixed(2)}s"><b>${s+1}</b><div><strong>${r(a[0]??"")}</strong><span>${r(a[1]??"")}</span></div></div>`).join("");return w(`
      <div class="dir split">
        ${D(Bt)}
        <div class="dir-vis">
          <div class="orb" data-a style="--d:.3s">
            <img src="${p("img/e_office.webp")}" alt="" width="1920" height="1071">
            <canvas width="1560" height="840"></canvas>
            <span class="orb-l">企业的零散资料</span><span class="orb-r">交付的成品</span>
          </div>
          <div class="esteps">${e}</div>
          <p class="efact" data-a style="--d:1.5s">${r(X.text)}${R(X.src)}</p>
        </div>
      </div>`)},enter(e,a){const s=u(e,".orb canvas"),t=s.getContext("2d");if(!t)return;const o=1040,l=560,v=s.width/o,i=o*.5,n=l*.5,d=[];let c=0,$=0,b=0,A=0;const S=performance.now(),I=y=>`600 ${y}px "NotoSC","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif`,B=(y,f,M,x,E,h)=>{t.save(),t.globalAlpha=x,t.translate(y,f),t.scale(E,E),t.font=I(20);const m=t.measureText(M).width+34;t.fillStyle=h?"rgba(40,30,6,0.85)":"rgba(8,24,52,0.85)",t.strokeStyle=h?"#FFC72C":"#6EC8FF",t.lineWidth=1.5,t.beginPath(),t.roundRect(-m/2,-19,m,38,10),t.fill(),t.stroke(),t.fillStyle=h?"#FFE08A":"#CFEBFF",t.textAlign="center",t.textBaseline="middle",t.fillText(M,0,1),t.restore()};mt.loop(y=>{const f=(y-S)/1e3;t.setTransform(v,0,0,v,0,0),t.clearRect(0,0,o,l),f-c>(a.rec?.38:.55)&&(c=f,d.push({born:f,label:pt[b++%pt.length]??"",y0:40+Math.random()*(l-80),lane:0,kind:"in"})),f>1.4&&f-$>(a.rec?.75:1.05)&&($=f,d.push({born:f,label:vt[A++%vt.length]??"",y0:0,lane:A%5,kind:"out"})),t.globalCompositeOperation="lighter";for(const h of d){const m=(f-h.born)/2.6;if(h.kind==="in"){const g=(1-m)*1.6,j=30+(i-30)*m+Math.cos(m*6+h.y0)*40*(1-m)*g,C=h.y0+(n-h.y0)*m*m+Math.sin(m*6+h.y0)*30*(1-m);t.strokeStyle=`rgba(110,200,255,${(.25*(1-m)).toFixed(3)})`,t.lineWidth=2,t.beginPath(),t.moveTo(j,C),t.quadraticCurveTo((j+i)/2,(C+n)/2-30,i,n),t.stroke()}}const x=96*(1+Math.sin(f*2.4)*.04),E=t.createRadialGradient(i,n,8,i,n,x*2.3);E.addColorStop(0,"rgba(255,240,200,0.9)"),E.addColorStop(.25,"rgba(110,200,255,0.55)"),E.addColorStop(1,"rgba(110,200,255,0)"),t.fillStyle=E,t.beginPath(),t.arc(i,n,x*2.3,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(180,230,255,0.55)",t.lineWidth=1.2;for(let h=0;h<6;h++){const m=Math.abs(Math.cos(f*.8+h*.52))*x;t.beginPath(),t.ellipse(i,n,m,x,0,0,Math.PI*2),t.stroke()}for(let h=1;h<5;h++){const m=-x+2*x*h/5,g=Math.sqrt(x*x-m*m);t.beginPath(),t.ellipse(i,n+m,g,g*.18,0,0,Math.PI*2),t.stroke()}t.globalCompositeOperation="source-over";for(let h=d.length-1;h>=0;h--){const m=d[h],g=(f-m.born)/2.6;if(g>=1){d.splice(h,1);continue}if(m.kind==="in"){const j=30+(i-30)*g+Math.cos(g*6+m.y0)*40*(1-g)*(1-g)*1.6,C=m.y0+(n-m.y0)*g*g+Math.sin(g*6+m.y0)*30*(1-g);B(j+40,C,m.label,Math.min(1,g*5)*(1-Math.pow(g,5)),1.15-g*.6,!1)}else{const j=70+m.lane*((l-140)/4),C=1-Math.pow(1-g,2),ut=i+(o-130-i)*C,ft=n+(j-n)*C;B(ut,ft,m.label,Math.min(1,g*4)*(g>.85?(1-g)/.15:1),.5+C*.5,!0)}}})},leave(){mt.clear()}},Nt={id:"paths",title:"企业到底在招什么人",minutes:30,scene:"paths",recSeconds:12,notes:`三条光轨从「你」分叉：找工作 / 接单 / 一人公司。每条讲：适合谁、数据、现实提醒。
薪资不写死：点右上角招聘平台，现场搜「AI 智能体 深圳」等关键词实时看（新标签页打开）。
要点：企业看作品，不只看证书；「包就业」的高价培训要远离。
台青相关：深圳 2026 年面向台青的实习 / 就业岗位，和「同等适用港澳青年政策」。`,build(e){const a=e.portrait,s=a?90:150,t=a?470:623,o=a?[700,1080,1460]:[387,623,859],l=a?90:520,v=o.map((d,c)=>a?`<path class="track" style="--d:${(.4+c*.25).toFixed(2)}s" d="M${s},${t} C${s},${(t+d)/2} ${s-30},${d-60} ${l},${d-150}"/>`:`<path class="track" style="--d:${(.4+c*.25).toFixed(2)}s" d="M${s},${t} C${s+200},${t} ${l-220},${d} ${l},${d}"/>`).join(""),i=Ct.map((d,c)=>`
      <div class="pcard" data-a style="--d:${(.9+c*.25).toFixed(2)}s">
        <div class="pc-name"><b>${String(c+1).padStart(2,"0")}</b>${r(d.name)}<small>适合：${r(d.who)}</small></div>
        <div class="pc-facts">${d.facts.map($=>`<p>${r($.text)}${R($.src)}</p>`).join("")}</div>
        <div class="pc-warn"><em>现实提醒</em><p>${r(d.warn.text)}${R(d.warn.src)}</p></div>
      </div>`).join(""),n=St.map(d=>`<a class="btn ghost" href="${d.url}" target="_blank" rel="noopener">${r(d.name)} ↗</a>`).join("");return w(`
      <div class="paths">
        <div class="paths-head">
          <div>
            <div class="eyebrow" data-a style="--d:.05s">PART 4 · 30 分钟</div>
            <h1 class="h1 sm" data-a style="--d:.15s">企业到底在<em>招什么人</em>？</h1>
            <p class="lead" data-a style="--d:.3s">三条出路：找工作 · 接单 · 一人公司。薪资和岗位，现场打开招聘平台实时查。</p>
          </div>
          <div class="sites" data-a style="--d:.5s"><span>现场实时查</span>${n}</div>
        </div>
        <svg class="tracks" viewBox="0 0 ${a?1080:1920} ${a?1920:1080}" width="${a?1080:1920}" height="${a?1920:1080}">
          <defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#6EC8FF"/><stop offset="1" stop-color="#FFC72C"/></linearGradient></defs>
          ${v}
          <circle class="you-dot" cx="${s}" cy="${t}" r="16"/>
        </svg>
        <div class="you" style="left:${s}px;top:${t}px">你</div>
        <div class="pcards">${i}</div>
        <div class="paths-foot" data-a style="--d:1.8s">企业看<em>作品</em>，不只看证书 · 远离「包就业」的高价培训 · 本页数字均来自公开报告，口径见来源</div>
      </div>`)}};let Y=null;function Ut(){const e=new URL(p("vote.html"),location.href),a=new URLSearchParams(location.search);for(const s of["session","vote"]){const t=a.get(s);t&&e.searchParams.set(s,t)}return e.href}const qt={id:"vote",title:"哪个方向适合我",minutes:15,scene:"vote",recSeconds:10,notes:`请大家扫码：手机上 4 道题自测，然后投一票。
右边五颗星球随票数实时变亮、变大；票数越多越亮。
边等投票边念 4 道题，让大家对号入座。
投票结果决定第一批正式课教什么。`,build(){const e=gt.map(s=>`
      <div class="planet-cell" data-id="${s.id}" style="--c:${s.color}">
        <div class="planet"><i></i></div>
        <div class="pl-count">0</div>
        <div class="pl-name"><b>${s.id}</b>${r(s.short)}</div>
      </div>`).join(""),a=bt.map((s,t)=>`<li data-a style="--d:${(.5+t*.12).toFixed(2)}s"><b>${t+1}</b>${r(s.q)}</li>`).join("");return w(`
      <div class="vote">
        <div class="vote-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 15 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">哪个方向<em>适合我</em>？</h1>
          <div class="qr-card" data-a style="--d:.3s">
            <canvas class="qr" width="360" height="360"></canvas>
            <div><strong>手机扫码</strong><span>4 道题自测 + 投一票</span><code class="vote-url"></code></div>
          </div>
          <ol class="quiz">${a}</ol>
        </div>
        <div class="vote-right">
          <div class="vote-total" data-a style="--d:.4s">已投 <b>0</b> 票 · 结果决定第一批正式课</div>
          <div class="planets" data-a style="--d:.5s">${e}</div>
        </div>
      </div>`)},enter(e,a){const s=Ut();u(e,".vote-url").textContent=s.replace(/^https?:\/\//,"");const t=u(e,".qr");t.dataset.done||yt(()=>import("./browser-CqDbEFy1.js").then(i=>i.b),[]).then(i=>i.toCanvas(t,s,{width:360,margin:1,color:{dark:"#060C1C",light:"#ffffff"}})).then(()=>{t.dataset.done="1"}).catch(()=>{});const o=O(e,".planet-cell"),l=u(e,".vote-total b"),v=i=>{const n=Object.values(i).reduce((c,$)=>c+$,0),d=Math.max(1,...Object.values(i));l.textContent=String(n),o.forEach(c=>{const $=c.dataset.id,b=i[$]??0,A=b/d;c.style.setProperty("--k",A.toFixed(3)),u(c,".pl-count").textContent=String(b),c.classList.toggle("lead",n>0&&b===d)})};Y=a.onVotes(v)},leave(){Y?.(),Y=null}},Ht={id:"route",title:"第一步怎么走",minutes:15,scene:"route",recSeconds:12,notes:`五颗星连成一条航线：每个方向给一个「明天就能开始」的第一步。
最后定格海报：扫码报名，加入学员社群；下一期正式课教什么，按今天的投票决定。
答疑。`,build(){const e=[[200,330],[560,230],[920,330],[1280,230],[1640,330]],a=gt.map((t,o)=>{const l=e[o]??[0,0];return`<div class="rstar" style="left:${l[0]}px;top:${l[1]}px;--c:${t.color};--d:${(.5+o*.35).toFixed(2)}s">
        <i></i><div class="rs-card"><b>${t.id} · ${r(t.short)}</b><p>${r(t.firstStep)}</p></div></div>`}).join(""),s=e.map(t=>t.join(",")).join(" ");return w(`
      <div class="route">
        <div class="route-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 6 · 15 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">第一步<em>怎么走</em>？</h1>
        </div>
        <div class="route-map">
          <svg viewBox="0 0 1840 520" width="1840" height="520"><polyline class="rline" points="${s}"/></svg>
          ${a}
        </div>
        <div class="poster" data-a style="--d:2.4s">
          <img class="poster-logo" src="${p("img/logo.png")}" alt="起士妙动 CHEESE MOVE" width="150" height="136">
          <div class="poster-text">
            <h2>${ht.replace("AI","<em>AI</em>")}</h2>
            <p>第一期公开课 · 从会用到就业</p>
            <p class="poster-sub">下一期正式课教什么，<em>由你投票决定</em>。扫码报名，加入学员社群。</p>
          </div>
          <div class="signup"><div class="qr-ph">报名二维码<br><small>（待补）</small></div><span>扫码报名</span></div>
        </div>
      </div>`)},enter(e){e.querySelector(".signup-qr")}},zt=[It,kt,Ft,jt,Lt,Tt,Rt,Dt,Nt,qt,Ht];export{zt as S,wt as c,Wt as o};
