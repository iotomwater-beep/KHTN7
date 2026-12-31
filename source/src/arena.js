// ===================== ĐẤU TRƯỜNG: BỘ MÁY TRẬN ĐẤU =====================
// Ghế: A1, A2 (đội A) – B1, B2 (đội B). Loại ghế: human (trên máy này), bot, remote (online).
const BOT_NAMES=['Bot Mầm','Bot Chồi','Bot Lá','Bot Hoa','Bot Quả','Bot Cây','Bot Rừng','Bot Đại Ngàn'];
const BOT_EMO=['🌱','🌿','🍃','🌼','🍎','🌳','🌲','🏔️'];
const KEYSETS=[['1','2','3','4'],['q','w','e','r'],['u','i','o','p'],['7','8','9','0']];
const ARENA_TIME={1:15,2:25,3:40};
const CALC_TIME={1:90,2:150,3:210}; // bài tính cần nhiều thời gian hơn
function qTime(q,f){ return ((q&&q.calc?CALC_TIME:ARENA_TIME)[q&&q.lv]||20)*((f&&+f.tmul)||1); }
function inMode(m){ return !!(m.cfg.filter&&m.cfg.filter.calcIn&&m.q&&m.q.calc); }
function botSeat(l){ return {kind:'bot',lvl:l,name:BOT_NAMES[l-1],emo:BOT_EMO[l-1],elo:700+100*l}; }
function eloExpected(a,b){ return 1/(1+Math.pow(10,(b-a)/400)); }

