// ===================== VẬT PHẨM · VÒNG QUAY THƯỞNG · ĐỒ TRANG TRÍ =====================
// Vật phẩm hỗ trợ dùng ở 📚 Luyện tập và ⚔️ Đấu trường khi có bot. Giải đấu và Online không dùng để giữ công bằng.
const ITEMS={
  cut:{ic:'✂️',name:'Bỏ 2 đáp án sai',short:'50/50',tip:'Loại 2 đáp án sai của câu đang làm'},
  time:{ic:'⏳',name:'Thêm giờ +15 giây',short:'+15s',tip:'Cộng 15 giây cho câu đang làm (chỉ trong trận đấu)'},
  shield:{ic:'🛡️',name:'Khiên',short:'Khiên',tip:'Lần chọn sai kế tiếp ở câu này được chọn lại, không bị mất lượt hay trừ ELO'}
};
const FRAMES=[{id:'gold',name:'Khung vàng',c:'#f2b705'},{id:'ruby',name:'Khung hồng ngọc',c:'#e0245e'},{id:'sky',name:'Khung bầu trời',c:'#1d9bf0'},{id:'leaf',name:'Khung lá xanh',c:'#17a34a'},{id:'violet',name:'Khung tím mộng mơ',c:'#8b5cf6'},{id:'rainbow',name:'Khung cầu vồng',c:'conic-gradient(#f00,#f90,#ff0,#0c0,#09f,#60f,#f00)'}];
const COS_TITLES=['Nhà khoa học nhí','Thần tốc độ','Bậc thầy nguyên tử','Phù thuỷ ánh sáng','Vua nam châm','Chuyên gia quang hợp','Siêu trí nhớ','Kiện tướng KHTN','Tay đua âm thanh','Hiệp sĩ liên kết'];
const RARE_PETS=['🐉','🦄','🦉','🐙','🦚','🐳','🦋','🦩','🐲','🦁'];
const WHEEL=[
  {k:'cut',lb:'✂️ 50/50',c:'#1d9bf0',w:3},{k:'time',lb:'⏳ +15s',c:'#17a34a',w:3},{k:'shield',lb:'🛡️ Khiên',c:'#8b5cf6',w:2.2},{k:'frame',lb:'🖼️ Khung',c:'#f2b705',w:1.4},
  {k:'cut2',lb:'✂️ ×2',c:'#0ea5e9',w:1.2},{k:'title',lb:'🏷️ Danh hiệu',c:'#e0245e',w:1.4},{k:'pet',lb:'🐉 Thú hiếm',c:'#f97316',w:1},{k:'box',lb:'🎁 Hộp quà',c:'#14b8a6',w:0.8}];

function bag(p){ if(!p) return null; p.inv=p.inv||{cut:0,time:0,shield:0}; p.cos=p.cos||{frames:[],titles:[],pets:[],frame:'',title:''}; return p; }
function invN(p,k){ return p&&p.inv?(p.inv[k]||0):0; }
function useInv(p,k){ bag(p); if(!p.inv[k]) return false; p.inv[k]--; save(); return true; }
function frameCss(id){ const f=FRAMES.find(x=>x.id===id); if(!f) return ''; return f.c.startsWith('conic')?`background:${f.c};padding:2px;border-radius:50%`:`box-shadow:0 0 0 2px ${f.c};border-radius:50%`; }
// Ảnh đại diện có khung + danh hiệu (dùng trong trận, bảng xếp hạng, túi đồ)
function avatarHTML(p,emo){ const e=emo||(p&&p.emo)||'🙂'; const fr=p&&p.cos&&p.cos.frame; if(!fr) return e;
  const f=FRAMES.find(x=>x.id===fr); if(f&&f.c.startsWith('conic')) return `<span style="${frameCss(fr)};display:inline-block;line-height:1"><span style="background:var(--card,#fff);border-radius:50%;display:inline-block;padding:1px 3px">${e}</span></span>`;
  return `<span style="${frameCss(fr)};display:inline-block;padding:1px 3px;line-height:1">${e}</span>`; }
function titleHTML(p){ const t=p&&p.cos&&p.cos.title; return t?` <span class="tag" style="background:#fff3c4;color:#7a5600;font-size:11px">🏷️ ${esc(t)}</span>`:''; }

