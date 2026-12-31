// ===================== TOÁN: LỘ TRÌNH MỖI NGÀY + PHIẾU BÀI TẬP 20 BÀI / DẠNG =====================
// Mỗi chủ đề (dạng) là 1 ngày; chủ đề nhiều câu (≥ 36) tách 2 ngày. Sau mỗi 5 chủ đề và cuối chặng có 1 ngày ôn tập (kiểm tra trộn).
// Đề mỗi ngày cố định theo hạt giống (cả lớp cùng một đề, bản in giống bản trên web); bấm "Đề khác" để đổi.
function mathPlan(tr){
  if(typeof MATH_GROUPS!=='undefined'&&MATH_GROUPS[tr.id]) return mathPlanDC(tr);
  const days=[]; let since=[];
  const review=(label)=>{ if(!since.length) return; days.push({id:tr.id+'-on-'+days.length,title:label,chs:since.slice(),n:20,kind:'test'}); };
  tr.chs.forEach((c,ci)=>{ const cnt=MATH.filter(q=>q.ch===c).length; if(!cnt) return;
    const parts=cnt>=36?2:1;
    for(let i=0;i<parts;i++) days.push({id:'c:'+c+':'+i,title:MATH_CH[c].name+(parts>1?' (phần '+(i+1)+')':''),chs:[c],n:Math.min(20,Math.ceil(cnt/parts)),kind:'ws',part:i,parts});
    since.push(c);
    if(since.length>=5&&ci<tr.chs.length-1){ review('Ôn tập: kiểm tra trộn '+since.length+' chủ đề vừa học'); since=[]; } });
  review(/^k\d/.test(tr.id)?'Ôn tập cuối mạch: kiểm tra trộn cả mạch':'Ôn tập cuối chặng: kiểm tra trộn');
  return days.map((d,i)=>Object.assign(d,{no:i+1}));
}
// Lộ trình theo đề cương in sẵn: mỗi buổi 60 phút, cuối mỗi chuyên đề có buổi ôn và bài kiểm tra cần đạt 80%
function mathPlanDC(tr){ const days=[]; const all=[];
  MATH_GROUPS[tr.id].forEach(g=>{ const gn=g.name;
    const seq=g.seq||g.chs, allc=g.chs.concat(g.xchs||[]);
    seq.forEach(c=>{
      if(c.startsWith('cm:')){ const [,pg,pt]=c.split(':'); const parts=seq.filter(x=>x.startsWith('cm:'+pg+':')).length;
        days.push({id:'g:'+g.id+':cm'+pg+pt,title:'Chứng minh hình viết tay · '+MATH_CH['h7'+pg.toLowerCase()].name.replace('Chứng minh hình · ','')+(parts>1?' (buổi '+(+pt+1)+'/'+parts+')':''),chs:['h7'+pg.toLowerCase()],n:9,kind:'cm',pg,part:+pt,parts,grp:gn}); return; }
      const bq=MATH_BQ[c]||[1,10]; const b=bq[0];
      for(let i=0;i<b;i++) days.push({id:'c:'+c+':'+i,title:MATH_CH[c].name+(b>1?' (buổi '+(i+1)+'/'+b+')':''),chs:[c],n:bq[1],kind:'ws',part:i,parts:b,grp:gn}); });
    if(g.review) days.push({id:'g:'+g.id+':on',title:'Ôn chuyên đề '+gn+' (trộn các dạng)',chs:allc,n:10,kind:'ws',grp:gn});
    days.push({id:'g:'+g.id+':kt',title:'Kiểm tra chuyên đề '+gn+' · 15 câu, cần đạt 80%',chs:allc,n:15,kind:'test',pass:0.8,grp:gn});
    all.push(...g.chs); });
  days.push({id:'g:'+tr.id+':tong',title:'Đề tổng hợp cả chặng',chs:all.slice(),n:15,kind:'test',grp:'Tổng kết'});
  days.push({id:'g:'+tr.id+':kt',title:'Kiểm tra cuối chặng · 15 câu, cần đạt 80%',chs:all.slice(),n:15,kind:'test',pass:0.8,grp:'Tổng kết'});
  return days.map((d,i)=>Object.assign(d,{no:i+1}));
}
function mathMigrate(p){ if(!p||p.mmig) return; ['mplan','mde'].forEach(k=>{ const o=p[k]; if(!o) return; Object.keys(o).forEach(id=>{ const m=id.match(/^m[0-9a-z]+-([a-z]\w*)-(\d)$/); if(m){ const nid='c:'+m[1]+':'+m[2]; if(!(nid in o)) o[nid]=o[id]; delete o[id]; } }); }); p.mmig=1; save(); }
function mathDayDe(p,d){ return (p&&p.mde&&p.mde[d.id])||1; }
function mathCmProofs(d,de){ let L=MATH_PROOF.filter(p=>p.grp===d.pg); if(d.parts>1){ const sz=Math.ceil(L.length/d.parts); L=L.slice(d.part*sz,(d.part+1)*sz); }
  return withSeed(buoiSeed(d.id,de),()=>shuffle(L.slice()).slice(0,3)).sort((a,b)=>a.lv-b.lv||(+a.id.slice(1))-(+b.id.slice(1))); }
