// ===================== LÕI: LƯU TRỮ, HỒ SƠ, NGÂN HÀNG =====================
const LSK='khtn7.v1';
let DB={profiles:[],cur:null,myQ:[],tours:[],applied:{},fb:null,sound:true};
try{ const s=JSON.parse(localStorage.getItem(LSK)||'null'); if(s) DB=Object.assign(DB,s); }catch(e){}
function save(){ try{ localStorage.setItem(LSK,JSON.stringify(DB)); }catch(e){} if(typeof classSyncSoon==='function') classSyncSoon(); }
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const chName=id=>(typeof MATH_CH!=='undefined'&&MATH_CH[id])?MATH_CH[id].name:(typeof CALC_TR!=='undefined'&&CALC_TR[id])?CALC_TR[id].name:(CHAPTERS.find(c=>c.id===id)||{short:id}).short;
const chIc=id=>(typeof MATH_CH!=='undefined'&&MATH_CH[id])?MATH_CH[id].ic:(typeof CALC_TR!=='undefined'&&CALC_TR[id])?CALC_TR[id].ic:(CHAPTERS.find(c=>c.id===id)||{ic:'📘'}).ic;
function toast(m,ms=2200){ const t=document.createElement('div'); t.className='toast'; t.textContent=m; document.body.appendChild(t); setTimeout(()=>t.remove(),ms); }
function modal(html){ const m=document.createElement('div'); m.className='modal'; m.innerHTML=`<div class="card">${html}</div>`; m.addEventListener('click',e=>{ if(e.target===m) m.remove(); }); document.body.appendChild(m); return m; }
function confirmBox(msg,ok){ const m=modal(`<h3>${esc(msg)}</h3><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-x>Huỷ</button><button class="btn bad" data-y>Đồng ý</button></div>`); $('[data-x]',m).onclick=()=>m.remove(); $('[data-y]',m).onclick=()=>{m.remove();ok();}; }
let AC=null; function beep(ok){ if(!DB.sound) return; try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); const o=AC.createOscillator(),g=AC.createGain(); o.frequency.value=ok?880:220; o.type=ok?'sine':'square'; g.gain.value=.06; o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime+(ok?.12:.2)); }catch(e){} }

// ----- Hồ sơ
const EMOS=['🦊','🐼','🐯','🦁','🐸','🐵','🐰','🐨','🦉','🐬','🦄','🐙','🐢','🦖','🐝','🐧'];
function curP(){ return DB.profiles.find(p=>p.id===DB.cur)||null; }
function newProfile(name,emo){ const p={id:uid(),name:name.trim().slice(0,16)||'Bạn mới',emo:emo||pick(EMOS),elo:1000,w:0,d:0,l:0,pr:{}}; DB.profiles.push(p); if(!DB.cur) DB.cur=p.id; save(); return p; }
function profileDialog(after){
  let emo=pick(EMOS);
  const m=modal(`<h3>Tạo hồ sơ người chơi</h3><p class="small muted">Chỉ dùng biệt danh, không cần tên thật. Hồ sơ lưu trên máy này.</p>
  <label class="f">Biệt danh</label><input type="text" id="pfn" maxlength="16" placeholder="Ví dụ: Na, Tôm, Bin…">
  <label class="f">Con vật đại diện</label><div class="row" id="pfe">${EMOS.map(e=>`<button class="pf ${e===emo?'on':''}" data-e="${e}"><span class="emo">${e}</span></button>`).join('')}</div>
  <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-x>Huỷ</button><button class="btn pri" data-y>Tạo</button></div>`);
  $$('#pfe .pf',m).forEach(b=>b.onclick=()=>{ emo=b.dataset.e; $$('#pfe .pf',m).forEach(x=>x.classList.toggle('on',x===b)); });
  $('[data-x]',m).onclick=()=>m.remove();
  $('[data-y]',m).onclick=()=>{ const n=$('#pfn',m).value.trim(); if(!n){toast('Nhập biệt danh nhé');return;} const p=newProfile(n,emo); m.remove(); after&&after(p); };
  setTimeout(()=>$('#pfn',m).focus(),50);
}
function addProgress(p,ch,ok,src,lv){ if(!p) return 0; p.pr[ch]=p.pr[ch]||{ok:0,n:0}; p.pr[ch].n++; if(ok) p.pr[ch].ok++;
  if(src!=='prac') return 0; // chỉ luyện tập / thi thử / bài tính mới tính vào điều kiện giải & ELO luyện tập
  p.pp=p.pp||{}; p.pp[ch]=p.pp[ch]||{ok:0,n:0}; p.pp[ch].n++; if(ok) p.pp[ch].ok++;
  const r={1:900,2:1100,3:1300}[lv]||1000; const d=Math.round(8*((ok?1:0)-1/(1+Math.pow(10,(r-p.elo)/400)))); p.elo=Math.max(100,p.elo+d); return d; }

// ----- Ngân hàng câu hỏi
const SRC={sgk:'SGK KNTT',dp:'Đột phá tư duy',hsg:'Đề HSG',khac:'Khác'};
const BUILTIN=BANK_RAW.map((r,i)=>({id:'b'+i,ch:r[0],lv:r[1],q:r[2],opts:r[3],ex:r[4],src:'app'})).concat(HK1_RAW.map((r,i)=>({id:'h'+i,ch:r[0],lv:r[1],q:r[2],opts:r[3],ex:r[4],src:'hk1',num:r[5]})));
// Câu tính của đề cương: tự điền đáp số + bắt buộc ghi phép tính vào ô nháp
function numParse(t){ let s=String(t||'').replace(/\s/g,'').replace(/[−–]/g,'-'); if(/^-?\d{1,3}(\.\d{3})+$/.test(s)) s=s.replace(/\./g,''); const m=s.replace(',','.').match(/-?\d+(\.\d+)?/); return m?parseFloat(m[0]):NaN; }
// Câu chính xác: phải khớp đúng. Câu ghi làm tròn/khoảng/≈: được lệch tới nửa đơn vị của chữ số cuối trong đáp số.
function numOk(q,vals){ if(!q.num) return false; const apx=/làm tròn|khoảng|phần nguyên|≈/.test(q.q);
  return q.num.n.every((n,i)=>{ const x=numParse(vals&&vals[i]); if(!isFinite(x)) return false; const d=(String(n).split('.')[1]||'').length; const tol=apx?0.5*Math.pow(10,-d)+1e-9:1e-9; return Math.abs(x-n)<=tol; }); }
function hasWork(w){ return /\d/.test(w||'')&&String(w).trim().length>=3; }
function qOk(q,a){ return q.num?(!!a&&typeof a==='object'&&numOk(q,a.v)):a===q.ans; }
function numFmt(n){ return String(n).replace('.',',').replace('-','−'); }
function numInHTML(q,a,dis){ a=a||{v:[],w:''}; return `<div class="small muted" style="margin:6px 0">✍ Câu tính: ghi phép tính vào ô nháp rồi điền đáp số (không có đáp án để chọn).</div>
  <label class="f">Nháp: phép tính của em (bắt buộc)</label><textarea id="nwork" rows="3" style="width:100%;font:inherit;padding:8px;border-radius:10px;border:1px solid var(--line,#ccc)" placeholder="Ví dụ: v = s : t = 180 : 4 = 45" ${dis?'disabled':''}>${esc(a.w||'')}</textarea>
  <div class="row" style="margin-top:8px;flex-wrap:wrap">${q.num.l.map((l,i)=>`<label class="small"><b>${esc(l)}</b> <input type="text" class="nval" inputmode="decimal" autocomplete="off" style="width:120px" value="${esc((a.v||[])[i]||'')}" ${dis?'disabled':''}></label>`).join('')}</div>`; }
