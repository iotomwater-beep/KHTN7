// ===================== 💰 SỔ QUỸ LỚP (chỉ ghi chép thu – chi, app không thu tiền) =====================
// Ai ghi được: ⭐ Quản lý lớp và 💰 Thủ quỹ (một phụ huynh được quản lý giao quyền).
// Ai xem được: giáo viên, phụ huynh trong lớp – công khai, minh bạch. Học sinh không thấy sổ quỹ.
// Dữ liệu: rooms/<mã lớp>/fund/<id> = {k:'thu'|'chi', a:số tiền, d:ngày, who, note, cat, b:đợt thu, sid:học sinh, by:{n,r}, t, void}
const FUND_CAT={quy:'Quỹ lớp',thuong:'Giải thưởng',in:'In ấn, tài liệu',hd:'Hoạt động, dã ngoại',khac:'Khác'};
const money=n=>(Math.round(n)||0).toLocaleString('vi-VN')+' đ';
const parseMoney=s=>{ const n=+String(s||'').replace(/[^\d]/g,''); return isFinite(n)?n:0; };
function fundRows(){ return Object.entries(CV.fund||{}).map(([id,x])=>Object.assign({id},x)).sort((a,b)=>(b.d-a.d)||(b.t-a.t)); }
function fundTotals(rows){ let thu=0,chi=0; rows.forEach(r=>{ if(r.void) return; r.k==='thu'?thu+=r.a:chi+=r.a; }); return {thu,chi,du:thu-chi}; }
function fundWho(){ const cp=curP(); const pm=classPerm(CV.code); return {n:cp?cp.name:'?',r:pm.owner?'owner':pm.quy?'quy':'?'}; }
function fundHTML(code,canEdit){
  const rows=fundRows(), T=fundTotals(rows), ym=CV.fym||'all';
  const months=[...new Set(rows.map(r=>{ const d=new Date(r.d); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); }))];
  const shown=rows.filter(r=>{ if(ym==='all') return true; const d=new Date(r.d); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')===ym; });
  const batches={}; rows.forEach(r=>{ if(r.b&&!r.void){ (batches[r.b]=batches[r.b]||{name:r.bn||r.note,per:r.per||r.a,paid:new Set(),sum:0}); if(r.sid) batches[r.b].paid.add(r.sid); batches[r.b].sum+=r.a; } });
  const stu=CV.data||{}, nStu=Object.keys(stu).length, qn=Object.keys((CV.info||{}).quy||{}).length;
  return `<div class="card" id="fundcard"><div class="row between"><h3 style="margin:0">💰 Sổ quỹ lớp</h3><span class="small muted">${canEdit?'Bạn được ghi sổ':'Chỉ xem'} · app không thu tiền, chỉ ghi chép công khai</span></div>
   <div class="grid g3" style="margin-top:10px"><div class="tile"><div class="small muted">Tổng thu</div><b style="font-size:20px;color:var(--ok)">${money(T.thu)}</b></div><div class="tile"><div class="small muted">Tổng chi</div><b style="font-size:20px;color:var(--bad)">${money(T.chi)}</b></div><div class="tile"><div class="small muted">Số dư</div><b style="font-size:22px;color:var(--pri)">${money(T.du)}</b></div></div>
   ${canEdit?`<div class="row" style="margin-top:10px"><button class="btn pri" id="fthu">＋ Ghi thu</button><button class="btn" id="fchi">－ Ghi chi</button><button class="btn" id="fdot">📋 Mở đợt thu theo danh sách</button><span style="flex:1"></span><button class="btn ghost sm" id="fcsv">⬇️ Xuất Excel</button></div>`
     :`<div class="row" style="margin-top:10px"><span class="small muted">${qn?'Thủ quỹ và quản lý lớp ghi sổ.':'Quản lý lớp ghi sổ.'}</span><span style="flex:1"></span><button class="btn ghost sm" id="fcsv">⬇️ Xuất Excel</button></div>`}
   ${Object.keys(batches).length?`<h3 style="margin-top:14px">📋 Các đợt thu</h3>${Object.entries(batches).map(([b,x])=>`<div class="mrow"><div><b>${esc(x.name)}</b> <span class="small muted">· ${money(x.per)}/bạn</span><div class="bar" style="margin:4px 0;width:220px"><i style="width:${nStu?Math.round(x.paid.size/nStu*100):0}%;background:var(--ok)"></i></div></div><div class="row"><span class="chip">Đã nộp ${x.paid.size}/${nStu||'?'}</span><span class="chip">${money(x.sum)}</span>${canEdit?`<button class="btn sm" data-fdot="${b}">Đánh dấu nộp</button>`:`<button class="btn sm ghost" data-fdotv="${b}">Xem ai đã nộp</button>`}</div></div>`).join('')}`:''}
   <div class="row between" style="margin-top:14px"><h3 style="margin:0">Nhật kí thu – chi</h3><label class="small">Tháng <select id="fym"><option value="all">Tất cả</option>${months.map(m=>`<option value="${m}" ${ym===m?'selected':''}>${m.split('-').reverse().join('/')}</option>`).join('')}</select></label></div>
   ${shown.length?`<div style="overflow-x:auto;margin-top:6px"><table><tr><th class="l">Ngày</th><th class="l">Nội dung</th><th class="l">Người nộp / nhận</th><th>Thu</th><th>Chi</th><th class="l">Người ghi</th>${canEdit?'<th></th>':''}</tr>
    ${shown.map(r=>`<tr style="${r.void?'opacity:.45;text-decoration:line-through':''}"><td class="l small">${new Date(r.d).toLocaleDateString('vi-VN')}</td><td class="l">${esc(r.note||'')}<div class="small muted">${FUND_CAT[r.cat]||''}${r.void?' · ĐÃ HUỶ: '+esc(r.void):''}</div></td><td class="l small">${esc(r.who||'')}</td><td style="color:var(--ok)">${r.k==='thu'?money(r.a):''}</td><td style="color:var(--bad)">${r.k==='chi'?money(r.a):''}</td><td class="l small">${esc((r.by&&r.by.n)||'')}${r.by&&r.by.r==='quy'?' 💰':r.by&&r.by.r==='owner'?' ⭐':''}<div class="muted">${ago(r.t)}</div></td>${canEdit?`<td>${r.void?'':`<button class="btn sm ghost" data-fvoid="${r.id}">Huỷ</button>`}</td>`:''}</tr>`).join('')}</table></div>`
    :'<p class="small muted">Chưa có khoản thu chi nào.</p>'}
   <p class="small muted" style="margin-top:8px">Khoản ghi nhầm không xoá được, chỉ <b>huỷ</b> kèm lý do (vẫn hiện gạch ngang) để sổ luôn minh bạch.</p></div>`; }
function fundEntryDialog(code,k,preset){
  const stu=CV.data||{}; const today=new Date().toISOString().slice(0,10);
  const md=modal(`<h3 style="margin-top:0">${k==='thu'?'＋ Ghi khoản thu':'－ Ghi khoản chi'}</h3>
   <label class="f">Số tiền (đồng)</label><input type="text" id="fa" inputmode="numeric" placeholder="Ví dụ: 50000" value="${preset&&preset.a||''}">
   <label class="f">Ngày</label><input type="date" id="fd" value="${today}">
   <label class="f">Nội dung</label><input type="text" id="fn" maxlength="120" placeholder="${k==='thu'?'Ví dụ: Đóng quỹ học kì 1':'Ví dụ: Mua giấy khen, phần thưởng giải đấu'}">
   <label class="f">Hạng mục</label><select id="fc">${Object.entries(FUND_CAT).map(([id,n])=>`<option value="${id}" ${k==='chi'&&id==='thuong'?'selected':''}>${n}</option>`).join('')}</select>
   <label class="f">${k==='thu'?'Người nộp':'Người nhận / nơi mua'}</label><input type="text" id="fw" maxlength="60" placeholder="${k==='thu'?'Tên phụ huynh hoặc học sinh':'Ví dụ: Nhà sách ABC'}">
   ${k==='thu'&&Object.keys(stu).length?`<label class="f">Hoặc chọn học sinh</label><select id="fs"><option value="">—</option>${Object.entries(stu).map(([id,x])=>`<option value="${id}">${esc(x.e+' '+x.n)}</option>`).join('')}</select>`:''}
   <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-x>Huỷ</button><button class="btn pri" data-y>Lưu vào sổ</button></div>`);
  $('[data-x]',md).onclick=()=>md.remove();
  const fs=$('#fs',md); if(fs) fs.onchange=()=>{ if(fs.value) $('#fw',md).value=stu[fs.value].n; };
  $('[data-y]',md).onclick=async()=>{ const a=parseMoney($('#fa',md).value), note=$('#fn',md).value.trim(); if(!a){ toast('Nhập số tiền'); return; } if(!note){ toast('Nhập nội dung'); return; }
    const rec={k,a,d:new Date($('#fd',md).value||today).getTime(),note,cat:$('#fc',md).value,who:$('#fw',md).value.trim(),by:fundWho(),t:Date.now()}; if(fs&&fs.value) rec.sid=fs.value;
    try{ await FB.ref(`rooms/${code}/fund`).push(rec); md.remove(); toast('Đã ghi vào sổ quỹ'); }catch(e){ toast('Chưa ghi được: '+(e.code||e.message)); } };
}
function fundBatchDialog(code,bid){
  const stu=CV.data||{}, ids=Object.keys(stu); if(!ids.length){ toast('Lớp chưa có học sinh'); return; }
  const rows=fundRows().filter(r=>r.b===bid&&!r.void); const first=rows[0];
  const paid=new Set(rows.map(r=>r.sid).filter(Boolean)), sel=new Set();
  const md=modal(`<h3 style="margin-top:0">📋 ${bid?'Đánh dấu nộp – '+esc(first?(first.bn||first.note):''):'Mở đợt thu theo danh sách'}</h3>
   ${bid?`<p class="small muted">Mỗi bạn ${money(first?first.per||first.a:0)}. Bạn đã nộp có dấu ✅. Chọn thêm bạn vừa nộp rồi bấm Lưu.</p>`:`<label class="f">Tên đợt thu</label><input type="text" id="bn" maxlength="80" placeholder="Ví dụ: Quỹ lớp học kì 1">
   <label class="f">Số tiền mỗi bạn (đồng)</label><input type="text" id="bp" inputmode="numeric" placeholder="50000"><p class="small muted">Chọn các bạn ĐÃ nộp (có thể đánh dấu thêm sau).</p>`}
   <div class="row">${ids.map(id=>`<span class="tog ${paid.has(id)?'on':''}" ${paid.has(id)?'':`data-bs="${id}"`}>${paid.has(id)?'✅ ':''}${esc(stu[id].e+' '+stu[id].n)}</span>`).join('')}</div>
   <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-x>Đóng</button><button class="btn pri" data-y>Lưu</button></div>`);
  $$('[data-bs]',md).forEach(b=>b.onclick=()=>{ const k=b.dataset.bs; sel.has(k)?sel.delete(k):sel.add(k); b.classList.toggle('on'); });
  $('[data-x]',md).onclick=()=>md.remove();
  $('[data-y]',md).onclick=async()=>{ let b=bid, bn, per;
    if(!bid){ bn=$('#bn',md).value.trim(); per=parseMoney($('#bp',md).value); if(!bn||!per){ toast('Nhập tên đợt thu và số tiền mỗi bạn'); return; } b='b'+Date.now().toString(36); }
    else { bn=first.bn||first.note; per=first.per||first.a; }
    if(!sel.size&&bid){ md.remove(); return; }
    const by=fundWho(), t=Date.now(), d=new Date().setHours(12,0,0,0);
    try{ if(!sel.size){ await FB.ref(`rooms/${code}/fund`).push({k:'thu',a:0,d,note:bn,bn,per,b,cat:'quy',who:'(mở đợt thu)',by,t}); }
      for(const sid of sel) await FB.ref(`rooms/${code}/fund`).push({k:'thu',a:per,d,note:bn,bn,per,b,cat:'quy',sid,who:stu[sid].n,by,t});
      md.remove(); toast(`Đã ghi ${sel.size} bạn nộp`); }catch(e){ toast('Chưa ghi được: '+(e.code||e.message)); } };
}
function fundBatchView(bid){ const stu=CV.data||{}; const rows=fundRows().filter(r=>r.b===bid&&!r.void); const paid=new Set(rows.map(r=>r.sid));
  modal(`<h3 style="margin-top:0">📋 ${esc(rows[0]?(rows[0].bn||rows[0].note):'')}</h3><div class="row">${Object.entries(stu).map(([id,x])=>`<span class="tog ${paid.has(id)?'on':''}">${paid.has(id)?'✅':'⬜'} ${esc(x.e+' '+x.n)}</span>`).join('')}</div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn" onclick="this.closest('.modal').remove()">Đóng</button></div>`); }
function fundCSV(code){ const rows=fundRows(), T=fundTotals(rows);
  const q=x=>'"'+String(x==null?'':x).replace(/"/g,'""')+'"';
  const lines=[['Ngày','Loại','Số tiền','Nội dung','Hạng mục','Người nộp/nhận','Người ghi','Trạng thái'].map(q).join(',')]
   .concat(rows.slice().reverse().map(r=>[new Date(r.d).toLocaleDateString('vi-VN'),r.k==='thu'?'Thu':'Chi',r.a,r.note,FUND_CAT[r.cat]||'',r.who,(r.by&&r.by.n)||'',r.void?'Đã huỷ: '+r.void:''].map(q).join(',')))
   .concat(['',[q('Tổng thu'),T.thu].join(','),[q('Tổng chi'),T.chi].join(','),[q('Số dư'),T.du].join(',')]);
  const blob=new Blob(['﻿'+lines.join('\n')],{type:'text/csv;charset=utf-8'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`So-quy-lop-${code}.csv`; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500); }
function bindFund(v,code,canEdit){ if(!$("#fundcard",v)) return;
  const f=$('#fym',v); if(f) f.onchange=()=>{ CV.fym=f.value; CV.redraw&&CV.redraw(); };
  const c=$('#fcsv',v); if(c) c.onclick=()=>fundCSV(code);
  $$('[data-fdotv]',v).forEach(b=>b.onclick=()=>fundBatchView(b.dataset.fdotv));
  if(!canEdit) return;
  $('#fthu',v).onclick=()=>fundEntryDialog(code,'thu'); $('#fchi',v).onclick=()=>fundEntryDialog(code,'chi'); $('#fdot',v).onclick=()=>fundBatchDialog(code,null);
  $$('[data-fdot]',v).forEach(b=>b.onclick=()=>fundBatchDialog(code,b.dataset.fdot));
  $$('[data-fvoid]',v).forEach(b=>b.onclick=()=>{ const md=modal(`<h3>Huỷ khoản này?</h3><p class="small muted">Khoản bị huỷ vẫn hiện trong sổ (gạch ngang) kèm lý do.</p><input type="text" id="vr" maxlength="80" placeholder="Lý do, ví dụ: ghi nhầm số tiền"><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn ghost" data-x>Thôi</button><button class="btn pri" data-y>Huỷ khoản</button></div>`);
    $('[data-x]',md).onclick=()=>md.remove(); $('[data-y]',md).onclick=async()=>{ const r=$('#vr',md).value.trim(); if(!r){ toast('Ghi lý do huỷ'); return; } await FB.ref(`rooms/${code}/fund/${b.dataset.fvoid}`).update({void:r+' ('+fundWho().n+')'}); md.remove(); }; });
}
function fundListen(code){ const r=FB.ref(`rooms/${code}/fund`); const h=r.on('value',s=>{ CV.fund=s.val()||{}; CV.redraw&&CV.redraw(); }); return ()=>{ r.off('value',h); CV.fund=null; }; }
// Giao / bỏ quyền thủ quỹ cho một phụ huynh (chỉ quản lý)
async function setTreasurer(code,pid,on){ await FB.ref(`rooms/${code}/info/quy/${pid}`).set(on?Date.now():null); toast(on?'Đã giao quyền thủ quỹ':'Đã bỏ quyền thủ quỹ'); }