function mathDayDeck(d,de){ const seed=buoiSeed(d.id,de);
  if(d.kind==='cm'){ const ids=mathCmProofs(d,de).map(p=>p.id); return MATH.filter(q=>ids.includes(q.pr)).sort((a,b)=>ids.indexOf(a.pr)-ids.indexOf(b.pr)).map((q,i)=>withSeed(seed+i*131,()=>prep(q))); }
  let pool=MATH.filter(q=>d.chs.includes(q.ch));
  if(d.parts>1){ const sz=Math.ceil(pool.length/d.parts); pool=pool.slice(d.part*sz,(d.part+1)*sz); } // chia cố định theo thứ tự dạng con, 2 ngày không trùng bài
  return withSeed(seed,()=>shuffle(pool.slice()).slice(0,d.n).map(prep)).sort((a,b)=>a.lv-b.lv); } // phiếu xếp từ dễ đến khó
function mathDayDone(d,ok,n){ const p=curP(); if(!p) return; p.mplan=p.mplan||{}; const old=p.mplan[d.id];
  if(!old||ok/n>=old.ok/old.n) p.mplan[d.id]={ok,n,at:Date.now()};
  const ps=d.pass||MATH_PASS; if(ok/n>=ps){ p.mlog=p.mlog||{}; p.mlog[mKey(Date.now())]=1; toast('🔥 Đạt '+ok+'/'+n+' · đã mở buổi tiếp theo'); } else toast('Đạt '+ok+'/'+n+', cần từ '+Math.ceil(n*ps-1e-9)+' câu đúng để mở buổi sau. Làm lại nhé!'); save(); }
function mathDayStart(d){ const p=curP(); const de=mathDayDe(p,d); const deck=mathDayDeck(d,de);
  if(d.kind==='test'){ mathExam(deck,45); ES.onDone=(ok,n)=>mathDayDone(d,ok,n); }
  else { mathPrac(deck,()=>mathDayDeck(d,de)); PS.onDone=(ok,n)=>mathDayDone(d,ok,n); } }