function numRead(v){ return {w:($('#nwork',v)||{}).value||'', v:$$('.nval',v).map(x=>x.value.trim())}; }
// Đề cương cuối HK1: chỉ lấy câu của đề cương, không trộn câu tự sinh; theo chương đã chọn nếu có
function hk1Deck(n,chs){ const a=BUILTIN.filter(q=>q.src==='hk1'&&(!chs||!chs.length||chs.includes(q.ch))); return shuffle(a.slice()).slice(0,n).map(prep); }
function pool(f){ // f: {chs:[], lvs:[], mine:'all'|'only'|'none', srcs:[]}
  let a=[];
  if(f.mine!=='only'&&f.mine!=='class') a=a.concat(BUILTIN);
  if(f.mine!=='none') a=a.concat(DB.myQ.filter(q=>f.mine!=='class'||q.shared).map(q=>Object.assign({},q,{mine:true})));
  return a.filter(q=>(!f.chs||!f.chs.length||f.chs.includes(q.ch))&&(!f.lvs||!f.lvs.length||f.lvs.includes(q.lv))&&(!q.mine||!f.srcs||!f.srcs.length||f.srcs.includes(q.src)));
}
function prep(q){ // xáo đáp án → {.., opts, ans}
  const idx=shuffle([0,1,2,3].slice(0,q.opts.length)); return Object.assign({},q,{opts:idx.map(i=>q.opts[i]),ans:idx.indexOf(0)});
}
// Tăng dần độ khó: đầu buổi câu cơ bản, giữa buổi tư duy, cuối buổi HSG (m = số câu dự kiến)
function rampDeck(arr,m){ m=Math.max(3,m||arr.length); const bk={1:[],2:[],3:[]}; arr.forEach(q=>(bk[q.lv]||bk[1]).push(q)); const out=[];
  for(let i=0;i<arr.length;i++){ const want=Math.min(3,1+Math.floor(3*i/m)); const order=[want,want-1,want+1,want-2,want+2].filter(l=>l>=1&&l<=3);
    const l=order.find(l=>bk[l].length); if(!l) break; out.push(bk[l].shift()); } return out; }
function makeDeck(f,n){ const d=makeDeck0(f,n); return f.ramp===false?d:rampDeck(d,f.rampLen||n); }
function makeDeck0(f,n){ // trộn câu có sẵn + câu sinh tự động
  if(f.bank==='calc') return calcDeck({trs:f.trs,grs:f.grs,lvs:f.lvs},n).map(calcToMCQ).map(prep);
  const base=shuffle(pool(f)); const out=[]; let bi=0, guard=0;
  while(out.length<n && guard++<n*6){
    const useGen=f.mine!=='only' && f.mine!=='class' && Math.random()<(f.genRate??0.3);
    let q=null;
    if(useGen){ const chs=f.chs&&f.chs.length?f.chs:null; const lvs=f.lvs&&f.lvs.length?f.lvs:null; q=genQuestion(chs?pick(chs):null, lvs?pick(lvs):null); if(q) q=Object.assign({id:'g',src:'gen'},q); }
    if(!q && base.length){ q=base[bi%base.length]; bi++; if(bi>base.length*3) break; }
    if(q) out.push(prep(q));
  }
  return out;
}
function lvTag(q){ const L=LEVELS[q.lv]||LEVELS[1]; return `${q.gr?`<span class="tag ${q.gr!=='7'?'l2':''}">${CALC_GR[q.gr]}</span> `:''}<span class="tag ${q.lv>1?'l'+q.lv:''}">${q.gr?LVN[q.lv]:L.tag}</span>${q.mine?` <span class="tag my">✍ ${esc(SRC[q.src]||q.src)}${q.note?' · '+esc(q.note):''}</span>`:''}${q.src==='gen'?' <span class="tag my">🎲 số liệu mới</span>':''}`; }

