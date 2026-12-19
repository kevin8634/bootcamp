import{e as p}from"./util-IcRDlxvT.js";/* empty css             */import{C as u}from"./brand-XvQDr2mc.js";import{e as b,c as y}from"./checkins-BRilIZPQ.js";import{m as g}from"./logo_mascots-nvdKTgtv.js";import"./preload-helper-COPiQj6c.js";const r=document.getElementById("app"),f="bootcamp-checkin-v1",m=t=>`<header class="vh"><span>${p(u)}</span><small>${t}</small></header>`,x=t=>t.replace(/[\s\-()]/g,"").replace(/^(\+?86)(?=1\d{10}$)/,""),v=/^1[3-9]\d{9}$/;function w(){r.innerHTML=`${m("第一期公开课 · 2026-12-19 开场签到")}
  <main class="vm"><form class="nf" novalidate>
    <h1 class="qt">欢迎来到现场，先签个到</h1>
    <p class="hint left">签到后可领取「AI 自动剪辑工具」序列号。手机号只用于发放序列号，仅主办方可见。</p>
    <label class="fl">姓名 *<input name="name" required maxlength="40" autocomplete="name"></label>
    <label class="fl">手机号 *<input name="phone" required inputmode="numeric" maxlength="17" autocomplete="tel" placeholder="请输入 11 位大陆手机号"></label>
    <p class="hint left err" hidden></p>
    <button class="submit" type="submit">签到</button>
  </form></main>`;const t=r.querySelector("form"),a=t.querySelector(".submit"),n=t.querySelector(".err"),s=o=>{n.textContent=o,n.hidden=!1};t.addEventListener("submit",async o=>{o.preventDefault(),n.hidden=!0;const i=new FormData(t),e=String(i.get("name")??"").trim(),l=x(String(i.get("phone")??""));if(!e)return s("请填写姓名");if(!v.test(l))return s("请填写 11 位大陆手机号");a.disabled=!0,a.textContent="签到中…";try{const c=await y(e,l);try{localStorage.setItem(f,JSON.stringify({name:e,no:c}))}catch{}h(e,c)}catch(c){a.disabled=!1,a.textContent="签到",s("网络不稳，请再点一次签到"),console.warn(c)}})}function h(t,a){r.innerHTML=`${m("开场签到")}
  <style>
    .stk{position:relative;width:min(78vw,300px);margin:8px auto 4px}
    .stk img{width:100%;height:auto;aspect-ratio:440/305;object-fit:contain;display:block;transform-origin:50% 90%;animation:hop 1.1s cubic-bezier(.3,1.6,.5,1) both,wob 2.4s ease-in-out 1.1s infinite}
    .stk .bub{position:absolute;right:-6px;top:-14px;background:#FFC72C;color:#060C1C;font-weight:800;font-size:18px;padding:6px 12px;border-radius:16px 16px 16px 4px;transform:rotate(8deg);animation:pop .5s .6s cubic-bezier(.3,1.8,.5,1) both}
    .stk i{position:absolute;font-style:normal;font-size:22px;opacity:0;animation:fly 1.6s ease-out infinite}
    .stk i:nth-of-type(1){left:6%;top:30%;animation-delay:.9s}.stk i:nth-of-type(2){left:46%;top:-4%;animation-delay:1.3s}.stk i:nth-of-type(3){right:4%;top:40%;animation-delay:1.7s}
    @keyframes hop{0%{transform:translateY(40px) scale(.4);opacity:0}100%{transform:none;opacity:1}}
    @keyframes wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg) translateY(-4px)}75%{transform:rotate(4deg) translateY(-4px)}}
    @keyframes pop{0%{transform:scale(0) rotate(8deg)}100%{transform:scale(1) rotate(8deg)}}
    @keyframes fly{0%{opacity:0;transform:translateY(10px) scale(.6)}30%{opacity:1}100%{opacity:0;transform:translateY(-40px) scale(1.1) rotate(25deg)}}
    @media (prefers-reduced-motion:reduce){.stk *{animation:none!important;opacity:1}}
  </style>
  <main class="vm"><div class="done" style="--c:#6EC8FF">
    <div class="stk"><img src="${g}" alt="起士妙动" width="440" height="305"><span class="bub">签到成功！</span><i>🧀</i><i>✨</i><i>🧀</i></div>
    <h1>签到成功</h1><p>${p(t)}，你是今天第 <b style="color:#FFC72C">${a||"—"}</b> 位到场。</p>
    <p class="hint">自动剪辑工具序列号的领取方式，稍后会在微信群里发送，请留意。</p></div></main>`}function k(){r.innerHTML=`${m("签到导出（主办方）")}
  <main class="vm"><form class="nf">
    <h1 class="qt">导出签到名单</h1>
    <label class="fl">管理口令<input name="pass" type="password" required autocomplete="off"></label>
    <p class="hint left err" hidden></p>
    <button class="submit" type="submit">查看并导出 JSON</button>
    <div class="out"></div>
  </form></main>`;const t=r.querySelector("form"),a=t.querySelector(".submit"),n=t.querySelector(".err"),s=t.querySelector(".out");t.addEventListener("submit",async o=>{o.preventDefault(),n.hidden=!0,a.disabled=!0;try{const i=await b(String(new FormData(t).get("pass")??""));S(i,s)}catch{n.textContent="口令不对或网络不通",n.hidden=!1}a.disabled=!1})}function S(t,a){const n=t.map((e,l)=>({no:l+1,name:e.name,phone:e.phone,checked_in_at:e.created_at,session:e.session})),s=new Blob([JSON.stringify(n,null,2)],{type:"application/json"}),o=URL.createObjectURL(s),i=`checkins_${n[0]?.session??"lesson1"}_${new Date().toISOString().slice(0,10)}.json`;a.innerHTML=`<p class="hint left">共 ${n.length} 人签到。</p>
    <a class="submit" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="${o}" download="${i}">下载 JSON</a>
    <div style="max-height:50vh;overflow:auto;margin-top:10px;font-size:14px">${n.map(e=>`<div style="display:flex;gap:10px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.08)"><span style="width:2.5em;color:#6EC8FF">${e.no}</span><span style="flex:1">${p(e.name)}</span><span>${p(e.phone)}</span></div>`).join("")}</div>`}const d=new URLSearchParams(location.search);if(d.has("admin"))k();else{let t=null;try{t=JSON.parse(localStorage.getItem(f)||"null")}catch{t=null}t&&!d.has("again")?h(t.name,t.no):w()}
