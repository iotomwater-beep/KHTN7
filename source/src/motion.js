// ===================== 🎬 HỌC TRỰC QUAN: PHÒNG THÍ NGHIỆM CHUYỂN ĐỘNG =====================
// Hoạt hình xe chạy + đồ thị quãng đường – thời gian vẽ trực tiếp. Các bé kéo thanh trượt đổi số liệu để tự khám phá công thức.
const YT=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const LAB={
 v:{ic:'🚗',name:'Tốc độ là gì? v = s / t',
  ps:[['v','Tốc độ v (km/h)',10,90,10,40],['T','Thời gian chạy (h)',1,4,0.5,3]],
  make:p=>({L:p.v*p.T,T:p.T,u:'km',tu:'h',bodies:[{emo:'🚗',lane:0,name:'Ô tô',x:t=>p.v*t}],
   info:t=>`Sau <b>${NF(t,2)} h</b> ô tô đi được <b>s = v · t = ${p.v} · ${NF(t,2)} = ${NF(p.v*t,1)} km</b>.`}),
  idea:'Tốc độ cho biết mỗi giờ vật đi được bao nhiêu ki-lô-mét. Tốc độ càng lớn thì đồ thị quãng đường – thời gian càng dốc.',
  f:'v = s / t → s = v · t → t = s / v. Đổi: 1 m/s = 3,6 km/h.',
  try:['Kéo tốc độ lên 80 km/h: đường đồ thị dốc hơn hay thoải hơn?','Sau 2 h với v = 40 km/h thì đi được bao xa? Dừng hoạt hình ở 2 h để kiểm tra.'],
  yt:'KHTN 7 tốc độ chuyển động bài giảng'},
 tb:{ic:'⚖️',name:'Nửa quãng đường hay nửa thời gian?',
  ps:[['v1','Tốc độ chặng đầu v₁ (km/h)',10,80,10,20],['v2','Tốc độ chặng sau v₂ (km/h)',10,80,10,60],['L','Quãng đường AB (km)',60,240,30,120]],
  make:p=>{ const T1=p.L/2/p.v1+p.L/2/p.v2, T2=2*p.L/(p.v1+p.v2), ta=p.L/2/p.v1;
   const x1=t=>t<=ta?p.v1*t:Math.min(p.L,p.L/2+p.v2*(t-ta)), x2=t=>t<=T2/2?p.v1*t:Math.min(p.L,p.v1*T2/2+p.v2*(t-T2/2));
   return {L:p.L,T:Math.max(T1,T2),u:'km',tu:'h',marks:[{x:p.L/2,lb:'giữa đường'}],bodies:[{emo:'🚙',lane:0,name:'Xe đỏ: nửa QUÃNG ĐƯỜNG',x:x1,end:T1},{emo:'🚕',lane:1,name:'Xe vàng: nửa THỜI GIAN',x:x2,end:T2}],
    info:t=>`🚙 Nửa quãng đường: v_tb = 2v₁v₂/(v₁+v₂) = <b>${NF(2*p.v1*p.v2/(p.v1+p.v2),2)} km/h</b>, về đích sau ${NF(T1,2)} h.<br>🚕 Nửa thời gian: v_tb = (v₁+v₂)/2 = <b>${NF((p.v1+p.v2)/2,2)} km/h</b>, về đích sau ${NF(T2,2)} h.${p.v1!==p.v2?'<br>👉 Xe chia <b>nửa thời gian</b> luôn về trước, vì nó chạy nhanh lâu hơn.':''}`}; },
  idea:'Chia NỬA QUÃNG ĐƯỜNG: xe chạy chậm mất nhiều thời gian hơn nên tốc độ trung bình nghiêng về tốc độ nhỏ. Chia NỬA THỜI GIAN: mới được lấy trung bình cộng hai tốc độ.',
  f:'Nửa quãng đường: v_tb = 2v₁v₂ / (v₁ + v₂) · Nửa thời gian: v_tb = (v₁ + v₂) / 2 · Tổng quát: v_tb = tổng quãng đường / tổng thời gian.',
  try:['Đặt v₁ = v₂: hai xe có về cùng lúc không?','Đặt v₁ = 20, v₂ = 60: xe nào về trước, hơn bao nhiêu giờ?'],
  yt:'KHTN 7 tốc độ trung bình nửa quãng đường nửa thời gian'},
 nguoc:{ic:'🤝',name:'Hai xe ngược chiều gặp nhau',
  ps:[['d','Khoảng cách AB (km)',60,240,20,120],['v1','Tốc độ xe từ A (km/h)',10,80,5,60],['v2','Tốc độ xe từ B (km/h)',10,80,5,40]],
  make:p=>{ const tg=p.d/(p.v1+p.v2); return {L:p.d,T:tg*1.25,u:'km',tu:'h',marks:[{x:0,lb:'A'},{x:p.d,lb:'B'},{x:p.v1*tg,lb:'gặp',hot:1}],
   bodies:[{emo:'🚗',lane:0,name:'Xe từ A',x:t=>Math.min(p.d,p.v1*t)},{emo:'🚙',lane:0,flip:1,name:'Xe từ B',x:t=>Math.max(0,p.d-p.v2*t)}],
   info:t=>`Mỗi giờ hai xe lại gần nhau <b>${p.v1} + ${p.v2} = ${p.v1+p.v2} km</b>. Gặp nhau sau <b>t = ${p.d} : ${p.v1+p.v2} = ${NF(tg,2)} h</b>, cách A <b>${NF(p.v1*tg,1)} km</b>.${t<tg?` Lúc này còn cách nhau ${NF(Math.max(0,p.d-(p.v1+p.v2)*t),1)} km.`:' ✅ Đã gặp nhau!'}`}; },
  idea:'Đi ngược chiều: khoảng cách giữa hai xe giảm đi bằng TỔNG hai tốc độ sau mỗi giờ.',
  f:'t_gặp = AB / (v₁ + v₂) · chỗ gặp cách A: s₁ = v₁ · t',
  try:['Tăng tốc độ xe từ B: chỗ gặp dịch về phía A hay B?','Khi hai xe chạy bằng nhau, chỗ gặp nằm ở đâu?'],
  yt:'KHTN 7 bài toán hai xe chuyển động ngược chiều gặp nhau'},
 cung:{ic:'🏁',name:'Cùng chiều: xe sau đuổi xe trước',
  ps:[['d','Xe B ở trước xe A (km)',10,80,5,30],['v1','Tốc độ xe A – phía sau (km/h)',20,90,5,60],['v2','Tốc độ xe B – phía trước (km/h)',10,80,5,20]],
  make:p=>{ const ok=p.v1>p.v2, tg=ok?p.d/(p.v1-p.v2):2; const T=ok?tg*1.25:2; const L=Math.max(p.d+p.v2*T,p.v1*T);
   return {L,T,u:'km',tu:'h',marks:[{x:0,lb:'A'},{x:p.d,lb:'B'}].concat(ok?[{x:p.v1*tg,lb:'đuổi kịp',hot:1}]:[]),
   bodies:[{emo:'🚗',lane:0,name:'Xe A',x:t=>p.v1*t},{emo:'🚚',lane:1,name:'Xe B',x:t=>p.d+p.v2*t}],
   info:t=>ok?`Mỗi giờ xe A rút ngắn <b>${p.v1} − ${p.v2} = ${p.v1-p.v2} km</b>. Đuổi kịp sau <b>t = ${p.d} : ${p.v1-p.v2} = ${NF(tg,2)} h</b> (${NF(tg*60,0)} phút), cách A <b>${NF(p.v1*tg,1)} km</b>.${t<tg?` Còn cách ${NF(p.d-(p.v1-p.v2)*t,1)} km.`:' ✅ Đuổi kịp rồi!'}`:'⚠️ Xe phía sau chạy không nhanh hơn xe phía trước thì <b>không bao giờ đuổi kịp</b>. Tăng tốc độ xe A lên nhé!'}; },
  idea:'Cùng chiều: khoảng cách giảm đi bằng HIỆU hai tốc độ sau mỗi giờ. Xe sau phải nhanh hơn mới đuổi kịp.',
  f:'t_đuổi kịp = khoảng cách ban đầu / (v₁ − v₂) với v₁ > v₂',
  try:['Cho hai xe bằng tốc độ: chuyện gì xảy ra?','Tăng v₁ lên gấp đôi: thời gian đuổi kịp có giảm một nửa không? Vì sao?'],
  yt:'KHTN 7 bài toán chuyển động cùng chiều đuổi kịp'},
 lech:{ic:'⏰',name:'Xuất phát lệch giờ (xe máy – ô tô)',
  ps:[['v1','Tốc độ xe máy (km/h)',20,50,5,35],['v2','Tốc độ ô tô (km/h)',40,90,5,60],['dt','Ô tô xuất phát sau (h)',0.5,2,0.5,1]],
  make:p=>{ const ok=p.v2>p.v1, tc=ok?p.v2*p.dt/(p.v2-p.v1):p.dt+2, T=tc*1.2, L=p.v1*T*1.05+5, h=7+tc;
   return {L:Math.max(L,p.v2*(T-p.dt)),T,u:'km',tu:'h',t0lb:'7 giờ',marks:[{x:0,lb:'A'}].concat(ok?[{x:p.v1*tc,lb:'đuổi kịp',hot:1}]:[]),
   bodies:[{emo:'🛵',lane:0,name:'Xe máy (7 giờ)',x:t=>p.v1*t},{emo:'🚗',lane:1,name:`Ô tô (sau ${NF(p.dt)} h)`,x:t=>Math.max(0,p.v2*(t-p.dt))}],
   info:t=>ok?`Lúc ô tô xuất phát, xe máy đã đi trước <b>${NF(p.v1*p.dt,1)} km</b>. Gọi t₁ là thời gian xe máy đi: ${p.v1}t₁ = ${p.v2}(t₁ − ${NF(p.dt)}) → <b>t₁ = ${NF(tc,2)} h</b>. Gặp lúc <b>${Math.floor(h)} giờ ${Math.round((h-Math.floor(h))*60)} phút</b>, cách A <b>${NF(p.v1*tc,1)} km</b>.<br>Hiện tại (${NF(t,2)} h): hai xe cách nhau ${NF(Math.abs(p.v1*t-Math.max(0,p.v2*(t-p.dt))),1)} km.`:'⚠️ Ô tô phải nhanh hơn xe máy mới đuổi kịp.'}; },
  idea:'Lập phương trình: quãng đường hai xe đi được bằng nhau lúc gặp (s₁ = s₂), nhớ trừ đi khoảng thời gian xuất phát muộn.',
  f:'s₁ = v₁ · t₁ · s₂ = v₂ · (t₁ − Δt) · gặp nhau: s₁ = s₂',
  try:['Cho ô tô xuất phát muộn 2 h: đuổi kịp lúc mấy giờ?','Khoảng cách hai xe lớn nhất vào lúc nào? Nhìn đồ thị xem!'],
  yt:'KHTN 7 bài toán hai xe xuất phát không cùng lúc đuổi kịp'},
 tau:{ic:'🚆',name:'Tàu qua cầu, qua hầm',
  ps:[['Lt','Chiều dài tàu (m)',50,300,25,150],['Lc','Chiều dài cầu (m)',200,1000,50,500],['v','Tốc độ tàu (m/s)',5,30,1,15]],
  make:p=>{ const t1=(p.Lc+p.Lt)/p.v, L=p.Lc+p.Lt*2.2, T=(L)/p.v; const x0=p.Lt*0.1;
   return {L,T,u:'m',tu:'s',regions:[{x0:p.Lt*1.1,x1:p.Lt*1.1+p.Lc,lb:'🌉 cầu '+p.Lc+' m'}],
   bodies:[{emo:'🚆',lane:0,name:'Đầu tàu',x:t=>x0+p.v*t,len:p.Lt}],
   info:t=>{ const head=x0+p.v*t, tail=head-p.Lt, c0=p.Lt*1.1, c1=c0+p.Lc; const st=head<c0?'Tàu chưa lên cầu':tail<c0?'Đầu tàu đã lên cầu, toa cuối chưa lên':head<=c1?'Cả đoàn tàu đang ở trên cầu':tail<c1?'Đầu tàu đã rời cầu, toa cuối còn trên cầu':'✅ Toa cuối đã rời cầu';
    return `${st}.<br>Từ lúc đầu tàu lên cầu đến lúc toa cuối rời cầu, tàu đi <b>${p.Lc} + ${p.Lt} = ${p.Lc+p.Lt} m</b> → <b>t = ${p.Lc+p.Lt} : ${p.v} = ${NF(t1,2)} s</b>. Toàn bộ tàu nằm trên cầu: (${p.Lc} − ${p.Lt}) : ${p.v} = ${NF(Math.max(0,p.Lc-p.Lt)/p.v,2)} s.`; }}; },
  idea:'Tàu có chiều dài! Muốn cả đoàn tàu qua hết cầu, đầu tàu phải đi thêm đúng một chiều dài tàu sau khi rời cầu.',
  f:'Qua cầu: s = L_cầu + L_tàu · nằm trọn trên cầu (hầm): s = L_cầu − L_tàu · qua người đứng yên: s = L_tàu',
  try:['Theo dõi chữ trạng thái: lúc nào cả đoàn tàu nằm trên cầu?','Cho tàu dài hơn cầu: có lúc nào cả tàu nằm trọn trên cầu không?'],
  yt:'KHTN 7 bài toán đoàn tàu qua cầu qua hầm'},
 song:{ic:'🚤',name:'Xuôi dòng – ngược dòng',
  ps:[['vb','Tốc độ ca nô khi nước yên (km/h)',10,30,1,20],['u','Tốc độ dòng nước (km/h)',0,8,1,4],['D','Khoảng cách hai bến (km)',20,120,10,60]],
  make:p=>{ const vx=p.vb+p.u, vn=Math.max(0.5,p.vb-p.u), t1=p.D/vx, t2=p.D/vn, T=t1+t2;
   return {L:p.D,T,u:'km',tu:'h',water:p.u,marks:[{x:0,lb:'Bến A'},{x:p.D,lb:'Bến B'}],
   bodies:[{emo:'🚤',lane:0,name:'Ca nô',x:t=>t<=t1?vx*t:Math.max(0,p.D-vn*(t-t1)),flipAt:t1}],
   info:t=>`Xuôi dòng: <b>v = ${p.vb} + ${p.u} = ${vx} km/h</b> → ${NF(t1,2)} h. Ngược dòng: <b>v = ${p.vb} − ${p.u} = ${p.vb-p.u} km/h</b> → ${NF(t2,2)} h. Cả đi lẫn về: <b>${NF(T,2)} h</b>.${p.u?` (Nếu nước đứng yên chỉ mất ${NF(2*p.D/p.vb,2)} h.)`:''}<br>${t<=t1?'➡️ Đang xuôi dòng: nước đẩy ca nô đi nhanh hơn.':'⬅️ Đang ngược dòng: nước cản, ca nô đi chậm hơn.'}`}; },
  idea:'Dòng nước cộng thêm vào tốc độ khi xuôi dòng và trừ bớt khi ngược dòng. Phần chậm đi khi ngược dòng nhiều hơn phần nhanh lên khi xuôi, nên đi về luôn lâu hơn lúc nước yên.',
  f:'v_xuôi = v_ca nô + v_nước · v_ngược = v_ca nô − v_nước · v_nước = (v_xuôi − v_ngược) / 2',
  try:['Đặt tốc độ nước = 0: đi và về có mất bằng nhau không?','Tăng tốc độ nước lên 8: thời gian đi về tăng hay giảm?'],
  yt:'KHTN 7 bài toán ca nô xuôi dòng ngược dòng'}
};
let LABS={id:'tb',p:null,t:0,run:false,raf:0,last:0,spd:1};
function viewLearn(v){
  LABS.mode=LABS.mode||'buoi';
  const sw=`<div class="row" style="margin-bottom:12px"><span class="tog ${LABS.mode==='buoi'?'on':''}" data-lm="buoi">🗓️ Học theo buổi (phiếu bài tập)</span><span class="tog ${LABS.mode==='lab'?'on':''}" data-lm="lab">🎬 Hoạt hình trực quan</span></div>`;
  if(LABS.mode==='buoi'){ v.innerHTML=sw+'<div id="lbody"></div>'; $$('[data-lm]',v).forEach(t=>t.onclick=()=>{ labStop(); LABS.mode=t.dataset.lm; viewLearn(v); }); return viewBuoi($('#lbody',v)); }
  const L=LAB[LABS.id]; if(!LABS.p||LABS.pid!==LABS.id){ LABS.p={}; L.ps.forEach(([k,,,,,d])=>LABS.p[k]=d); LABS.pid=LABS.id; LABS.t=0; }
  v.innerHTML=sw+`<div class="card"><h2>🎬 Học trực quan – Tốc độ</h2><p class="small muted" style="margin:0">Xem xe chạy, kéo thanh trượt để đổi số liệu và quan sát đồ thị quãng đường – thời gian. Hiểu rồi thì sang 🧮 Bài tính để luyện, hoặc xuất phiếu bài tập ra giấy.</p>
   <div class="row" style="margin-top:10px">${Object.entries(LAB).map(([k,x])=>`<span class="tog ${k===LABS.id?'on':''}" data-lab="${k}">${x.ic} ${x.name}</span>`).join('')}</div></div>
  <div class="card"><h3 style="margin-top:0">${L.ic} ${L.name}</h3>
   <div class="ex" style="margin:0 0 10px">💡 ${esc(L.idea)}<br><b>📌 ${esc(L.f)}</b></div>
   <div class="grid g3">${L.ps.map(([k,lb,mn,mx,st])=>`<label class="small">${lb}: <b id="pv-${k}">${NF(LABS.p[k],2)}</b><input type="range" data-pk="${k}" min="${mn}" max="${mx}" step="${st}" value="${LABS.p[k]}" style="width:100%"></label>`).join('')}</div>
   <canvas id="labc" style="width:100%;height:200px;display:block;margin-top:8px;border-radius:12px;background:#f3f7f4"></canvas>
   <canvas id="labg" style="width:100%;height:220px;display:block;margin-top:8px;border-radius:12px;background:#fff;border:1px solid #e4ece6"></canvas>
   <div class="row" style="margin-top:8px"><button class="btn pri" id="lplay">▶ Chạy</button><button class="btn ghost" id="lreset">⟲ Về đầu</button>
    <input type="range" id="lt" min="0" max="1000" value="0" style="flex:1;min-width:120px" title="Kéo để tua thời gian">
    <label class="small">Tốc độ phát <select id="lspd"><option value="0.5">chậm</option><option value="1" selected>vừa</option><option value="2">nhanh</option></select></label>
    <button class="btn ghost" id="lsay" title="Đọc to ý chính">🔈 Nghe giảng</button></div>
   <div class="ex" id="linfo" style="margin-top:8px"></div>
   <div class="daycard" style="margin-top:8px"><b>🧪 Thử xem:</b><ul style="margin:4px 0 0;padding-left:20px">${L.try.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
   <div class="row" style="margin-top:10px"><a class="btn ghost" href="${YT(L.yt)}" target="_blank" rel="noopener">▶️ Tìm video bài giảng dạng này trên YouTube</a>
    <button class="btn" id="lpr">✍️ Luyện bài tính tốc độ</button><button class="btn" id="lws">📄 Xuất phiếu bài tập</button></div>
   <p class="small muted" style="margin:6px 0 0">Video YouTube do người khác đăng: phụ huynh nên xem cùng bé và chọn kênh của thầy cô, trường học uy tín.</p></div>`;
  $$('[data-lm]',v).forEach(t=>t.onclick=()=>{ labStop(); LABS.mode=t.dataset.lm; viewLearn(v); });
  $$('[data-lab]',v).forEach(b=>b.onclick=()=>{ labStop(); LABS.id=b.dataset.lab; viewLearn(v); });
  $$('[data-pk]',v).forEach(r=>r.oninput=()=>{ LABS.p[r.dataset.pk]=+r.value; $('#pv-'+r.dataset.pk).textContent=NF(+r.value,2); LABS.t=Math.min(LABS.t,labScene().T); labDraw(); });
  $('#lplay').onclick=()=>{ LABS.run?labStop():labRun(); };
  $('#lreset').onclick=()=>{ labStop(); LABS.t=0; labDraw(); };
  $('#lt').oninput=e=>{ labStop(); LABS.t=labScene().T*(+e.target.value)/1000; labDraw(); };
  $('#lspd').onchange=e=>LABS.spd=+e.target.value;
  $('#lsay').onclick=()=>{ try{ sayVi(L.name+'. '+L.idea); }catch(e){} };
  $('#lpr').onclick=()=>{ labStop(); Object.assign(CF,{trs:['ly'],grs:['7'],tops:Object.keys(CTOP).filter(k=>/^ly7-(v|vtb|gap|tau|dt|do|at|song|vong)$/.test(k))}); CS=null; go('calc'); };
  $('#lws').onclick=()=>worksheetDialog(Object.keys(CTOP).filter(k=>/^ly7-(v|vtb|gap|tau|song)$/.test(k)));
  cleanup=()=>labStop(); const ro=()=>labDraw(); window.addEventListener('resize',ro); const oc=cleanup; cleanup=()=>{ oc(); window.removeEventListener('resize',ro); };
  labDraw();
}
function labScene(){ return LAB[LABS.id].make(LABS.p); }
function labRun(){ const S=labScene(); if(LABS.t>=S.T) LABS.t=0; LABS.run=true; LABS.last=performance.now(); const b=$('#lplay'); if(b) b.textContent='⏸ Dừng';
  const step=now=>{ if(!LABS.run) return; const dt=(now-LABS.last)/1000; LABS.last=now; const S=labScene(); LABS.t=Math.min(S.T,LABS.t+dt*S.T/8*LABS.spd); labDraw(); if(LABS.t>=S.T){ labStop(); try{ beep(true); }catch(e){} return; } LABS.raf=requestAnimationFrame(step); };
  LABS.raf=requestAnimationFrame(step); }