// ----- Bộ lọc chung (chương / mức / nguồn)
function filterUI(id,f){ if(['af','hf','tf'].includes(id)) f.allowMix=1; return `<div id="${id}">${filterInner(f)}</div>`; }
function filterInner(f){ return filterInner0(f)+`<div class="row" style="margin-top:8px"><span class="tog ${f.ramp!==false?'on':''}" data-ramp="1">📈 Tăng dần độ khó (dễ → khó)</span><span class="small muted">Bật: câu đầu cơ bản, càng về sau càng khó, cuối là câu HSG.</span></div>`; }
function filterInner0(f){
  f.bank=f.bank||'khtn'; f.chs=f.chs||[]; f.lvs=f.lvs||[]; f.mine=f.mine||'all'; f.trs=f.trs||[]; f.grs=f.grs||['7'];
  const bank=`<label class="f">Kho câu hỏi</label><div class="row"><span class="tog ${f.bank==='khtn'?'on':''}" data-bank="khtn">📘 Trắc nghiệm KHTN 7</span><span class="tog ${f.bank==='calc'?'on':''}" data-bank="calc">🧮 Bài tính Lý · Hóa · Sinh</span>${f.allowMix?`<span class="tog ${f.bank==='mix'?'on':''}" data-bank="mix">🎯 Trộn: Trắc nghiệm + Bài tính về đích</span>`:''}</div>`;
  f.clvs=f.clvs||[];
  const calcPart=(lvKey)=>`<label class="f">Môn bài tính (bỏ trống = trộn)</label><div class="row">${Object.entries(CALC_TR).map(([k,t])=>`<span class="tog ${f.trs.includes(k)?'on':''}" data-tr="${k}">${t.ic} ${t.name}</span>`).join('')}</div>
   <label class="f">Khối bài tính</label><div class="row">${Object.entries(CALC_GR).map(([k,t])=>`<span class="tog ${f.grs.includes(k)?'on':''}" data-gr="${k}">${t}${k!=='7'?' (mở rộng)':''}</span>`).join('')}</div>
   <label class="f">Mức bài tính (bỏ trống = trộn)</label><div class="row">${[1,2,3].map(l=>`<span class="tog ${f[lvKey].includes(l)?'on':''}" data-${lvKey==='lvs'?'lv':'clv'}="${l}">${LVN[l]}</span>`).join('')}</div>`;
  if(f.bank==='mix') return bank+`<p class="small muted" style="margin:6px 0">Đầu trận ra câu trắc nghiệm KHTN 7 (thỉnh thoảng xen bài tính). Khi một đội sắp về đích, trận chuyển sang <b>bài tính tự luận</b> – có thể đặt ⭐ ngôi sao hy vọng.</p>
  <label class="f">Chương trắc nghiệm (bỏ trống = tất cả)</label><div class="row">${CHAPTERS.map(c=>`<span class="tog ${f.chs.includes(c.id)?'on':''}" data-ch="${c.id}">${c.ic} ${c.short}</span>`).join('')}</div>
  <label class="f">Mức trắc nghiệm (bỏ trống = trộn)</label><div class="row">${[1,2,3].map(l=>`<span class="tog ${f.lvs.includes(l)?'on':''}" data-lv="${l}">${LEVELS[l].name}</span>`).join('')}</div>
  <label class="f">Nguồn câu trắc nghiệm</label><div class="row">${[['all','Câu có sẵn + câu của tôi'],['none','Chỉ câu có sẵn'],['only',`Chỉ câu của tôi (${DB.myQ.length})`],['class',`📚 Chỉ câu của lớp (${DB.myQ.filter(q=>q.shared).length})`]].map(([v,t])=>`<span class="tog ${f.mine===v?'on':''}" data-mine="${v}">${t}</span>`).join('')}</div>`+calcPart('clvs');
  if(f.bank==='calc') return bank+`<label class="f">Môn (bỏ trống = trộn)</label><div class="row">${Object.entries(CALC_TR).map(([k,t])=>`<span class="tog ${f.trs.includes(k)?'on':''}" data-tr="${k}">${t.ic} ${t.name}</span>`).join('')}</div>
   <label class="f">Khối</label><div class="row">${Object.entries(CALC_GR).map(([k,t])=>`<span class="tog ${f.grs.includes(k)?'on':''}" data-gr="${k}">${t}${k!=='7'?' (mở rộng)':''}</span>`).join('')}</div>
   <label class="f">Mức (bỏ trống = trộn)</label><div class="row">${[1,2,3].map(l=>`<span class="tog ${f.lvs.includes(l)?'on':''}" data-lv="${l}">${LVN[l]}</span>`).join('')}</div>
   <p class="small muted">Bài tính: trắc nghiệm 4 đáp số (có đáp số sai theo lỗi thường gặp) hoặc tự điền đáp số. Thời gian mỗi câu: cơ bản 90 s, tư duy 150 s, HSG 210 s (có thể nhân thêm).</p>`;
  return bank+`<label class="f">Chương (bỏ trống = tất cả)</label><div class="row">${CHAPTERS.map(c=>`<span class="tog ${f.chs.includes(c.id)?'on':''}" data-ch="${c.id}">${c.ic} ${c.short}</span>`).join('')}</div>
  <label class="f">Mức độ (bỏ trống = trộn)</label><div class="row">${[1,2,3].map(l=>`<span class="tog ${f.lvs.includes(l)?'on':''}" data-lv="${l}">${LEVELS[l].name}</span>`).join('')}</div>
  <label class="f">Nguồn câu hỏi</label><div class="row">${[['all','Câu có sẵn + câu của tôi'],['none','Chỉ câu có sẵn'],['only',`Chỉ câu của tôi (${DB.myQ.length})`],['class',`📚 Chỉ câu của lớp (${DB.myQ.filter(q=>q.shared).length})`]].map(([v,t])=>`<span class="tog ${f.mine===v?'on':''}" data-mine="${v}">${t}</span>`).join('')}</div>`;
}
function bindFilter(id,f,onchg){
  const r=$('#'+id); if(!r) return;
  const tgl=(arr,val,t)=>{ const i=arr.indexOf(val); if(i>=0) arr.splice(i,1); else arr.push(val); t.classList.toggle('on'); onchg&&onchg(); };
  $$('[data-bank]',r).forEach(t=>t.onclick=()=>{ f.bank=t.dataset.bank; f.lvs=[]; r.innerHTML=filterInner(f); bindFilter(id,f,onchg); onchg&&onchg(); });
  $$('[data-ch]',r).forEach(t=>t.onclick=()=>tgl(f.chs,t.dataset.ch,t));
  $$('[data-tr]',r).forEach(t=>t.onclick=()=>tgl(f.trs,t.dataset.tr,t));
  $$('[data-gr]',r).forEach(t=>t.onclick=()=>tgl(f.grs,t.dataset.gr,t));
  $$('[data-lv]',r).forEach(t=>t.onclick=()=>tgl(f.lvs,+t.dataset.lv,t));
  $$('[data-clv]',r).forEach(t=>t.onclick=()=>tgl(f.clvs,+t.dataset.clv,t));
  $$('[data-ramp]',r).forEach(t=>t.onclick=()=>{ f.ramp=f.ramp===false; t.classList.toggle('on',f.ramp!==false); onchg&&onchg(); });
  $$('[data-mine]',r).forEach(t=>t.onclick=()=>{ f.mine=t.dataset.mine; $$('[data-mine]',r).forEach(x=>x.classList.toggle('on',x===t)); onchg&&onchg(); });
}

// ===================== ĐIỀU HƯỚNG =====================
const TABS=[['home','🏠 Trang chủ'],['practice','📚 Luyện tập'],['calc','🧮 Bài tính'],['math','📐 Toán'],['learn','🗓️ Học theo buổi'],['exam','📝 Thi thử'],['arena','⚔️ Đấu trường'],['online','🌐 Online'],['tour','🏆 Giải đấu'],['myq','✍️ Câu của tôi'],['class','👩‍🏫 Lớp học']];
let TAB='home'; let cleanup=null;
function go(t){ if(cleanup){ try{cleanup();}catch(e){} cleanup=null; } TAB=t; try{ if(location.hash.slice(1)!==t) history.replaceState(null,'','#'+t);}catch(e){} render(); window.scrollTo(0,0); }
function render(){
  const p=curP();
  $('#hdr').innerHTML=`<div class="logo">KHTN<span>·</span>7 <span>Đấu trường</span></div>
   <div class="row">${p?`<span class="chip" id="swp">${p.emo} ${esc(p.name)} · ${p.role&&p.role!=='hs'&&typeof ROLE_B!=='undefined'?ROLE_B[p.role]:'ELO '+p.elo}</span>`:`<button class="btn sm pri" id="swp">＋ Tạo hồ sơ</button>`}
   <button class="chip" id="mus" title="Nhạc nền khi đấu: tắt / nhỏ / vừa">${MUSIC_LBL[DB.music]||'<s>🎵</s>'}</button><button class="chip" id="snd" title="Âm thanh, nhạc chiến thắng và lời chúc mừng">${DB.sound?'🔊':'🔇'}</button></div>`;
  $('#swp').onclick=()=>p?switchProfile():profileDialog(()=>render());
  $('#snd').onclick=()=>{DB.sound=!DB.sound;save();render();};
  $('#mus').onclick=e=>{DB.music=DB.music==='nho'?'vua':DB.music==='vua'?false:'nho'; musicStop(); save(); e.currentTarget.innerHTML=MUSIC_LBL[DB.music]||'<s>🎵</s>'; toast(DB.music?'Nhạc nền khi đấu: '+(DB.music==='nho'?'nhỏ':'vừa'):'Đã tắt nhạc nền');};
  $('#tabs').innerHTML=TABS.map(([k,n])=>`<button class="${k===TAB?'on':''}" data-t="${k}">${n}</button>`).join('');
  $$('#tabs button').forEach(b=>b.onclick=()=>go(b.dataset.t));
  const v=$('#view'); v.innerHTML='';
  ({home:viewHome,practice:viewPractice,exam:viewExam,arena:viewArena,online:viewOnline,tour:viewTour,myq:viewMyQ,class:viewClass,calc:viewCalc,math:viewMath,learn:viewLearn}[TAB]||viewHome)(v);
  cdMount(v);
}
function switchProfile(){
  const m=modal(`<h3>Chọn hồ sơ</h3><div class="grid g2">${DB.profiles.map(p=>`<div class="pf ${p.id===DB.cur?'on':''}" data-p="${p.id}"><span class="emo">${p.emo}</span> ${esc(p.name)} <span class="small muted">ELO ${p.elo}</span><span style="flex:1"></span><button class="btn sm ghost" data-del="${p.id}">🗑</button></div>`).join('')}</div>
   <div class="row" style="margin-top:12px;justify-content:space-between"><button class="btn" data-new>＋ Hồ sơ mới</button><button class="btn ghost" data-x>Đóng</button></div>`);
  $$('[data-p]',m).forEach(d=>d.onclick=e=>{ if(e.target.dataset.del) return; const pp=DB.profiles.find(x=>x.id===d.dataset.p); m.remove(); askPin(pp,()=>{ DB.cur=pp.id; save(); render(); }); });
  $$('[data-del]',m).forEach(b=>b.onclick=()=>{ const p=DB.profiles.find(x=>x.id===b.dataset.del); confirmBox(`Xoá hồ sơ "${p.name}"?`,()=>{ DB.profiles=DB.profiles.filter(x=>x!==p); if(DB.cur===p.id) DB.cur=DB.profiles[0]?.id||null; save(); m.remove(); render(); }); });
  $('[data-new]',m).onclick=()=>{ m.remove(); profileDialog(p=>{DB.cur=p.id;save();render();}); };
  $('[data-x]',m).onclick=()=>m.remove();
}

