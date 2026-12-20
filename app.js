(function(){
const $=s=>document.querySelector(s),L=window.LESSONS,KEY='algora_v1';
let S={xp:0,streak:0,last:'',hearts:5,hAt:0,done:{},dark:false,sound:true,perfect:false};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const day=d=>{d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const norm=s=>s.replace(/'/g,'"').split('\n').map(l=>l.replace(/\s+/g,'')).filter(Boolean).join('\n');
function sync(){const y=new Date();y.setDate(y.getDate()-1);
 if(S.last&&S.last!==day()&&S.last!==day(y))S.streak=0;
 if(S.hearts<5){const n=Math.floor((Date.now()-S.hAt)/3e5);if(n>0){S.hearts=Math.min(5,S.hearts+n);S.hAt=S.hearts>=5?0:S.hAt+n*3e5}}
 save()}
let ac;function beep(f,d,t){if(!S.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=t||'sine';o.frequency.value=f;g.gain.setValueAtTime(.15,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
const sfx={ok:()=>{beep(660,.12);setTimeout(()=>beep(880,.18),110)},no:()=>beep(200,.3,'sawtooth'),win:()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.22),i*130))};
function confetti(){for(let i=0;i<60;i++){const c=document.createElement('i');c.className='cf';c.style.cssText='left:'+Math.random()*100+'vw;background:'+['#0ea5e9','#10b981','#fbbf24','#ef4444','#8b5cf6'][i%5]+';animation-delay:'+Math.random()*.5+'s;--x:'+(Math.random()*120-60)+'px';document.body.appendChild(c);setTimeout(()=>c.remove(),2600)}}
// Maskot: do'ppi kiygan qaldirg'och
function mascot(m){m=m||'idle';
 const eye=m==='happy'?'<path d="M66 40q4-6 8 0" stroke="#0f172a" stroke-width="3" fill="none" stroke-linecap="round"/>':'<circle cx="70" cy="41" r="5" fill="#fff"/><circle cx="71" cy="41" r="2.8" fill="#0f172a"/>';
 const ex=m==='sad'?'<path d="M64 33l12 4" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/><path d="M77 48q2 6 0 8q-3-3 0-8z" fill="#7dd3fc"/>':'';
 const wing=m==='wave'?'<path d="M46 70Q26 46 42 36Q54 50 60 68Z" fill="#0369a1" class="wv"/>':'<path d="M40 70Q58 58 74 74Q58 92 40 70Z" fill="#0369a1"/>';
 return '<svg class="mas m-'+m+'" viewBox="0 0 120 120" aria-hidden="true"><path d="M24 80L4 98l24-6-6 18 24-22z" fill="#0369a1"/><ellipse cx="62" cy="74" rx="36" ry="30" fill="#0ea5e9"/><ellipse cx="72" cy="84" rx="21" ry="18" fill="#fff"/>'+wing+'<circle cx="70" cy="44" r="24" fill="#0ea5e9"/><ellipse cx="82" cy="55" rx="9" ry="5.5" fill="#f97316"/><path d="M92 43l16 4-16 6z" fill="#fbbf24"/>'+eye+ex+'<path d="M48 30Q70 2 92 30Z" fill="#1e293b"/><rect x="47" y="27" width="46" height="9" rx="3" fill="#0f172a"/><path d="M55 31.5l3-3.5 3 3.5-3 3.5zM68 31.5l3-3.5 3 3.5-3 3.5zM81 31.5l3-3.5 3 3.5-3 3.5z" fill="#fff"/><circle cx="70" cy="16" r="2.5" fill="#fbbf24"/><path d="M60 104v8m12-8v8" stroke="#f97316" stroke-width="3" stroke-linecap="round"/></svg>'}
function bar(){$('#top').innerHTML='<span>🔥 '+S.streak+'</span><span>⭐ '+S.xp+'</span><span>❤️ '+S.hearts+'</span>'}
let tab='learn';
function greet(){const h=new Date().getHours(),g=h<6?'Xayrli tun':h<12?'Xayrli tong':h<18?'Xayrli kun':'Xayrli kech';
 return g+'! Men Algoraman. '+(S.streak>0?S.streak+' kunlik seriyangiz davom etmoqda, shunday davom eting!':'Bugun birinchi darsni boshlaymizmi?')}
const A=[['🌱','Birinchi qadam','1 ta darsni tugating',()=>Object.keys(S.done).length>=1],['⭐','100 XP','100 XP to\'plang',()=>S.xp>=100],['🔥','3 kunlik seriya','3 kun ketma-ket o\'qing',()=>S.streak>=3],['🎯','Mukammal dars','Darsni xatosiz tugating',()=>S.perfect],['💎','300 XP','300 XP to\'plang',()=>S.xp>=300],['🏆','Python ustasi','Barcha darslarni tugating',()=>L.every(l=>S.done[l.id])]];
function render(){sync();bar();document.body.classList.toggle('dark',S.dark);
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
 const m=$('#main');
 if(tab==='learn'){m.innerHTML='<div class="hero">'+mascot('wave')+'<div class="bubble">'+greet()+'</div></div><div class="path">'+L.map((l,i)=>{const d=S.done[l.id],lk=i>0&&!S.done[L[i-1].id];return '<div style="transform:translateX('+[0,50,0,-50][i%4]+'px);text-align:center"><button class="node '+(d?'done':lk?'lock':'cur')+'" data-i="'+i+'" style="--c:'+l.color+'" aria-label="'+l.title+'">'+(d?'✓':lk?'🔒':l.icon)+'</button><div class="nl">'+l.title+'</div></div>'}).join('')+'</div>'}
 else if(tab==='ach'){m.innerHTML='<h1>Yutuqlar</h1>'+A.map(a=>{const ok=a[3]();return '<div class="card row '+(ok?'':'lk')+'"><span class="ic">'+a[0]+'</span><div><b>'+a[1]+'</b><br><small>'+a[2]+(ok?' ✓':'')+'</small></div></div>'}).join('')}
 else{const dn=Object.keys(S.done).length;m.innerHTML='<div class="hero">'+mascot('happy')+'<div class="bubble">Ajoyib ketayapsiz! Davom eting.</div></div><div class="stats"><div class="card">🔥 '+S.streak+'<small>Kunlik seriya</small></div><div class="card">⭐ '+S.xp+'<small>Jami XP</small></div><div class="card">❤️ '+S.hearts+'/5<small>Jonlar</small></div><div class="card">✅ '+dn+'/'+L.length+'<small>Darslar</small></div></div><button class="btn sec" id="dk">'+(S.dark?'☀️ Yorug\' rejim':'🌙 Tungi rejim')+'</button><button class="btn sec" id="sn">'+(S.sound?'🔊 Ovoz yoqilgan':'🔇 Ovoz o\'chirilgan')+'</button><button class="btn sec" id="rs" style="color:var(--no)">Progressni tozalash</button>'}}
$('#main').addEventListener('click',e=>{const n=e.target.closest('.node');
 if(n&&!n.classList.contains('lock')){start(+n.dataset.i);return}
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='dk'){S.dark=!S.dark;save();render()}
 if(b.id==='sn'){S.sound=!S.sound;save();render()}
 if(b.id==='rs'&&confirm('Barcha progress o\'chiriladi. Davom etasizmi?')){S={xp:0,streak:0,last:'',hearts:5,hAt:0,done:{},dark:S.dark,sound:S.sound,perfect:false};save();render()}});
document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('button');if(b){tab=b.dataset.t;render()}});
// Dars jarayoni
let cur,Q,qi,solved,total,sel,checked,perfect,gain;
function start(i){cur=L[i];Q=cur.qs.slice();qi=0;solved=0;total=Q.length;perfect=true;gain=0;$('#lesson').classList.add('open');S.hearts>0?ask():fail()}
function closeL(){$('#lesson').classList.remove('open');render()}
function fail(){$('#lesson').innerHTML='<div class="end">'+mascot('sad')+'<h1>Jonlar tugadi</h1><p>Xafa bo\'lmang! Jonlar har 5 daqiqada 1 tadan tiklanadi. Biroz dam oling va qayta urinib ko\'ring.</p></div><div class="ft"><button class="btn" id="cl">Orqaga</button></div>'}
function ask(){const q=Q[qi];sel=null;checked=false;let body='';
 if(q.t==='mc')body=(q.code?'<pre class="code">'+esc(q.code)+'</pre>':'')+q.o.map((o,k)=>'<button class="opt" data-k="'+k+'">'+esc(o)+'</button>').join('');
 else if(q.t==='fill')body='<pre class="code">'+esc(q.code).replace('___','<span class="blank" id="bl"></span>')+'</pre><div class="blks">'+q.b.map(b=>'<button class="blk">'+esc(b)+'</button>').join('')+'</div>';
 else body='<textarea id="ta" spellcheck="false" autocapitalize="off" autocorrect="off">'+esc(q.code)+'</textarea>'+(q.h?'<p style="color:var(--mu)">💡 '+q.h+'</p>':'');
 $('#lesson').innerHTML='<div class="qh"><button id="x" aria-label="Chiqish">✕</button><div class="pb"><div style="width:'+solved/total*100+'%"></div></div><span>❤️ '+S.hearts+'</span></div><div class="qb"><div class="qm">'+mascot(qi===0&&solved===0?'wave':'idle')+'</div><h2>'+q.q+'</h2>'+body+'</div><div class="ft"><button class="btn" id="chk" '+(q.t==='fix'?'':'disabled')+'>Tekshirish</button></div>'}
function check(){const q=Q[qi];let ok,right;
 if(q.t==='mc'){ok=sel===q.a;right=q.o[q.a]}else if(q.t==='fill'){ok=sel===q.a;right=q.a}else{sel=$('#ta').value;ok=q.a.some(a=>norm(a)===norm(sel));right=q.a[0]}
 checked=true;
 if(ok){solved++;S.xp+=10;gain+=10;sfx.ok()}else{perfect=false;if(S.hearts===5)S.hAt=Date.now();S.hearts--;Q.push(q);sfx.no();$('.qb').classList.add('shake')}
 save();bar();
 if(q.t==='mc')document.querySelectorAll('.opt').forEach((b,k)=>{if(k===q.a)b.classList.add('ok');else if(k===sel)b.classList.add('bad')});
 const P=['Ajoyib!','Barakalla!','Zo\'r!','Aynan shunday!'];
 $('.ft').outerHTML='<div class="fb '+(ok?'ok':'bad')+'"><div class="fbt">'+mascot(ok?'happy':'sad')+'<div><b>'+(ok?P[Math.floor(Math.random()*P.length)]:'Hechqisi yo\'q, xato — o\'rganish yo\'li!')+'</b>'+(ok?'':'<pre>To\'g\'ri javob: '+esc(right)+'</pre>')+'<p>'+q.e+'</p></div></div><button class="btn '+(ok?'':'red')+'" id="nx">Davom etish</button></div>'}
function next(){if(S.hearts<=0)return fail();qi++;qi>=Q.length?finish():ask()}
function finish(){S.done[cur.id]=1;S.xp+=20;gain+=20;if(S.last!==day()){S.streak++;S.last=day()}if(perfect)S.perfect=true;save();sfx.win();confetti();
 $('#lesson').innerHTML='<div class="end">'+mascot('happy')+'<h1>Dars tugadi! 🎉</h1><p><b>+'+gain+' XP</b> to\'pladingiz</p><p>'+(perfect?'Xatosiz! Siz haqiqiy dasturchisiz!':'Xatolardan o\'rganish — eng yaxshi usul.')+'</p></div><div class="ft"><button class="btn" id="cl">Davom etish</button></div>'}
$('#lesson').addEventListener('click',e=>{
 if(e.target.id==='bl'&&!checked){sel=null;e.target.textContent='';document.querySelectorAll('.blk').forEach(b=>b.classList.remove('used'));$('#chk').disabled=true;return}
 const t=e.target.closest('button');if(!t)return;
 if(t.id==='x'){if(confirm('Darsdan chiqasizmi? Bu darsdagi natija saqlanmaydi.'))closeL();return}
 if(t.id==='cl')return closeL();
 if(t.id==='chk')return check();
 if(t.id==='nx')return next();
 if(checked)return;
 if(t.classList.contains('opt')){sel=+t.dataset.k;document.querySelectorAll('.opt').forEach(b=>b.classList.toggle('sel',b===t));$('#chk').disabled=false}
 if(t.classList.contains('blk')){sel=t.textContent;$('#bl').textContent=sel;document.querySelectorAll('.blk').forEach(b=>b.classList.toggle('used',b===t));$('#chk').disabled=false}});
$('#lesson').addEventListener('input',e=>{if(e.target.id==='ta')$('#chk').disabled=!e.target.value.trim()});
render();
if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('service-worker.js').catch(()=>{});
})();