class Match{
  constructor(cfg){ // cfg: {seats:{A1:{..},B1:{..},..}, target, filter, noDraw, onUpdate, onEnd}
    this.cfg=cfg; this.seats=cfg.seats; this.score={A:0,B:0}; this.qi=-1; this.q=null; this.phase='ready';
    this.cap=cfg.target*2+6; this.timers=[]; this.history=[]; this.extra=0; const f=cfg.filter||{};
    const rl=Math.round(cfg.target*1.7)+1; // số câu dự kiến của một trận để tăng độ khó cho vừa
    if(f.thi){ // đấu trong khung 20:50–21:00: dùng đúng 13 câu của đề thi
      const base=THI_QS.map((x,i)=>({id:'thi'+i,ch:'c5',lv:2,q:x.q,opts:x.o.slice(),ex:THI_EXP[i],src:'thi'}));
      this.deck=shuffle(base.slice()).map(prep); this.thiOnly=true; // đúng 13 câu, hết câu là kết thúc trận
    }
    else if(f.bank==='mix'){ this.deck=makeDeck(Object.assign({},f,{bank:'khtn',rampLen:rl}),this.cap+20); this.cdeck=calcDeck({trs:f.trs,grs:f.grs,lvs:f.clvs},this.cap+20).map(calcToMCQ).map(prep); if(f.ramp!==false) this.cdeck=rampDeck(this.cdeck,4); this.ti=0; this.ci=0; }
    else this.deck=makeDeck(Object.assign({},f,{rampLen:rl}),this.cap+20);
    this.star={A:0,B:0}; this.starOn={};
    this.items=!!cfg.items&&Object.values(this.seats).some(s=>s&&s.kind==='bot'); this.itUsed={}; this.cut={}; this.shOn={};
  }
  team(s){ return s[0]; }
  finStage(asked){ const t=this.cfg.target, mx=Math.max(this.score.A,this.score.B); return (asked??this.qi)>=this.cap||mx>=t-(t>=7?2:1); }
  starOK(tm){ const f=this.cfg.filter||{}; return !!(f.star&&this.phase==='q'&&this.q&&this.q.calc&&this.finStage(this.qi)&&!this.star[tm]&&!this.seatIds().some(s=>s[0]===tm&&this.ans[s])); }
  useStar(tm){ if(!this.starOK(tm)) return false; this.star[tm]=1; this.starOn[tm]=1; try{ fanfare&&DB.sound&&beep(true); }catch(e){} this.upd(); return true; }
  seatIds(){ return Object.keys(this.seats).filter(k=>this.seats[k]); }
  clearT(){ this.timers.forEach(clearTimeout); this.timers=[]; }
  start(){ this.next(); }
  next(){
    this.clearT();
    const {A,B}=this.score, t=this.cfg.target;
    const asked=this.qi+1;
    if(A>=t||B>=t||(asked>=this.cap&&!(this.cfg.noDraw&&A===B))||(this.thiOnly&&asked>=this.deck.length)) return this.finish();
    this.qi++; this.starOn={}; this.starMsg='';
    if(this.cdeck){ const fin=this.finStage(asked); const useC=this.cdeck.length&&(fin||Math.random()<0.2);
      this.q=useC?this.cdeck[this.ci++%this.cdeck.length]:(this.deck[this.ti++]||prep(pick(pool({})))); }
    else { this.q=this.deck[this.qi]||prep(pick(pool({}))); if(!this.deck[this.qi]) this.deck[this.qi]=this.q; }
    this.ans={}; this.winner=null; this.phase='q'; this.cut={}; this.shOn={}; this.itMsg='';
    this.limit=qTime(this.q,this.cfg.filter)*1000; this.typed={}; this.deadline=Date.now()+this.limit;
    this.sudden=asked>=this.cap;
    this.rt=setTimeout(()=>this.reveal(),this.limit); this.timers.push(this.rt);
    for(const s of this.seatIds()){ const st=this.seats[s]; if(st.kind!=='bot') continue;
      const acc=Math.max(.15,Math.min(.97,.35+.075*st.lvl-.08*(this.q.lv-1)));
      const t=Math.max(1500,this.limit*(.78-.07*st.lvl)*(.6+Math.random()*.6));
      const ok=Math.random()<acc; const c=ok?this.q.ans:pick([0,1,2,3].filter(x=>x!==this.q.ans));
      if(t<this.limit-300) this.timers.push(setTimeout(()=>this.answer(s,c),t)); }
    this.upd();
  }
  answerVal(seat,str){ if(this.phase!=='q'||!this.q.calc) return false; const r=calcCheck(this.q.calc,str); if(r===null) return false;
    this.answer(seat,r?this.q.ans:(this.q.ans+1)%this.q.opts.length); if(this.ans[seat]) this.ans[seat].v=String(str); return true; }
  answer(seat,c){
    if(this.phase!=='q'||!this.seats[seat]||this.ans[seat]) return;
    const ok=c===this.q.ans;
    if(!ok&&this.shOn[seat]){ delete this.shOn[seat]; (this.cut[seat]=this.cut[seat]||[]).push(c); this.itMsg=`🛡️ Khiên của ${this.seats[seat].name} đỡ lần chọn sai – được chọn lại!`; beep(false); return this.upd(); }
    this.ans[seat]={c,ok,t:Date.now()};
    if(ok){ this.winner=seat; this.score[this.team(seat)]+=this.starOn[this.team(seat)]?2:1; beep(true); return this.reveal(); }
    beep(false);
    // đội có tất cả thành viên đã sai thì không trả lời được nữa; nếu mọi ghế đã trả lời → lộ đáp án
    if(this.seatIds().every(s=>this.ans[s])) return this.reveal();
    this.upd();
  }
  reveal(){ if(this.phase!=='q') return; this.clearT(); this.phase='rev';
    const msg=[]; ['A','B'].forEach(tm=>{ if(!this.starOn[tm]) return; if(this.winner&&this.winner[0]===tm) msg.push(`⭐ Đội ${tm} đặt ngôi sao hy vọng và trả lời đúng: +2 điểm!`); else { const lost=this.score[tm]>0?1:0; this.score[tm]-=lost; msg.push(`⭐ Đội ${tm} đặt ngôi sao nhưng chưa đúng: ${lost?'−1 điểm':'không bị trừ (đang 0 điểm)'}.`); } }); this.starMsg=msg.join(' ');
    this.history.push({q:this.q,winner:this.winner,ans:this.ans,t0:this.deadline-this.limit});
    this.upd(); this.timers.push(setTimeout(()=>this.next(),this.cfg.revealMs||3200)); }
  finish(){
    this.clearT(); this.phase='end'; const {A,B}=this.score; const res=A>B?'A':B>A?'B':'D';
    // ELO cho hồ sơ người thật
    const teamElo=t=>{ const ss=this.seatIds().filter(s=>s[0]===t); return ss.reduce((x,s)=>x+(this.seats[s].elo||1000),0)/Math.max(1,ss.length); };
    const eA=eloExpected(teamElo('A'),teamElo('B')); const sA=res==='A'?1:res==='D'?.5:0;
    this.delta={};
    for(const s of this.seatIds()){ const st=this.seats[s]; if(st.kind==='bot') continue;
      const exp=s[0]==='A'?eA:1-eA, sc=s[0]==='A'?sA:1-sA; const d=Math.round(32*(sc-exp)); this.delta[s]=d;
      if(st.pid){ const p=DB.profiles.find(x=>x.id===st.pid); if(p){ p.elo=Math.max(100,p.elo+d); if(sc===1)p.w++; else if(sc===.5)p.d++; else p.l++;
        this.history.forEach(h=>{ if(h.ans[s]) addProgress(p,h.q.ch,h.ans[s].ok,'arena'); });
        logAct(p,'Đấu '+(this.seatIds().length>2?'2 vs 2':'1 vs 1'),{r:(sc===1?'Thắng ':sc===.5?'Hoà ':'Thua ')+(s[0]==='A'?A+'–'+B:B+'–'+A)}); } } }
    save(); this.result=res; this.upd(); this.cfg.onEnd&&this.cfg.onEnd(this);
  }
  canItem(seat,k){ const st=this.seats[seat]; if(!this.items||this.phase!=='q'||!st||st.kind!=='human'||!st.pid||this.ans[seat]) return false;
    if((this.itUsed[seat]||{})[k]) return false; if(k==='cut'&&(inMode(this)||(this.cut[seat]||[]).length)) return false;
    return invN(DB.profiles.find(p=>p.id===st.pid),k)>0; }
  useItem(seat,k){ if(!this.canItem(seat,k)) return; const st=this.seats[seat], p=DB.profiles.find(x=>x.id===st.pid); if(!useInv(p,k)) return;
    (this.itUsed[seat]=this.itUsed[seat]||{})[k]=1;
    if(k==='cut') this.cut[seat]=shuffle([0,1,2,3].slice(0,this.q.opts.length).filter(j=>j!==this.q.ans)).slice(0,2);
    if(k==='time'){ clearTimeout(this.rt); this.deadline+=15000; this.limit+=15000; this.rt=setTimeout(()=>this.reveal(),this.deadline-Date.now()); this.timers.push(this.rt); }
    if(k==='shield') this.shOn[seat]=1;
    this.itMsg=`${ITEMS[k].ic} ${st.name} dùng ${ITEMS[k].name}!`; try{ beep(true); }catch(e){} this.upd(); }
  stop(){ this.clearT(); this.phase='end'; }
  upd(){ this.cfg.onUpdate&&this.cfg.onUpdate(this); }
}