// ===================== TRANG CHỦ =====================
function viewHome(v){
  const p=curP(); const total=BUILTIN.length;
  v.innerHTML=`<div class="card"><h2>Chào ${p?esc(p.emo+' '+p.name):'bạn'} 👋</h2>
   <p class="muted" style="margin:0">Ôn Khoa học tự nhiên 7 theo SGK <b>Kết nối tri thức</b>, luyện dạng <b>tư duy</b> và <b>đề học sinh giỏi</b>, rồi đấu với bạn bè hoặc bot.</p>
   <div class="row small muted" style="margin-top:8px"><span class="chip" style="background:var(--pri-soft);color:var(--pri)">📚 Ngân hàng: <b>${total+DB.myQ.length}</b> câu</span><span class="chip">📘 ${total} câu có sẵn</span><span class="chip">✍️ ${DB.myQ.length} câu đã nhập</span><span class="chip">🎲 ${GENS.length+CG.length} dạng bài tự sinh số liệu</span></div>
   ${p?'':'<div style="margin-top:12px"><button class="btn pri" id="mk">＋ Tạo hồ sơ để lưu tiến độ</button></div>'}</div>
  <div class="grid g4" style="margin-bottom:14px">
   ${[['practice','📚','Luyện tập','Từng câu, có giải thích'],['calc','🧮','Bài tính','Toán Lý · Hóa · Sinh, lớp 7 → TS10'],['learn','🗓️','Học theo buổi','Phiếu bài tập + hoạt hình tốc độ'],['exam','📝','Thi thử','20 câu · 45 phút'],['arena','⚔️','Đấu trường','1 vs 1, 2 vs 2, đấu bot'],['online','🌐','Đấu online','Mỗi bạn một máy'],['tour','🏆','Giải đấu','Nhiều ngày, chia bảng'],['myq','📥','Câu của tôi','Nạp Word, PDF, ảnh → câu hỏi'],['class','👩‍🏫','Lớp học','Thầy cô xem các bạn tự luyện']].map(([t,i,n,d])=>`<button class="tile" data-go="${t}"><div class="ic">${i}</div><b>${n}</b><div class="small muted">${d}</div></button>`).join('')}
  </div>
  <div class="card"><h3>Tiến độ theo chương ${p?'':'<span class="small muted">(tạo hồ sơ để lưu)</span>'}</h3><div class="grid g3">
   ${CHAPTERS.map(c=>{ const pr=p&&p.pr[c.id]||{ok:0,n:0}; const pct=pr.n?Math.round(pr.ok/pr.n*100):0; const cnt=BUILTIN.filter(q=>q.ch===c.id).length+DB.myQ.filter(q=>q.ch===c.id).length;
     return `<button class="tile" data-ch="${c.id}"><div class="row between"><b>${c.ic} ${c.short}</b><span class="small muted">${cnt} câu</span></div><div class="small muted" style="margin:2px 0 6px">${c.name}</div><div class="bar"><i style="width:${pct}%"></i></div><div class="small muted">${pr.n?`Đúng ${pr.ok}/${pr.n} (${pct}%)`:'Chưa luyện'}</div></button>`;}).join('')}
  </div></div>
  ${p?`<div class="card"><h3>Thành tích đấu trường</h3><div class="row"><span class="chip">🏅 ELO ${p.elo}</span><span class="chip">✅ Thắng ${p.w}</span><span class="chip">🤝 Hoà ${p.d}</span><span class="chip">❌ Thua ${p.l}</span></div></div>`:''}
  ${p?medalCaseHTML(p):''}
  ${p?bagHTML(p):''}
  <div class="card small muted">Câu hỏi có sẵn do ứng dụng tự soạn theo chương trình KHTN 7 (KNTT) và theo dạng bài thường gặp trong sách nâng cao, đề HSG; không chép nguyên văn từ sách hay đề nào. Muốn luyện đúng câu trong <b>SGK KNTT</b>, <b>Đột phá tư duy</b> hay <b>đề HSG</b> của trường, hãy nhập vào mục ✍️ Câu của tôi và chọn nguồn tương ứng.</div>`;
  $$('[data-go]',v).forEach(b=>b.onclick=()=>go(b.dataset.go));
  $$('[data-ch]',v).forEach(b=>b.onclick=()=>{ PRF.chs=[b.dataset.ch]; go('practice'); });
  const mk=$('#mk',v); if(mk) mk.onclick=()=>profileDialog(()=>render());
  bindBag(v,p,()=>render());
}