// ---- Quay thưởng
function prizeOf(seg,p){ bag(p); const c=p.cos;
  const give=(k,n)=>{ p.inv[k]=(p.inv[k]||0)+n; return `${ITEMS[k].ic} ${ITEMS[k].name}${n>1?' ×'+n:''}`; };
  const fallback=()=>give(pick(['cut','time','shield']),1);
  if(seg.k==='cut') return give('cut',1); if(seg.k==='time') return give('time',1); if(seg.k==='shield') return give('shield',1);
  if(seg.k==='cut2') return give('cut',2);
  if(seg.k==='box'){ return [give('cut',1),give('time',1),give('shield',1)].join(' + '); }
  if(seg.k==='frame'){ const left=FRAMES.filter(f=>!c.frames.includes(f.id)); if(!left.length) return fallback()+' (đã có đủ khung)'; const f=pick(left); c.frames.push(f.id); if(!c.frame) c.frame=f.id; return `🖼️ ${f.name}`; }
  if(seg.k==='title'){ const left=COS_TITLES.filter(t=>!c.titles.includes(t)); if(!left.length) return fallback()+' (đã có đủ danh hiệu)'; const t=pick(left); c.titles.push(t); if(!c.title) c.title=t; return `🏷️ Danh hiệu “${t}”`; }
  if(seg.k==='pet'){ const left=RARE_PETS.filter(e=>!c.pets.includes(e)); if(!left.length) return fallback()+' (đã có đủ thú hiếm)'; const e=pick(left); c.pets.push(e); return `${e} Thú hiếm – đổi làm hình đại diện trong 🎒 Túi đồ`; }
  return fallback(); }
function wheelSVG(){ const n=WHEEL.length, R=150, a=2*Math.PI/n; let s='';
  WHEEL.forEach((g,i)=>{ const a0=i*a-Math.PI/2-a/2, a1=a0+a; const x0=R+R*Math.cos(a0), y0=R+R*Math.sin(a0), x1=R+R*Math.cos(a1), y1=R+R*Math.sin(a1);
    const am=(a0+a1)/2, tx=R+R*0.6*Math.cos(am), ty=R+R*0.6*Math.sin(am), deg=am*180/Math.PI+90;
    s+=`<path d="M${R},${R} L${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} Z" fill="${g.c}" stroke="#fff" stroke-width="3"/><text x="${tx}" y="${ty}" fill="#fff" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="middle" transform="rotate(${deg} ${tx} ${ty})">${g.lb}</text>`; });
  return `<svg viewBox="0 0 ${2*R} ${2*R}" width="100%" style="max-width:300px;display:block">${s}<circle cx="${R}" cy="${R}" r="22" fill="#fff" stroke="#ddd" stroke-width="3"/><text x="${R}" y="${R+1}" text-anchor="middle" dominant-baseline="middle" font-size="20">🎡</text></svg>`; }
function spinWheel(p,onDone){ bag(p);
  const md=modal(`<h3 style="text-align:center;margin-top:0">🎡 Vòng quay thưởng – ${esc(p.emo)} ${esc(p.name)}</h3>
    <div style="position:relative;max-width:300px;margin:0 auto"><div style="position:absolute;left:50%;top:-6px;transform:translateX(-50%);font-size:30px;z-index:2;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))">🔻</div>
    <div id="whl" style="transition:transform 4.2s cubic-bezier(.17,.67,.2,1)">${wheelSVG()}</div></div>
    <div id="wres" class="small" style="text-align:center;min-height:44px;margin-top:10px">Bấm quay để nhận quà chiến thắng!</div>
    <div class="row" style="justify-content:center"><button class="btn pri" id="wgo">🎡 Quay!</button><button class="btn ghost hide" id="wok">Tuyệt vời!</button></div>`);
  md.onclick=null; // không đóng khi bấm ra ngoài lúc đang quay
  $('#wgo',md).onclick=()=>{ $('#wgo',md).disabled=true; const tot=WHEEL.reduce((x,g)=>x+g.w,0); let r=Math.random()*tot, i=0; for(;i<WHEEL.length;i++){ r-=WHEEL[i].w; if(r<=0) break; } i=Math.min(i,WHEEL.length-1);
    const seg=WHEEL[i], step=360/WHEEL.length, jitter=(Math.random()-.5)*step*0.6, rot=360*6-i*step+jitter;
    try{ beep(true); }catch(e){}
    $('#whl',md).style.transform=`rotate(${rot}deg)`;
    setTimeout(()=>{ const txt=prizeOf(seg,p); save(); try{ fanfare(false); confetti(false); }catch(e){}
      $('#wres',md).innerHTML=`<div style="font-size:18px"><b>Trúng: ${txt}</b></div><div class="muted">Xem và dùng trong 🎒 Túi đồ ở trang chủ.</div>`; const ok=$('#wok',md); ok.classList.remove('hide'); $('#wgo',md).classList.add('hide');
      ok.onclick=()=>{ md.remove(); onDone&&onDone(txt); }; },4400); };
}
// Ai được quay sau trận: người thật thắng; nếu đấu với bot thì bot phải từ cấp 3 trở lên
function spinEligible(m){ if(!m.cfg.spin||m.result==='D'||!m.result) return [];
  const opp=m.seatIds().filter(s=>s[0]!==m.result); const strong=opp.some(s=>m.seats[s].kind==='human')||opp.some(s=>m.seats[s].kind==='bot'&&m.seats[s].lvl>=3);
  if(!strong) return [];
  return m.seatIds().filter(s=>s[0]===m.result&&m.seats[s].kind==='human'&&m.seats[s].pid).map(s=>m.seats[s].pid); }
