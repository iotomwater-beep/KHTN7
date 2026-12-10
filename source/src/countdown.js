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
  if(st.ph==='open') return `<div class="cd-t cd-go">🚀 ĐANG MỞ! Còn <b class="cd-n">${cdFmt(st.left)}</b> để nộp bài</div><div class="cd-s">Vào Đấu trường ngay! <a href="#arena" class="cd-btn">⚔️ Vào thi</a></div>`;
  if(st.ph==='closed') return `<div class="cd-t">⏹ Đã hết giờ nộp bài · Công bố kết quả sau <b class="cd-n">${cdFmt(st.left)}</b></div><div class="cd-s">Đang chấm bài, chờ chút nhé! ${hype}</div>`;
  return `<div class="cd-t">🏁 Đã công bố kết quả (${hhmm(CD.result)})</div><div class="cd-s">Xem điểm và hạng của mình trong Đấu trường.</div>`;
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
  v.prepend(CD_EL);
  cdTick();
}
setInterval(()=>{ CD_I++; cdTick(); },1000);