// ===================== LUYỆN TẬP =====================
const PRF={chs:[],lvs:[],mine:'all'}; let PS=null;
function viewPractice(v){
  if(!PS){
    v.innerHTML=`<div class="card"><h2>📚 Luyện tập</h2><p class="muted small" style="margin:0">Làm từng câu, xem ngay đáp án và lời giải. Câu tính toán (tốc độ, âm, gương, nguyên tử, công thức hoá học) được sinh số liệu mới mỗi lần.</p>
     ${filterUI('pf',PRF)}<div class="row" style="margin-top:14px"><span class="small muted" id="pcnt"></span><span style="flex:1"></span><button class="btn pri" id="pgo">Bắt đầu 10 câu</button><button class="btn" id="pgo2">20 câu</button><button class="btn" id="phk1">📘 Ôn đề cương HK1 (20 câu)</button><button class="btn" id="phk1a">📘 Cả đề cương (76 câu)</button><button class="btn" id="phard">🔥 Ôn câu khó của lớp</button></div></div>`;
    const cnt=()=>$('#pcnt').textContent=PRF.bank==='calc'?`${calcPick(PRF).length} dạng bài tính, số liệu mới mỗi lần`:`${pool(PRF).length} câu khớp bộ lọc`; cnt(); bindFilter('pf',PRF,cnt);
    const start=n=>{ const d=makeDeck(PRF,n); if(!d.length){toast('Không có câu nào khớp bộ lọc');return;} PS={deck:d,i:0,ok:0,picked:null}; viewPractice(v); };
    $('#pgo').onclick=()=>start(10); $('#pgo2').onclick=()=>start(20);
    $('#phk1a').onclick=()=>{ const mk=()=>hk1Deck(999,[]); PS={deck:mk(),i:0,ok:0,picked:null,mk}; viewPractice(v); };
    $('#phk1').onclick=()=>{ const mk=()=>hk1Deck(20,PRF.chs); const d=mk(); if(!d.length){toast('Không có câu đề cương nào ở chương đã chọn');return;} PS={deck:d,i:0,ok:0,picked:null,mk}; viewPractice(v); };
    $('#phard').onclick=async()=>{ const ds=await thiHardDeck(10).catch(()=>[]); if(!ds.length){ toast('Chưa có dữ liệu câu khó của lớp. Sau buổi thi sẽ có.'); return; } PS={deck:ds,i:0,ok:0,picked:null}; viewPractice(v); }; return;
  }
  const q=PS.deck[PS.i];
  if(!q){ if(!PS.deck.length){ PS=null; return viewPractice(v); } const pct=Math.round(PS.ok/PS.deck.length*100);
    if(PS.onDone&&!PS.cbDone){ PS.cbDone=1; try{ PS.onDone(PS.ok,PS.deck.length); }catch(e){} }
    if(!PS.logged){ PS.logged=1; logAct(curP(),'Luyện tập',{ch:PRF.chs.map(chName).join(', ')||'Trộn chương',r:PS.ok+'/'+PS.deck.length+' đúng'}); save(); }
    v.innerHTML=`<div class="card" style="text-align:center"><div class="big">${PS.ok}/${PS.deck.length}</div><p>${pct>=80?'🌟 Xuất sắc!':pct>=50?'👍 Khá lắm, luyện thêm chút nữa!':'💪 Cố lên, xem lại lời giải nhé!'}</p><div class="row" style="justify-content:center"><button class="btn pri" id="again">Luyện tiếp</button><button class="btn ghost" id="back">${PS.back?'Về trang Toán':'Đổi bộ lọc'}</button></div></div>`;
    $('#again').onclick=()=>{ const mk=PS.mk; PS={deck:mk?mk():makeDeck(PRF,PS.deck.length),i:0,ok:0,picked:null,mk,back:PS.back}; viewPractice(v); }; $('#back').onclick=()=>{ const b=PS.back; PS=null; b?go(b):viewPractice(v);}; return; }
  v.innerHTML=`<div class="card"><div class="row between"><span class="small muted">Câu ${PS.i+1}/${PS.deck.length} · ${chIc(q.ch)} ${chName(q.ch)} · ${lvTag(q)}</span><span class="chip">✅ ${PS.ok}</span></div>
   <div class="bar" style="margin:8px 0"><i style="width:${PS.i/PS.deck.length*100}%"></i></div>
   <div class="qbox">${qx(q,q.q)}</div>${q.num?`${numInHTML(q,null,false)}<div class="row" style="margin-top:8px"><button class="btn pri" id="nchk">Kiểm tra</button><span class="small muted" id="nmsg"></span></div>`:`<div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-i="${i}"><b class="k">${'ABCD'[i]}</b><span>${qx(q,o)}</span></button>`).join('')}</div>`}
   <div id="pit">${q.num?'':pracItemsHTML(curP())}</div><div id="pex"></div><div class="row" style="margin-top:12px;justify-content:space-between"><button class="btn ghost sm" id="pstop">Kết thúc</button><button class="btn pri hide" id="pnext">Câu tiếp →</button></div></div>
   <p class="small muted">Mẹo: bấm phím 1 2 3 4 để chọn, Enter để sang câu.</p>`;
  PS.it=PS.it||{};
  const choose=i=>{ if(PS.picked!==null) return; const bt=$$('.opt',v)[i]; if(bt&&bt.disabled) return; const ok=i===q.ans;
    if(!ok&&PS.shOn){ PS.shOn=false; beep(false); if(bt){ bt.disabled=true; bt.classList.add('bad'); } $('#pex').innerHTML='<div class="ex">🛡️ Khiên đã đỡ lần chọn sai này: không mất lượt, không trừ ELO. Chọn lại nhé!</div>'; return; }
    PS.picked=i; if(ok) PS.ok++; beep(ok);
    const p=curP(); const de=addProgress(p,q.ch,ok,'prac',q.lv); save();
    $$('.opt',v).forEach((b,j)=>{ b.disabled=true; if(j===q.ans) b.classList.add('ok'); else if(j===i) b.classList.add('bad'); });
    $('#pex').innerHTML=`<div class="ex">${ok?'✅ Chính xác!':'❌ Chưa đúng. Đáp án: <b>'+'ABCD'[q.ans]+'</b>'}${p&&de?` <span class="chip" style="margin-left:6px">ELO ${de>0?'+':''}${de} → ${p.elo}</span>`:''}<br>${qx(q,q.ex||'')}</div>`; $('#pnext').classList.remove('hide'); };
  $$('.opt',v).forEach(b=>b.onclick=()=>choose(+b.dataset.i));
  if(q.num){ $('#nchk').onclick=()=>{ if(PS.picked!==null) return; const a=numRead(v);
      if(!hasWork(a.w)){ $('#nmsg').textContent='✍ Hãy ghi phép tính vào ô nháp trước.'; return; }
      if(a.v.some(x=>!x)){ $('#nmsg').textContent='Hãy điền đủ đáp số.'; return; }
      const ok=numOk(q,a.v); PS.picked=1; if(ok) PS.ok++; beep(ok); const p=curP(); const de=addProgress(p,q.ch,ok,'prac',q.lv); save();
      $$('#nwork,.nval',v).forEach(x=>x.disabled=true); $('#nchk').classList.add('hide'); $('#nmsg').textContent='';
      $('#pex').innerHTML=`<div class="ex">${ok?'✅ Chính xác!':'❌ Chưa đúng. Đáp số đúng: <b>'+q.num.n.map((n,i)=>esc(q.num.l[i])+' = '+numFmt(n)).join('; ')+'</b>'}${p&&de?` <span class="chip" style="margin-left:6px">ELO ${de>0?'+':''}${de} → ${p.elo}</span>`:''}<br>💡 Lời giải: ${qx(q,q.ex||'')}</div>`; $('#pnext').classList.remove('hide'); }; }
  const bindIt=()=>$$('[data-pit]',v).forEach(b=>b.onclick=()=>{ const k=b.dataset.pit, p=curP(); if(PS.picked!==null||PS.it[k]||!useInv(p,k)) return; PS.it[k]=1;
    if(k==='cut'){ const wr=shuffle([0,1,2,3].slice(0,q.opts.length).filter(j=>j!==q.ans&&!$$('.opt',v)[j].disabled)).slice(0,2); wr.forEach(j=>{ const o=$$('.opt',v)[j]; o.disabled=true; o.style.opacity='.35'; o.style.textDecoration='line-through'; }); toast('✂️ Đã bỏ 2 đáp án sai'); }
    if(k==='shield'){ PS.shOn=true; toast('🛡️ Khiên đã bật cho câu này'); }
    $('#pit').innerHTML=pracItemsHTML(p); bindIt(); });
  bindIt();
  $('#pnext').onclick=()=>{ PS.i++; PS.picked=null; PS.it={}; PS.shOn=false; viewPractice(v); };
  $('#pstop').onclick=()=>{ PS.deck=PS.deck.slice(0,PS.i+(PS.picked!==null?1:0)); PS.i=PS.deck.length; viewPractice(v); };
  const kh=e=>{ if(TAB!=='practice'||!PS) return; if(!q.num&&'1234'.includes(e.key)&&PS.picked===null&&e.target.tagName!=='INPUT'&&e.target.tagName!=='TEXTAREA') choose(+e.key-1); else if(e.key==='Enter'&&PS.picked!==null) $('#pnext').click(); };
  document.addEventListener('keydown',kh); cleanup=()=>document.removeEventListener('keydown',kh);
}

// ===================== THI THỬ =====================
const EXF={chs:[],lvs:[],mine:'all',n:20,min:45}; let ES=null;
function viewExam(v){
  if(!ES){
    v.innerHTML=`<div class="card"><h2>📝 Thi thử</h2><p class="small muted" style="margin:0">Làm cả đề trong thời gian giới hạn, nộp bài rồi mới xem đáp án. Điểm quy về thang 10.</p>
    ${filterUI('ef',EXF)}
    <div class="row" style="margin-top:10px"><label class="small">Số câu <select id="en">${[10,20,30,40].map(n=>`<option ${n===EXF.n?'selected':''}>${n}</option>`).join('')}</select></label>
    <label class="small">Thời gian <select id="em">${[15,30,45,60,90].map(n=>`<option value="${n}" ${n===EXF.min?'selected':''}>${n} phút</option>`).join('')}</select></label>
    <span style="flex:1"></span><button class="btn pri" id="ego">Bắt đầu thi</button></div>
    <div class="row small" style="margin-top:10px"><span class="muted">Mẫu nhanh:</span><button class="btn sm" id="eq1">Kiểm tra 15 phút (10 câu SGK)</button><button class="btn sm" id="eq2">Đề HSG (20 câu tư duy + HSG, 45 phút)</button><button class="btn sm pri" id="eq3">📘 Đề cương cuối HK1 (30 câu, 45 phút)</button><button class="btn sm pri" id="eq4">📘 Cả đề cương (76 câu, 90 phút)</button></div></div>`;
    bindFilter('ef',EXF);
    const start=()=>{ EXF.n=+$('#en').value; EXF.min=+$('#em').value; const d=makeDeck(EXF,EXF.n); if(!d.length){toast('Không có câu nào khớp bộ lọc');return;} ES={deck:d,ans:Array(d.length).fill(null),i:0,end:Date.now()+EXF.min*60000,done:false}; viewExam(v); };
    $('#ego').onclick=start;
    $('#eq1').onclick=()=>{ EXF.lvs=[1]; $('#en').value=10; $('#em').value=15; start(); };
    $('#eq2').onclick=()=>{ EXF.lvs=[2,3]; $('#en').value=20; $('#em').value=45; start(); };
    $('#eq4').onclick=()=>{ const d=hk1Deck(999,[]); EXF.min=90; ES={deck:d,ans:Array(d.length).fill(null),i:0,end:Date.now()+90*60000,done:false}; viewExam(v); };
    $('#eq3').onclick=()=>{ const d=hk1Deck(30,EXF.chs); if(!d.length){toast('Không có câu đề cương nào ở chương đã chọn');return;} EXF.min=45; ES={deck:d,ans:Array(d.length).fill(null),i:0,end:Date.now()+45*60000,done:false}; viewExam(v); };
    return;
  }
  const d=ES.deck;
  if(ES.done){ const sc=d.reduce((s,q,i)=>s+(qOk(q,ES.ans[i])?1:0),0); const ten=Math.round(sc/d.length*100)/10;
    const p=curP(); if(ES.onDone&&!ES.cbDone){ ES.cbDone=1; try{ ES.onDone(sc,d.length); }catch(e){} } if(!ES.saved){ d.forEach((q,i)=>addProgress(p,q.ch,qOk(q,ES.ans[i]),'prac',q.lv)); logAct(p,'Thi thử',{ch:EXF.chs.map(chName).join(', ')||'Trộn chương',r:String(ten).replace('.',',')+' điểm ('+sc+'/'+d.length+')'}); save(); ES.saved=true; }
    v.innerHTML=`<div class="card" style="text-align:center"><div class="muted">Điểm</div><div class="big">${String(ten).replace('.',',')}<span class="muted" style="font-size:20px">/10</span></div><p>Đúng ${sc}/${d.length} câu</p><button class="btn pri" id="enew">${ES.back?'Về trang Toán':'Làm đề khác'}</button></div>
    ${d.map((q,i)=>`<div class="card"><div class="small muted">Câu ${i+1} · ${chName(q.ch)} · ${lvTag(q)}</div><div class="qbox" style="font-size:16px">${qx(q,q.q)}</div>
     ${q.num?(()=>{ const a=ES.ans[i]; const ok=qOk(q,a); return a?`<div class="ex" style="background:${ok?'var(--ok-soft)':'var(--bad-soft)'}">${ok?'✅':'❌'} Em điền: <b>${q.num.l.map((l,k)=>esc(l)+' = '+esc((a.v||[])[k]||'…')).join('; ')}</b>${ok?'':`<br>Đáp số đúng: <b>${q.num.n.map((n,k)=>esc(q.num.l[k])+' = '+numFmt(n)).join('; ')}</b>`}<br>✍ Nháp của em: <i>${esc(a.w||'(trống)')}</i></div>`:`<div class="small">Đáp số đúng: <b>${q.num.n.map((n,k)=>esc(q.num.l[k])+' = '+numFmt(n)).join('; ')}</b></div>`; })():q.opts.map((o,j)=>`<div class="opt ${j===q.ans?'ok':ES.ans[i]===j?'bad':''}" style="margin-bottom:6px"><b class="k">${'ABCD'[j]}</b><span>${qx(q,o)}</span></div>`).join('')}
     ${ES.ans[i]===null?'<div class="small" style="color:var(--bad)">Bỏ trống</div>':''}<div class="ex">${qx(q,q.ex||'')}</div></div>`).join('')}`;
    $('#enew').onclick=()=>{ const b=ES.back; ES=null; b?go(b):viewExam(v);}; return; }
  const q=d[ES.i];
  v.innerHTML=`<div class="card"><div class="row between"><b id="eclk">⏱</b><button class="btn acc sm" id="esub">Nộp bài</button></div>
   <div class="mgrid" style="margin:10px 0">${d.map((_,i)=>`<button class="${ES.ans[i]!==null&&!(ES.ans[i]&&ES.ans[i].draft)?'done':''} ${i===ES.i?'cur':''}" data-j="${i}">${i+1}</button>`).join('')}</div>
   <div class="small muted">Câu ${ES.i+1} · ${chName(q.ch)} · ${lvTag(q)}</div><div class="qbox">${qx(q,q.q)}</div>
   ${q.num?`${numInHTML(q,ES.ans[ES.i],false)}<div class="small muted" id="nmsg" style="margin-top:6px"></div>`:`<div class="opts">${q.opts.map((o,i)=>`<button class="opt ${ES.ans[ES.i]===i?'ok':''}" data-i="${i}"><b class="k">${'ABCD'[i]}</b><span>${qx(q,o)}</span></button>`).join('')}</div>`}
   <div class="row" style="justify-content:space-between;margin-top:12px"><button class="btn ghost" id="eprev" ${ES.i?'':'disabled'}>← Câu trước</button><button class="btn" id="enext" ${ES.i<d.length-1?'':'disabled'}>Câu sau →</button></div></div>`;
  $$('.opt',v).forEach(b=>b.onclick=()=>{ ES.ans[ES.i]=+b.dataset.i; if(ES.i<d.length-1) ES.i++; viewExam(v); });
  // câu tính: lưu bài khi gõ; chỉ tính là đã làm khi có cả phép tính và đáp số
  const saveNum=()=>{ if(!q.num) return; const a=numRead(v); ES.ans[ES.i]=(hasWork(a.w)&&a.v.every(x=>x))?a:(a.w||a.v.some(x=>x)?Object.assign(a,{draft:1}):null); };
  if(q.num) $$('#nwork,.nval',v).forEach(x=>x.oninput=()=>{ saveNum(); const a=ES.ans[ES.i]; $('#nmsg').textContent=a&&a.draft?(!hasWork(a.w)?'✍ Nhớ ghi phép tính vào ô nháp, nếu không câu này bị tính là bỏ trống.':'Hãy điền đủ đáp số.'):''; const btn=$$('.mgrid button',v)[ES.i]; if(btn) btn.classList.toggle('done',!!a&&!a.draft); });
  $$('[data-j]',v).forEach(b=>b.onclick=()=>{ saveNum(); ES.i=+b.dataset.j; viewExam(v); });
  $('#eprev').onclick=()=>{saveNum();ES.i--;viewExam(v);}; $('#enext').onclick=()=>{saveNum();ES.i++;viewExam(v);};
  const submit=()=>{ saveNum(); ES.ans=ES.ans.map(a=>a&&a.draft?null:a); ES.done=true; viewExam(v); };
  $('#esub').onclick=()=>{ saveNum(); const left=ES.ans.filter(a=>a===null||(a&&a.draft)).length; if(left) confirmBox(`Còn ${left} câu chưa làm. Nộp bài?`,submit); else submit(); };
  const tick=()=>{ const ms=ES.end-Date.now(); if(ms<=0){ clearInterval(iv); toast('Hết giờ! Bài đã được nộp.'); submit(); return; } const el=$('#eclk'); if(el) el.textContent=`⏱ ${Math.floor(ms/60000)}:${String(Math.floor(ms/1000)%60).padStart(2,'0')}`; };
  const iv=setInterval(tick,500); tick(); cleanup=()=>clearInterval(iv);
}

// ===================== CÂU CỦA TÔI =====================
function viewMyQ(v){
  if(IMP) return viewImport(v);
  v.innerHTML=`<div class="card"><h2>✍️ Câu hỏi của tôi</h2><p class="small muted" style="margin:0">Thêm câu từ SGK KNTT, sách Đột phá tư duy, đề HSG của trường… Câu của tôi được trộn vào Luyện tập, Thi thử, Đấu trường và Giải đấu. Chỉ lưu trên máy này, nhớ <b>Xuất file</b> để sao lưu hoặc gửi cho máy khác.</p>
   <div class="row" style="margin-top:10px"><button class="btn acc" id="mimpdoc">📥 Nạp tài liệu → tạo bảng câu hỏi</button><span class="small muted">Word, PDF, ảnh chụp trang sách hoặc dán chữ</span></div></div>
  ${bankBox('mbank')}
  <div class="card"><h3>Thêm một câu</h3>
   <div class="grid g3"><div><label class="f">Chương</label><select id="mch">${CHAPTERS.map(c=>`<option value="${c.id}">${c.ic} ${c.short}</option>`).join('')}</select></div>
   <div><label class="f">Mức</label><select id="mlv">${[1,2,3].map(l=>`<option value="${l}">${LEVELS[l].name}</option>`).join('')}</select></div>
   <div><label class="f">Nguồn</label><select id="msrc">${Object.entries(SRC).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select></div></div>
   <label class="f">Ghi chú nguồn (tuỳ chọn, ví dụ "Bài 8 trang 45", "HSG huyện 2024")</label><input type="text" id="mnote" maxlength="60">
   <label class="f">Câu hỏi</label><textarea id="mq"></textarea>
   <label class="f">Đáp án đúng</label><input type="text" id="ma0">
   <label class="f">3 đáp án sai</label><div class="grid g3"><input type="text" id="ma1"><input type="text" id="ma2"><input type="text" id="ma3"></div>
   <label class="f">Giải thích (tuỳ chọn)</label><input type="text" id="mex">
   <div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn pri" id="madd">＋ Lưu câu</button></div></div>
  <div class="card"><h3>Dán nhiều câu một lúc</h3><p class="small muted">Mỗi câu theo mẫu dưới, các câu cách nhau một dòng trống. Chương, mức, nguồn lấy theo lựa chọn ở khung trên.</p>
   <textarea id="mbulk" style="min-height:150px" placeholder="Câu: Đơn vị đo tần số là gì?
A. Hz
B. dB
C. m/s
D. N
Đáp án: A
Giải thích: Tần số đo bằng hertz."></textarea>
   <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn" id="mbadd">Nhập các câu đã dán</button></div></div>
  <div class="card"><div class="row between"><h3 style="margin:0">Danh sách (${DB.myQ.length} câu)</h3><div class="row"><button class="btn sm" id="mexp">📋 Sao chép dữ liệu</button><button class="btn sm" id="mimp">📥 Nhập dữ liệu</button><label class="btn sm ghost">📂 Mở file<input type="file" id="mfile" accept=".json,.txt" class="hide"></label></div></div>
   <div id="mlist" style="margin-top:10px">${DB.myQ.length?'':'<p class="muted small">Chưa có câu nào.</p>'}${DB.myQ.slice().reverse().map(q=>`<div class="mrow"><div><div class="small muted">${chIc(q.ch)} ${chName(q.ch)} · ${lvTag(Object.assign({mine:true},q))}${q.shared?' <span class="tag">📚 kho lớp'+(q.from?' · '+esc(q.from):'')+'</span>':(q.sentTo&&q.sentTo.length?' <span class="tag l2">⬆️ đã gửi</span>':'')}</div><div>${qx(q,q.q)}</div><div class="small" style="color:var(--ok)">✔ ${esc(q.opts[0])}</div></div><button class="btn sm ghost" data-del="${q.id}">🗑</button></div>`).join('')}</div></div>`;
  bindBankBox('mbank',()=>viewMyQ(v));
  $('#mimpdoc').onclick=()=>{ IMP={text:'',images:[],items:[],src:'khac',defLv:1}; viewImport(v); };
  const base=()=>({ch:$('#mch').value,lv:+$('#mlv').value,src:$('#msrc').value,note:$('#mnote').value.trim()});
  $('#madd').onclick=()=>{ const o=[0,1,2,3].map(i=>$('#ma'+i).value.trim()); const q=$('#mq').value.trim();
    if(!q||o.some(x=>!x)){toast('Cần đủ câu hỏi và 4 đáp án');return;} if(new Set(o).size<4){toast('4 đáp án phải khác nhau');return;}
    DB.myQ.push(Object.assign(base(),{id:uid(),q,opts:o,ex:$('#mex').value.trim()})); save(); toast('Đã lưu câu hỏi'); viewMyQ(v); };
  $('#mbadd').onclick=()=>{ const res=parseBulk($('#mbulk').value,base()); if(!res.ok.length){toast(res.err||'Không đọc được câu nào');return;} DB.myQ.push(...res.ok); save(); toast(`Đã nhập ${res.ok.length} câu${res.bad?`, bỏ qua ${res.bad} câu sai mẫu`:''}`,3500); viewMyQ(v); };
  $$('[data-del]',v).forEach(b=>b.onclick=()=>confirmBox('Xoá câu này?',()=>{ const dq=DB.myQ.find(q=>q.id===b.dataset.del); if(dq&&dq.sid){ DB.skipSid=(DB.skipSid||[]).concat(dq.sid); } DB.myQ=DB.myQ.filter(q=>q.id!==b.dataset.del); save(); viewMyQ(v); }));
  $('#mexp').onclick=()=>copyText(JSON.stringify({khtn7:'myQ',v:1,items:DB.myQ}),'Đã sao chép. Dán vào Zalo/Notepad để lưu.');
  $('#mimp').onclick=()=>{ const m=modal(`<h3>Nhập dữ liệu câu hỏi</h3><textarea id="mi" style="min-height:160px" placeholder="Dán dữ liệu đã sao chép vào đây"></textarea><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn ghost" data-x>Huỷ</button><button class="btn pri" data-y>Nhập</button></div>`);
    $('[data-x]',m).onclick=()=>m.remove(); $('[data-y]',m).onclick=()=>{ if(importMyQ($('#mi',m).value)){ m.remove(); viewMyQ(v);} }; };
  $('#mfile').onchange=e=>{ const f=e.target.files[0]; if(!f) return; f.text().then(t=>{ if(importMyQ(t)) viewMyQ(v); }); };
}
function importMyQ(t){ try{ const o=JSON.parse(t); const items=Array.isArray(o)?o:o.items; const ok=items.filter(q=>q&&q.q&&Array.isArray(q.opts)&&q.opts.length===4&&CHAPTERS.some(c=>c.id===q.ch)); let n=0;
  ok.forEach(q=>{ if(!DB.myQ.some(x=>x.q===q.q)){ DB.myQ.push({id:uid(),ch:q.ch,lv:+q.lv||1,src:q.src||'khac',note:q.note||'',q:q.q,opts:q.opts.map(String),ex:q.ex||''}); n++; } });
  save(); toast(`Đã nhập ${n} câu mới`); return true; }catch(e){ toast('Dữ liệu không đúng định dạng'); return false; } }