function mathWsHTML(d,de,withSol,word){
  const L=x=>esc(x), F=x=>fracHTML(x,word); const deck=mathDayDeck(d,de); const prs=d.kind==='cm'?mathCmProofs(d,de):[]; const tips=[...new Set(d.chs.map(c=>MATH_CH[c].tip).filter(Boolean))];
  const body=deck.map((q,i)=>`<div class="bt"><p><b>Bài ${i+1}</b> <span class="lv">${['','Cơ bản','Vận dụng','Nâng cao'][q.lv]||''}</span><br>${F(q.q)}</p>${q.fig?`<div>${q.fig}</div>`:''}${q.num
    ?`<div class="lines"><div>Bài làm: ..........................................................................................................</div><div>..................................................................................................................</div><div>..................................................................................................................</div><div>${q.num.l.map(l=>L(l)+' = ...............').join('&nbsp;&nbsp;&nbsp; ')}</div></div>`
    :`<table class="op"><tr>${q.opts.map((o,j)=>`<td><b>${'ABCD'[j]}.</b> ${F(o)}</td>${j===1?'</tr><tr>':''}`).join('')}</tr></table>`}</div>`).join('');
  const prBody=prs.map(p=>`<div class="bt">${proofDeHTML(p,word)}<div class="lines">${Array(9).fill('<div>'+'.'.repeat(118)+'</div>').join('')}</div></div>`).join('');
  const prKey=prs.map(p=>`<div class="sol"><b>Bài ${p.id}. ${L(p.title)}</b>${proofSolHTML(p,word)}</div>`).join('');
  const key=deck.map((q,i)=>`<div class="sol"><b>Bài ${i+1}.</b> ${q.num?'<b>'+q.num.n.map((n,k)=>L(q.num.l[k])+' = '+numFmt(n)).join('; ')+'</b>':'<b>'+'ABCD'[q.ans]+'. '+F(q.opts[q.ans])+'</b>'} ${F(q.ex||'')}</div>`).join('');
  const title=`Phiếu bài tập Toán · ${d.grp?'Buổi':'Ngày'} ${d.no}: ${d.title}`;
  return `<!DOCTYPE html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns:m="http://schemas.microsoft.com/office/2004/12/omml"><head><meta charset="utf-8"><title>${L(title)}</title>
<style>@page{size:A4;margin:16mm 15mm}body{font-family:"Times New Roman",serif;font-size:13pt;line-height:1.45;color:#111;max-width:800px;margin:0 auto;padding:10px}
h1{font-size:17pt;text-align:center;margin:4px 0}h2{font-size:15pt;margin:16px 0 6px;border-bottom:2px solid #1b6b4a;color:#1b6b4a}
.hd{display:flex;justify-content:space-between;font-size:12pt}.box{border:1px solid #9bbfae;border-radius:6px;padding:6px 12px;margin:8px 0;background:#f1f8f4}
.lv{font-size:10.5pt;color:#555;border:1px solid #bbb;border-radius:10px;padding:0 6px}.bt{page-break-inside:avoid;margin:10px 0}.lines div{color:#777;margin:6px 0}
table.op{width:100%;border-collapse:collapse}table.op td{width:50%;padding:2px 6px;vertical-align:top}.sol{margin:6px 0;font-size:12pt}
.pb{page-break-after:always;height:0}${FR_CSS}@media screen{.pb{border-top:1px dashed #ccc;margin:18px 0}}</style></head><body>
<div class="hd"><span>Họ và tên: ..........................................</span><span>Lớp: ..........</span><span>Ngày: ....../....../......</span></div>
<h1>${L(title)}</h1><p style="text-align:center;font-size:11pt;margin:0">${d.n} bài · đề số ${de} · giống đề làm trên web (tab Toán → Lộ trình mỗi ngày)</p>
${tips.length?`<div class="box"><b>📘 Phương pháp giải</b><ul>${tips.map(t=>`<li>${F(t)}</li>`).join('')}</ul></div>`:''}
<p style="font-size:12pt"><i>Bài trắc nghiệm: khoanh đáp án đúng. Bài tự luận: ghi đầy đủ phép tính rồi điền đáp số.</i></p>
${prs.length?`<h2>Phần 1 · Chứng minh (viết tay, 40 phút)</h2><p style="font-size:12pt"><i>Vẽ lại hình vào giấy, ghi đủ “Xét…, có…, do đó…, suy ra…” và lí do từng bước.</i></p>${prBody}<h2>Phần 2 · Chọn lí do đúng (10 phút)</h2>`:''}${body}${withSol?`<div class="pb"></div><h2>🔑 Đáp án và lời giải</h2>${prKey}${prs.length?'<h2>Phần 2 · Trắc nghiệm</h2>':''}${key}`:''}</body></html>`;
}
function mathPlanHTML(tr,p){
  mathMigrate(p);
  const days=mathPlan(tr); const st=id=>p&&p.mplan&&p.mplan[id];
  const today=days.find(d=>!mPassed(p,d))||days[days.length-1];
  const U=days[0]&&days[0].grp?'Buổi':'Ngày', u=U.toLowerCase();
  const chip=d=>{ const s=st(d.id); return s?`<span class="chip">${mPassed(p,d)?'✅':'❌'} ${s.ok}/${s.n}</span>`:(d===today?'<span class="chip" style="background:var(--acc,#f59f00);color:#fff">Hôm nay</span>':'<span class="small muted">chưa làm</span>'); };
  const btns=(d,big)=>`<button class="btn ${big?'pri':'sm'}" data-dgo="${d.id}" ${p&&!mUnlocked(p,days,days.indexOf(d))?'disabled title="Cần đạt '+u+' trước"':''}>${p&&!mUnlocked(p,days,days.indexOf(d))?'🔒 ':''}${d.kind==='test'?'📝 Làm bài kiểm tra':d.kind==='cm'?'▶ Làm '+d.n+' câu chọn lí do':'▶ Làm '+d.n+' bài'}</button><button class="btn ${big?'':'sm'}" data-dws="${d.id}">📄 In phiếu</button><button class="btn ${big?'':'sm'}" data-dkey="${d.id}">🔑 In kèm đáp án</button><button class="btn ${big?'':'sm'} ghost" data-dwd="${d.id}">⬇ Word</button><button class="btn ${big?'':'sm'} ghost" data-dnew="${d.id}">🔄 Đề khác</button>`;
  const done=days.filter(d=>mPassed(p,d)).length;
  return `<div class="card"><div class="row between"><h3 style="margin:0">🗓️ Lộ trình mỗi ngày · ${esc(tr.name)}</h3><span class="small muted">${done}/${days.length} ${u} đã đạt</span></div>
   <div class="bar" style="margin:8px 0"><i style="width:${done/days.length*100}%"></i></div>
   <div class="box" style="border:1px solid var(--line,#ddd);border-radius:12px;padding:10px;margin:8px 0">${today.grp?`<div class="small muted">Chuyên đề: ${esc(today.grp)}</div>`:''}<b>${U} ${today.no}: ${esc(today.title)}</b> <span class="small muted">· ${today.n} bài${today.kind==='test'?', 45 phút':''} · cần đạt ${Math.round((today.pass||MATH_PASS)*100)}% · đề số ${mathDayDe(p,today)}</span>
    ${today.kind==='cm'?'<div class="small" style="margin-top:6px">✍️ Buổi chứng minh: bấm <b>📄 In phiếu</b>, viết tay 3 bài (40 phút), rồi làm 9 câu chọn lí do trên web (10 phút). Chú Cường chấm bài viết tay bằng phiếu 🔑 có lời giải mẫu.</div>':''}<div class="row" style="margin-top:8px;flex-wrap:wrap">${btns(today,true)}</div></div>
   <details><summary class="small" style="cursor:pointer">Xem cả lộ trình (${days.length} ${u})</summary>
   ${days.map((d,i)=>`${d.grp&&(i===0||days[i-1].grp!==d.grp)?`<div style="margin-top:10px;font-weight:bold;color:var(--pri,#1b6b4a)">📚 ${esc(d.grp)}</div>`:''}<div class="row between" style="padding:6px 0;border-top:1px solid var(--line,#eee);flex-wrap:wrap"><span><b>${U} ${d.no}</b> · ${esc(d.title)} <span class="small muted">(${d.n} bài)</span> ${chip(d)}</span><span class="row" style="flex-wrap:wrap">${btns(d,false)}</span></div>`).join('')}</details>
   <p class="small muted" style="margin:8px 0 0">${days[0]&&days[0].grp?'Khớp đề cương in sẵn: mỗi buổi 60 phút (10 phút ôn, 40 phút làm phiếu, 10 phút chữa lỗi). Buổi luyện cần đạt 70%, bài kiểm tra chuyên đề cần đạt 80%.':'Mỗi ngày một dạng, 20 bài.'} Làm trên web hoặc in phiếu (đề giống nhau). Làm trên web thì app ghi nhận ngày đã xong; cần có hồ sơ để lưu tiến độ.</p></div>`;
}
function mathPlanBind(v,tr){
  const days=mathPlan(tr); const find=id=>days.find(d=>d.id===id); const p=curP();
  $$('[data-dgo]',v).forEach(b=>b.onclick=()=>mathDayStart(find(b.dataset.dgo)));
  const name=d=>'Phieu-Toan-'+(d.grp?'Buoi':'Ngay')+'-'+d.no+'-de-'+mathDayDe(p,d);
  $$('[data-dws]',v).forEach(b=>b.onclick=()=>{ const d=find(b.dataset.dws); wsPrint(mathWsHTML(d,mathDayDe(p,d),false),name(d)); });
  $$('[data-dkey]',v).forEach(b=>b.onclick=()=>{ const d=find(b.dataset.dkey); wsPrint(mathWsHTML(d,mathDayDe(p,d),true),name(d)); });
  $$('[data-dwd]',v).forEach(b=>b.onclick=()=>{ const d=find(b.dataset.dwd); wsSave(mathWsHTML(d,mathDayDe(p,d),true,true),name(d),true); });
  $$('[data-dnew]',v).forEach(b=>b.onclick=()=>{ const d=find(b.dataset.dnew); if(!p){ toast('Hãy tạo hồ sơ để đổi đề'); return; } p.mde=p.mde||{}; p.mde[d.id]=mathDayDe(p,d)+1; save(); toast((d.grp?'Buổi ':'Ngày ')+d.no+': đã đổi sang đề số '+p.mde[d.id]); viewMath(v); });
}