// ----- Giao diện trận đấu dùng chung (chạy trên máy chủ trận)
function seatLabel(st){ const p=st.pid&&DB.profiles.find(x=>x.id===st.pid); return p?`${avatarHTML(p,st.emo)} ${esc(st.name)}${titleHTML(p)}`:`${st.emo||'🙂'} ${esc(st.name)}`; }
function renderMatch(el,m,opts={}){
  const ids=m.seatIds(); const q=m.q; const IM=inMode(m)&&m.phase!=='end';
  { const nmT=t=>ids.filter(s=>s[0]===t).map(s=>m.seats[s].name).join(' và '); const two=ids.filter(s=>s[0]==='A').length>1;
    matchMusic(m,m.phase,m.score,m.cfg&&m.cfg.target,m.phase==='end'?(m.result==='D'?'Hai đội hoà nhau. Một trận đấu rất hay!':`Chúc mừng ${two?'đội ':''}${nmT(m.result)} đã chiến thắng!`):''); }
  const SF=(m.cfg.filter||{}).star; const starBox=t=>{ if(!SF||m.phase==='end') return ''; const on=m.starOn&&m.starOn[t];
    const btn=m.starOK&&m.starOK(t)&&ids.some(s=>s[0]===t&&m.seats[s].kind==='human')?`<button class="btn sm" style="background:#f2b705;color:#3b2a00;margin-top:4px" data-star="${t}">⭐ Đặt ngôi sao hy vọng</button>`:'';
    return `<div class="small" style="margin-top:4px">${on?'<b style="color:#c48a00">⭐ ĐANG ĐẶT NGÔI SAO</b>':m.star[t]?'<span class="muted">⭐ đã dùng</span>':'<span class="muted">⭐ còn 1 ngôi sao</span>'}</div>${btn}`; };
  const teamNames=t=>ids.filter(s=>s[0]===t).map(s=>`<span class="seat ${m.ans&&m.ans[s]?(m.ans[s].ok?'ok':'x'):''}">${seatLabel(m.seats[s])}${m.seats[s].kind==='remote'?' 🌐':''}</span>`).join('');
  let body='';
  if(m.phase==='end'){
    const r=m.result; const nm=t=>ids.filter(s=>s[0]===t).map(s=>m.seats[s].name).join(' & ');
    body=`<div class="champ"><div class="big">${r==='D'?'🤝 Hoà':'🏆 '+esc(nm(r))}</div><p>${r==='D'?'Hai đội bất phân thắng bại':'chiến thắng!'} · Tỉ số ${m.score.A} – ${m.score.B}</p>
      <div class="row" style="justify-content:center">${Object.entries(m.delta||{}).map(([s,d])=>`<span class="chip">${seatLabel(m.seats[s])} ELO ${d>=0?'+':''}${d}</span>`).join('')}</div>
      ${(()=>{ const sp=spinEligible(m); return sp.length?`<div class="row" style="justify-content:center;margin-top:12px">${sp.map(pid=>{ const p=DB.profiles.find(x=>x.id===pid); return p?`<button class="btn" style="background:linear-gradient(90deg,#f2b705,#f97316);color:#fff" data-spin="${pid}" ${(m.spun||{})[pid]?'disabled':''}>🎡 ${(m.spun||{})[pid]?'Đã quay':'Quay thưởng'} – ${esc(p.name)}</button>`:''; }).join('')}</div>`:spinNote(m); })()}
      <div class="row" style="justify-content:center;margin-top:12px">${opts.endButtons||''}</div></div>
      <details style="margin-top:12px"><summary class="small muted">Xem lại ${m.history.length} câu đã đấu</summary>${m.history.map((h,i)=>`<div class="mrow"><div><div class="small muted">Câu ${i+1} · ${chName(h.q.ch)}</div>${qx(h.q,h.q.q)}<div class="small" style="color:var(--ok)">✔ ${qx(h.q,h.q.opts[h.q.ans])}</div><div class="small muted">${qx(h.q,h.q.ex||'')}</div></div><span class="small">${h.winner?'+1 '+esc(m.seats[h.winner].name):'—'}</span></div>`).join('')}</details>`;
  } else if(q){
    const humans=ids.filter(s=>m.seats[s].kind==='human');
    const rev=m.phase==='rev';
    body=`${m.sudden?'<div class="tag l3" style="margin-bottom:6px">⚡ Câu hỏi phụ – ai đúng trước thắng</div>':''}<div class="timer"><i id="tbar" style="width:100%"></i></div>
     <div class="small muted">Câu ${m.qi+1} · ${chIc(q.ch)} ${chName(q.ch)} · ${lvTag(q)}</div><div class="qbox">${qx(q,q.q)}</div>
     ${IM?`<div class="small muted" style="margin:6px 0">✍ Tự tính rồi điền số vào ô của mình, bấm Enter (gõ 2,5 hoặc 2.5 đều được).</div>`:`<div class="opts">${q.opts.map((o,i)=>`<div class="opt ${rev&&i===q.ans?'ok':''}"><b class="k">${'ABCD'[i]}</b><span>${qx(q,o)}</span></div>`).join('')}</div>`}
     ${rev?`<div class="ex">${m.winner?`✅ ${seatLabel(m.seats[m.winner])} trả lời đúng trước, +1 cho đội ${m.winner[0]}`:'Không ai trả lời đúng.'} Đáp án <b>${IM?esc(q.opts[q.ans]):'ABCD'[q.ans]}</b>. ${IM?ids.filter(s=>m.ans[s]&&m.ans[s].v).map(s=>`<span class="chip">${esc(m.seats[s].name)}: ${esc(m.ans[s].v)} ${m.ans[s].ok?'✅':'❌'}</span>`).join(' '):''} ${qx(q,q.ex||'')}</div>`:''}
     ${humans.length?`<div class="pads">${humans.map(s=>{ const ks=m.seats[s].keys; const lk=m.ans[s]||rev;
        if(IM) return `<div class="pad ${s[0]} ${lk?'locked':''}"><div class="small"><b>${seatLabel(m.seats[s])}</b></div><div class="row" style="flex-wrap:nowrap"><input type="text" inputmode="decimal" data-in="${s}" value="${esc(m.typed[s]||'')}" placeholder="Đáp số" ${lk?'disabled':''} style="flex:1;min-width:0;font-size:20px"><button class="btn pri" data-go="${s}" ${lk?'disabled':''}>Gửi</button></div>${itemBar(m,s)}${m.ans[s]&&!rev?`<div class="small">${m.ans[s].ok?'✅':'❌ Sai rồi'}</div>`:''}</div>`;
        const cx=m.cut[s]||[];
        return `<div class="pad ${s[0]} ${lk?'locked':''}"><div class="small"><b>${seatLabel(m.seats[s])}</b> <span class="muted">· phím ${ks.join(' ').toUpperCase()}</span>${m.shOn[s]?' <span class="tag">🛡️ có khiên</span>':''}</div><div class="pb">${[0,1,2,3].map(i=>`<button data-s="${s}" data-c="${i}" ${lk||cx.includes(i)?'disabled':''} ${cx.includes(i)?'style="opacity:.3;text-decoration:line-through"':''}>${'ABCD'[i]} <span class="small muted">(${ks[i].toUpperCase()})</span></button>`).join('')}</div>${itemBar(m,s)}</div>`; }).join('')}</div>`:''}`;
  }
  el.innerHTML=`<div class="card"><div class="score"><div class="team A"><div class="small">ĐỘI A</div><div class="pts">${m.score.A}</div><div>${teamNames('A')}</div>${starBox('A')}</div>
    <div class="vs">đến ${m.cfg.target}</div><div class="team B"><div class="small">ĐỘI B</div><div class="pts">${m.score.B}</div><div>${teamNames('B')}</div>${starBox('B')}</div></div>${SF&&m.phase==='q'&&m.q&&m.q.calc&&m.finStage(m.qi)&&(!m.star.A||!m.star.B)?'<div class="small" style="text-align:center;margin:6px 0;color:#9a6b00">🏁 Câu về đích – mỗi đội có 1 ngôi sao hy vọng: đúng +2 điểm, sai −1 điểm. Phải đặt trước khi đội mình trả lời.</div>':''}${m.phase==='q'&&m.itMsg?`<div class="ex" style="background:#eef6ff">${esc(m.itMsg)}</div>`:''}${m.phase==='rev'&&m.starMsg?`<div class="ex" style="background:#fff6d6">${esc(m.starMsg)}</div>`:''}${body}
    ${m.phase!=='end'?`<div class="row" style="justify-content:flex-end;margin-top:12px">${opts.extra||''}<button class="btn ghost sm" id="mquit">Dừng trận</button></div>`:''}</div>`;
  $$('[data-s]',el).forEach(b=>b.onclick=()=>m.answer(b.dataset.s,+b.dataset.c));
  $$('[data-star]',el).forEach(b=>b.onclick=()=>m.useStar(b.dataset.star));
  $$('[data-it]',el).forEach(b=>b.onclick=()=>{ const [s,k]=b.dataset.it.split(':'); m.useItem(s,k); });
  $$('[data-spin]',el).forEach(b=>b.onclick=()=>{ const p=DB.profiles.find(x=>x.id===b.dataset.spin); if(!p||(m.spun||{})[p.id]) return; m.spun=m.spun||{}; m.spun[p.id]=1; b.disabled=true; spinWheel(p,()=>{ b.textContent='🎡 Đã quay – '+p.name; }); });
  if(IM){ const go=s=>{ const i=$(`[data-in="${s}"]`,el); const val=i?i.value:''; if(!m.answerVal(s,val)) toast('Nhập một con số nhé'); };
    $$('[data-in]',el).forEach(i=>{ i.oninput=()=>{ m.typed[i.dataset.in]=i.value; }; i.onfocus=()=>{ m.focusIn=i.dataset.in; }; i.onkeydown=e=>{ if(e.key==='Enter') go(i.dataset.in); }; });
    $$('[data-go]',el).forEach(b=>b.onclick=()=>go(b.dataset.go));
    const f=m.focusIn&&$(`[data-in="${m.focusIn}"]`,el)||$('[data-in]:not([disabled])',el); if(f&&!f.disabled){ f.focus(); const L=f.value.length; try{ f.setSelectionRange(L,L); }catch(e){} } }
  const qb=$('#mquit',el); if(qb) qb.onclick=()=>confirmBox('Dừng trận đấu? Kết quả sẽ không được tính.',()=>{ m.stop(); opts.onQuit&&opts.onQuit(); });
}
function itemBar(m,s){ if(!m.items) return ''; const st=m.seats[s]; if(!st.pid) return ''; const p=DB.profiles.find(x=>x.id===st.pid); if(!p) return '';
  const ks=inMode(m)?['time','shield']:['cut','time','shield'];
  return `<div class="row" style="gap:4px;margin-top:6px">${ks.map(k=>`<button class="btn sm ghost" style="padding:3px 8px" data-it="${s}:${k}" ${m.canItem(s,k)?'':'disabled'} title="${esc(ITEMS[k].tip)}">${ITEMS[k].ic} ${invN(p,k)}</button>`).join('')}</div>`; }