function parseBulk(txt,base){
  const blocks=txt.split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean); const ok=[]; let bad=0;
  for(const b of blocks){ const lines=b.split('\n').map(l=>l.trim()).filter(Boolean); let q='',o={},ans='',ex='';
    for(const l of lines){ let m;
      if((m=l.match(/^(?:câu(?:\s*\d+)?\s*[:.]?)\s*(.*)$/i))&&!q) q=m[1];
      else if((m=l.match(/^([A-Da-d])[.)]\s*(.+)$/))) o[m[1].toUpperCase()]=m[2];
      else if((m=l.match(/^đáp\s*án\s*[:.]?\s*([A-Da-d])/i))) ans=m[1].toUpperCase();
      else if((m=l.match(/^(?:giải\s*thích|lời\s*giải|hd)\s*[:.]?\s*(.*)$/i))) ex=m[1];
      else if(!Object.keys(o).length && q) q+='\n'+l; else if(!q) q=l; }
    const keys=['A','B','C','D']; if(!q||keys.some(k=>!o[k])||!ans){bad++;continue;}
    const opts=[o[ans],...keys.filter(k=>k!==ans).map(k=>o[k])]; if(new Set(opts).size<4){bad++;continue;}
    ok.push(Object.assign({},base,{id:uid(),q,opts,ex})); }
  return {ok,bad,err:blocks.length?'Sai mẫu: cần "Câu:", 4 dòng A. B. C. D. và "Đáp án: X"':'Chưa dán nội dung'};
}
function copyText(t,msg){ const done=()=>toast(msg||'Đã sao chép'); try{ navigator.clipboard.writeText(t).then(done,()=>fallbackCopy(t,done)); }catch(e){ fallbackCopy(t,done); } }
function fallbackCopy(t,done){ const m=modal(`<h3>Sao chép thủ công</h3><p class="small muted">Bấm vào ô, Ctrl+A rồi Ctrl+C.</p><textarea style="min-height:160px">${esc(t)}</textarea><div class="row" style="justify-content:flex-end;margin-top:8px"><button class="btn" data-x>Đóng</button></div>`); $('textarea',m).select(); $('[data-x]',m).onclick=()=>m.remove(); }