function labStop(){ LABS.run=false; cancelAnimationFrame(LABS.raf); const b=$('#lplay'); if(b) b.textContent='▶ Chạy'; }
function labCv(id){ const c=document.getElementById(id); if(!c) return null; const r=c.getBoundingClientRect(), d=window.devicePixelRatio||1; c.width=Math.max(10,r.width*d); c.height=r.height*d; const g=c.getContext('2d'); g.scale(d,d); return {g,w:r.width,h:r.height}; }
function labDraw(){ const S=labScene(), t=LABS.t; const A=labCv('labc'); if(!A) return; const {g,w,h}=A;
  const pad=36, X=x=>pad+(w-2*pad)*x/S.L, lanes=Math.max(1,...S.bodies.map(b=>b.lane+1)), laneY=i=>h*0.42+i*48-(lanes-1)*24;
  g.clearRect(0,0,w,h); g.font='12px system-ui';
  if(S.water){ g.fillStyle='#cfe8ff'; g.fillRect(pad-10,laneY(0)-26,w-2*pad+20,52); g.fillStyle='#4a90d9'; const off=(t*40)%60;
    for(let x=pad+off;x<w-pad;x+=60){ g.fillText('→',x,laneY(0)+22); } g.fillText(`dòng nước ${S.water} km/h →`,pad,laneY(0)-30); }
  (S.regions||[]).forEach(r=>{ g.fillStyle='#d9c8a6'; g.fillRect(X(r.x0),laneY(0)+12,X(r.x1)-X(r.x0),10); g.fillStyle='#7a5c2e'; g.fillText(r.lb,X(r.x0),laneY(0)+38); });
  for(let i=0;i<lanes;i++){ g.strokeStyle='#9bb5a3'; g.setLineDash([6,6]); g.beginPath(); g.moveTo(pad,laneY(i)+12); g.lineTo(w-pad,laneY(i)+12); g.stroke(); g.setLineDash([]); }
  (S.marks||[]).forEach(m=>{ g.strokeStyle=m.hot?'#e0245e':'#567'; g.beginPath(); g.moveTo(X(m.x),18); g.lineTo(X(m.x),h-14); g.stroke(); g.fillStyle=m.hot?'#e0245e':'#345'; g.fillText(m.lb,X(m.x)-10,14); });
  g.fillStyle='#345'; g.fillText('0',pad-4,h-2); g.fillText(NF(S.L,0)+' '+S.u,w-pad-24,h-2);
  S.bodies.forEach(b=>{ const x=b.x(t), y=laneY(b.lane);
    if(b.len){ g.fillStyle='#2f6f4f'; g.fillRect(X(x-b.len),y-4,X(x)-X(x-b.len),14); g.fillStyle='#fff'; g.fillText(`tàu ${b.len} m`,X(x-b.len)+4,y+7); }
    g.save(); g.font='26px system-ui'; g.translate(X(x),y+4); const back=b.flip||(b.flipAt!==undefined&&t>b.flipAt); if(!back) g.scale(-1,1); g.textAlign='center'; g.fillText(b.emo,0,0); g.restore();
    g.fillStyle='#234'; g.font='11px system-ui'; g.fillText(`${b.name}: ${NF(x,1)} ${S.u}`,Math.min(Math.max(pad,X(x)-30),w-150),y-20); g.font='12px system-ui'; });
  g.fillStyle='#000'; g.font='bold 14px system-ui'; g.fillText(`t = ${NF(t,2)} ${S.tu}`,w-pad-80,16);
  // đồ thị s–t
  const B=labCv('labg'); if(B){ const {g:q,w:W,h:H}=B, l=46,r=14,tp=24,bt=30, TX=x=>l+(W-l-r)*x/S.T, SY=y=>H-bt-(H-tp-bt)*y/S.L;
    q.clearRect(0,0,W,H); q.strokeStyle='#999'; q.beginPath(); q.moveTo(l,tp); q.lineTo(l,H-bt); q.lineTo(W-r,H-bt); q.stroke(); q.fillStyle='#345'; q.font='11px system-ui';
    q.fillText(`s (${S.u})`,4,12); q.fillText(`t (${S.tu})`,W-r-30,H-6); for(let i=0;i<=4;i++){ q.fillText(NF(S.L*i/4,0),4,SY(S.L*i/4)+4); q.fillText(NF(S.T*i/4,2),TX(S.T*i/4)-8,H-bt+14); }
    const cols=['#e0245e','#1d9bf0','#17a34a']; S.bodies.forEach((b,i)=>{ q.strokeStyle=cols[i%3]; q.lineWidth=2.5; q.beginPath(); const N=160;
      for(let k=0;k<=N;k++){ const tt=t*k/N; const y=b.x(tt); k?q.lineTo(TX(tt),SY(y)):q.moveTo(TX(tt),SY(y)); } q.stroke();
      q.globalAlpha=.18; q.beginPath(); for(let k=0;k<=N;k++){ const tt=S.T*k/N; k?q.lineTo(TX(tt),SY(b.x(tt))):q.moveTo(TX(tt),SY(b.x(tt))); } q.stroke(); q.globalAlpha=1;
      q.fillStyle=cols[i%3]; q.fillText('● '+b.name,l+8,tp+12+i*14); });
    q.lineWidth=1; q.strokeStyle='#000'; q.setLineDash([4,4]); q.beginPath(); q.moveTo(TX(t),tp); q.lineTo(TX(t),H-bt); q.stroke(); q.setLineDash([]); }
  const inf=$('#linfo'); if(inf) inf.innerHTML=S.info(t); const sl=$('#lt'); if(sl&&LABS.run) sl.value=Math.round(t/S.T*1000);
}