function animTimer(m){ const raf=()=>{ const b=document.getElementById('tbar'); if(!b||m.phase==='end') return; const w=m.phase==='q'?Math.max(0,(m.deadline-Date.now())/m.limit*100):0; b.style.width=w+'%'; requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
function matchKeys(m){ const h=e=>{ if(m.phase!=='q'||inMode(m)||e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA') return; const k=e.key.toLowerCase();
    for(const s of m.seatIds()){ const st=m.seats[s]; if(st.kind!=='human') continue; const i=st.keys.indexOf(k); if(i>=0){ m.answer(s,i); return; } } };
  document.addEventListener('keydown',h); return ()=>document.removeEventListener('keydown',h); }

// ----- Trang Đấu trường (trên một máy)
const ARF={chs:[],lvs:[],mine:'all',mode:'1v1',target:5,seats:{}}; let AM=null;
function seatOptions(sel,allowEmpty){
  return `${DB.profiles.map(p=>`<option value="p:${p.id}" ${sel==='p:'+p.id?'selected':''}>${p.emo} ${esc(p.name)} (${p.elo})</option>`).join('')}
   ${[1,2,3,4,5,6,7,8].map(l=>`<option value="b:${l}" ${sel==='b:'+l?'selected':''}>🤖 ${BOT_NAMES[l-1]} – cấp ${l}</option>`).join('')}`;
}
function buildSeat(val,keyIdx){
  if(val.startsWith('b:')) return botSeat(+val.slice(2));
  const p=DB.profiles.find(x=>x.id===val.slice(2)); return {kind:'human',pid:p.id,name:p.name,emo:p.emo,elo:p.elo,keys:KEYSETS[keyIdx]};
}
function startLocalMatch(v,seatVals,cfg,onEnd){
  let ki=0; const seats={}; const used=new Set();
  for(const [s,val] of Object.entries(seatVals)){ if(!val) continue; if(val.startsWith('p:')){ if(used.has(val)){ toast('Một hồ sơ không thể ngồi hai ghế'); return false; } used.add(val); }
    seats[s]=buildSeat(val,ki); if(seats[s].kind==='human') ki++; }
  if(!Object.keys(seats).some(s=>s[0]==='A')||!Object.keys(seats).some(s=>s[0]==='B')){ toast('Cần người ngồi cả đội A và đội B'); return false; }
  let off=null;
  const m=new Match({seats,target:cfg.target,filter:cfg.filter,noDraw:cfg.noDraw,items:cfg.items,spin:cfg.spin,
    onUpdate:mm=>{ renderMatch(v,mm,{endButtons:cfg.endButtons||`<button class="btn pri" id="rem">Đấu lại</button><button class="btn ghost" id="back">Về sảnh</button>`,onQuit:()=>{ off&&off(); AM=null; cfg.onQuit?cfg.onQuit():viewArena(v);} });
      if(mm.phase!=='end') animTimer(mm);
      else { off&&off(); const r=$('#rem',v), b=$('#back',v); if(r) r.onclick=()=>startLocalMatch(v,seatVals,cfg,onEnd); if(b) b.onclick=()=>{AM=null;viewArena(v);}; } },
    onEnd:mm=>{ onEnd&&onEnd(mm); render0(); }});
  function render0(){ const p=$('#hdr .chip'); if(p&&curP()) p.textContent=`${curP().emo} ${curP().name} · ELO ${curP().elo}`; }
  AM=m; off=matchKeys(m); cleanup=()=>{ m.stop(); off&&off(); AM=null; };
  m.start(); return true;
}
function viewArena(v){ musicStop();
  if(AM&&AM.phase!=='end'){ AM.upd(); return; }
  const p=curP();
  if(!DB.profiles.length){ v.innerHTML=`<div class="card"><h2>⚔️ Đấu trường</h2><p>Tạo hồ sơ người chơi trước nhé.</p><button class="btn pri" id="mk">＋ Tạo hồ sơ</button></div>`; $('#mk').onclick=()=>profileDialog(()=>render()); return; }
  const S=ARF.seats; const two=ARF.mode==='2v2';
  if(!S.A1) S.A1='p:'+(p?p.id:DB.profiles[0].id); if(!S.B1) S.B1='b:3'; if(!S.A2) S.A2='b:2'; if(!S.B2) S.B2='b:2';
  const seatSel=(s)=>`<div><label class="f">${s[0]==='A'?'🔵':'🟠'} Ghế ${s}</label><select data-seat="${s}" style="width:100%">${seatOptions(S[s])}</select></div>`;
  v.innerHTML=`<div class="card"><h2>⚔️ Đấu trường</h2><p class="small muted" style="margin:0">Cùng một câu hỏi, <b>ai bấm đúng trước</b> ghi 1 điểm cho đội. Bấm sai thì bị khoá ở câu đó. Đội nào đủ điểm trước thì thắng. Nhiều bạn chơi chung một máy: mỗi bạn dùng một bộ phím riêng hoặc bấm nút trên màn hình.</p>
   <div class="row" style="margin-top:10px">${['1v1','2v2'].map(x=>`<span class="tog ${ARF.mode===x?'on':''}" data-mode="${x}">${x==='1v1'?'👤 1 vs 1':'👥 2 vs 2'}</span>`).join('')}
    <span style="flex:1"></span><label class="small">Đấu đến <select id="atg">${[3,5,7,10,15].map(n=>`<option ${n===ARF.target?'selected':''}>${n}</option>`).join('')}</select> điểm</label></div>
   <div class="grid g2" style="margin-top:8px"><div>${seatSel('A1')}${two?seatSel('A2'):''}</div><div>${seatSel('B1')}${two?seatSel('B2'):''}</div></div>
   <p class="small muted">Bộ phím theo thứ tự người thật: người 1 dùng <b>1 2 3 4</b>, người 2 <b>Q W E R</b>, người 3 <b>U I O P</b>, người 4 <b>7 8 9 0</b>. Bot cấp 1 rất dễ, cấp 8 gần như không sai. 🎡 Thắng bot từ cấp 3 (hoặc thắng bạn) được quay thưởng; khi đấu với bot được dùng vật phẩm 🎒 ✂️ ⏳ 🛡️. <button class="btn sm ghost" id="anp">＋ Thêm hồ sơ</button></p>
   ${filterUI('af',ARF)}${timeUI('at',ARF)}
   <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn pri" id="ago">▶ Bắt đầu trận</button></div></div>
   <div class="card"><h3>Bảng xếp hạng ELO trên máy này</h3><table><tr><th>#</th><th class="l">Người chơi</th><th>ELO</th><th>T</th><th>H</th><th>B</th></tr>
   ${DB.profiles.filter(p=>!p.role||p.role==='hs').sort((a,b)=>b.elo-a.elo).map((p,i)=>`<tr><td>${i+1}</td><td class="l">${avatarHTML(p)} ${esc(p.name)}${titleHTML(p)}</td><td><b>${p.elo}</b></td><td>${p.w}</td><td>${p.d}</td><td>${p.l}</td></tr>`).join('')}</table></div>`;
  $$('[data-mode]',v).forEach(t=>t.onclick=()=>{ ARF.mode=t.dataset.mode; viewArena(v); });
  $$('[data-seat]',v).forEach(sel=>sel.onchange=()=>{ S[sel.dataset.seat]=sel.value; });
  $('#atg').onchange=e=>ARF.target=+e.target.value;
  $('#anp').onclick=()=>profileDialog(()=>viewArena(v));
  bindFilter('af',ARF);
  $('#ago').onclick=()=>{ const vals=two?{A1:S.A1,A2:S.A2,B1:S.B1,B2:S.B2}:{A1:S.A1,B1:S.B1};
    startLocalMatch(v,vals,{target:ARF.target,filter:{bank:ARF.bank,chs:ARF.chs,lvs:ARF.lvs,mine:ARF.mine,trs:ARF.trs,grs:ARF.grs,tmul:ARF.tmul,calcIn:ARF.calcIn,clvs:ARF.clvs,star:ARF.star,ramp:ARF.ramp},items:true,spin:true}); };
}