// ⏱ thời gian mỗi câu & cách trả lời bài tính (dùng cho Đấu trường, Online, Giải đấu)
const TF={}; function timeUI(id,f){ f.tmul=f.tmul||1; TF[id]=f; return `<div class="row" id="${id}" style="margin-top:10px">
  <label class="small">⏱ Thời gian mỗi câu <select data-tm>${[[1,'Bình thường'],[1.5,'Gấp rưỡi (×1,5)'],[2,'Gấp đôi (×2)'],[3,'Gấp ba (×3)']].map(([v,n])=>`<option value="${v}" ${+f.tmul===v?'selected':''}>${n}</option>`).join('')}</select></label>
  <label class="small">🧮 Bài tính <select data-ci><option value="">Trắc nghiệm A B C D</option><option value="1" ${f.calcIn?'selected':''}>Tự điền đáp số</option></select></label>
  <label class="small">⭐ Ngôi sao hy vọng <select data-st><option value="">Tắt</option><option value="1" ${f.star?'selected':''}>Bật cho bài tính về đích</option></select></label>
  <span class="small muted" style="flex-basis:100%">Bình thường: câu lý thuyết 15–40 giây, bài tính 90–210 giây tuỳ mức (1 phút rưỡi – 3 phút rưỡi). "Tự điền đáp số" chỉ áp dụng cho bài tính.</span></div>`; }
document.addEventListener('change',e=>{ const sel=e.target; const box=sel.closest&&sel.closest('[id]'); if(!box) return;
  const f=TF[box.id]; if(!f||!['at','ht','tt'].includes(box.id)) return;
  if(sel.matches('[data-tm]')) f.tmul=+sel.value; if(sel.matches('[data-ci]')) f.calcIn=!!sel.value; if(sel.matches('[data-st]')) f.star=!!sel.value; });