// ===================== KỶ LUẬT: LỘ TRÌNH TĂNG TỐC + LUẬT MỞ BÀI + CHUỖI NGÀY =====================
// Hạn chót từng chặng (bé đang lớp 7, thi vào 10 tháng 6/2029): Toán 7 làm sớm, lớp 8 học trước,
// xong chương trình lớp 9 trong hè lớp 8, cả năm lớp 9 luyện đề Sở và PTNK.
const MATH_ROAD=[
  {tr:'m7',name:'Toán 7 · HK2 (học sớm, học cả Tết)',from:'2027-01-01',to:'2027-03-31'},
  {tr:'m8',name:'Lớp 8 (học trước)',from:'2027-04-01',to:'2027-12-31'},
  {tr:'m9',name:'Lớp 9 (xong trong hè lớp 8)',from:'2028-01-01',to:'2028-08-31'},
  {tr:'ms',name:'Luyện đề Sở TP.HCM',from:'2028-09-01',to:'2029-05-31'},
  {tr:'mp',name:'Luyện đề PTNK',from:'2028-09-01',to:'2029-05-20'}];
const MATH_PASS=0.7, MATH_CUTOFF={h:21,m:30};
function mDate(s){ const [y,m,d]=s.split('-').map(Number); return new Date(y,m-1,d); }
function mKey(t){ const d=new Date(t); if(d.getHours()*60+d.getMinutes()>MATH_CUTOFF.h*60+MATH_CUTOFF.m) d.setDate(d.getDate()+1); // quá giờ chốt tính sang ngày sau
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function mPassed(p,d){ const s=p&&p.mplan&&p.mplan[d.id]; return !!s&&s.ok/s.n>=(d.pass||MATH_PASS)-1e-9; }
function mUnlocked(p,days,i){ return i===0||mPassed(p,days[i-1]); }
function mStreak(p){ const log=(p&&p.mlog)||{}; let n=0, rest={}; const d=new Date(); if(!log[mKey(d)]) d.setDate(d.getDate()-1);
  for(let i=0;i<400;i++){ const k=mKey(new Date(d.getFullYear(),d.getMonth(),d.getDate(),12)); const wk=Math.floor((d-new Date(2026,0,5))/6048e5);
    if(log[k]) n++; else if(!rest[wk]&&n>0){ rest[wk]=1; } else break; d.setDate(d.getDate()-1); } return n; }
function mathRoadHTML(p){
  const now=new Date(); const ph=MATH_ROAD.find(r=>now<=mDate(r.to)&&now>=mDate(r.from))||MATH_ROAD.find(r=>now<mDate(r.from))||MATH_ROAD[MATH_ROAD.length-1];
  const tr=MATH_TR.find(t=>t.id===ph.tr); const days=mathPlan(tr); const done=days.filter(d=>mPassed(p,d)).length;
  const span=Math.max(1,mDate(ph.to)-mDate(ph.from)); const el=Math.min(1,Math.max(0,(now-mDate(ph.from))/span));
  const want=Math.min(days.length,Math.ceil(days.length*el)); const diff=done-want;
  const pace=diff>=0?`<span class="chip" style="background:#d3f9d8">✅ Đúng tiến độ${diff>0?' (vượt '+diff+' buổi)':''}</span>`:`<span class="chip" style="background:#ffe3e3">⚠️ Chậm ${-diff} buổi học</span>`;
  const st=mStreak(p);
  return `<div class="card"><div class="row between" style="flex-wrap:wrap"><h3 style="margin:0">🎯 Kế hoạch tăng tốc đến tuyển sinh 10</h3><span class="chip">🔥 Chuỗi ${st} ngày</span></div>
   <p class="small" style="margin:6px 0">Đang ở chặng <b>${esc(ph.name)}</b>, hạn chót ${mDate(ph.to).toLocaleDateString('vi-VN')}: đã đạt ${done}/${days.length} buổi, theo lịch cần ${want}. ${p?pace:'<span class="small muted">Tạo hồ sơ để theo dõi tiến độ.</span>'}</p>
   <details><summary class="small" style="cursor:pointer">Lịch các chặng và luật kỷ luật</summary>
   <table class="small" style="width:100%;margin-top:6px">${MATH_ROAD.map(r=>`<tr${r===ph?' style="font-weight:bold"':''}><td>${esc(r.name)}</td><td>${mDate(r.from).toLocaleDateString('vi-VN')} → ${mDate(r.to).toLocaleDateString('vi-VN')}</td></tr>`).join('')}</table>
   <ul class="small" style="margin:6px 0 0 18px"><li>Mỗi buổi làm 1 phiếu trong lộ trình, phải đạt từ ${MATH_PASS*100}% trở lên mới mở buổi tiếp theo; bài kiểm tra cuối chuyên đề cần 80%. Chưa đạt thì làm lại (bấm 🔄 Đề khác để lấy đề mới).</li>
   <li>Đạt phiếu trước ${MATH_CUTOFF.h}:${String(MATH_CUTOFF.m).padStart(2,'0')} thì được tính chuỗi ngày hôm đó; quá giờ chốt tính sang ngày hôm sau.</li>
   <li>Bỏ một ngày là mất chuỗi; mỗi tuần được tha 1 ngày nghỉ.</li><li>Câu tính bắt buộc ghi phép tính, bỏ trống nháp không được chấm.</li></ul></details></div>`;
}

// ===================== HỌC THEO MẠCH (7 mạch nối lớp 7 → 8 → 9) =====================
function machTrack(k){ const m=MATH_MACH.find(x=>x.id===k)||MATH_MACH[0]; return {id:m.id,name:'Mạch '+m.no+' '+m.name,ic:'🧬',chs:m.chs.filter(c=>MATH.some(q=>q.ch===c))}; }
function machMapHTML(sel){
  const lv=c=>c[0]==='x'?'🔗':c[0]==='p'?'PTNK':c[0]==='s'?'Sở':'L'+c[1];
  return `<div class="card"><h3 style="margin:0 0 6px">🧬 Sơ đồ 7 mạch kiến thức · lớp 7 → 8 → 9 → đề tuyển sinh</h3>
   <p class="small muted" style="margin:0 0 8px">Học theo mạch có thể không đi cùng nhịp bài trên lớp, nhưng nền rất chắc khi lên lớp lớn. Tiến độ ghi chung với chế độ Theo lớp: làm ở đâu cũng được tính.</p>
   <div style="overflow-x:auto"><table class="small" style="border-collapse:collapse;min-width:640px;width:100%">
   <tr><th style="text-align:left;padding:4px">Mạch</th><th style="text-align:left;padding:4px">Lớp 7</th><th style="text-align:left;padding:4px">Lớp 8</th><th style="text-align:left;padding:4px">Lớp 9 → đề</th></tr>
   ${MATH_MACH.map(m=>`<tr data-mk="${m.id}" style="cursor:pointer;border-top:1px solid var(--line,#e5e5e5);${m.id===sel?'background:var(--ok-soft,#e6fcf5);font-weight:600':''}"><td style="padding:6px 4px;white-space:nowrap">${m.no} ${esc(m.name)}</td>${m.g.map(g=>`<td style="padding:6px 4px">${esc(g.replace(/^Lớp \d: /,''))}</td>`).join('')}</tr>`).join('')}</table></div>
   <p class="small muted" style="margin:6px 0 0">Thứ tự học: ① → ② → ③ → ④ → ⑤ → ⑥ → ⑦ (Đại số đi trước vì là công cụ cho các mạch sau). Bấm vào một mạch để học.</p></div>`;
}
function machSumHTML(k){ const m=MATH_MACH.find(x=>x.id===k)||MATH_MACH[0];
  return `<div class="card"><h3 style="margin:0">${m.no} Mạch ${esc(m.name)} · trang tóm lược</h3>
   <p style="margin:8px 0"><b>Ý cốt lõi:</b> ${fracHTML(m.core)}</p><ul style="margin:0 0 6px 18px">${m.g.map(g=>`<li>${fracHTML(g)}</li>`).join('')}</ul>
   <p class="small" style="margin:6px 0 0"><b>🔗 Ví dụ nối 3 lớp:</b> ${fracHTML(m.ex)}</p></div>`; }
