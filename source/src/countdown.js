// ===================== ĐỒNG HỒ ĐẾM NGƯỢC GIỜ THI =====================
// Khung giờ: mở 5 phút trước giờ bắt đầu, nộp bài đến giờ kết thúc.
// Chỉ là hiệu ứng trên máy; giờ đóng nộp thật sẽ kiểm tra trên máy chủ sau.
const CD = { start:{h:20,m:30}, end:{h:6,m:50}, lead:5*60 }; // mở 20:30, nộp đến 6:50 sáng hôm sau, công bố ngay khi hết giờ
// Phiên thi thuộc một ngày D (20:30 ngày D → 6:50 sáng ngày D+1). Đổi sang phiên mới lúc 12:00 trưa.
function cdSession(){ const b=new Date(cdNow()-12*3600e3); return new Date(b.getFullYear(),b.getMonth(),b.getDate()); }
function cdOn(day,addDays,h,m){ return new Date(day.getFullYear(),day.getMonth(),day.getDate()+addDays,h,m,0,0).getTime(); }
// Banner hiện từ 20:00 đến 23:59
const CD_SHOW={from:{h:20,m:0}, to:{h:23,m:59}};
const CD_HYPE = [
  'Sẵn sàng chưa nào, các chiến binh KHTN? ⚔️',
  'Chuẩn bị bút, nghĩ nhanh, đọc kỹ đề! 📝',
  'Ai sẽ đứng đầu bảng xếp hạng hôm nay? 🏆',
  'Điểm số đang chờ bạn chinh phục! 🔥',
  'Tập trung, bình tĩnh, rồi tỏa sáng! ⭐',
  'Nhớ đọc kỹ đề trước khi bấm nộp nhé! 🧠'
];
let CD_EL=null, CD_I=0;
// Xem thử: thêm ?thu=08:40 vào link (giờ HH:MM hôm nay). Chỉ trên máy đang xem, không gửi bài lên máy chủ.
const CD_PREVIEW=(()=>{ const m=/[?&]thu=(\d{1,2}):(\d{2})/.exec(location.search); if(!m) return null; const t=new Date(); t.setHours(+m[1],+m[2],0,0); return {off:t.getTime()-Date.now()}; })();
function cdNow(){ return Date.now()+(CD_PREVIEW?CD_PREVIEW.off:0); }
function cdAt(h,m){ const d=new Date(); d.setHours(h,m,0,0); return d; }
function cdFmt(s){ s=Math.max(0,Math.floor(s)); const h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60; const mm=String(m).padStart(2,'0')+':'+String(x).padStart(2,'0'); return h?h+':'+mm:mm; }
function cdState(){
  const now=cdNow(), D=cdSession();
  const s=cdOn(D,0,CD.start.h,CD.start.m), e=cdOn(D,1,CD.end.h,CD.end.m);
  // Chỉ hiện banner từ 20:00 tối đến 12:00 trưa hôm sau, ngoài khung này ẩn hẳn
  if(now<cdOn(D,0,CD_SHOW.from.h,CD_SHOW.from.m)||now>=cdOn(D,1,12,0)) return {ph:'hidden'};
  if(now<s-CD.lead*1000) return {ph:'wait', left:(s-CD.lead*1000-now)/1000};
  if(now<s) return {ph:'lead', left:(s-now)/1000};
  if(now<e) return {ph:'open', left:(e-now)/1000};
  return {ph:'result'};
}
function cdHTML(st){
  const hype=CD_HYPE[CD_I%CD_HYPE.length];
  const tag=CD_PREVIEW?'<span style="background:#fff;color:#7c3aed;border-radius:6px;padding:1px 6px;font-size:12px;margin-right:6px">🧪 XEM THỬ</span>':'';
  const hhmm=(t)=>String(t.h).padStart(2,'0')+':'+String(t.m).padStart(2,'0');
  if(st.ph==='wait') return `<div class="cd-t">${tag}🔒 Phòng thi mở lúc ${hhmm(CD.start)}</div><div class="cd-s">Đang chờ... ${hype}</div>`;
  if(st.ph==='lead') return `<div class="cd-t">${tag}⏳ Sắp mở phòng: <b class="cd-n">${cdFmt(st.left)}</b></div><div class="cd-s">${hype}</div>`;
  if(st.ph==='open') return `<div class="cd-t cd-go">${tag}🚀 ĐANG MỞ! Còn <b class="cd-n">${cdFmt(st.left)}</b> để nộp bài</div><div class="cd-s">${thiLine()} <button class="cd-btn" data-act="bot">🤖 Đấu với bot (13 câu)</button></div>`;
  return `<div class="cd-t">${tag}🏁 Đã công bố kết quả (${hhmm(CD.end)})</div><div class="cd-s">${thiBestLine()}<button class="cd-btn" data-act="rank">🏆 Xem bảng xếp hạng</button>${thiDraft().att.length?'<button class="cd-btn" data-act="review">📋 Xem đáp án</button>':''}<button class="cd-btn" data-act="bot">🤖 Đấu với bot</button></div>`;
}
function cdTick(){
  if(!CD_EL||!CD_EL.isConnected){ CD_EL=null; return; }
  const st=cdState();
  if(st.ph==='wait'||st.ph==='hidden'){ CD_EL.style.display='none'; return; }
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
@media print{body{display:none!important}}\n.thi-guard{user-select:none;-webkit-user-select:none}\n.thi-wm{position:fixed;inset:-20%;pointer-events:none;z-index:9999;opacity:.1;transform:rotate(-20deg);display:flex;flex-wrap:wrap;gap:36px 56px;font-size:17px;font-weight:700;color:#000;overflow:hidden;align-content:flex-start}\n@keyframes cdp{from{transform:scale(1)}to{transform:scale(1.02)}}`;
    document.head.appendChild(s);
  }
  CD_EL=document.createElement('div');
  CD_EL.onclick=e=>{ const a=e.target.closest('[data-act]'); if(!a) return; if(a.dataset.act==='thi') thiOpen(); if(a.dataset.act==='rank') thiRank(); if(a.dataset.act==='review') thiReview(); if(a.dataset.act==='bot') thiBotDuel(); };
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
 {q:'Phát biểu nào SAI?', o:['Nguồn sáng là vật tự phát ra ánh sáng hoặc là vật được chiếu sáng','Vật sáng bao gồm cả nguồn sáng và vật được chiếu sáng','Vật được chiếu sáng cũng là vật sáng','Mặt Trời là một nguồn sáng']}
];
// Giải thích từng câu (không nêu đáp án)
const THI_EXP=["Nguyệt thực xảy ra khi Trái Đất nằm giữa Mặt Trời và Mặt Trăng, Trái Đất che ánh sáng Mặt Trời chiếu tới Mặt Trăng. Hiện tượng này chỉ thấy vào ban đêm, khi Mặt Trăng ở phía đối diện Mặt Trời.", "Một nguồn sáng nhỏ dễ tạo bóng rõ trên trang vở. Nhiều bóng đèn ở các hướng khác nhau làm bóng của tay và vật cản bị mờ đi, nên học sinh viết bài ít bị bóng che.", "Bóng nửa tối xuất hiện khi nguồn sáng có kích thước đáng kể: mỗi điểm của nguồn tạo một bóng, các bóng chồng lên nhau tạo vùng mờ. Nguồn sáng nhỏ như một điểm thì không có vùng nửa tối.", "Khi nhật thực toàn phần, người ở vùng bóng tối vẫn nhìn thấy Mặt Trăng, vì chính Mặt Trăng đang che Mặt Trời. Phát biểu về việc không thấy Mặt Trăng là sai, các phát biểu còn lại đúng.", "Nhật thực xảy ra khi Mặt Trăng nằm giữa Trái Đất và Mặt Trời, che ánh sáng Mặt Trời chiếu xuống Trái Đất. Hãy xét thứ tự nào của ba thiên thể để Mặt Trăng nằm ở giữa.", "Bóng tối là vùng không nhận được ánh sáng từ nguồn sáng truyền tới, do vật cản. Vùng chỉ nhận được một phần ánh sáng là vùng nửa tối, không phải bóng tối.", "Nguyệt thực: Trái Đất nằm giữa Mặt Trời và Mặt Trăng. Nhật thực thì ngược lại, Mặt Trăng nằm giữa Trái Đất và Mặt Trời.", "Vật sáng gồm nguồn sáng và vật được chiếu sáng, nên vật sáng không nhất thiết là nguồn sáng. Mắt nhìn thấy vật khi ánh sáng từ vật truyền vào mắt, còn nguồn sáng là vật tự phát sáng.", "Vỏ chai chỉ phản xạ ánh sáng Mặt Trời, không tự phát sáng nên không phải nguồn sáng. Ngọn nến, Mặt Trời và đèn đang sáng đều tự phát ra ánh sáng.", "Khi ánh sáng đi từ không khí vào nước (môi trường đặc hơn), tia khúc xạ bị lệch về phía pháp tuyến, nên tia khúc xạ nằm gần pháp tuyến hơn so với tia tới.", "Ánh sáng chỉ truyền thẳng trong môi trường trong suốt và đồng tính. Trong môi trường trong suốt nhưng không đồng tính, ánh sáng có thể bị cong nên không thể nói là luôn truyền thẳng.", "Chùm sáng hội tụ là chùm các tia gặp nhau tại một điểm. Chùm tia xuất phát từ một điểm là chùm phân kì, khác với chùm hội tụ.", "Nguồn sáng là vật tự phát sáng, còn vật được chiếu sáng chỉ phản xạ ánh sáng từ nguồn. Vật sáng bao gồm cả hai loại, và Mặt Trời là một nguồn sáng."];
function thiOpts(i){
  let s=(i+1)*9301+49297; const rnd=()=>{ s=(s*9301+49297)%233280; return s/233280; };
  const arr=THI_QS[i].o.map((t,k)=>({t,ok:k===0}));
  for(let k=arr.length-1;k>0;k--){ const j=Math.floor(rnd()*(k+1)); [arr[k],arr[j]]=[arr[j],arr[k]]; }
  return arr;
}
function thiKey(){ if(CD_PREVIEW) return 'xem-thu'; const d=cdSession(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
const THI_MAX=2, THI_PT=5;
function thiDraft(){ DB.thi=DB.thi||{}; const k=thiKey(); const d=DB.thi[k]=DB.thi[k]||{}; d.a=d.a||THI_QS.map(()=>-1); d.att=d.att||[]; d.open=!!d.open; d.lv=d.lv||0; return d; }
function thiCorrect(a){ return a.reduce((n,v,i)=>n+(v>=0&&thiOpts(i)[v]&&thiOpts(i)[v].ok?1:0),0); }
function thiPoints(c){ return Math.round(c/THI_QS.length*THI_PT*10)/10; }
function thiBestAtt(d){ return d.att.reduce((b,x)=>(!b||x.s>b.s?x:b),null); }
function thiLine(){
  const d=thiDraft(); const left=THI_MAX-d.att.length;
  if(left<=0) return `✅ Đã làm đủ ${THI_MAX} lượt · điểm tốt nhất ${thiBestAtt(d).s}/${THI_PT}`;
  return `Lượt ${d.att.length+1}/${THI_MAX} <button class="cd-btn" data-act="thi">📝 Làm bài thi</button>`;
}
// Danh hiệu theo điểm thang 10 (chú chỉnh ngưỡng ở đây)
const THI_TITLES=[[4.5,'🏆 Chiến binh huyền thoại'],[3.75,'🥇 Chiến binh vàng'],[3,'🥈 Chiến binh bạc'],[2,'🥉 Chiến binh đồng'],[0,'🌱 Tân binh']];
function thiTitle(s){ return (THI_TITLES.find(([min])=>s>=min)||THI_TITLES[THI_TITLES.length-1])[1]; }
// Leo cộng theo điểm lượt tốt nhất, tính một lần mỗi ngày khi công bố kết quả
const THI_LEO=[[4.5,30],[3.75,20],[3,12],[2,6],[0,0]];
function thiGain(s){ return (THI_LEO.find(([min])=>s>=min)||[0,0])[1]; }
function thiAwardElo(){
  const d=thiDraft(); const b=thiBestAtt(d); if(!b||d.eloGiven) return;
  const p=curP(); if(!p) return;
  const g=thiGain(b.s); p.elo=(p.elo||1000)+g; d.eloGiven=g; save();
  toast(g?`🎉 Cộng ${g} leo cho ${p.name}!`:'Bài thi đã được ghi nhận');
}
function thiBestLine(){ const d=thiDraft(); const b=thiBestAtt(d); if(!b) return 'Bạn chưa làm bài. ';
  return `Điểm tốt nhất: ${b.s}/${THI_PT} (${b.c}/${THI_QS.length} câu đúng) · <b>${thiTitle(b.s)}</b>${d.eloGiven?` · +${d.eloGiven} leo`:''}. `; }
async function thiSendAll(){
  if(CD_PREVIEW) return;
  const d=thiDraft(); if(!d.att.some(x=>!x.sent)) return;
  try{ await fbInit(); const k=thiKey();
    for(const x of d.att){ if(x.sent) continue;
      await FB.ref('thi/'+k+'/'+FBUID+'/'+x.n).set({n:d.n,e:d.e,c:x.c,s:x.s,lv:x.lv,a:x.a||[],t:firebase.database.ServerValue.TIMESTAMP});
      x.sent=true; save(); } }
  catch(e){ /* sẽ thử lại */ }
}
function thiSubmitAttempt(close){
  const d=thiDraft(); if(!d.open) return;
  const c=thiCorrect(d.a);
  d.att.push({n:d.att.length+1,c,s:thiPoints(c),lv:d.lv,sent:false,a:d.a.slice()});
  d.open=false; d.lv=0; save();
  thiSendAll().then(()=>toast('Đã nộp lượt '+d.att.length+': '+thiPoints(c)+'/'+THI_PT+' điểm'));
  if(close) close();
}
function thiOpen(){
  const p=curP(); if(!p){ toast('Hãy tạo hồ sơ trước khi làm bài'); return; }
  const st=cdState(); if(st.ph!=='open'){ toast('Chưa tới giờ thi hoặc đã hết giờ nộp'); return; }
  const d=thiDraft();
  if(!d.open){
    if(d.att.length>=THI_MAX){ toast('Bạn đã làm đủ '+THI_MAX+' lượt hôm nay'); return; }
    d.a=THI_QS.map(()=>-1); d.open=true; d.lv=0; d.n=p.name; d.e=p.emo; save();
  }
  const m=modal(`<h3>📝 Bài thi KHTN 7 · lượt ${d.att.length+1}/${THI_MAX}</h3><div class="small muted">${p.emo} ${esc(p.name)} · Nộp trước 08:50 · Rời màn hình: <b id="thi-lv">${d.lv}</b> lần</div><div id="thi-t" style="font-size:22px;font-weight:800;margin:6px 0"></div>`+
    THI_QS.map((x,i)=>`<div class="card" style="margin:8px 0"><b>Câu ${i+1}.</b> ${esc(x.q)}<div style="margin-top:6px">${thiOpts(i).map((o,j)=>`<label style="display:block;padding:6px 8px;border-radius:8px;cursor:pointer"><input type="radio" name="th${i}" value="${j}" ${d.a[i]===j?'checked':''}> ${String.fromCharCode(65+j)}. ${esc(o.t)}</label>`).join('')}</div></div>`).join('')+
    `<div class="row" style="justify-content:space-between;margin-top:12px"><button class="btn ghost" data-x>Đóng (vẫn giữ bài)</button><button class="btn pri" data-sub>Nộp bài</button></div>`);
  m.classList.add('thi-guard');
  // Chống sao chép, chuột phải, in ấn và phím chụp màn hình (chỉ ngăn thao tác trong trang)
  const wm=document.createElement('div'); wm.className='thi-wm';
  wm.innerHTML=Array.from({length:40},()=>`<span>${esc(p.name)} · ${esc(p.emo)}</span>`).join('');
  document.body.appendChild(wm);
  let iv=null, lastLeave=0;
  const off=()=>{ ['contextmenu','copy','cut','paste','dragstart','selectstart'].forEach(t=>document.removeEventListener(t,blk,true));
    document.removeEventListener('keydown',kh,true); document.removeEventListener('visibilitychange',vis); window.removeEventListener('blur',leave);
    clearInterval(iv); wm.remove(); };
  const close=()=>{ off(); m.remove(); };
  const blk=e=>{ if(m.isConnected && !e.target.closest?.('input')) e.preventDefault(); };
  const kh=e=>{ if(!m.isConnected) return; const k=(e.key||'').toLowerCase();
    if(k==='printscreen'||((e.ctrlKey||e.metaKey)&&['p','s','c','u','x','a'].includes(k))) e.preventDefault(); };
  const leave=()=>{ if(!m.isConnected) return; const now=Date.now(); if(now-lastLeave<1500) return; lastLeave=now;
    d.lv++; save(); const el=m.querySelector('#thi-lv'); if(el) el.textContent=d.lv; toast('⚠️ Đã rời màn hình thi ('+d.lv+' lần). Giáo viên sẽ xem thống kê này.'); };
  const vis=()=>{ if(document.hidden) leave(); };
  ['contextmenu','copy','cut','paste','dragstart','selectstart'].forEach(t=>document.addEventListener(t,blk,true));
  document.addEventListener('keydown',kh,true); document.addEventListener('visibilitychange',vis); window.addEventListener('blur',leave);
  m.querySelectorAll('input[type=radio]').forEach(r=>r.onchange=()=>{ d.a[+r.name.slice(2)]=+r.value; save(); });
  m.querySelector('[data-x]').onclick=close;
  m.querySelector('[data-sub]').onclick=()=>{ if(confirm('Nộp lượt này? Sau khi nộp không sửa được.')) thiSubmitAttempt(close); };
  const tick=()=>{
    if(!m.isConnected){ off(); return; }
    const s=cdState(); const el=m.querySelector('#thi-t');
    if(s.ph!=='open'){ thiSubmitAttempt(close); return; }
    if(el) el.textContent='⏱ Còn '+cdFmt(s.left);
  };
  iv=setInterval(tick,1000); tick();
}
async function thiRank(){
  const m=modal('<h3>🏆 Bảng xếp hạng hôm nay</h3><div class="small muted">Điểm tính theo lượt làm tốt nhất, thang 10.</div><div id="rk">Đang tải...</div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn ghost" data-x>Đóng</button></div>');
  m.querySelector('[data-x]').onclick=()=>m.remove();
  if(CD_ADMIN&&!CD_PREVIEW){ const f=m.querySelector('.row'); f.insertAdjacentHTML('afterbegin','<button class="btn pri" data-exp>📄 Xuất báo cáo (CSV)</button>'); f.querySelector('[data-exp]').onclick=thiExport; }
  if(CD_PREVIEW){
    const d=thiDraft(); const bst=thiBestAtt(d); const p=curP();
    m.querySelector('#rk').innerHTML=(bst?`<div class="small muted" style="margin-bottom:6px">🧪 Xem thử: chỉ hiện bài của bạn trên máy này.</div><table style="width:100%;border-collapse:collapse"><tr><th align="left">Hạng</th><th align="left">Học sinh</th><th align="right">Điểm</th><th align="right">Rời màn hình</th></tr><tr style="background:#fff3c4;font-weight:700"><td>1</td><td>${esc(p?p.emo:'')} ${esc(p?p.name:'')}<br><small>${thiTitle(bst.s)}</small></td><td align="right">${bst.s}/${THI_PT}</td><td align="right">${bst.lv||0} lần</td></tr></table>`:'Bạn chưa làm bài trong chế độ xem thử.');
    return;
  }
  try{
    await fbInit(); const snap=await FB.ref('thi/'+thiKey()).once('value'); const rows=[];
    snap.forEach(u=>{ let best=null; u.forEach(a=>{ const v=a.val(); if(!v||typeof v.s!=='number') return; if(!best||v.s>best.s||(v.s===best.s&&(v.t||0)<(best.t||0))) best={...v}; });
      if(best) rows.push({...best,uid:u.key}); });
    rows.sort((a,b)=>b.s-a.s||(a.t||0)-(b.t||0));
    m.querySelector('#rk').innerHTML=rows.length?`<table style="width:100%;border-collapse:collapse"><tr><th align="left">Hạng</th><th align="left">Học sinh</th><th align="right">Điểm</th><th align="right">Rời màn hình</th></tr>${rows.map((r,i)=>`<tr style="${r.uid===FBUID?'background:#fff3c4;font-weight:700':''}"><td>${i+1}</td><td>${esc(r.e||'')} ${esc(r.n||'')}<br><small>${thiTitle(r.s)}</small></td><td align="right">${r.s}/${THI_PT}</td><td align="right">${r.lv||0} lần</td></tr>`).join('')}</table>`:'Chưa có bài nộp.';
    thiHardStats().then(st=>{ const top=st.filter(x=>x.n>0&&x.sai>0).slice(0,5); if(!top.length) return; const el=document.createElement('div'); el.innerHTML='<h4 style="margin-top:12px">📊 Câu nhiều bạn sai nhất</h4>'+top.map(x=>`<div class="small" style="margin:4px 0">Câu ${x.i+1}: sai ${x.sai}/${x.n} lượt (${Math.round(x.rate*100)}%) · ${esc(THI_QS[x.i].q.slice(0,60))}…</div>`).join(''); m.querySelector('#rk').appendChild(el); }).catch(()=>{});
  }catch(e){ m.querySelector('#rk').textContent='Không tải được bảng xếp hạng. Kiểm tra mạng.'; }
}
function thiReview(){
  const d=thiDraft(); const b=thiBestAtt(d);
  if(!b){ toast('Bạn chưa làm bài'); return; }
  if(!b.a){ toast('Lượt này không lưu đáp án'); return; }
  const rows=THI_QS.map((x,i)=>{ const ch=b.a[i]; const opts=thiOpts(i); const ok=ch>=0&&opts[ch].ok;
    return `<div class="card" style="margin:8px 0"><b>Câu ${i+1}.</b> ${esc(x.q)}<div style="margin-top:6px">${ch>=0?(ok?'✅ Đúng':'❌ Chưa đúng')+' · Bạn chọn: '+esc(opts[ch].t):'⬜ Bạn chưa chọn'}</div><div style="margin-top:6px;color:#444">💡 ${esc(THI_EXP[i])}</div></div>`; }).join('');
  const m=modal(`<h3>📋 Đáp án lượt ${b.n} · ${b.s}/${THI_PT} điểm</h3>${rows}<div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn ghost" data-x>Đóng</button></div>`);
  m.querySelector('[data-x]').onclick=()=>m.remove();
}
let CD_CLOSED_DONE=false;
const _cdTickBase=cdTick;
cdTick=function(){
  _cdTickBase();
  const st=cdState(); const d=DB.thi&&DB.thi[thiKey()];
  if(st.ph==='result') thiAwardElo();
  if(st.ph==='result'&&!CD_CLOSED_DONE){ CD_CLOSED_DONE=true; if(d&&d.open&&d.a.some(x=>x>=0)) thiSubmitAttempt(null); else if(d) d.open=false; }
  if(d&&d.att&&d.att.some(x=>!x.sent)&&CD_I%20===0) thiSendAll();
};

// ===================== CÂU KHÓ CỦA LỚP =====================
// Tỉ lệ sai của từng câu, tính từ mọi lượt nộp hôm nay trên máy chủ.
async function thiHardStats(){
  await fbInit(); const snap=await FB.ref('thi/'+thiKey()).once('value');
  const tot=THI_QS.map(()=>0), wr=THI_QS.map(()=>0);
  snap.forEach(u=>{ u.forEach(att=>{ const v=att.val(); if(!v||!Array.isArray(v.a)) return;
    THI_QS.forEach((_,i)=>{ const ch=v.a[i]; tot[i]++; if(!(ch>=0&&thiOpts(i)[ch]&&thiOpts(i)[ch].ok)) wr[i]++; }); }); });
  return THI_QS.map((x,i)=>({i,n:tot[i],sai:wr[i],rate:tot[i]?wr[i]/tot[i]:0})).sort((a,b)=>b.rate-a.rate||b.sai-a.sai);
}
// Đổi câu trong đề thi sang dạng câu luyện tập
function thiToPractice(i){ const opts=thiOpts(i); return {id:'thi'+i, ch:'c5', lv:2, q:THI_QS[i].q, opts:opts.map(o=>o.t), ans:opts.findIndex(o=>o.ok), ex:THI_EXP[i], src:'thi'}; }
async function thiHardDeck(n){
  const st=await thiHardStats();
  const hard=st.filter(x=>x.n>0&&x.sai>0).slice(0,n);
  return hard.map(x=>thiToPractice(x.i)).sort(()=>Math.random()-0.5);
}

// ===================== ĐẤU VỚI BOT (13 CÂU ĐỀ THI) =====================
function thiBotDuel(){
  const p=curP(); if(!p){ toast('Hãy tạo hồ sơ trước khi đấu'); return; }
  const m=modal(`<h3>🤖 Đấu với bot · 13 câu đề thi</h3><div id="tbd"></div>`);
  m.addEventListener('click',e=>{ if(e.target.closest('#back')) m.remove(); });
  const ok=startLocalMatch(m.querySelector('#tbd'),{A1:'p:'+p.id,B1:'b:4'},{target:7,filter:{thi:true},items:false,endButtons:'<button class="btn pri" id="back">Đóng</button>',onQuit:()=>m.remove()});
  if(!ok) m.remove();
}

// ===================== BÁO CÁO CHO GIÁO VIÊN =====================
// Chỉ hiện nút xuất trên máy quản lý (mở link có ?quanly=1). Mỗi học sinh một dòng, theo lượt điểm tốt nhất.
const CD_ADMIN=/[?&]quanly=1/.test(location.search);
function thiReportRows(vals){
  const out=[];
  for(const uid in vals){
    const atts=Object.values(vals[uid]).filter(v=>v&&typeof v.s==='number');
    if(!atts.length) continue;
    atts.sort((a,b)=>b.s-a.s||(a.t||0)-(b.t||0));
    const b=atts[0], a=b.a||[], wrong=[], blank=[];
    THI_QS.forEach((_,i)=>{ const v=a[i]; if(v===undefined||v===null||v<0) blank.push(i+1); else if(!(thiOpts(i)[v]&&thiOpts(i)[v].ok)) wrong.push(i+1); });
    out.push({name:((b.e||'')+' '+(b.n||'')).trim(), best:b.s, c:b.c, tries:atts.length, scores:atts.map(x=>x.s).join(' / '), wrong, blank, lv:b.lv||0});
  }
  out.sort((x,y)=>y.best-x.best||x.name.localeCompare(y.name,'vi'));
  return out;
}
function thiReportCSV(rows){
  const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
  const list=arr=>arr.length?arr.map(n=>'Câu '+n).join(', '):'—';
  const head=['Hạng','Học sinh','Điểm tốt nhất (thang 5)','Số lượt','Điểm các lượt','Số câu đúng','Câu sai','Câu bỏ trống','Rời màn hình'];
  const body=rows.map((r,i)=>[i+1,r.name,r.best,r.tries,r.scores,r.c,list(r.wrong),list(r.blank),r.lv+' lần'].map(q).join(','));
  return '\ufeff'+[head.map(q).join(','),...body].join('\r\n')+'\r\n';
}
async function thiExport(){
  try{
    await fbInit(); const k=thiKey(); const snap=await FB.ref('thi/'+k).once('value'); const vals={};
    snap.forEach(u=>{ vals[u.key]={}; u.forEach(a=>{ vals[u.key][a.key]=a.val(); }); });
    const rows=thiReportRows(vals);
    if(!rows.length){ toast('Chưa có bài nộp nào'); return; }
    const blob=new Blob([thiReportCSV(rows)],{type:'text/csv;charset=utf-8'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='bao-cao-thi-KHTN7-'+k+'.csv';
    document.body.appendChild(a); a.click(); a.remove(); toast('Đã xuất '+rows.length+' học sinh');
  }catch(e){ toast('Không xuất được báo cáo: '+(e.message||e)); }
}
