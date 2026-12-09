import{e as n}from"./util-BTiXKhLY.js";/* empty css             */import{a as h,d as $,r as y,Q as d}from"./directions-C9dQ6dw9.js";import{C as g}from"./brand-XvQDr2mc.js";import{c as k}from"./index-B2On_PKu.js";import"./preload-helper-COPiQj6c.js";const l=document.getElementById("app"),v=k(),b="bootcamp-voted-v2:"+v.session,i=[];function p(t){l.innerHTML=`<header class="vh"><span>${n(g)}</span><small>第一期公开课 · 现场投票</small></header><main class="vm">${t}</main>`}function r(t){const s=d[t];if(!s){u(y(i));return}p(`
    <div class="progress"><i style="width:${t/d.length*100}%"></i></div>
    <p class="qn">第 ${t+1} / ${d.length} 题</p>
    <h1 class="qt">${n(s.q)}</h1>
    <div class="opts">${s.options.map(a=>`<button class="opt" data-id="${a.id}">${n(a.text)}</button>`).join("")}</div>
    ${t>0?'<button class="link" data-back>上一题</button>':'<button class="link" data-skip>跳过自测，直接投票</button>'}`),l.querySelectorAll(".opt").forEach(a=>a.addEventListener("click",()=>{i[t]=a.dataset.id,r(t+1)})),l.querySelector("[data-back]")?.addEventListener("click",()=>{i.length=t-1,r(t-1)}),l.querySelector("[data-skip]")?.addEventListener("click",()=>u(null))}function u(t){let s=t;const a=t?$(t):null;p(`
    ${a?`<div class="reco" style="--c:${a.color}"><small>你的自测结果</small><strong>方向 ${a.id} · ${n(a.name)}</strong><p>${n(a.firstStep)}</p></div>`:""}
    <h1 class="qt">你最想先学哪个方向？</h1>
    <div class="dirs">${h.map(e=>`<button class="dir-btn${e.id===s?" on":""}" data-id="${e.id}" style="--c:${e.color}"><b>${e.id}</b><span>${n(e.name)}</span></button>`).join("")}</div>
    <button class="submit" ${s?"":"disabled"}>投出我的一票</button>
    <p class="hint">投票结果决定第一批正式课的内容。每台手机一票。</p>`);const o=l.querySelector(".submit");l.querySelectorAll(".dir-btn").forEach(e=>e.addEventListener("click",()=>{s=e.dataset.id,l.querySelectorAll(".dir-btn").forEach(m=>m.classList.toggle("on",m===e)),o.disabled=!1})),o.addEventListener("click",async()=>{if(s){o.disabled=!0,o.textContent="提交中…";try{const e=i.filter(Boolean);await v.submit(s,e.length?{answers:e}:void 0);try{localStorage.setItem(b,s)}catch{}f(s)}catch(e){o.disabled=!1,o.textContent="提交失败，点这里重试",console.warn(e)}}})}function f(t){const s=$(t);p(`
    <div class="done" style="--c:${s.color}">
      <div class="done-planet"></div>
      <h1>已投给方向 ${s.id}</h1>
      <p>${n(s.name)}</p>
      <p class="hint">抬头看大屏，你的星球正在变亮。</p>
      <div class="first"><small>你可以先迈出的一步</small><p>${n(s.firstStep)}</p></div>
    </div>`)}let c=null;try{c=localStorage.getItem(b)}catch{c=null}const E=new URLSearchParams(location.search).has("again");c&&!E&&h.some(t=>t.id===c)?f(c):r(0);
