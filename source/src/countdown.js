// ===================== ĐỒNG HỒ ĐẾM NGƯỢC GIỜ THI =====================
// Khung giờ: mở 5 phút trước giờ bắt đầu, nộp bài đến giờ kết thúc.
// Chỉ là hiệu ứng trên máy; giờ đóng nộp thật sẽ kiểm tra trên máy chủ sau.
const CD = { start:{h:8,m:30}, end:{h:8,m:50}, result:{h:8,m:55}, lead:5*60 };
const CD_HYPE = [
  'Sẵn sàng chưa nào, các chiến binh KHTN? ⚔️',
  'Chuẩn bị bút, nghĩ nhanh, đọc kỹ đề! 📝',
  'Ai sẽ đứng đầu bảng xếp hạng hôm nay? 🏆',
  'Điểm số đang chờ bạn chinh phục! 🔥',
  'Tập trung, bình tĩnh, rồi tỏa sáng! ⭐',
  'Nhớ đọc kỹ đề trước khi bấm nộp nhé! 🧠'
];
let CD_EL=null, CD_I=0;
function thiDone(){ return !!(DB.thi&&DB.thi[thiKey()]&&DB.thi[thiKey()].done); }
function cdAt(h,m){ const d=new Date(); d.setHours(h,m,0,0); return d; }
function cdFmt(s){ s=Math.max(0,Math.floor(s)); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function cdState(){
  const now=Date.now(), s=cdAt(CD.start.h,CD.start.m).getTime(), e=cdAt(CD.end.h,CD.end.m).getTime();
  if(now<s-CD.lead*1000) return {ph:'wait', left:(s-CD.lead*1000-now)/1000};
  if(now<s) return {ph:'lead', left:(s-now)/1000};
  if(now<e) return {ph:'open', left:(e-now)/1000};
  const r=cdAt(CD.result.h,CD.result.m).getTime();
  if(now<r) return {ph:'closed', left:(r-now)/1000};
  return {ph:'result'};
}
function cdHTML(st){
  const hype=CD_HYPE[CD_I%CD_HYPE.length];
  const hhmm=(t)=>String(t.h).padStart(2,'0')+':'+String(t.m).padStart(2,'0');
  if(st.ph==='wait') return `<div class="cd-t">🔒 Phòng thi mở lúc ${hhmm(CD.start)}</div><div class="cd-s">Đang chờ... ${hype}</div>`;
  if(st.ph==='lead') return `<div class="cd-t">⏳ Sắp mở phòng: <b class="cd-n">${cdFmt(st.left)}</b></div><div class="cd-s">${hype}</div>`;
  if(st.ph==='open') return `<div class="cd-t cd-go">🚀 ĐANG MỞ! Còn <b class="cd-n">${cdFmt(st.left)}</b> để nộp bài</div><div class="cd-s">${thiDone()?"✅ Bạn đã nộp bài":"Vào làm bài ngay!"} ${thiDone()?"":`<button class="cd-btn" data-act="thi">📝 Làm bài thi</button>`}</div>`;
  if(st.ph==='closed') return `<div class="cd-t">⏹ Đã hết giờ nộp bài · Công bố kết quả sau <b class="cd-n">${cdFmt(st.left)}</b></div><div class="cd-s">Đang chấm bài, chờ chút nhé! ${hype}</div>`;
  return `<div class="cd-t">🏁 Đã công bố kết quả (${hhmm(CD.result)})</div><div class="cd-s">${thiDone()?'Bạn đạt '+DB.thi[thiKey()].c+'/'+THI_QS.length+' câu. ':''}<button class="cd-btn" data-act="rank">🏆 Xem bảng xếp hạng</button></div>`;
}
function cdTick(){
  if(!CD_EL||!CD_EL.isConnected){ CD_EL=null; return; }
  const st=cdState();
  if(st.ph==='wait'){ CD_EL.style.display='none'; return; }
  CD_EL.style.display='';
  CD_EL.className='cd cd-'+st.ph;
  CD_EL.innerHTML=cdHTML(st);
}
function cdMount(v){
  if(TAB!=='home') return;
  if(!document.getElementById('cd-css')){
    const s=document.createElement('style'); s.id='cd-css';
    s.textContent=`.cd{border-radius:14px;padding:14px 16px;margin:0 0 14px;background:linear-gradient(135deg,#0f8a5f,#1e5fbf);color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.15)}
.cd-wait{background:linear-gradient(135deg,#4a5565,#2b3240)}
.cd-lead{background:linear-gradient(135deg,#e07a1f,#c2271d);animation:cdp 1s infinite alternate}
.cd-open{background:linear-gradient(135deg,#0f8a5f,#12a36f)}
.cd-closed{background:linear-gradient(135deg,#6b7280,#374151)}
.cd-result{background:linear-gradient(135deg,#7c3aed,#db2777)}
.cd-t{font-weight:700;font-size:17px}.cd-n{font-size:26px;letter-spacing:1px;font-variant-numeric:tabular-nums}
.cd-s{margin-top:4px;opacity:.95;font-size:14px}.cd-btn{display:inline-block;margin-left:8px;background:#fff;color:#0f8a5f;padding:4px 12px;border-radius:999px;font-weight:700;text-decoration:none}
@keyframes cdp{from{transform:scale(1)}to{transform:scale(1.02)}}`;
    document.head.appendChild(s);
  }
  CD_EL=document.createElement('div');
  CD_EL.onclick=e=>{ const a=e.target.closest('[data-act]'); if(!a) return; if(a.dataset.act==='thi') thiOpen(); if(a.dataset.act==='rank') thiRank(); };
  v.prepend(CD_EL);
  cdTick();
}
setInterval(()=>{ CD_I++; cdTick(); },1000);

// ===================== THI TRONG APP (8:30–8:50, công bố 8:55) =====================
// Đề cố định, đáp án đúng luôn ở vị trí đầu; thứ tự hiển thị được xáo cố định theo từng câu.
const THI_QS=[
 {q:'Đứng trên Trái Đất, trường hợp nào dưới đây ta thấy có nguyệt thực?', o:['Ban đêm, khi Mặt Trăng bị Trái Đất che khuất','Ban đêm, khi ta không nhận được ánh sáng từ Mặt Trời','Khi Mặt Trời che khuất Mặt Trăng, không cho ánh sáng tới Trái Đất','Ban ngày khi Trái Đất che khuất Mặt Trăng']},
 {q:'Tại sao trong lớp học người ta lắp nhiều bóng đèn ở các vị trí khác nhau mà không dùng một bóng đèn lớn?', o:['Để tránh bóng tối khi học sinh viết bài','Để lớp học trông đẹp và sang hơn','Chỉ để tăng độ sáng toàn lớp học','Để học sinh không bị chói mắt khi nhìn']},
 {q:'Yếu tố quyết định tạo bóng nửa tối là:', o:['Nguồn sáng có kích thước lớn','Ánh sáng không mạnh lắm','Màn chắn đặt ở xa nguồn sáng','Màn chắn đặt ở gần nguồn sáng']},
 {q:'Chọn câu trả lời SAI: địa phương X có nhật thực toàn phần khi địa phương đó:', o:['Hoàn toàn không nhìn thấy Mặt Trăng','Hoàn toàn không nhìn thấy Mặt Trời','Bị Mặt Trăng cản hoàn toàn ánh sáng từ Mặt Trời truyền tới','Nằm trong vùng bóng tối của Mặt Trăng và không nhìn thấy Mặt Trời']},
 {q:'Khi có nhật thực, vị trí tương đối của Trái Đất, Mặt Trời và Mặt Trăng như thế nào (tâm ba thiên thể cùng nằm trên một đường thẳng)?', o:['Trái Đất – Mặt Trăng – Mặt Trời','Trái Đất – Mặt Trời – Mặt Trăng','Mặt Trời – Trái Đất – Mặt Trăng','Mặt Trăng – Trái Đất – Mặt Trời']},
 {q:'Thế nào là bóng tối?', o:['Là vùng không nhận được ánh sáng từ nguồn sáng truyền tới','Là vùng chỉ nhận được một phần ánh sáng từ nguồn sáng truyền tới','Là vùng nhận được ánh sáng từ nguồn sáng truyền tới','Là vùng lúc nhận được, lúc không nhận được ánh sáng truyền tới']},
 {q:'Hiện tượng … xảy ra vào ban đêm khi Mặt Trời, Mặt Trăng, Trái Đất nằm trên cùng một đường thẳng và khi đó … nằm giữa hai thiên thể kia. Điền cụm từ đúng vào chỗ trống:', o:['Nguyệt thực – Trái Đất','Nguyệt thực – Mặt Trăng','Nhật thực – Mặt Trăng','Nhật thực – Trái Đất']},
 {q:'Em hãy nhận ra câu SAI trong các câu sau:', o:['Vật sáng cũng là nguồn sáng','Ta nhìn thấy một vật khi có ánh sáng truyền từ vật đó đến mắt ta','Ta nhận biết được ánh sáng khi có ánh sáng truyền vào mắt ta','Nguồn sáng là vật tự nó phát ra ánh sáng']},
 {q:'Vật nào dưới đây KHÔNG phải là nguồn sáng?', o:['Vỏ chai sáng chói dưới trời nắng','Ngọn nến đang cháy','Mặt Trời','Đèn ống đang sáng']},
 {q:'Khi ánh sáng đi từ không khí vào nước, tia khúc xạ so với pháp tuyến sẽ:', o:['Gần pháp tuyến hơn','Xa pháp tuyến hơn','Trùng với tia tới','Vuông góc với mặt nước']},
 {q:'Phát biểu nào SAI về đường truyền của ánh sáng?', o:['Trong môi trường trong suốt nhưng không đồng tính, ánh sáng luôn truyền theo đường thẳng','Trong môi trường trong suốt và đồng tính, ánh sáng truyền theo đường thẳng','Đường truyền của ánh sáng được biểu diễn bằng một tia thẳng có mũi tên','Trong môi trường không đồng tính, đường truyền của ánh sáng có thể bị cong']},
 {q:'Chùm sáng hội tụ là chùm trong đó:', o:['Các tia sáng gặp nhau tại một điểm','Các tia sáng xuất phát từ cùng một điểm','Các tia sáng song song với nhau','Các tia sáng loang ra từ một điểm']},
 {q:'Phát biểu nào SAI?', o:['Vật được chiếu sáng gọi là vật sáng','Nguồn sáng là vật tự phát ra ánh sáng','Vật sáng bao gồm nguồn sáng và vật được chiếu sáng','Mặt Trăng là một nguồn sáng']}
];
function thiOpts(i){
  let s=(i+1)*9301+49297; const rnd=()=>{ s=(s*9301+49297)%233280; return s/233280; };
  const arr=THI_QS[i].o.map((t,k)=>({t,ok:k===0}));
  for(let k=arr.length-1;k>0;k--){ const j=Math.floor(rnd()*(k+1)); [arr[k],arr[j]]=[arr[j],arr[k]]; }
  return arr;
}
function thiKey(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function thiDraft(){ DB.thi=DB.thi||{}; const k=thiKey(); DB.thi[k]=DB.thi[k]||{a:THI_QS.map(()=>-1),done:false,sent:false}; return DB.thi[k]; }
function thiScore(a){ return a.reduce((n,v,i)=>n+(v>=0&&thiOpts(i)[v]&&thiOpts(i)[v].ok?1:0),0); }
async function thiSend(dd){
  try{ await fbInit(); await FB.ref('thi/'+thiKey()+'/'+FBUID).set({n:dd.n,e:dd.e,c:dd.c,t:firebase.database.ServerValue.TIMESTAMP}); dd.sent=true; save(); return true; }
  catch(e){ return false; }
}
function thiFinish(dd, m){
  if(dd.done) return;
  const p=curP(); dd.done=true; dd.c=thiScore(dd.a); dd.n=p?p.name:'Học sinh'; dd.e=p?p.emo:'🙂'; save();
  thiSend(dd).then(ok=>{ if(!ok) toast('Đã lưu bài, sẽ tự gửi lại khi có mạng'); else toast('Đã nộp bài: '+dd.c+'/'+THI_QS.length+' câu đúng'); });
  if(m) m.remove();
}
function thiOpen(){
  const p=curP(); if(!p){ toast('Hãy tạo hồ sơ trước khi làm bài'); return; }
  const st=cdState(); if(st.ph!=='open'){ toast('Chưa tới giờ thi hoặc đã hết giờ nộp'); return; }
  const dd=thiDraft();
  const m=modal(`<h3>📝 Bài thi KHTN 7 · ${THI_QS.length} câu</h3><div class="small muted">${p.emo} ${esc(p.name)} · Nộp trước 08:50</div><div id="thi-t" style="font-size:22px;font-weight:800;margin:6px 0"></div>`+
    THI_QS.map((x,i)=>`<div class="card" style="margin:8px 0"><b>Câu ${i+1}.</b> ${esc(x.q)}<div style="margin-top:6px">${thiOpts(i).map((o,j)=>`<label style="display:block;padding:6px 8px;border-radius:8px;cursor:pointer"><input type="radio" name="th${i}" value="${j}" ${dd.a[i]===j?'checked':''} ${dd.done?'disabled':''}> ${String.fromCharCode(65+j)}. ${esc(o.t)}</label>`).join('')}</div></div>`).join('')+
    `<div class="row" style="justify-content:space-between;margin-top:12px"><button class="btn ghost" data-x>Đóng</button><button class="btn pri" data-sub ${dd.done?'disabled':''}>${dd.done?'Đã nộp':'Nộp bài'}</button></div>`);
  m.querySelectorAll('input[type=radio]').forEach(r=>r.onchange=()=>{ dd.a[+r.name.slice(2)]=+r.value; save(); });
  m.querySelector('[data-x]').onclick=()=>m.remove();
  m.querySelector('[data-sub]').onclick=()=>{ if(confirm('Nộp bài? Sau khi nộp không sửa được.')) thiFinish(dd,m); };
  const tick=()=>{
    if(!m.isConnected){ clearInterval(iv); return; }
    const s=cdState(); const el=m.querySelector('#thi-t');
    if(s.ph!=='open'){ clearInterval(iv); if(!dd.done) thiFinish(dd,m); return; }
    if(el) el.textContent='⏱ Còn '+cdFmt(s.left);
  };
  const iv=setInterval(tick,1000); tick();
}
async function thiRank(){
  const m=modal('<h3>🏆 Bảng xếp hạng hôm nay</h3><div id="rk" class="small muted">Đang tải...</div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn ghost" data-x>Đóng</button></div>');
  m.querySelector('[data-x]').onclick=()=>m.remove();
  try{
    await fbInit(); const snap=await FB.ref('thi/'+thiKey()).once('value'); const rows=[];
    snap.forEach(c=>{ const v=c.val(); if(v&&typeof v.c==='number') rows.push({...v,uid:c.key}); });
    rows.sort((a,b)=>b.c-a.c||(a.t||0)-(b.t||0));
    m.querySelector('#rk').innerHTML=rows.length?`<table style="width:100%;border-collapse:collapse"><tr><th align="left">Hạng</th><th align="left">Học sinh</th><th align="right">Đúng</th></tr>${rows.map((r,i)=>`<tr style="${r.uid===FBUID?'background:#fff3c4;font-weight:700':''}"><td>${i+1}</td><td>${esc(r.e||'')} ${esc(r.n||'')}</td><td align="right">${r.c}/${THI_QS.length}</td></tr>`).join('')}</table>`:'Chưa có bài nộp.';
  }catch(e){ m.querySelector('#rk').textContent='Không tải được bảng xếp hạng. Kiểm tra mạng.'; }
}
let CD_CLOSED_DONE=false;
const _cdTickBase=cdTick;
cdTick=function(){
  _cdTickBase();
  const st=cdState();
  const dd=DB.thi&&DB.thi[thiKey()];
  if(st.ph==='closed'&&!CD_CLOSED_DONE){ CD_CLOSED_DONE=true; if(dd&&!dd.done&&dd.a.some(x=>x>=0)) thiFinish(dd); }
  if(dd&&dd.done&&!dd.sent&&CD_I%20===0) thiSend(dd);
};
