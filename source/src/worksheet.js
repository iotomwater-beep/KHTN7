// ===================== 📄 XUẤT PHIẾU BÀI TẬP (In / PDF / Word) =====================
// Mỗi dạng: Ghi nhớ công thức → Ví dụ mẫu trình bày đầy đủ → 3–5 bài tự luyện từ dễ đến khó (có chỗ làm bài) → Đáp án cuối phiếu.
const THEORY={
 'ly7-v':['Tốc độ là quãng đường vật đi được trong một đơn vị thời gian.','Công thức: v = s / t → s = v · t → t = s / v.','Đổi đơn vị: 1 m/s = 3,6 km/h (km/h → m/s: chia 3,6); 1 phút = 1/60 h; 1 h = 3600 s.'],
 'ly7-vtb':['Tốc độ trung bình = TỔNG quãng đường : TỔNG thời gian (tính cả thời gian nghỉ nếu đề nói).','Nửa QUÃNG ĐƯỜNG đầu v₁, nửa sau v₂: v_tb = 2v₁v₂ / (v₁ + v₂).','Nửa THỜI GIAN đầu v₁, nửa sau v₂: v_tb = (v₁ + v₂) / 2.','Bẫy hay gặp: chia theo quãng đường thì KHÔNG được lấy trung bình cộng các tốc độ.'],
 'ly7-gap':['Ngược chiều: mỗi giờ hai xe lại gần nhau (v₁ + v₂) → t = d / (v₁ + v₂).','Cùng chiều (xe sau nhanh hơn): mỗi giờ lại gần nhau (v₁ − v₂) → t = d / (v₁ − v₂).','Xuất phát lệch giờ Δt: s₁ = v₁t₁; s₂ = v₂(t₁ − Δt); gặp nhau khi s₁ = s₂.','Vị trí gặp: tính quãng đường một xe đã đi đến lúc gặp.'],
 'ly7-tau':['Tàu qua cầu (hầm): quãng đường = chiều dài cầu + chiều dài tàu.','Tàu nằm trọn trong hầm: quãng đường = chiều dài hầm − chiều dài tàu.','Tàu đi qua một người đứng yên (cột điện): quãng đường = chiều dài tàu.','Hai tàu ngược chiều vượt qua nhau: t = (L₁ + L₂) / (v₁ + v₂).'],
 'ly7-dt':['Đồ thị s – t là đường thẳng xiên: chuyển động đều, v = Δs / Δt.','Đoạn nằm ngang: vật đứng yên (s không đổi).','Đoạn càng dốc thì tốc độ càng lớn.'],
 'ly7-do':['Đo tốc độ: đo quãng đường (khoảng cách hai cổng quang, hai vạch) và thời gian đi hết quãng đó, rồi tính v = s / t.','Camera bắn tốc độ: đổi m/s sang km/h (nhân 3,6) để so với biển báo.'],
 'ly7-at':['Quãng đường phản ứng = tốc độ × thời gian phản ứng (đổi km/h → m/s).','Quãng đường dừng xe = quãng đường phản ứng + quãng đường phanh.','Chạy càng nhanh, quãng đường dừng càng dài → phải giữ khoảng cách an toàn.'],
 'ly7-song':['Xuôi dòng: v_xuôi = v_thuyền + v_nước; ngược dòng: v_ngược = v_thuyền − v_nước.','v_thuyền = (v_xuôi + v_ngược) / 2; v_nước = (v_xuôi − v_ngược) / 2.','Thuyền trôi theo dòng: t = s / v_nước = 2t₁t₂ / (t₂ − t₁).','Thang cuốn: đi bộ trên thang đang chạy: t = t₁t₂ / (t₁ + t₂).'],
 'ly7-vtbx':['Bậc ①: v_tb = tổng s : tổng t; nửa thời gian → (v₁+v₂)/2.','Bậc ②: nửa quãng đường → 2v₁v₂/(v₁+v₂); 1/3 thời gian v₁, 2/3 thời gian v₂ → (v₁+2v₂)/3.','Bậc ③ (bài 1.12, 1.13): tách bài thành hai bước – đoạn chia theo THỜI GIAN thì tính tốc độ trung bình đoạn đó trước, rồi ghép các đoạn chia theo QUÃNG ĐƯỜNG.','Kết quả 1.13 (dạng chữ): v_tb = 3v₁(2v₂ + v₃) / (6v₁ + 2v₂ + v₃).'],
 'ly7-songx':['Bậc ①: v_xuôi = v + u; v_ngược = v − u; bè trôi: v = u.','Bậc ②: u = (v_xuôi − v_ngược)/2; nhớ đổi m/s → km/h (× 3,6).','Bậc ③ (bài 1.14, 1.15): tính v_xuôi, v_ngược từ s và t; thuyền trôi: t = s/u = 2t₁t₂/(t₂ − t₁).'],
 'ly7-vong':['Đường tròn chu vi C, ngược chiều: gặp nhau sau t = C / (v₁ + v₂).','Cùng chiều: người nhanh vượt người chậm đúng một vòng sau t = C / (v₁ − v₂).','Hẹn giờ: thời gian có được = giờ phải đến − giờ xuất phát; v = s / t.']
};
const WS_LV={1:'① Thuộc công thức',2:'② Tính toán – vận dụng',3:'③ Nâng cao – trình bày'};
function seedRand(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function withSeed(seed,fn){ if(seed==null) return fn(); const R=Math.random; Math.random=seedRand(seed); try{ return fn(); } finally{ Math.random=R; } }
function wsData(tops,n0,seed,minLv0){ return withSeed(seed,()=>tops.map(sp=>{ sp=typeof sp==='string'?{t:sp}:sp; const id=sp.t, n=sp.n||n0, minLv=sp.minLv||minLv0; const T=CTOP[id]; let gens=CG.filter(g=>g.t===id).sort((a,b)=>a.lv-b.lv); if(!gens.length) return null;
  const ex=calcMake(gens[0]); if(minLv){ const hi=gens.filter(g=>g.lv>=minLv); if(hi.length) gens=hi; }
  const items=[]; for(let i=0;i<n;i++){ const g=gens[Math.min(gens.length-1,Math.floor(i*gens.length/n))]; items.push(calcMake(g)); }
  items.sort((a,b)=>a.lv-b.lv); return {id,T,th:THEORY[id]||[T.f],ex,items}; }).filter(Boolean)); }
function wsBuild(tops,n,withSol,title,cls,seed,minLv,intro){
  let no=0; const sols=[]; const L=x=>esc(x);
  const sec=wsData(tops,n,seed,minLv).map(({id,T,th,ex,items})=>{
    const body=items.map(c=>{ no++; sols.push({no,c}); return `<div class="bt"><p><b>Bài ${no}</b> <span class="lv">${WS_LV[c.lv]}</span><br>${L(c.q)}</p>
      <div class="lines"><div>Tóm tắt: ........................................................................................................</div><div>..................................................................................................................</div><div>Giải: ..........................................................................................................</div><div>..................................................................................................................</div><div>..................................................................................................................</div><div>Đáp số: ................................</div></div></div>`; }).join('');
    return `<h2>${CALC_TR[T.tr].ic} ${L(T.name)} <span class="gr">${CALC_GR[T.g]}</span></h2>
     <div class="box note"><b>📌 Ghi nhớ</b><ul>${th.map(x=>`<li>${L(x)}</li>`).join('')}</ul><div class="f">Công thức: ${L(T.f)}</div></div>
     <div class="box ex"><b>✏️ Ví dụ mẫu</b> <span class="lv">${WS_LV[ex.lv]}</span><p>${L(ex.q)}</p>
      <p><i>Cách trình bày:</i> Tóm tắt đề (cho gì, hỏi gì) → Đổi đơn vị → Viết công thức → Thay số và tính → Ghi đáp số.</p>
      <p><b>Lời giải</b></p><ol>${ex.steps.map(s=>`<li>${L(s)}</li>`).join('')}</ol><p><b>Đáp số: ${L(calcFmt(ex,ex.a))}</b></p></div>
     <h3>Bài tự luyện</h3>${body}`; }).join('<div class="pb"></div>');
  const ans=withSol?`<div class="pb"></div><h2>🔑 Đáp án và lời giải</h2>${sols.map(({no,c})=>`<div class="sol"><b>Bài ${no}.</b> ${c.steps.map(L).join(' ')} <b>Đáp số: ${L(calcFmt(c,c.a))}</b></div>`).join('')}`:'';
  const d=new Date();
  return `<!DOCTYPE html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${L(title)}</title>
<style>@page{size:A4;margin:16mm 15mm}body{font-family:"Times New Roman",serif;font-size:13pt;line-height:1.45;color:#111;max-width:800px;margin:0 auto;padding:10px}
h1{font-size:18pt;text-align:center;margin:4px 0}h2{font-size:15pt;margin:16px 0 6px;border-bottom:2px solid #1b6b4a;color:#1b6b4a}h3{font-size:13.5pt;margin:12px 0 4px}
.hd{display:flex;justify-content:space-between;font-size:12pt}.box{border:1px solid #9bbfae;border-radius:6px;padding:6px 12px;margin:8px 0}.note{background:#f1f8f4}.ex{background:#fffbea;border-color:#e5cf7a}
.f{font-weight:bold;margin-top:4px}.lv{font-size:10.5pt;color:#555;border:1px solid #bbb;border-radius:10px;padding:0 6px}.gr{font-size:11pt;color:#555;font-weight:normal}
.bt{page-break-inside:avoid;margin:8px 0}.lines div{color:#777;margin:5px 0}.sol{margin:6px 0;font-size:12pt}ul,ol{margin:4px 0 4px 20px;padding:0}
.pb{page-break-after:always;height:0}@media screen{.pb{border-top:1px dashed #ccc;margin:18px 0}}</style></head><body>
<div class="hd"><span>Họ và tên: ..........................................</span><span>Lớp: ${cls?L(cls):'..........'}</span></div>
<h1>${L(title)}</h1><p style="text-align:center;font-size:11pt;margin:0">KHTN 7 – Đấu trường · ${seed!=null?'đề cố định theo buổi, giống đề trên web':'phiếu tạo ngày '+d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear()+' · số liệu tự sinh, mỗi lần xuất là một phiếu mới'}</p>${intro?`<p style="font-size:12pt"><i>${L(intro)}</i></p>`:''}
${sec}${ans}</body></html>`; }
function wsSave(html,name,word){ const blob=new Blob(['﻿'+html],{type:word?'application/msword':'text/html'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name+(word?'.doc':'.html'); document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500); }
function wsPrint(html,name){ let w=null; try{ w=window.open('','_blank'); }catch(e){}
  if(!w){ wsSave(html,name,false); toast('Trình duyệt chặn cửa sổ mới – đã tải file .html, mở ra rồi bấm Ctrl+P để in / lưu PDF'); return; }
  w.document.open(); w.document.write(html.replace('</body>','<script>setTimeout(()=>print(),400)<\/script></body>')); w.document.close(); }
function worksheetDialog(defTops){
  const sel=new Set(defTops&&defTops.length?defTops:(CF.tops.length?CF.tops:Object.keys(CTOP).filter(k=>/^ly7-(v|vtb|gap)$/.test(k))));
  const grs=['7','8','9','10'];
  const md=modal(`<h3 style="margin-top:0">📄 Xuất phiếu bài tập</h3><p class="small muted" style="margin:0 0 8px">Mỗi dạng gồm: 📌 ghi nhớ công thức → ✏️ ví dụ mẫu trình bày đầy đủ → bài tự luyện từ dễ đến khó, có chỗ trống để làm → 🔑 đáp án cuối phiếu. Số liệu đổi mỗi lần xuất nên in được nhiều đề khác nhau.</p>
   <div style="max-height:46vh;overflow:auto;border:1px solid #e3ebe6;border-radius:10px;padding:6px 10px">${grs.map(g=>{ const ts=Object.entries(CTOP).filter(([,t])=>t.g===g); return ts.length?`<div class="small" style="margin:6px 0 2px"><b>${CALC_GR[g]}</b> <a href="#" data-wsall="${g}" class="small">chọn cả khối</a></div>${ts.map(([id,t])=>`<label class="small" style="display:block"><input type="checkbox" data-wst="${id}" ${sel.has(id)?'checked':''}> ${CALC_TR[t.tr].ic} ${esc(t.name)} <span class="muted">(${CG.filter(x=>x.t===id).length} mẫu)</span></label>`).join('')}`:''; }).join('')}</div>
   <div class="row" style="margin-top:8px"><label class="small">Số bài mỗi dạng <select id="wsn">${[3,4,5].map(x=>`<option ${x===4?'selected':''}>${x}</option>`).join('')}</select></label>
    <label class="small"><input type="checkbox" id="wssol" checked> Kèm đáp án & lời giải cuối phiếu</label>
    <label class="small">Lớp <input type="text" id="wscls" maxlength="20" style="width:90px" placeholder="7A"></label></div>
   <label class="small" style="display:block;margin-top:6px">Tiêu đề <input type="text" id="wstt" maxlength="80" value="PHIẾU BÀI TẬP – TỐC ĐỘ" style="width:100%"></label>
   <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn ghost" data-x>Đóng</button><button class="btn" id="wsword">📄 Tải file Word</button><button class="btn pri" id="wsprint">🖨️ In / Lưu PDF</button></div>`);
  $$('[data-wsall]',md).forEach(a=>a.onclick=e=>{ e.preventDefault(); $$('[data-wst]',md).forEach(c=>{ if(CTOP[c.dataset.wst].g===a.dataset.wsall) c.checked=true; }); });
  $('[data-x]',md).onclick=()=>md.remove();
  const get=()=>{ const tops=$$('[data-wst]',md).filter(c=>c.checked).map(c=>c.dataset.wst); if(!tops.length){ toast('Chọn ít nhất một dạng bài'); return null; }
    const tt=$('#wstt',md).value.trim()||'PHIẾU BÀI TẬP'; return {html:wsBuild(tops,+$('#wsn',md).value,$('#wssol',md).checked,tt,$('#wscls',md).value.trim()),name:tt.replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')||'phieu-bai-tap'}; };
  $('#wsprint',md).onclick=()=>{ const r=get(); if(r) wsPrint(r.html,r.name); };
  $('#wsword',md).onclick=()=>{ const r=get(); if(r){ wsSave(r.html,r.name,true); toast('Đã tải file Word (.doc) – mở bằng Word để sửa hoặc in'); } };
}

// ===================== 🗓️ PHIẾU HỌC THEO BUỔI (làm trên web, cần thì xuất ra giấy) =====================
const BUOI=[
 {id:'b1',name:'Tốc độ và đổi đơn vị',lab:'v',tops:[{t:'ly7-v',n:4},{t:'ly7-dt',n:3}],goal:'Thuộc v = s/t, đổi km/h ⇄ m/s, phút ⇄ giờ; đọc bảng và đồ thị quãng đường – thời gian.'},
 {id:'b2',name:'Đo tốc độ và an toàn giao thông',lab:'v',tops:[{t:'ly7-do',n:3},{t:'ly7-at',n:4}],goal:'Tính tốc độ từ cổng quang, camera bắn tốc độ; quãng đường phản ứng và khoảng cách an toàn.'},
 {id:'b3',name:'Tốc độ trung bình',lab:'tb',tops:[{t:'ly7-vtb',n:5}],goal:'Phân biệt nửa quãng đường và nửa thời gian; tốc độ trung bình nhiều chặng, có nghỉ.'},
 {id:'b4',name:'Hai xe ngược chiều, cùng chiều',lab:'nguoc',tops:[{t:'ly7-gap',n:5}],goal:'Thời gian và vị trí gặp nhau khi đi ngược chiều, cùng chiều; khoảng cách sau một thời gian.'},
 {id:'b5',name:'Xuất phát lệch giờ, chạy vòng tròn',lab:'lech',tops:[{t:'ly7-gap',n:3,minLv:3},{t:'ly7-vong',n:3}],goal:'Lập phương trình s₁ = s₂ khi xuất phát không cùng lúc; gặp nhau trên đường tròn; hẹn giờ.'},
 {id:'b6',name:'Tàu qua cầu, qua hầm',lab:'tau',tops:[{t:'ly7-tau',n:5}],goal:'Tính đúng quãng đường khi vật có chiều dài: qua cầu, nằm trọn trong hầm, hai tàu vượt nhau.'},
 {id:'b7',name:'Xuôi dòng, ngược dòng, thang cuốn',lab:'song',tops:[{t:'ly7-song',n:5}],goal:'Cộng, trừ tốc độ dòng nước; tìm tốc độ nước, thuyền trôi; bài thang cuốn.'},
 {id:'b8',name:'Ôn tập tổng hợp – nâng cao HSG',lab:'tb',tops:[{t:'ly7-vtb',n:2,minLv:3},{t:'ly7-gap',n:2,minLv:3},{t:'ly7-tau',n:1,minLv:3},{t:'ly7-song',n:2,minLv:3},{t:'ly7-vong',n:1,minLv:3},{t:'ly7-at',n:1,minLv:3}],goal:'Tổng hợp các dạng khó, luyện trình bày đầy đủ như bài thi học sinh giỏi.'},
 {id:'b9',name:'Nâng cao (sách 1.12, 1.13): tốc độ trung bình nhiều chặng',lab:'b112',tops:[{t:'ly7-vtbx',n:8}],goal:'Bóc tách bài 1.12, 1.13 thành 8 bậc: ① tổng s : tổng t, nửa thời gian → ② nửa quãng đường, từng bước nhỏ → ③ giải trọn bài như trong sách.'},
 {id:'b10',name:'Nâng cao (sách 1.14, 1.15): thuyền và dòng nước',lab:'troi',tops:[{t:'ly7-songx',n:8}],goal:'Bóc tách bài 1.14, 1.15 thành 8 bậc: ① v_xuôi, v_ngược, bè trôi → ② tìm tốc độ nước, đổi m/s → ③ đi về, thuyền trôi như trong sách.'}
];
const BS={id:null,de:1,ans:{}};
function buoiSeed(id,de){ let h=0; for(const ch of id) h=h*31+ch.charCodeAt(0); return h*1000+de*7919; }
function viewBuoi(v){ const p=curP(); if(p) p.buoi=p.buoi||{};
  if(!BS.id){
    v.innerHTML=`<div class="card"><h3 style="margin-top:0">🗓️ Học theo buổi – Chủ đề Tốc độ</h3><p class="small muted" style="margin:0">Mỗi buổi: 🎬 xem hoạt hình → 📌 thuộc công thức → ✏️ đọc ví dụ mẫu → ✍️ làm bài tự luyện ngay trên web (nhập đáp số, chấm liền, xem lời giải). Cần làm trên giấy thì bấm 🖨️ xuất phiếu – đề in ra giống hệt đề trên web.</p></div>
     <div class="grid g2">${BUOI.map((b,i)=>{ const r=p&&p.buoi[b.id]; const tot=b.tops.reduce((x,t)=>x+t.n,0);
       return `<button class="tile" data-bo="${b.id}" style="text-align:left"><div class="row between"><b>Buổi ${i+1} · ${esc(b.name)}</b>${r?`<span class="chip">${r.ok>=r.n?'🏅':'✅'} ${r.ok}/${r.n}</span>`:''}</div><div class="small muted" style="margin:4px 0">${esc(b.goal)}</div><div class="small">${LAB[b.lab].ic} ${tot} bài · ${b.tops.map(t=>esc(CTOP[t.t].name)).join(', ')}</div></button>`; }).join('')}</div>`;
    $$('[data-bo]',v).forEach(b=>b.onclick=()=>{ BS.id=b.dataset.bo; BS.de=1; BS.ans={}; viewBuoi(v); window.scrollTo(0,0); }); return; }
  const bi=BUOI.findIndex(b=>b.id===BS.id), B=BUOI[bi], seed=buoiSeed(B.id,BS.de), data=wsData(B.tops,4,seed);
  let no=0; const all=[];
  v.innerHTML=`<div class="card"><div class="row between"><button class="btn ghost sm" id="bback">← Các buổi</button><span class="small muted">Buổi ${bi+1}/${BUOI.length}</span></div>
    <h2 style="margin:8px 0 4px">Buổi ${bi+1} · ${esc(B.name)}</h2><p class="small muted" style="margin:0">🎯 ${esc(B.goal)}</p>
    <div class="row" style="margin-top:10px"><label class="small">Đề số <select id="bde">${[1,2,3,4,5].map(d=>`<option ${d===BS.de?'selected':''}>${d}</option>`).join('')}</select></label>
     <button class="btn" id="blab">${LAB[B.lab].ic} Xem hoạt hình: ${esc(LAB[B.lab].name)}</button><span style="flex:1"></span>
     <label class="small"><input type="checkbox" id="bsol" checked> In kèm đáp án</label><button class="btn ghost" id="bword">📄 Word</button><button class="btn pri" id="bprint">🖨️ In / PDF</button></div>
    <p class="small muted" style="margin:6px 0 0">Cả lớp chọn cùng <b>đề số</b> thì làm cùng một đề. Đổi đề số để có bộ số liệu khác.</p></div>
   ${data.map(({T,th,ex,items})=>`<div class="card"><h3 style="margin-top:0">${CALC_TR[T.tr].ic} ${esc(T.name)}</h3>
     <div class="ex" style="background:#f1f8f4;margin:0 0 8px"><b>📌 Ghi nhớ</b><ul style="margin:4px 0 0;padding-left:20px">${th.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
     <div class="ex" style="background:#fffbea"><b>✏️ Ví dụ mẫu</b><div style="margin:4px 0">${esc(ex.q)}</div><details><summary class="small"><b>Xem cách trình bày và lời giải</b></summary><div class="small" style="margin:4px 0"><i>Tóm tắt đề → Đổi đơn vị → Viết công thức → Thay số, tính → Ghi đáp số.</i></div><ol style="margin:4px 0;padding-left:20px">${ex.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><b>Đáp số: ${esc(calcFmt(ex,ex.a))}</b></details></div>
     ${items.map(c=>{ no++; const k=no; all.push({k,c}); const a=BS.ans[k]||{};
       return `<div class="mrow" style="display:block;padding:10px 0"><div><b>Bài ${k}</b> <span class="tag ${c.lv>1?'l'+c.lv:''}">${WS_LV[c.lv]}</span></div><div style="margin:4px 0">${esc(c.q)}</div>
        <div class="row"><input type="text" inputmode="decimal" data-bin="${k}" value="${esc(a.v||'')}" placeholder="Đáp số" style="flex:1;min-width:120px;width:auto" ${a.ok?'disabled':''}><span class="chip">${esc(c.u||'—')}</span><button class="btn sm pri" data-bchk="${k}" ${a.ok?'disabled':''}>Kiểm tra</button>
         <span class="small">${a.ok===true?'✅ Đúng':a.ok===false?'❌ Chưa đúng, thử lại nhé':''}</span></div>
        <details ${a.show?'open':''}><summary class="small muted">Xem lời giải</summary><ol class="small" style="margin:4px 0;padding-left:20px">${c.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><b class="small">Đáp số: ${esc(calcFmt(c,c.a))}</b></details></div>`; }).join('')}</div>`).join('')}
   <div class="card" style="text-align:center"><div id="bscore" class="big"></div><div class="row" style="justify-content:center">${bi>0?'<button class="btn ghost" id="bprev">← Buổi trước</button>':''}${bi<BUOI.length-1?'<button class="btn pri" id="bnext">Buổi sau →</button>':''}</div></div>`;
  const score=()=>{ const ok=all.filter(x=>BS.ans[x.k]&&BS.ans[x.k].ok).length; $('#bscore').innerHTML=`${ok}/${all.length} <span class="small muted">bài đúng</span>`;
    if(p){ const r=p.buoi[B.id]||{ok:0,n:all.length}; if(ok>r.ok||r.n!==all.length){ p.buoi[B.id]={ok:Math.max(ok,r.n===all.length?r.ok:0),n:all.length}; save(); } } };
  $$('[data-bchk]',v).forEach(b=>b.onclick=()=>{ const k=+b.dataset.bchk, it=all.find(x=>x.k===k), inp=$(`[data-bin="${k}"]`,v); const r=calcCheck(it.c,inp.value);
    if(r===null){ toast('Nhập một con số nhé'); return; } const first=!BS.ans[k]; BS.ans[k]={v:inp.value,ok:r}; beep(r); if(first&&p){ addProgress(p,'ly',r,'prac',it.c.lv); save(); }
    const sc=window.scrollY; viewBuoi(v); window.scrollTo(0,sc); });
  $$('[data-bin]',v).forEach(i=>{ i.oninput=()=>{ const k=+i.dataset.bin; BS.ans[k]=Object.assign({},BS.ans[k],{v:i.value}); }; i.onkeydown=e=>{ if(e.key==='Enter') $(`[data-bchk="${i.dataset.bin}"]`,v).click(); }; });
  $('#bback').onclick=()=>{ BS.id=null; viewBuoi(v); };
  $('#bde').onchange=e=>{ BS.de=+e.target.value; BS.ans={}; viewBuoi(v); };
  $('#blab').onclick=()=>{ LABS.mode='lab'; LABS.id=B.lab; go('learn'); };
  const doc=()=>wsBuild(B.tops,4,$('#bsol').checked,`BUỔI ${bi+1} – ${B.name.toUpperCase()} (ĐỀ SỐ ${BS.de})`,'',seed,0,'Mục tiêu: '+B.goal);
  const nm=`Buoi-${bi+1}-de-${BS.de}`;
  $('#bprint').onclick=()=>wsPrint(doc(),nm); $('#bword').onclick=()=>{ wsSave(doc(),nm,true); toast('Đã tải file Word'); };
  const pv=$('#bprev'), nx=$('#bnext'); if(pv) pv.onclick=()=>{ BS.id=BUOI[bi-1].id; BS.ans={}; viewBuoi(v); window.scrollTo(0,0); }; if(nx) nx.onclick=()=>{ BS.id=BUOI[bi+1].id; BS.ans={}; viewBuoi(v); window.scrollTo(0,0); };
  score();
}
