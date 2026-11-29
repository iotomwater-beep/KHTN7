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
  make:p=>{ const tg=p.d/(p.v1+p.v2); return {L:p.d,T:tg,u:'km',tu:'h',marks:[{x:0,lb:'A'},{x:p.d,lb:'B'},{x:p.v1*tg,lb:'gặp',hot:1}],
   bodies:[{emo:'🚗',lane:0,name:'Xe từ A',x:t=>Math.min(p.d,p.v1*t)},{emo:'🚙',lane:1,flip:1,name:'Xe từ B',x:t=>Math.max(0,p.d-p.v2*t)}],
   info:t=>`Mỗi giờ hai xe lại gần nhau <b>${p.v1} + ${p.v2} = ${p.v1+p.v2} km</b>. Gặp nhau sau <b>t = ${p.d} : ${p.v1+p.v2} = ${NF(tg,2)} h</b>, cách A <b>${NF(p.v1*tg,1)} km</b>.${t<tg?` Lúc này còn cách nhau ${NF(Math.max(0,p.d-(p.v1+p.v2)*t),1)} km.`:' ✅ Đã gặp nhau!'}`}; },
  idea:'Đi ngược chiều: khoảng cách giữa hai xe giảm đi bằng TỔNG hai tốc độ sau mỗi giờ.',
  f:'t_gặp = AB / (v₁ + v₂) · chỗ gặp cách A: s₁ = v₁ · t',
  try:['Tăng tốc độ xe từ B: chỗ gặp dịch về phía A hay B?','Khi hai xe chạy bằng nhau, chỗ gặp nằm ở đâu?'],
  yt:'KHTN 7 bài toán hai xe chuyển động ngược chiều gặp nhau'},
 cung:{ic:'🏁',name:'Cùng chiều: xe sau đuổi xe trước',
  ps:[['d','Xe B ở trước xe A (km)',10,80,5,30],['v1','Tốc độ xe A – phía sau (km/h)',20,90,5,60],['v2','Tốc độ xe B – phía trước (km/h)',10,80,5,20]],
  make:p=>{ const ok=p.v1>p.v2, tg=ok?p.d/(p.v1-p.v2):2; const T=ok?tg:2; const L=Math.max(p.d+p.v2*T,p.v1*T);
   return {L,T,u:'km',tu:'h',marks:[{x:0,lb:'A'},{x:p.d,lb:'B'}].concat(ok?[{x:p.v1*tg,lb:'đuổi kịp',hot:1}]:[]),
   bodies:[{emo:'🚗',lane:0,name:'Xe A',x:t=>p.v1*t},{emo:'🚚',lane:1,name:'Xe B',x:t=>p.d+p.v2*t}],
   info:t=>ok?`Mỗi giờ xe A rút ngắn <b>${p.v1} − ${p.v2} = ${p.v1-p.v2} km</b>. Đuổi kịp sau <b>t = ${p.d} : ${p.v1-p.v2} = ${NF(tg,2)} h</b> (${NF(tg*60,0)} phút), cách A <b>${NF(p.v1*tg,1)} km</b>.${t<tg?` Còn cách ${NF(p.d-(p.v1-p.v2)*t,1)} km.`:' ✅ Đuổi kịp rồi!'}`:'⚠️ Xe phía sau chạy không nhanh hơn xe phía trước thì <b>không bao giờ đuổi kịp</b>. Tăng tốc độ xe A lên nhé!'}; },
  idea:'Cùng chiều: khoảng cách giảm đi bằng HIỆU hai tốc độ sau mỗi giờ. Xe sau phải nhanh hơn mới đuổi kịp.',
  f:'t_đuổi kịp = khoảng cách ban đầu / (v₁ − v₂) với v₁ > v₂',
  try:['Cho hai xe bằng tốc độ: chuyện gì xảy ra?','Tăng v₁ lên gấp đôi: thời gian đuổi kịp có giảm một nửa không? Vì sao?'],
  yt:'KHTN 7 bài toán chuyển động cùng chiều đuổi kịp'},
 lech:{ic:'⏰',name:'Xuất phát lệch giờ (xe máy – ô tô)',
  ps:[['v1','Tốc độ xe máy (km/h)',20,50,5,35],['v2','Tốc độ ô tô (km/h)',40,90,5,60],['dt','Ô tô xuất phát sau (h)',0.5,2,0.5,1]],
  make:p=>{ const ok=p.v2>p.v1, tc=ok?p.v2*p.dt/(p.v2-p.v1):p.dt+2, T=tc, L=p.v1*T*1.05+5, h=7+tc;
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


// Bài không cho số liệu quãng đường / thời gian: dùng chữ s (cả quãng đường) hoặc T (cả thời gian)
const SFR=[[0,'0'],[0.25,'s/4'],[1/3,'s/3'],[0.5,'s/2'],[2/3,'2s/3'],[0.75,'3s/4'],[1,'s']];
function frac(x){ for(let q=1;q<=2000;q++){ const pp=Math.round(x*q); if(Math.abs(x-pp/q)<1e-9){ const g=(a,b)=>b?g(b,a%b):a, d=g(pp,q); return [pp/d,q/d]; } } return null; }
const fS=(x,sym)=>{ if(x<=1e-12) return '0'; const f=frac(x); if(!f) return NF(x,2)+'·'+sym; const [a,b]=f; return (a===1?'':a)+sym+(b===1?'':'/'+b); };
const symS=x=>fS(x,'s');
const symTs=t=>fS(t,'s');
const TFR=[[0,'0'],[0.25,'T/4'],[0.5,'T/2'],[0.75,'3T/4'],[1,'T']];
const symT=t=>fS(t,'T');
const fracS=k=>fS(1/k,'s'); // thời gian dạng s/k
// ---- Hoạt hình cho bài nâng cao 1.12, 1.13, 1.15
LAB.b112={ic:'🧩',name:'Bài 1.12: nửa quãng đầu + nửa sau chia nửa thời gian',
  ps:[['v1','Nửa quãng đầu v₁ (km/h)',20,80,5,60],['v2','Nửa sau – nửa thời gian đầu v₂',5,60,5,15],['v3','Nửa sau – nửa thời gian sau v₃',10,80,5,45]],
  make:p=>{ const L=1, h=0.5, vp=(p.v2+p.v3)/2, t1=h/p.v1, t2=h/vp, T=t1+t2, x1=p.v2*t2/2, vtb=1/T;
   const x=t=>t<=t1?p.v1*t:t<=t1+t2/2?h+p.v2*(t-t1):Math.min(L,h+x1+p.v3*(t-t1-t2/2));
   return {L,T,u:'',tu:'h',fx:symS,ft:symTs,marks:[{x:0,lb:'A'},{x:h,lb:'giữa đường (s/2)'},{x:L,lb:'B'}],
    bodies:[{emo:'🚗',lane:0,name:'Ô tô',x,segs:[{x0:0,x1:h,c:'#1d9bf0',lb:'s/2 · v₁ = '+p.v1},{x0:h,x1:h+x1,c:'#f97316',lb:'v₂ = '+p.v2},{x0:h+x1,x1:L,c:'#17a34a',lb:'v₃ = '+p.v3}]}],
    tl:[{t0:0,t1:t1,c:'#1d9bf0',lb:'t₁ = '+fracS(2*p.v1)},{t0:t1,t1:t1+t2/2,c:'#f97316',lb:'t₂/2'},{t0:t1+t2/2,t1:T,c:'#17a34a',lb:'t₂/2'}],
    cps:[{t:t1,txt:`Gọi cả đoạn đường là s (đề không cho, không cần biết!). Hết nửa quãng đầu: t₁ = (s/2) : ${p.v1} = ${fracS(2*p.v1)} (h).`},
     {t:t1+t2/2,txt:`Nửa sau đi hết thời gian t₂, chia đôi: ${p.v2} · t₂/2 + ${p.v3} · t₂/2 = s/2 → ${NF(vp,2)} · t₂ = s/2 → t₂ = ${fracS(2*vp)} (h). Khúc cam và xanh lá có thời gian bằng nhau nhưng khúc cam ngắn hơn (chỉ ${symS(x1)}) vì chạy chậm.`},
     {t:T,txt:`Về đích. Tổng thời gian: ${fracS(2*p.v1)} + ${fracS(2*vp)} = ${symTs(T)} (h). v_tb = s : (${symTs(T)}) = ${NF(vtb,2)} km/h – chữ s tự triệt tiêu!`}],
    info:t=>`<b>Không cần biết độ dài cả đoạn đường:</b> gọi là s, cuối cùng s sẽ triệt tiêu.<br><b>Bước 1</b>: t₁ = (s/2)/v₁ = ${fracS(2*p.v1)}; nửa sau chia đôi thời gian → v′ = (v₂ + v₃)/2 = ${NF(vp,2)} km/h → t₂ = (s/2)/v′ = ${fracS(2*vp)}.<br><b>Bước 2</b>: v_tb = s / (t₁ + t₂) = s / (${symTs(T)}) = <b>${NF(vtb,2)} km/h</b> = 2v₁v′/(v₁ + v′).`}; },
  idea:'Đề không cho độ dài cả đoạn đường – cứ gọi là s. Bài có hai kiểu chia: theo QUÃNG ĐƯỜNG (hai nửa đoạn đường), bên trong nửa sau lại chia theo THỜI GIAN. Tính thời gian từng phần theo s, cộng lại, rồi chia: s tự triệt tiêu.',
  f:'t₁ = s/(2v₁) · t₂ = s/(v₂ + v₃) · v_tb = s/(t₁ + t₂) = 2v₁(v₂ + v₃)/(2v₁ + v₂ + v₃)',
  try:['Đặt đúng số liệu sách: 60, 15, 45 → t₁ = s/120, t₂ = s/60, tổng = s/40 → v_tb = 40 km/h.','Nhìn thanh thời gian: khúc cam và xanh lá bằng nhau, nhưng trên đường khúc nào dài hơn?'],
  yt:'tốc độ trung bình nửa quãng đường nửa thời gian bài tập nâng cao lớp 7'};
LAB.b113={ic:'🧩',name:'Bài 1.13: 1/3 quãng đầu, phần còn lại chia 2/3 – 1/3 thời gian',
  ps:[['v1','1/3 quãng đầu v₁ (km/h)',10,80,5,30],['v2','2/3 thời gian còn lại v₂',10,80,5,45],['v3','Thời gian cuối v₃',5,80,5,15]],
  make:p=>{ const L=1, a=1/3, t1=a/p.v1, vp=(2*p.v2+p.v3)/3, T2=(2/3)/vp, T=t1+T2, xa=p.v2*T2*2/3, vtb=1/T;
   const x=t=>t<=t1?p.v1*t:t<=t1+2*T2/3?a+p.v2*(t-t1):Math.min(L,a+xa+p.v3*(t-t1-2*T2/3));
   return {L,T,u:'',tu:'h',fx:symS,ft:symTs,marks:[{x:0,lb:'A'},{x:a,lb:'s/3'},{x:L,lb:'B'}],
    bodies:[{emo:'🚴',lane:0,name:'Người đi',x,segs:[{x0:0,x1:a,c:'#1d9bf0',lb:'s/3 · v₁'},{x0:a,x1:a+xa,c:'#f97316',lb:'v₂'},{x0:a+xa,x1:L,c:'#17a34a',lb:'v₃'}]}],
    tl:[{t0:0,t1:t1,c:'#1d9bf0',lb:'t₁ = '+fracS(3*p.v1)},{t0:t1,t1:t1+2*T2/3,c:'#f97316',lb:'2/3 thời gian còn lại'},{t0:t1+2*T2/3,t1:T,c:'#17a34a',lb:'1/3'}],
    cps:[{t:t1,txt:`Gọi cả quãng đường là s. Xong 1/3 quãng đường: t₁ = (s/3) : ${p.v1} = ${fracS(3*p.v1)} (h).`},
     {t:t1+2*T2/3,txt:`Phần còn lại (2s/3) đi hết thời gian t₂: ${p.v2} · 2t₂/3 + ${p.v3} · t₂/3 = 2s/3 → v′ = (2v₂ + v₃)/3 = ${NF(vp,2)} km/h → t₂ = (2s/3) : ${NF(vp,2)} = ${symTs(T2)} (h).`},
     {t:T,txt:`Về đích. Tổng thời gian ${symTs(T)} → v_tb = s : (${symTs(T)}) = ${NF(vtb,2)} km/h.`}],
    info:t=>`Đề không cho s – gọi là s. <b>Bước 1</b>: v′ = (2 · ${p.v2} + ${p.v3})/3 = <b>${NF(vp,2)} km/h</b>. <b>Bước 2</b>: v_tb = s / (s/(3v₁) + 2s/(3v′)) = <b>${NF(vtb,2)} km/h</b>.<br><span class="small muted">Công thức chữ: v_tb = 3v₁(2v₂ + v₃)/(6v₁ + 2v₂ + v₃).</span>`}; },
  idea:'Giống bài 1.12: không biết độ dài quãng đường thì gọi là s. 1/3 quãng đường đầu chia theo QUÃNG ĐƯỜNG, phần còn lại chia 2/3 – 1/3 theo THỜI GIAN. Tính từ trong ra ngoài, s tự triệt tiêu.',
  f:'v′ = (2v₂ + v₃)/3 → v_tb = 3v₁v′/(v′ + 2v₁) = 3v₁(2v₂ + v₃)/(6v₁ + 2v₂ + v₃)',
  try:['Cho v₁ = v₂ = v₃: tốc độ trung bình có bằng chính tốc độ đó không?','So sánh khúc cam trên thanh thời gian và trên đường đi.'],
  yt:'bài tập tốc độ trung bình 1/3 quãng đường nâng cao'};
LAB.troi={ic:'🪵',name:'Bài 1.15: xuôi dòng, ngược dòng và thuyền trôi',
  ps:[['vb','Tốc độ thuyền khi nước yên (km/h)',6,30,1,10],['u','Tốc độ dòng nước (km/h)',1,6,1,2],['D','Quãng sông (km)',12,60,6,24]],
  make:p=>{ const vx=p.vb+p.u, vn=p.vb-p.u, t1=p.D/vx, t2=p.D/vn, tt=p.D/p.u, T=Math.min(tt,t2*1.8);
   return {L:p.D,T,u:'km',tu:'h',water:p.u,marks:[{x:0,lb:'A'},{x:p.D,lb:'B'}],
    bodies:[{emo:'🚤',lane:0,name:'Xuôi dòng',x:t=>Math.min(p.D,vx*t)},{emo:'⛵',lane:1,flip:1,name:'Ngược dòng (B→A)',x:t=>Math.max(0,p.D-vn*t)},{emo:'🪵',lane:2,name:'Bè trôi',x:t=>Math.min(p.D,p.u*t)}],
    cps:[{t:t1,txt:`🚤 Xuôi dòng tới B sau t₁ = ${p.D} : ${vx} = ${NF(t1,2)} h (v + u = ${vx}).`},{t:t2,txt:`⛵ Ngược dòng tới A sau t₂ = ${p.D} : ${vn} = ${NF(t2,2)} h (v − u = ${vn}).`}].concat([{t:Math.min(tt,T),txt:tt<=T?`🪵 Bè trôi tới B sau ${NF(tt,2)} h.`:`🪵 Bè trôi rất chậm – cần t = s/u = ${p.D} : ${p.u} = ${NF(tt,2)} h mới tới B.`}]),
    info:t=>`v + u = s/t₁ và v − u = s/t₂ → <b>u = (s/t₁ − s/t₂)/2</b>. Bè trôi đi với tốc độ nước nên t = s/u = <b>2t₁t₂/(t₂ − t₁) = 2 · ${NF(t1,2)} · ${NF(t2,2)} / (${NF(t2,2)} − ${NF(t1,2)}) = ${NF(tt,2)} h</b>.${tt>T?`<br><span class="small muted">(Bè trôi rất chậm – hoạt hình chỉ chiếu ${NF(T,1)} h đầu, bè còn trôi tiếp.)</span>`:''}`}; },
  idea:'Bè (thuyền tắt máy) không tự chạy, chỉ trôi theo nước nên tốc độ của bè đúng bằng tốc độ dòng nước. Muốn biết bè trôi bao lâu, phải tìm tốc độ nước từ hai lần đi xuôi và ngược.',
  f:'u = (v_xuôi − v_ngược)/2 = (s/t₁ − s/t₂)/2 → t_trôi = s/u = 2t₁t₂/(t₂ − t₁)',
  try:['Tăng tốc độ nước: bè trôi nhanh hơn, còn thuyền ngược dòng thì sao?','Đặt thuyền 10, nước 2, quãng 24 km: t₁ = 2 h, t₂ = 3 h → bè trôi 12 h, đúng công thức.'],
  yt:'bài toán thuyền trôi theo dòng nước xuôi dòng ngược dòng'};

// ---- Một xe: nửa quãng đường / nửa thời gian; ca nô gặp nhau trên sông; ca nô gặp bè
LAB.tbq={ic:'🛣️',name:'Một xe: nửa QUÃNG ĐƯỜNG đầu v₁, nửa sau v₂',
  ps:[['v1','Nửa quãng đầu v₁ (km/h)',10,80,5,30],['v2','Nửa quãng sau v₂ (km/h)',10,80,5,60]],
  make:p=>{ const L=1, h=0.5, t1=h/p.v1, t2=h/p.v2, T=t1+t2, vtb=1/T;
   return {L,T,u:'',tu:'h',fx:symS,ft:symTs,marks:[{x:0,lb:'A'},{x:h,lb:'giữa đường (s/2)'},{x:L,lb:'B'}],
    bodies:[{emo:'🚗',lane:0,name:'Ô tô',x:t=>t<=t1?p.v1*t:Math.min(L,h+p.v2*(t-t1)),segs:[{x0:0,x1:h,c:'#1d9bf0',lb:'s/2 · v₁ = '+p.v1},{x0:h,x1:L,c:'#f97316',lb:'s/2 · v₂ = '+p.v2}]}],
    tl:[{t0:0,t1:t1,c:'#1d9bf0',lb:'t₁ = '+fracS(2*p.v1)},{t0:t1,t1:T,c:'#f97316',lb:'t₂ = '+fracS(2*p.v2)}],
    cps:[{t:t1,txt:`Gọi cả quãng đường là s. Tới GIỮA ĐƯỜNG: t₁ = (s/2) : ${p.v1} = ${fracS(2*p.v1)} (h). Đổi sang v₂ = ${p.v2} km/h.`},
     {t:T,txt:`Tới B: t₂ = (s/2) : ${p.v2} = ${fracS(2*p.v2)} (h). Tổng ${symTs(T)} → v_tb = s : (${symTs(T)}) = ${NF(vtb,2)} km/h = 2v₁v₂/(v₁ + v₂). ${p.v1!==p.v2?`Không bằng (${p.v1} + ${p.v2})/2 = ${NF((p.v1+p.v2)/2,1)} vì hai chặng dài bằng nhau nhưng thời gian khác nhau (xem thanh thời gian).`:''}`}],
    info:t=>`Không cần biết quãng đường – gọi là s. Hai chặng <b>dài bằng nhau (s/2)</b>, nhưng trên thanh thời gian chặng chạy chậm dài hơn → <b>v_tb = 2v₁v₂/(v₁ + v₂) = ${NF(vtb,2)} km/h</b>.`}; },
  idea:'Chia theo QUÃNG ĐƯỜNG: hai chặng dài bằng nhau (s/2). Chặng chạy chậm mất nhiều thời gian hơn nên kéo tốc độ trung bình xuống. Không cần biết s – nó tự triệt tiêu.',
  f:'t₁ = s/(2v₁) · t₂ = s/(2v₂) · v_tb = s/(t₁ + t₂) = 2v₁v₂/(v₁ + v₂)',
  try:['Đặt v₁ = 30, v₂ = 60: t₁ = s/60, t₂ = s/120, tổng = s/40 → v_tb = 40 chứ không phải 45.','Nhìn thanh thời gian: chặng nào dài hơn?'],
  yt:'tốc độ trung bình nửa quãng đường đầu nửa quãng đường sau'};
LAB.tbt={ic:'⏳',name:'Một xe: nửa THỜI GIAN đầu v₁, nửa sau v₂',
  ps:[['v1','Nửa thời gian đầu v₁ (km/h)',10,80,5,30],['v2','Nửa thời gian sau v₂ (km/h)',10,80,5,60]],
  make:p=>{ const T=2, h=1, s1=p.v1*h, s2=p.v2*h, L=s1+s2, vtb=L/T;
   const fx=x=>x<=1e-9?'0':NF(x,1)+'t₁ km';
   return {L,T,u:'',tu:'h',fx,ft:t=>fS(t,'t₁'),marks:[{x:0,lb:'A'},{x:L/2,lb:'giữa đường'},{x:L,lb:'B'}],
    bodies:[{emo:'🚕',lane:0,name:'Ô tô',x:t=>t<=h?p.v1*t:Math.min(L,s1+p.v2*(t-h)),segs:[{x0:0,x1:s1,c:'#1d9bf0',lb:'s₁ = '+p.v1+'t₁'},{x0:s1,x1:L,c:'#f97316',lb:'s₂ = '+p.v2+'t₁'}]}],
    tl:[{t0:0,t1:h,c:'#1d9bf0',lb:'t₁'},{t0:h,t1:T,c:'#f97316',lb:'t₂ = t₁'}],
    cps:[{t:h,txt:`Hết NỬA THỜI GIAN đầu (t₁): đi được s₁ = ${p.v1}t₁. ${p.v1<p.v2?'Chưa tới giữa đường!':p.v1>p.v2?'Đã qua giữa đường! (vì chạy nhanh)':'Đúng giữa đường.'} Đổi sang v₂ = ${p.v2} km/h.`},
     {t:T,txt:`Về đích sau t₁ + t₂ = 2t₁. s₂ = ${p.v2}t₁. v_tb = (${p.v1}t₁ + ${p.v2}t₁) / 2t₁ = ${NF(vtb,2)} km/h – rút gọn t₁.`}],
    info:t=>`Không cần biết thời gian – gọi mỗi nửa là t₁ (t₂ = t₁). Hai chặng <b>thời gian bằng nhau</b>, quãng đường khác nhau → <b>v_tb = (v₁ + v₂)/2 = ${NF(vtb,2)} km/h</b>.`}; },
  idea:'Chia theo THỜI GIAN: hai chặng mất thời gian bằng nhau (t₁ = t₂) nên được lấy trung bình cộng hai tốc độ. Trên đường, chặng chạy nhanh sẽ dài hơn. Không cần biết t₁ – nó tự rút gọn.',
  f:'s₁ = v₁t₁ · s₂ = v₂t₂ = v₂t₁ · v_tb = (s₁ + s₂)/(t₁ + t₂) = (v₁ + v₂)t₁ / 2t₁ = (v₁ + v₂)/2',
  try:['Đặt đúng ví dụ sách: 40 và 60 km/h → (40t₁ + 60t₁)/2t₁ = 50 km/h.','Khi hết nửa thời gian, xe đã qua giữa đường chưa?'],
  yt:'tốc độ trung bình nửa thời gian đầu nửa thời gian sau'};
LAB.cano2={ic:'🚤',name:'Hai ca nô ngược chiều trên sông gặp nhau',
  ps:[['D','Khoảng cách hai bến A – B (km)',20,120,10,60],['va','Ca nô từ A (xuôi) – tốc độ khi nước yên',5,30,1,15],['vb','Ca nô từ B (ngược) – tốc độ khi nước yên',5,30,1,15],['u','Tốc độ nước (km/h)',0,6,1,3]],
  make:p=>{ const xa=p.va+p.u, xb=Math.max(0.5,p.vb-p.u), tg=p.D/(xa+xb);
   return {L:p.D,T:tg,u:'km',tu:'h',water:p.u,end:'🤝 GẶP NHAU',marks:[{x:0,lb:'Bến A'},{x:p.D,lb:'Bến B'},{x:xa*tg,lb:'gặp',hot:1}],
    bodies:[{emo:'🚤',lane:0,name:'Ca nô A (xuôi)',x:t=>xa*t,segs:[{x0:0,x1:xa*tg,c:'#1d9bf0',lb:'s₁'}]},{emo:'🛥️',lane:1,flip:1,name:'Ca nô B (ngược)',x:t=>p.D-xb*t,segs:[{x0:xa*tg,x1:p.D,c:'#f97316',lb:'s₂'}]}],
    cps:[{t:tg/2,txt:`Ca nô A xuôi dòng: ${p.va} + ${p.u} = ${xa} km/h. Ca nô B ngược dòng: ${p.vb} − ${p.u} = ${p.vb-p.u} km/h.`},
     {t:tg,txt:`Gặp nhau! t = ${p.D} : (${xa} + ${p.vb-p.u}) = ${NF(tg,2)} h, cách bến A ${NF(xa*tg,1)} km. Để ý: ${xa} + ${p.vb-p.u} = ${p.va} + ${p.vb} – nước đẩy ca nô này bao nhiêu thì cản ca nô kia bấy nhiêu, nên thời gian gặp không phụ thuộc dòng nước!`}],
    info:t=>`Tổng tốc độ lại gần nhau: (v_A + u) + (v_B − u) = v_A + v_B = <b>${p.va+p.vb} km/h</b> → <b>t_gặp = ${p.D} : ${p.va+p.vb} = ${NF(tg,2)} h</b>. Chỗ gặp thì phụ thuộc dòng nước: cách A <b>${NF(xa*tg,1)} km</b>.`}; },
  idea:'Hai ca nô chạy ngược chiều trên cùng dòng sông: một chiếc được nước đẩy, một chiếc bị nước cản đúng bằng nhau, nên thời gian gặp nhau giống như nước đứng yên. Chỉ có chỗ gặp bị lệch theo dòng nước.',
  f:'v_A xuôi = v_A + u · v_B ngược = v_B − u · t_gặp = AB / (v_A + v_B) · chỗ gặp cách A: (v_A + u) · t',
  try:['Kéo tốc độ nước từ 0 lên 6: thời gian gặp có đổi không? Chỗ gặp dịch về đâu?','Cho hai ca nô bằng tốc độ và nước = 0: gặp nhau ở đâu?'],
  yt:'bài toán hai ca nô chuyển động ngược chiều trên sông gặp nhau'};
LAB.canobe={ic:'🪵',name:'Ca nô đuổi kịp bè (tới B rồi quay lại gặp bè)',
  ps:[['D','Khoảng cách A – B (km)',12,60,6,24],['v','Tốc độ ca nô khi nước yên (km/h)',8,30,1,10],['u','Tốc độ nước (km/h)',1,5,1,2]],
  make:p=>{ const vx=p.v+p.u, vn=p.v-p.u, t1=p.D/vx, xb1=p.u*t1, tg=t1+(p.D-xb1)/(vn+p.u), xg=p.u*tg;
   return {L:p.D,T:tg,u:'km',tu:'h',water:p.u,end:'🤝 GẶP BÈ',marks:[{x:0,lb:'A'},{x:p.D,lb:'B'},{x:xg,lb:'gặp',hot:1}],
    bodies:[{emo:'🚤',lane:0,name:'Ca nô',x:t=>t<=t1?vx*t:p.D-vn*(t-t1),flipAt:t1},{emo:'🪵',lane:1,name:'Bè',x:t=>p.u*t,segs:[{x0:0,x1:xg,c:'#8b5cf6',lb:'bè trôi'}]}],
    tl:[{t0:0,t1:t1,c:'#1d9bf0',lb:'ca nô xuôi',row:0},{t0:t1,t1:tg,c:'#f97316',lb:'ca nô ngược',row:0}],
    cps:[{t:t1,txt:`Ca nô tới B sau ${p.D} : ${vx} = ${NF(t1,2)} h. Lúc này bè mới trôi được ${NF(xb1,1)} km, còn cách ca nô ${NF(p.D-xb1,1)} km.`},
     {t:tg,txt:`Gặp bè! Ca nô ngược (${vn} km/h) và bè xuôi (${p.u} km/h) đi ngược chiều nhau: ${NF(p.D-xb1,1)} : (${vn} + ${p.u}) = ${NF(tg-t1,2)} h. Gặp sau ${NF(tg,2)} h kể từ lúc xuất phát, cách A ${NF(xg,1)} km.`}],
    info:t=>`Giai đoạn 1: ca nô xuôi ${vx} km/h tới B. Giai đoạn 2: ca nô ngược ${vn} km/h và bè trôi ${p.u} km/h tiến lại gần nhau với tổng tốc độ <b>${vn} + ${p.u} = ${p.v} km/h</b>.`}; },
  idea:'Bài nhiều giai đoạn: chia thành từng khúc. Khi ca nô quay lại, ca nô và bè đi NGƯỢC CHIỀU nhau nên cộng tốc độ để tìm thời gian gặp.',
  f:'Giai đoạn 1: t₁ = AB/(v + u) · bè đi u·t₁ · Giai đoạn 2: t₂ = (AB − u·t₁)/((v − u) + u)',
  try:['Để ý: tổng tốc độ lúc quay lại luôn bằng tốc độ ca nô khi nước yên. Vì sao?','Tăng tốc độ nước: chỗ gặp dịch về phía nào?'],
  yt:'bài toán ca nô và bè trôi gặp nhau nâng cao'};
// ---- Mốc dừng giải thích + tô màu chặng cho các hoạt hình cũ
const LABX={
 v:(p,S)=>{ S.cps=[1,2,3].filter(h=>h<p.T).map(h=>({t:h,txt:`Sau ${h} h: s = ${p.v} · ${h} = ${p.v*h} km. Mỗi giờ thêm đúng ${p.v} km – đó chính là tốc độ.`})); },
 tb:(p,S)=>{ const ta=p.L/2/p.v1, T2=2*p.L/(p.v1+p.v2), T1=ta+p.L/2/p.v2;
   S.bodies[0].segs=[{x0:0,x1:p.L/2,c:'#1d9bf0',lb:'v₁'},{x0:p.L/2,x1:p.L,c:'#f97316',lb:'v₂'}];
   S.bodies[1].segs=[{x0:0,x1:p.v1*T2/2,c:'#1d9bf0',lb:'v₁'},{x0:p.v1*T2/2,x1:p.L,c:'#f97316',lb:'v₂'}];
   S.tl=[{t0:0,t1:ta,c:'#1d9bf0',lb:'xe đỏ: v₁',row:0},{t0:ta,t1:T1,c:'#f97316',lb:'v₂',row:0},{t0:0,t1:T2/2,c:'#1d9bf0',lb:'xe vàng: v₁',row:1},{t0:T2/2,t1:T2,c:'#f97316',lb:'v₂',row:1}];
   S.cps=[{t:Math.min(ta,T2/2),txt:ta<T2/2?'Xe đỏ đã đi hết NỬA QUÃNG ĐƯỜNG và đổi tốc độ. Xe vàng vẫn chạy v₁ vì chưa hết nửa thời gian.':'Xe vàng đã hết NỬA THỜI GIAN và đổi tốc độ. Xe đỏ vẫn chạy v₁ vì chưa tới giữa đường.'},
     {t:Math.max(ta,T2/2),txt:ta<T2/2?'Xe vàng hết nửa thời gian, giờ mới đổi tốc độ – để ý: lúc này nó đã qua giữa đường!':'Xe đỏ tới giữa đường mới đổi tốc độ.'},
     {t:Math.min(T1,T2),txt:`${T2<T1?'Xe vàng (nửa thời gian)':'Xe đỏ (nửa quãng đường)'} về đích trước. So sánh hai thanh thời gian bên dưới.`}].filter(c=>c.t>0); },
 nguoc:(p,S)=>{ const tg=p.d/(p.v1+p.v2); S.end='🤝 GẶP NHAU'; S.bodies[0].segs=[{x0:0,x1:p.v1*tg,c:'#1d9bf0',lb:'s₁'}]; S.bodies[1].segs=[{x0:p.v1*tg,x1:p.d,c:'#f97316',lb:'s₂'}];
   S.cps=[{t:tg/2,txt:`Sau ${NF(tg/2,2)} h hai xe đã đi tổng cộng ${NF((p.v1+p.v2)*tg/2,1)} km – đúng một nửa khoảng cách.`},{t:tg,txt:`Gặp nhau! s₁ + s₂ = ${p.d} km → (${p.v1} + ${p.v2})·t = ${p.d} → t = ${NF(tg,2)} h. Đoạn xanh là s₁ = ${NF(p.v1*tg,1)} km.`}]; },
 cung:(p,S)=>{ if(p.v1<=p.v2) return; const tg=p.d/(p.v1-p.v2); S.end='🏁 ĐUỔI KỊP'; S.bodies[0].segs=[{x0:0,x1:p.v1*tg,c:'#1d9bf0',lb:'s₁'}]; S.bodies[1].segs=[{x0:p.d,x1:p.v1*tg,c:'#f97316',lb:'s₂'}];
   S.cps=[{t:tg/2,txt:`Khoảng cách đã giảm từ ${p.d} còn ${NF(p.d-(p.v1-p.v2)*tg/2,1)} km (mỗi giờ giảm ${p.v1-p.v2} km).`},{t:tg,txt:`Đuổi kịp! s₁ − s₂ = ${p.d} km → (${p.v1} − ${p.v2})·t = ${p.d} → t = ${NF(tg,2)} h.`}]; },
 lech:(p,S)=>{ if(p.v2<=p.v1) return; const tc=p.v2*p.dt/(p.v2-p.v1); S.end='🏁 ĐUỔI KỊP';
   S.tl=[{t0:0,t1:tc,c:'#1d9bf0',lb:'xe máy đi t₁',row:0},{t0:p.dt,t1:tc,c:'#f97316',lb:'ô tô đi t₁ − Δt',row:1}];
   S.cps=[{t:p.dt,txt:`Ô tô bắt đầu chạy. Xe máy đã đi trước ${NF(p.v1*p.dt,1)} km. Thời gian ô tô đi = t₁ − ${NF(p.dt)}.`},{t:tc,txt:`Đuổi kịp! ${p.v1}·t₁ = ${p.v2}·(t₁ − ${NF(p.dt)}) → t₁ = ${NF(tc,2)} h, cách A ${NF(p.v1*tc,1)} km.`}]; },
 tau:(p,S)=>{ const x0=p.Lt*0.1, c0=p.Lt*1.1, c1=c0+p.Lc, at=h=>(h-x0)/p.v;
   S.cps=[{t:at(c0),txt:'Đầu tàu bắt đầu lên cầu – bấm giờ từ đây.'},{t:at(c0+p.Lt),txt:'Toa cuối vừa lên cầu: cả đoàn tàu nằm trên cầu.'},{t:at(c1),txt:'Đầu tàu rời cầu, nhưng toa cuối còn trên cầu – chưa qua hết!'},{t:at(c1+p.Lt),txt:`Toa cuối rời cầu: đầu tàu đã đi ${p.Lc} + ${p.Lt} = ${p.Lc+p.Lt} m.`}].filter(c=>c.t>0&&c.t<S.T).sort((a,b)=>a.t-b.t); },
 song:(p,S)=>{ const vx=p.vb+p.u, vn=Math.max(0.5,p.vb-p.u), t1=p.D/vx; S.tl=[{t0:0,t1:t1,c:'#1d9bf0',lb:'xuôi '+NF(t1,2)+' h'},{t0:t1,t1:S.T,c:'#f97316',lb:'ngược '+NF(p.D/vn,2)+' h'}];
   S.cps=[{t:t1,txt:`Tới bến B sau ${NF(t1,2)} h (xuôi: ${p.vb} + ${p.u} = ${vx} km/h). Quay về ngược dòng.`},{t:S.T,txt:`Về tới A. Ngược dòng chậm hơn (${p.vb} − ${p.u} = ${p.vb-p.u} km/h) nên lâu hơn: thanh cam dài hơn thanh xanh.`}]; }
};

// ---- Các bước giải ghi ngay trên hình (mỗi dòng ứng với một mốc dừng)
const LABEQ={
 v:(p,S)=>S.cps.map(c=>`Sau ${c.t} h: s = v · t = ${p.v} · ${c.t} = ${p.v*c.t} km`),
 tbq:p=>{ const vt=2*p.v1*p.v2/(p.v1+p.v2); return [
   [`Gọi s là cả quãng đường → s₁ = s₂ = s/2`,`Thời gian nửa đầu: t₁ = s₁/v₁ = s/(2·${p.v1}) = ${fracS(2*p.v1)}`],
   [`Thời gian nửa sau: t₂ = s₂/v₂ = s/(2·${p.v2}) = ${fracS(2*p.v2)}`,`v_tb = (s₁ + s₂)/(t₁ + t₂) = s / (${fracS(2*p.v1)} + ${fracS(2*p.v2)})`,`= 1 / (1/${2*p.v1} + 1/${2*p.v2}) = ${NF(vt,2)} km/h   ✂ rút gọn s ở tử và mẫu`]]; },
 tbt:p=>[[`Gọi t₁, t₂ là thời gian nửa đầu, nửa sau → t₁ = t₂`,`Quãng đường nửa thời gian đầu: s₁ = v₁·t₁ = ${p.v1}t₁`],
   [`Quãng đường nửa thời gian sau: s₂ = v₂·t₂ = ${p.v2}t₂ = ${p.v2}t₁ (vì t₂ = t₁)`,`v_tb = (s₁ + s₂)/(t₁ + t₂) = (${p.v1}t₁ + ${p.v2}t₁)/(t₁ + t₁)`,`= ${p.v1+p.v2}t₁ / 2t₁ = ${NF((p.v1+p.v2)/2,2)} km/h   ✂ rút gọn t₁`]],
 b112:p=>{ const vp=(p.v2+p.v3)/2; return [
   [`Gọi s là cả đoạn đường. Nửa đầu: t₁ = (s/2) : ${p.v1} = ${fracS(2*p.v1)}`],
   [`Nửa sau: gọi t₂ là thời gian đi nửa sau, mỗi nửa thời gian là t₂/2`,`s/2 = ${p.v2}·t₂/2 + ${p.v3}·t₂/2 = ${NF(vp,2)}t₂ → t₂ = ${fracS(2*vp)}`],
   [`v_tb = s/(t₁ + t₂) = s / (${fracS(2*p.v1)} + ${fracS(2*vp)})`,`= 1 / (1/${2*p.v1} + 1/${NF(2*vp,2)}) = ${NF(2*p.v1*vp/(p.v1+vp),2)} km/h   ✂ rút gọn s`]]; },
 b113:p=>{ const vp=(2*p.v2+p.v3)/3, t1=1/(3*p.v1), T2=(2/3)/vp; return [
   [`Gọi s là cả quãng đường. 1/3 quãng đầu: t₁ = (s/3) : ${p.v1} = ${symTs(t1)}`],
   [`Quãng còn lại 2s/3 đi hết t₂: ${p.v2}·(2t₂/3) + ${p.v3}·(t₂/3) = 2s/3`,`→ ${NF(vp,2)}·t₂ = 2s/3 → t₂ = ${symTs(T2)}`],
   [`v_tb = s/(t₁ + t₂) = s / (${symTs(t1)} + ${symTs(T2)}) = s / (${symTs(t1+T2)})`,`= ${NF(1/(t1+T2),2)} km/h   ✂ rút gọn s`]]; },
 tb:(p,S)=>S.cps.map((c,i)=>i===0?`Nửa quãng đường: v_tb = 2v₁v₂/(v₁+v₂) = ${NF(2*p.v1*p.v2/(p.v1+p.v2),2)} km/h`:i===1?`Nửa thời gian: v_tb = (v₁+v₂)/2 = ${NF((p.v1+p.v2)/2,2)} km/h`:`→ Xe chia nửa thời gian về trước (v_tb lớn hơn)`),
 nguoc:p=>{ const tg=p.d/(p.v1+p.v2); return [`Mỗi giờ lại gần nhau: v₁ + v₂ = ${p.v1} + ${p.v2} = ${p.v1+p.v2} km`,`t = AB : (v₁ + v₂) = ${p.d} : ${p.v1+p.v2} = ${NF(tg,2)} h; s₁ = ${p.v1} · ${NF(tg,2)} = ${NF(p.v1*tg,1)} km`]; },
 cung:p=>{ if(p.v1<=p.v2) return []; const tg=p.d/(p.v1-p.v2); return [`Mỗi giờ rút ngắn: v₁ − v₂ = ${p.v1} − ${p.v2} = ${p.v1-p.v2} km`,`t = ${p.d} : ${p.v1-p.v2} = ${NF(tg,2)} h; cách A: ${p.v1} · ${NF(tg,2)} = ${NF(p.v1*tg,1)} km`]; },
 lech:p=>{ if(p.v2<=p.v1) return []; const tc=p.v2*p.dt/(p.v2-p.v1); return [`Ô tô xuất phát: xe máy đã đi ${p.v1} · ${NF(p.dt)} = ${NF(p.v1*p.dt,1)} km`,`${p.v1}·t₁ = ${p.v2}·(t₁ − ${NF(p.dt)}) → t₁ = ${NF(tc,2)} h; cách A ${NF(p.v1*tc,1)} km`]; },
 tau:(p,S)=>S.cps.map((c,i)=>['Bắt đầu tính giờ: đầu tàu lên cầu',`Cả tàu trên cầu sau ${p.Lt} : ${p.v} = ${NF(p.Lt/p.v,2)} s`,`Đầu tàu rời cầu sau ${p.Lc} : ${p.v} = ${NF(p.Lc/p.v,2)} s`,`Qua hết cầu: t = (${p.Lc} + ${p.Lt}) : ${p.v} = ${NF((p.Lc+p.Lt)/p.v,2)} s`][i]),
 song:p=>{ const vx=p.vb+p.u, vn=p.vb-p.u; return [`Xuôi: v = ${p.vb} + ${p.u} = ${vx} km/h → t₁ = ${p.D} : ${vx} = ${NF(p.D/vx,2)} h`,`Ngược: v = ${p.vb} − ${p.u} = ${vn} km/h → t₂ = ${p.D} : ${vn} = ${NF(p.D/Math.max(.5,vn),2)} h`]; },
 cano2:p=>{ const xa=p.va+p.u, xb=p.vb-p.u, tg=p.D/(xa+xb); return [`Ca nô A xuôi: ${p.va} + ${p.u} = ${xa}; ca nô B ngược: ${p.vb} − ${p.u} = ${xb} (km/h)`,`t = ${p.D} : (${xa} + ${xb}) = ${NF(tg,2)} h; cách A: ${xa} · ${NF(tg,2)} = ${NF(xa*tg,1)} km`]; },
 canobe:p=>{ const vx=p.v+p.u, vn=p.v-p.u, t1=p.D/vx, xb=p.u*t1, t2=(p.D-xb)/(vn+p.u); return [`GĐ1: t₁ = ${p.D} : (${p.v} + ${p.u}) = ${NF(t1,2)} h; bè trôi ${p.u} · ${NF(t1,2)} = ${NF(xb,1)} km`,`GĐ2: t₂ = (${p.D} − ${NF(xb,1)}) : (${vn} + ${p.u}) = ${NF(t2,2)} h → gặp sau ${NF(t1+t2,2)} h, cách A ${NF(p.u*(t1+t2),1)} km`]; },
 troi:(p,S)=>{ const vx=p.vb+p.u, vn=p.vb-p.u; return [`v + u = s/t₁ → t₁ = ${p.D} : ${vx} = ${NF(p.D/vx,2)} h`,`v − u = s/t₂ → t₂ = ${p.D} : ${vn} = ${NF(p.D/vn,2)} h`,`Bè: t = s/u = 2t₁t₂/(t₂ − t₁) = ${NF(p.D/p.u,2)} h`].slice(0,S.cps.length); }
};
(()=>{ const o=['v','tbq','tbt','tb','b112','b113','nguoc','cung','lech','tau','song','cano2','canobe','troi'], n={}; o.forEach(k=>{ if(LAB[k]) n[k]=LAB[k]; }); Object.keys(LAB).forEach(k=>{ if(!n[k]) n[k]=LAB[k]; }); Object.keys(LAB).forEach(k=>delete LAB[k]); Object.assign(LAB,n); })();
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
   <div class="row" style="margin-top:6px"><label class="small"><input type="checkbox" id="lstep" ${LABS.steps!==false?'checked':''}> ⏸ Dừng ở từng bước để giải thích</label><label class="small"><input type="checkbox" id="lnarr" ${LABS.narr?'checked':''}> 🔈 Đọc to lời giải thích</label></div>
   <div id="lcap" class="ex" style="display:none;background:#fff3c4;font-size:16px;margin:6px 0 0"></div>
   <canvas id="labc" style="width:100%;height:230px;display:block;margin-top:8px;border-radius:12px;background:#f3f7f4"></canvas>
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
  $$('[data-lab]',v).forEach(b=>b.onclick=()=>{ LABS.cap=''; labStop(); LABS.id=b.dataset.lab; viewLearn(v); });
  $$('[data-pk]',v).forEach(r=>r.oninput=()=>{ LABS.p[r.dataset.pk]=+r.value; $('#pv-'+r.dataset.pk).textContent=NF(+r.value,2); LABS.t=Math.min(LABS.t,labScene().T); labDraw(); });
  $('#lplay').onclick=()=>{ LABS.run?labStop():labRun(); };
  $('#lstep').onchange=e=>LABS.steps=e.target.checked; $('#lnarr').onchange=e=>LABS.narr=e.target.checked;
  $('#lreset').onclick=()=>{ LABS.cap=''; labStop(); LABS.t=0; labDraw(); };
  $('#lt').oninput=e=>{ labStop(); LABS.t=labScene().T*(+e.target.value)/1000; labDraw(); };
  $('#lspd').onchange=e=>LABS.spd=+e.target.value;
  $('#lsay').onclick=()=>{ try{ sayVi(L.name+'. '+L.idea); }catch(e){} };
  $('#lpr').onclick=()=>{ labStop(); Object.assign(CF,{trs:['ly'],grs:['7'],tops:Object.keys(CTOP).filter(k=>/^ly7-(v|vtb|gap|tau|dt|do|at|song|vong)$/.test(k))}); CS=null; go('calc'); };
  $('#lws').onclick=()=>worksheetDialog(Object.keys(CTOP).filter(k=>/^ly7-(v|vtb|gap|tau|song)$/.test(k)));
  cleanup=()=>labStop(); const ro=()=>labDraw(); window.addEventListener('resize',ro); const oc=cleanup; cleanup=()=>{ oc(); window.removeEventListener('resize',ro); };
  labDraw();
}
function labScene(){ const S=LAB[LABS.id].make(LABS.p); if(LABX[LABS.id]) LABX[LABS.id](LABS.p,S); const E=LABEQ[LABS.id]; if(E&&S.cps){ const arr=E(LABS.p,S)||[]; S.cps.forEach((c,i)=>{ if(arr[i]) c.eq=arr[i]; }); } return S; }
function labRun(){ const S=labScene(); if(LABS.t>=S.T) LABS.t=0; LABS.run=true; LABS.last=performance.now(); const b=$('#lplay'); if(b) b.textContent='⏸ Dừng';
  LABS.cap=''; { const c=$('#lcap'); if(c) c.style.display='none'; }
  const step=now=>{ if(!LABS.run) return; const dt=(now-LABS.last)/1000; LABS.last=now; const S=labScene(); const t0=LABS.t; let t=Math.min(S.T,t0+dt*S.T/8*LABS.spd);
    const cp=LABS.steps!==false&&(S.cps||[]).find(c=>c.t>t0+1e-9&&c.t<=t+1e-9);
    if(cp){ LABS.t=cp.t; LABS.cap=cp.txt; labDraw(); labStop(true); try{ if(LABS.narr) sayVi(cp.txt.replace(/<[^>]+>/g,'')); }catch(e){} return; }
    LABS.t=t; labDraw(); if(LABS.t>=S.T){ labStop(); try{ beep(true); }catch(e){} return; } LABS.raf=requestAnimationFrame(step); };
  LABS.raf=requestAnimationFrame(step); }
function labStop(atCp){ LABS.run=false; cancelAnimationFrame(LABS.raf); const b=$('#lplay'); if(b){ let end=false; try{ end=LABS.t>=labScene().T-1e-9; }catch(e){} b.textContent=end?'⟲ Chạy lại':atCp?'▶ Tiếp':'▶ Chạy'; } const c=$('#lcap'); if(c){ c.innerHTML=LABS.cap?'⏸ '+LABS.cap:''; c.style.display=LABS.cap?'':'none'; } }
function labCv(id){ const c=document.getElementById(id); if(!c) return null; const r=c.getBoundingClientRect(), d=window.devicePixelRatio||1; c.width=Math.max(10,r.width*d); c.height=r.height*d; const g=c.getContext('2d'); g.scale(d,d); return {g,w:r.width,h:r.height}; }
function labDraw(){ const S=labScene(), t=LABS.t; { const ne=(S.cps||[]).filter(c=>c.eq).reduce((n,c)=>n+(Array.isArray(c.eq)?c.eq.length:1),0), el=document.getElementById('labc'); if(el) el.style.height=(230+(ne?32+ne*17:0))+'px'; } const A=labCv('labc'); if(!A) return; const {g,w,h}=A;
  const eqs=(S.cps||[]).filter(c=>c.eq), EL=[]; eqs.forEach((c,i)=>{ const on=c.t<=t+1e-9; (Array.isArray(c.eq)?c.eq:[c.eq]).forEach((x,j)=>EL.push({x,on,first:j===0,i})); }); const boxH=EL.length?32+EL.length*17:0; const pad=36, X=x=>pad+(w-2*pad)*x/S.L, lanes=Math.max(1,...S.bodies.map(b=>b.lane+1)), laneY=i=>boxH+(S.tl?230*0.36:230*0.42)+i*(lanes>2?40:48)-(lanes-1)*(lanes>2?20:24);
  g.clearRect(0,0,w,h); g.font='12px system-ui';
  if(S.water){ g.fillStyle='#cfe8ff'; g.fillRect(pad-10,laneY(0)-26,w-2*pad+20,laneY(lanes-1)-laneY(0)+52); g.fillStyle='#4a90d9'; const off=(t*40)%60;
    for(let x=pad+off;x<w-pad;x+=60){ g.fillText('→',x,laneY(0)+22); } g.fillText(`dòng nước ${S.water} km/h →`,pad,laneY(0)-30); }
  (S.regions||[]).forEach(r=>{ g.fillStyle='#d9c8a6'; g.fillRect(X(r.x0),laneY(0)+12,X(r.x1)-X(r.x0),10); g.fillStyle='#7a5c2e'; g.fillText(r.lb,X(r.x0),laneY(0)+38); });
  for(let i=0;i<lanes;i++){ g.strokeStyle='#9bb5a3'; g.setLineDash([6,6]); g.beginPath(); g.moveTo(pad,laneY(i)+12); g.lineTo(w-pad,laneY(i)+12); g.stroke(); g.setLineDash([]); }
  S.bodies.forEach(b=>(b.segs||[]).forEach(sg=>{ const y=laneY(b.lane)+12; const xs=Math.min(sg.x0,sg.x1), xe=Math.max(sg.x0,sg.x1); const cur=b.x(t); const lo=Math.min(xe,Math.max(xs,Math.min(cur,xe))), seen=b.flip||b.flipAt!==undefined?[xs,xe]:[xs,Math.max(xs,Math.min(xe,cur))];
    g.globalAlpha=.25; g.fillStyle=sg.c; g.fillRect(X(xs),y-3,X(xe)-X(xs),6); g.globalAlpha=1; g.fillRect(X(seen[0]),y-3,X(seen[1])-X(seen[0]),6); g.fillStyle=sg.c; g.font='bold 11px system-ui'; g.fillText(sg.lb,(X(xs)+X(xe))/2-12,y+16); g.font='12px system-ui'; }));
  if(S.tl){ const rows=Math.max(1,...S.tl.map(z=>(z.row||0)+1)), ty=h-16-rows*16, TX=x=>pad+(w-2*pad)*x/S.T; g.font='10px system-ui';
    g.fillStyle='#345'; g.fillText('⏱ thanh thời gian',pad,ty-4);
    S.tl.forEach(z=>{ const y=ty+(z.row||0)*16; const done=Math.max(z.t0,Math.min(z.t1,t)); g.globalAlpha=.25; g.fillStyle=z.c; g.fillRect(TX(z.t0),y,TX(z.t1)-TX(z.t0),12); g.globalAlpha=1; g.fillRect(TX(z.t0),y,TX(done)-TX(z.t0),12); g.fillStyle='#fff'; if(TX(z.t1)-TX(z.t0)>50) g.fillText(z.lb,TX(z.t0)+4,y+10); });
    g.strokeStyle='#000'; g.beginPath(); g.moveTo(TX(t),ty-2); g.lineTo(TX(t),ty+rows*16); g.stroke(); g.font='12px system-ui'; }
  if(eqs.length){ g.fillStyle='#fffdf3'; g.strokeStyle='#e5cf7a'; g.fillRect(pad-10,6,w-2*pad-90,boxH-8); g.strokeRect(pad-10,6,w-2*pad-90,boxH-8);
    g.fillStyle='#7a5600'; g.font='bold 12px system-ui'; g.fillText('📝 Lời giải (hiện dần theo hình)',pad-2,20);
    EL.forEach((L,k)=>{ const cut=L.x.includes('✂'); g.font=(L.on&&(L.first||cut)?'bold ':'')+'13px system-ui'; g.fillStyle=!L.on?'#c4c4c4':cut?'#d1183b':'#1b3a2b';
      g.fillText(L.on?(L.first?'✔ ':'    ')+L.x:(L.first?'○ Bước '+(L.i+1)+': chờ xe chạy tới…':''),pad-2,38+k*17); }); g.font='12px system-ui'; }
  (S.marks||[]).forEach(m=>{ g.strokeStyle=m.hot?'#e0245e':'#567'; g.beginPath(); g.moveTo(X(m.x),boxH+18); g.lineTo(X(m.x),h-14); g.stroke(); g.fillStyle=m.hot?'#e0245e':'#345'; g.fillText(m.lb,X(m.x)-10,boxH+14); });
  g.fillStyle='#345'; g.fillText('0',pad-4,h-2); g.fillText(S.fx?S.fx(S.L):NF(S.L,0)+' '+S.u,w-pad-24,h-2);
  S.bodies.forEach(b=>{ const x=b.x(t), y=laneY(b.lane);
    if(b.len){ g.fillStyle='#2f6f4f'; g.fillRect(X(x-b.len),y-4,X(x)-X(x-b.len),14); g.fillStyle='#fff'; g.fillText(`tàu ${b.len} m`,X(x-b.len)+4,y+7); }
    g.save(); g.font='26px system-ui'; g.translate(X(x),y+4); const back=b.flip||(b.flipAt!==undefined&&t>b.flipAt); if(!back) g.scale(-1,1); g.textAlign='center'; g.fillText(b.emo,0,0); g.restore();
    const bi=S.bodies.indexOf(b); g.fillStyle='#234'; g.font='11px system-ui'; g.fillText(`${b.name}: ${S.fx?S.fx(x):NF(x,1)+' '+S.u}`,Math.min(Math.max(pad,X(x)-30),w-150),bi%2?y+32:y-20); g.font='12px system-ui'; });
  g.fillStyle='#000'; g.font='bold 14px system-ui'; g.fillText(`t = ${S.ft?S.ft(t):NF(t,2)+' '+S.tu}`,w-pad-(S.ft?110:80),16);
  if(S.end&&t>=S.T-1e-9){ const mx=X(S.bodies[0].x(t)); g.font='bold 18px system-ui'; g.fillStyle='#e0245e'; g.textAlign='center'; const ly=S.bodies.map(b=>laneY(b.lane)); g.fillText(S.end,Math.min(w-80,Math.max(80,mx)),Math.max(...ly)+(S.tl?54:62)); g.textAlign='left'; g.beginPath(); g.ellipse(mx,(Math.min(...ly)+Math.max(...ly))/2+4,26,(Math.max(...ly)-Math.min(...ly))/2+24,0,0,7); g.strokeStyle='#e0245e'; g.lineWidth=3; g.stroke(); g.lineWidth=1; }
  // đồ thị s–t
  const B=labCv('labg'); if(B){ const {g:q,w:W,h:H}=B, l=46,r=14,tp=24,bt=30, TX=x=>l+(W-l-r)*x/S.T, SY=y=>H-bt-(H-tp-bt)*y/S.L;
    q.clearRect(0,0,W,H); q.strokeStyle='#999'; q.beginPath(); q.moveTo(l,tp); q.lineTo(l,H-bt); q.lineTo(W-r,H-bt); q.stroke(); q.fillStyle='#345'; q.font='11px system-ui';
    q.fillText(S.fx?'quãng đường':`s (${S.u})`,4,12); q.fillText(S.ft?'thời gian':`t (${S.tu})`,W-r-50,H-6); for(let i=0;i<=4;i++){ q.fillText(S.fx?S.fx(S.L*i/4):NF(S.L*i/4,0),4,SY(S.L*i/4)+4); q.fillText(S.ft?S.ft(S.T*i/4):NF(S.T*i/4,2),TX(S.T*i/4)-8,H-bt+14); }
    const cols=['#e0245e','#1d9bf0','#17a34a']; S.bodies.forEach((b,i)=>{ q.strokeStyle=cols[i%3]; q.lineWidth=2.5; q.beginPath(); const N=160;
      for(let k=0;k<=N;k++){ const tt=t*k/N; const y=b.x(tt); k?q.lineTo(TX(tt),SY(y)):q.moveTo(TX(tt),SY(y)); } q.stroke();
      q.globalAlpha=.18; q.beginPath(); for(let k=0;k<=N;k++){ const tt=S.T*k/N; k?q.lineTo(TX(tt),SY(b.x(tt))):q.moveTo(TX(tt),SY(b.x(tt))); } q.stroke(); q.globalAlpha=1;
      q.fillStyle=cols[i%3]; q.fillText('● '+b.name,l+8,tp+12+i*14); });
    q.lineWidth=1; q.strokeStyle='#000'; q.setLineDash([4,4]); q.beginPath(); q.moveTo(TX(t),tp); q.lineTo(TX(t),H-bt); q.stroke(); q.setLineDash([]); }
  const inf=$('#linfo'); if(inf) inf.innerHTML=S.info(t); const sl=$('#lt'); if(sl&&LABS.run) sl.value=Math.round(t/S.T*1000);
}
