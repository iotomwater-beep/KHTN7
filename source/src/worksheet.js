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
 'ly7-vong':['Đường tròn chu vi C, ngược chiều: gặp nhau sau t = C / (v₁ + v₂).','Cùng chiều: người nhanh vượt người chậm đúng một vòng sau t = C / (v₁ − v₂).','Hẹn giờ: thời gian có được = giờ phải đến − giờ xuất phát; v = s / t.']
};
const WS_LV={1:'① Thuộc công thức',2:'② Tính toán – vận dụng',3:'③ Nâng cao – trình bày'};
function wsBuild(tops,n,withSol,title,cls){
  let no=0; const sols=[]; const L=x=>esc(x);
  const sec=tops.map(id=>{ const T=CTOP[id]; const gens=CG.filter(g=>g.t===id).sort((a,b)=>a.lv-b.lv); if(!gens.length) return '';
    const ex=calcMake(gens[0]); const th=THEORY[id]||[T.f];
    const items=[]; for(let i=0;i<n;i++){ const g=gens[Math.min(gens.length-1,Math.floor(i*gens.length/n))]; items.push(calcMake(g)); }
    items.sort((a,b)=>a.lv-b.lv);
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
<h1>${L(title)}</h1><p style="text-align:center;font-size:11pt;margin:0">KHTN 7 – Đấu trường · phiếu tạo ngày ${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()} · số liệu tự sinh, mỗi lần xuất là một phiếu mới</p>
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
