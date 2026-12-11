'use strict';
// ================= SITE SETTINGS — edit these before launch =================
const CONFIG = {
  // Your ABN once registered, e.g. "12 345 678 901". Left blank, no ABN is shown.
  ABN: "",
  // Google Calendar appointment page or Cal.com link. Left blank, the "Pick a time" box stays hidden.
  BOOKING_URL: ""
};
// ============================================================================

// ---------- router ----------
const pages=['home','services','grc','phishing','ai','how-it-works','cyber-score','faq','contact'];
const TITLES={home:'Northgate Cyber — AI-Powered Cyber Security & GRC for Small Business',services:'Services',grc:'Governance, Risk & Compliance',phishing:'Phishing Simulation & Training',ai:'The AI Advantage','how-it-works':'How It Works','cyber-score':'Free Cyber Score Check',faq:'FAQ',contact:'Book a Free Consultation'};
const burger=document.getElementById('burger');
function setMenu(open){
  document.body.classList.toggle('menu-open',open);
  burger.setAttribute('aria-expanded',open);
  burger.setAttribute('aria-label',open?'Close menu':'Open menu');
  if(open) document.querySelector('#menuList a').focus();
}
function show(){
  let h=(location.hash||'').replace('#','');
  if(!pages.includes(h)) h='home';
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='p-'+h));
  document.querySelectorAll('#menuList a').forEach(a=>{const on=a.getAttribute('href')==='#'+h;a.classList.toggle('active',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');});
  document.title=h==='home'?TITLES.home:TITLES[h]+' — Northgate Cyber';
  setMenu(false);
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',show); show();
burger.onclick=()=>setMenu(!document.body.classList.contains('menu-open'));
document.querySelector('.skip').onclick=e=>{e.preventDefault();document.getElementById('main').focus();};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);closeM();}});
document.querySelectorAll('#menuList a').forEach((a,i)=>a.style.transitionDelay=(i*0.04)+'s');

// ---------- quiz ----------
const Q=[
 {q:"Do all staff use multi-factor authentication (MFA) for email and cloud apps?",o:[["Yes, everyone, enforced",10],["Some people / not enforced",4],["No / not sure",0]],gap:"Enforce MFA on email, cloud apps and remote access, starting with admins."},
 {q:"How are your backups handled?",o:[["Automated, offline copy, restore tested",10],["Automated, never tested",5],["Manual or none",0]],gap:"Set up automated backups with an offline or immutable copy, and test a restore."},
 {q:"How quickly are systems and apps updated?",o:[["Automatically, within 2 weeks",10],["Whenever someone gets to it",4],["Not sure",0]],gap:"Turn on automatic patching for operating systems, browsers and Office."},
 {q:"Who has administrator rights?",o:[["Only a few named IT admins",10],["Several staff, just in case",4],["Most people",0]],gap:"Remove local admin rights from everyday accounts."},
 {q:"Have staff had phishing or cyber training in the last 12 months?",o:[["Yes, ongoing with simulations",10],["Once, a while ago",4],["Never",0]],gap:"Run a baseline phishing simulation and short training."},
 {q:"Do you have written security policies?",o:[["Yes, current and acknowledged",10],["Some, outdated",4],["No",0]],gap:"Put a right-sized security policy pack in place."},
 {q:"If ransomware hit tomorrow, is there a written plan?",o:[["Yes, a tested incident response plan",10],["We'd call our IT person",3],["No plan",0]],gap:"Write an incident response plan covering the first hour and NDB notification."},
 {q:"Do you control how staff use AI tools like ChatGPT?",o:[["Yes, an approved list and policy",10],["Informally",4],["No idea what's being used",0]],gap:"Audit AI tool usage and set an AI acceptable-use policy."},
 {q:"When staff leave, how fast is their access removed?",o:[["Same day, via a checklist",10],["Within a few weeks",4],["Not consistently",0]],gap:"Create an offboarding checklist so access is removed on the last day."},
 {q:"Have you had an independent security review in the last 2 years?",o:[["Yes",10],["Informal check by IT",5],["Never",0]],gap:"Get an independent Cyber Health Check to baseline your risk."}
];
let qi=0,score=0,gaps=[];const box=document.getElementById('quizBox');
function render(){
  if(qi>=Q.length) return result();
  const it=Q[qi];
  box.innerHTML=`<div class="q-progress"><div style="width:${qi/Q.length*100}%"></div></div><div class="q-meta">QUESTION ${String(qi+1).padStart(2,'0')} / ${Q.length}</div><div class="q-text">${it.q}</div><div class="q-opts">${it.o.map((o,k)=>`<button class="q-opt" data-k="${k}">${o[0]}</button>`).join('')}</div>`;
  box.querySelectorAll('.q-opt').forEach(b=>b.onclick=()=>{const v=it.o[b.dataset.k][1];score+=v;if(v<10)gaps.push([v,it.gap]);qi++;render();});
}
function result(){
  const band=score>=80?['STRONG FOUNDATION','s-l']:score>=50?['IMPORTANT GAPS','s-m']:['HIGH RISK','s-h'];
  gaps.sort((a,b)=>a[0]-b[0]);
  box.innerHTML=`<div class="q-progress"><div style="width:100%"></div></div><div class="q-meta">YOUR RESULT</div>
  <div class="result-score grad">${score}<span style="font-size:26px;color:var(--muted);-webkit-text-fill-color:var(--muted)"> / 100</span></div>
  <span class="sev ${band[1]}" style="display:inline-block;margin:14px 0 18px">${band[0]}</span>
  <p style="color:var(--muted)">${gaps.length?'Your top priorities:':'Great work. A consult can confirm these controls are actually working.'}</p>
  <div class="gaps">${gaps.slice(0,3).map(g=>`<div class="gap">${g[1]}</div>`).join('')}</div>
  <div class="ctas"><button class="btn btn-primary" id="qBook">Walk through this in a free consult →</button><button class="btn btn-ghost" id="qRetry">Retake</button></div>
  <p class="mono" style="font-size:12px;color:var(--muted);margin-top:18px">Indicative self-assessment only. Not a substitute for a professional review.</p>`;
  document.getElementById('qRetry').onclick=()=>{qi=0;score=0;gaps=[];render();};
  document.getElementById('qBook').onclick=()=>{
    // Hand the result to the consult form so it arrives with the enquiry.
    const top=gaps.slice(0,3).map(g=>g[1]);
    document.getElementById('scoreField').value=`${score}/100 (${band[0]})`+(top.length?' | Priorities: '+top.join(' ; '):'');
    document.getElementById('sourceField').value='cyber-score-quiz';
    const note=document.getElementById('scoreNote');
    note.textContent=`✓ Your cyber score (${score}/100) will be sent with this request, so we can prepare for your consult.`;
    note.style.display='block';
    document.getElementById('interestSel').value='Cyber Health Check';
    location.hash='contact';
  };
}
render();

