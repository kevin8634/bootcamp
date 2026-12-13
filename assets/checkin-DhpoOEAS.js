import{e as p}from"./util-C4N_vP52.js";/* empty css             */import{C as g}from"./brand-XvQDr2mc.js";import{_ as x}from"./preload-helper-COPiQj6c.js";const w="https://xkayeggrbvcqysblvhps.supabase.co",v="sb_publishable_GYHFznYRM3q8ulOWzhk3Eg_t4_EjDzG",h=new URLSearchParams(location.search).get("session")||"lesson1";let m=null;function u(){return m||(m=x(async()=>{const{createClient:t}=await import("./dist-CriNzk9k.js");return{createClient:t}},[]).then(({createClient:t})=>t(w,v,{auth:{persistSession:!1,autoRefreshToken:!1}}))),m}async function k(t,n){const e=await u(),{data:a,error:o}=await e.rpc("checkin",{p_name:t,p_phone:n,s:h});if(o)throw new Error(o.message);return Number(a)}async function S(t){const n=await u(),{data:e,error:a}=await n.rpc("checkins_export",{pass:t,s:h});if(a)throw new Error(a.message);return e??[]}const _="/bootcamp/assets/logo_mascots-bLIo1hul.png",r=document.getElementById("app"),b="bootcamp-checkin-v1",d=t=>`<header class="vh"><span>${p(g)}</span><small>${t}</small></header>`,E=t=>t.replace(/[\s\-()]/g,""),$=/^\+?[0-9]{8,15}$/;function C(){r.innerHTML=`${d("第一期公开课 · 2026-12-19 开场签到")}
  <main class="vm"><form class="nf" novalidate>
    <h1 class="qt">欢迎来到现场，先签个到</h1>
    <p class="hint left">签到后可领取「AI 自动剪辑工具」序列号。手机号只用于发放序列号，仅主办方可见。</p>
    <label class="fl">姓名 *<input name="name" required maxlength="40" autocomplete="name"></label>
    <label class="fl">手机号 *<input name="phone" required inputmode="tel" maxlength="20" autocomplete="tel" placeholder="大陆或台湾手机号均可"></label>
    <p class="hint left err" hidden></p>
    <button class="submit" type="submit">签到</button>
    <p class="hint" style="margin-top:28px;opacity:.5"><a href="?admin" style="color:inherit">主办方导出</a></p>
  </form></main>`;const t=r.querySelector("form"),n=t.querySelector(".submit"),e=t.querySelector(".err"),a=o=>{e.textContent=o,e.hidden=!1};t.addEventListener("submit",async o=>{o.preventDefault(),e.hidden=!0;const i=new FormData(t),s=String(i.get("name")??"").trim(),l=E(String(i.get("phone")??""));if(!s)return a("请填写姓名");if(!$.test(l))return a("手机号格式不对，请检查");n.disabled=!0,n.textContent="签到中…";try{const c=await k(s,l);try{localStorage.setItem(b,JSON.stringify({name:s,no:c}))}catch{}y(s,c)}catch(c){n.disabled=!1,n.textContent="签到",a("网络不稳，请再点一次签到"),console.warn(c)}})}function y(t,n){r.innerHTML=`${d("开场签到")}
  <style>
    .stk{position:relative;width:min(78vw,300px);margin:8px auto 4px}
    .stk img{width:100%;display:block;transform-origin:50% 90%;animation:hop 1.1s cubic-bezier(.3,1.6,.5,1) both,wob 2.4s ease-in-out 1.1s infinite}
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
    <div class="stk"><img src="${_}" alt="起士妙动" width="440" height="305"><span class="bub">签到成功！</span><i>🧀</i><i>✨</i><i>🧀</i></div>
    <h1>签到成功</h1><p>${p(t)}，你是今天第 <b style="color:#FFC72C">${n||"—"}</b> 位到场。</p>
    <p class="hint">自动剪辑工具的序列号会发到你登记的手机号，请留意。</p></div></main>`}function q(){r.innerHTML=`${d("签到导出（主办方）")}
  <main class="vm"><form class="nf">
    <h1 class="qt">导出签到名单</h1>
    <label class="fl">管理口令<input name="pass" type="password" required autocomplete="off"></label>
    <p class="hint left err" hidden></p>
    <button class="submit" type="submit">查看并导出 JSON</button>
    <div class="out"></div>
  </form></main>`;const t=r.querySelector("form"),n=t.querySelector(".submit"),e=t.querySelector(".err"),a=t.querySelector(".out");t.addEventListener("submit",async o=>{o.preventDefault(),e.hidden=!0,n.disabled=!0;try{const i=await S(String(new FormData(t).get("pass")??""));L(i,a)}catch{e.textContent="口令不对或网络不通",e.hidden=!1}n.disabled=!1})}function L(t,n){const e=t.map((s,l)=>({no:l+1,name:s.name,phone:s.phone,checked_in_at:s.created_at,session:s.session})),a=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),o=URL.createObjectURL(a),i=`checkins_${e[0]?.session??"lesson1"}_${new Date().toISOString().slice(0,10)}.json`;n.innerHTML=`<p class="hint left">共 ${e.length} 人签到。</p>
    <a class="submit" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="${o}" download="${i}">下载 JSON</a>
    <div style="max-height:50vh;overflow:auto;margin-top:10px;font-size:14px">${e.map(s=>`<div style="display:flex;gap:10px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.08)"><span style="width:2.5em;color:#6EC8FF">${s.no}</span><span style="flex:1">${p(s.name)}</span><span>${p(s.phone)}</span></div>`).join("")}</div>`}const f=new URLSearchParams(location.search);if(f.has("admin"))q();else{let t=null;try{t=JSON.parse(localStorage.getItem(b)||"null")}catch{t=null}t&&!f.has("again")?y(t.name,t.no):C()}
