import{e as o}from"./util-IcRDlxvT.js";import{_ as v}from"./preload-helper-COPiQj6c.js";/* empty css             */import{C as x}from"./brand-XvQDr2mc.js";const y="https://xkayeggrbvcqysblvhps.supabase.co",w="sb_publishable_GYHFznYRM3q8ulOWzhk3Eg_t4_EjDzG",_=new URLSearchParams(location.search),c=_.get("session")||"lesson1",d=document.getElementById("app");d.style.maxWidth="1180px";const b=`<style>
.ld-tabs{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.ld-tabs b{font-size:20px;margin-right:auto}
.ld-btn{font:inherit;font-size:14px;font-weight:700;color:#0B1324;background:#FFC72C;border:0;border-radius:10px;padding:8px 14px;cursor:pointer;text-decoration:none}
.ld-btn.ghost{background:transparent;color:#6EC8FF;border:1px solid rgba(110,200,255,.5)}
.ld-sec{margin-top:18px}
.ld-sec h2{font-size:17px;margin:0 0 10px;color:#6EC8FF}
.ld-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:14px 16px;margin-bottom:10px;font-size:14px;line-height:1.6}
.ld-card .h{display:flex;gap:10px;flex-wrap:wrap;align-items:baseline}
.ld-card .h strong{font-size:16px}
.ld-card .h em{font-style:normal;color:var(--mute);font-size:12px;margin-left:auto}
.ld-tag{display:inline-block;font-size:12px;padding:1px 8px;border-radius:999px;background:rgba(110,200,255,.14);color:#6EC8FF;margin-right:4px}
.ld-tag.gold{background:rgba(255,199,44,.16);color:#FFC72C}
.ld-k{color:var(--mute)}
.ld-empty{color:var(--mute);font-size:14px}
</style>`,f=`<header class="vh"><span>${o(x)}</span><small>意向客户（主办方） · 场次 ${o(c)}</small></header>`;function k(){return v(async()=>{const{createClient:t}=await import("./dist-CriNzk9k.js");return{createClient:t}},[]).then(({createClient:t})=>t(y,w,{auth:{persistSession:!1,autoRefreshToken:!1}}))}async function h(t){const a=await k(),{data:s,error:n}=await a.rpc("leads_export",{pass:t,s:c});if(n)throw new Error(n.message);const r=s??{};return{needs:r.needs??[],diags:r.diags??[]}}function E(){d.innerHTML=`${b}${f}<main class="vm" style="max-width:520px;margin:0 auto;width:100%"><form class="nf">
    <h1 class="qt">查看意向客户</h1>
    <p class="hint left">包含企业需求登记和现场诊断记录。联系方式仅主办方可见，请勿外传。</p>
    <label class="fl">管理口令<input name="pass" type="password" required autocomplete="off"></label>
    <p class="hint left err" hidden></p>
    <button class="submit" type="submit">查看</button>
  </form></main>`;const t=d.querySelector("form"),a=t.querySelector(".submit"),s=t.querySelector(".err");t.addEventListener("submit",async n=>{n.preventDefault(),s.hidden=!0,a.disabled=!0,a.textContent="读取中…";const r=String(new FormData(t).get("pass")??"");try{$(await h(r),r)}catch{s.textContent="口令不对或网络不通",s.hidden=!1,a.disabled=!1,a.textContent="查看"}})}const u=(t,a=!1)=>(t??[]).map(s=>`<span class="ld-tag${a?" gold":""}">${o(s)}</span>`).join(""),i=(t,a)=>a?`<div><span class="ld-k">${t}：</span>${o(a)}</div>`:"";function j(t,a){return`<div class="ld-card"><div class="h"><strong>${a+1}. ${o(t.company)}</strong><span>${o(t.contact)} · ${o(t.phone)}</span>${t.diagnose?'<span class="ld-tag gold">要免费诊断</span>':""}<em>${o(t.at)}</em></div>
    ${i("行业 / 规模",[t.industry,t.size].filter(Boolean).join(" · "))}
    ${(t.scenes??[]).length?`<div><span class="ld-k">想先做：</span>${u(t.scenes)}</div>`:""}
    ${i("最痛的事",t.pain)}
    ${(t.talent??[]).length?`<div><span class="ld-k">需要人才：</span>${u(t.talent,!0)}</div>`:""}</div>`}function C(t,a){const s=t.result??{};return`<div class="ld-card"><div class="h"><strong>${a+1}. ${o(s.scene||"诊断")}</strong>${s.verdict?`<span class="ld-tag gold">${o(s.verdict)}</span>`:""}<span class="ld-tag">${t.src==="ai"?"智谱实时":"本机规则"}</span><em>${o(t.at)}</em></div>
    ${i("① 最花时间",t.a1)}${i("② 能否交给 AI",t.a2)}${i("③ 想先做",t.a3)}
    ${(s.fit??[]).length?i("适合度",(s.fit??[]).join("　")):""}
    ${i("第一步",s.step)}${i("注意",s.risk)}
    ${(s.metrics??[]).length?`<div><span class="ld-k">验收：</span>${u(s.metrics)}</div>`:""}</div>`}function m(t){return"\uFEFF"+t.map(a=>a.map(s=>`"${String(s??"").replace(/"/g,'""')}"`).join(",")).join(`\r
`)}function g(t,a,s){const n=document.createElement("a");n.href=URL.createObjectURL(new Blob([a],{type:s})),n.download=t,n.click(),window.setTimeout(()=>URL.revokeObjectURL(n.href),2e3)}function $(t,a){const s=new Date().toISOString().slice(0,10);d.innerHTML=`${b}${f}<main class="vm">
    <div class="ld-tabs"><b>需求登记 ${t.needs.length} 家 · 现场诊断 ${t.diags.length} 次</b>
      <button class="ld-btn ghost" data-a="r">刷新</button>
      <button class="ld-btn" data-a="n">导出登记（Excel）</button>
      <button class="ld-btn" data-a="d">导出诊断（Excel）</button>
      <button class="ld-btn ghost" data-a="j">导出全部 JSON</button></div>
    <section class="ld-sec"><h2>企业需求登记</h2>${t.needs.length?t.needs.map(j).join(""):'<p class="ld-empty">还没有企业登记。</p>'}</section>
    <section class="ld-sec"><h2>现场诊断记录</h2>${t.diags.length?t.diags.map(C).join(""):'<p class="ld-empty">还没有诊断记录。</p>'}</section>
  </main>`,d.querySelectorAll("[data-a]").forEach(n=>n.addEventListener("click",async()=>{const r=n.dataset.a;if(r==="r"){n.disabled=!0;try{$(await h(a),a)}catch{n.disabled=!1}return}r==="n"&&g(`意向客户_需求登记_${c}_${s}.csv`,m([["序号","公司","联系人","手机/微信","行业","规模","想先做","最痛的事","需要人才","要免费诊断","登记时间"],...t.needs.map((e,p)=>[p+1,e.company,e.contact,e.phone,e.industry,e.size,(e.scenes??[]).join("、"),e.pain,(e.talent??[]).join("、"),e.diagnose?"是":"否",e.at])]),"text/csv"),r==="d"&&g(`现场诊断记录_${c}_${s}.csv`,m([["序号","最花时间","能否交给AI","想先做","场景","结论","适合度","第一步","注意","验收指标","来源","时间"],...t.diags.map((e,p)=>{const l=e.result??{};return[p+1,e.a1,e.a2,e.a3,l.scene,l.verdict,(l.fit??[]).join("；"),l.step,l.risk,(l.metrics??[]).join("、"),e.src==="ai"?"智谱实时":"本机规则",e.at]})]),"text/csv"),r==="j"&&g(`意向客户_${c}_${s}.json`,JSON.stringify(t,null,2),"application/json")}))}E();