function spinNote(m){ if(!m.cfg.spin||m.result==='D') return ''; const win=m.seatIds().filter(s=>s[0]===m.result);
  if(!win.some(s=>m.seats[s].kind==='human')) return ''; if(spinEligible(m).length) return '';
  return '<p class="small muted">🎡 Thắng bot từ cấp 3 trở lên (hoặc thắng bạn bè) để được quay thưởng.</p>'; }

// ---- Túi đồ trên trang chủ
function bagHTML(p){ if(!p) return ''; bag(p); const c=p.cos;
  return `<div class="card"><h3 style="margin-top:0">🎒 Túi đồ của ${avatarHTML(p)} ${esc(p.name)}${titleHTML(p)}</h3>
   <div class="row">${Object.entries(ITEMS).map(([k,it])=>`<span class="chip" title="${esc(it.tip)}">${it.ic} ${it.name}: <b>${invN(p,k)}</b></span>`).join('')}</div>
   <p class="small muted" style="margin:6px 0 10px">Thắng trận ở ⚔️ Đấu trường để quay thưởng. Vật phẩm dùng được khi 📚 Luyện tập và khi đấu với bot; giải đấu và đấu Online không dùng vật phẩm.</p>
   <div class="grid g3">
    <label class="small">🖼️ Khung ảnh <select id="bgfr"><option value="">Không khung</option>${c.frames.map(id=>{ const f=FRAMES.find(x=>x.id===id); return f?`<option value="${id}" ${c.frame===id?'selected':''}>${f.name}</option>`:''; }).join('')}</select></label>
    <label class="small">🏷️ Danh hiệu <select id="bgti"><option value="">Không hiện</option>${c.titles.map(t=>`<option ${c.title===t?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
    <label class="small">🐾 Hình đại diện <select id="bgpe"><option value="">Giữ ${esc(p.emo)}</option>${c.pets.map(e=>`<option ${p.emo===e?'selected':''}>${e}</option>`).join('')}</select></label></div>
   ${!c.frames.length&&!c.titles.length&&!c.pets.length?'<p class="small muted" style="margin:6px 0 0">Chưa có đồ trang trí nào. Quay trúng khung, danh hiệu hay thú hiếm sẽ hiện ở đây.</p>':''}</div>`; }
function bindBag(v,p,rerender){ if(!p) return; const fr=$('#bgfr',v); if(!fr) return;
  fr.onchange=()=>{ p.cos.frame=fr.value; save(); rerender&&rerender(); };
  $('#bgti',v).onchange=e=>{ p.cos.title=e.target.value; save(); rerender&&rerender(); };
  $('#bgpe',v).onchange=e=>{ if(e.target.value){ p.emo=e.target.value; save(); rerender&&rerender(); } }; }

// ---- Thanh vật phẩm trong Luyện tập
function pracItemsHTML(p){ if(!p) return ''; bag(p);
  const b=(k)=>{ const n=invN(p,k), used=PS&&PS.it&&PS.it[k]; return `<button class="btn sm ghost" data-pit="${k}" ${!n||used?'disabled':''} title="${esc(ITEMS[k].tip)}">${ITEMS[k].ic} ${ITEMS[k].short} <b>${n}</b></button>`; };
  return `<div class="row" style="gap:6px;margin-top:8px"><span class="small muted">🎒 Vật phẩm:</span>${b('cut')}${b('shield')}</div>`; }