// ---------- settings ----------
if (CONFIG.BOOKING_URL) { document.getElementById('bookingLink').href = CONFIG.BOOKING_URL; document.getElementById('bookingBlock').style.display = 'block'; }
if (CONFIG.ABN) document.getElementById('abnText').textContent = ' · ABN ' + CONFIG.ABN;
document.getElementById('yr').textContent = new Date().getFullYear();

// Stop double submissions.
document.getElementById('leadForm').addEventListener('submit',()=>{const b=document.getElementById('submitBtn');b.disabled=true;b.textContent='Sending…';});
window.addEventListener('pageshow',()=>{const b=document.getElementById('submitBtn');b.disabled=false;b.textContent='Book my free consultation →';});

// ---------- modals ----------
const M={
 privacy:`<h3>Privacy Policy (draft)</h3><p>Northgate Cyber collects contact and business information you provide to respond to enquiries and deliver services, in line with the Australian Privacy Principles.</p><p><b>Overseas disclosure:</b> some service delivery is performed by our vetted technical team located in India. Where they access personal information, we take reasonable steps to ensure it is handled consistently with the Australian Privacy Principles, including contractual obligations, confidentiality agreements and least-privilege, logged access.</p><p><b>AI tools:</b> we use business-grade AI services to help analyse information and prepare reports. These are configured so client data isn't used to train public models.</p><p>Contact hello@northgatecyber.com.au to access or correct your information, or to make a complaint.</p><p class="mono" style="font-size:12px">Draft template. Get it reviewed before publishing.</p><button class="btn btn-primary" data-close>Close</button>`,
 terms:`<h3>Terms (draft)</h3><p>Services are delivered as scoped in your approved proposal. Northgate Cyber may engage vetted subcontractors and remains responsible for their work. Assessments reflect your environment at a point in time and don't guarantee that incidents won't occur.</p><p class="mono" style="font-size:12px">Draft template. Get it reviewed before publishing.</p><button class="btn btn-primary" data-close>Close</button>`
};
const modal=document.getElementById('modal');let lastFocus=null;
document.querySelectorAll('[data-modal]').forEach(a=>a.onclick=()=>{
  lastFocus=a;const b=document.getElementById('modalBox');
  b.innerHTML=M[a.dataset.modal];const h=b.querySelector('h3');if(h)h.id='modalTitle';
  modal.classList.add('open');b.focus();
});
function closeM(){if(!modal.classList.contains('open'))return;modal.classList.remove('open');if(lastFocus)lastFocus.focus();}
modal.onclick=e=>{if(e.target===modal||e.target.closest('[data-close]'))closeM();};
