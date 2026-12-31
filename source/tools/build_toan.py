import json
from data import Q
from gen_tlt import OUT
# xếp 9 câu tỉ lệ thức cũ vào đúng dạng
remap={'Tìm x biết x/4':'t7f','Từ đẳng thức 3':'t7a','Tìm hai số x, y':'t7g','Ba lớp 7A':'t7h','tỉ lệ thuận với x':'t7h','tỉ lệ nghịch với x':'t7h','5 công nhân':'t7h','Mua 3 kg táo':'t7f','Tìm x, y, z biết x/2':'t7g'}
for q in Q:
    if q[0]=='t7a':
        k=[v for t,v in remap.items() if q[2].startswith(t) or t in q[2]]; assert k,q[2]; q[0]=k[0]
ALL=Q+OUT
tracks=[
 {'id':'m7','name':'Toán 7 · HK2','ic':'7️⃣','chs':[
   ('t7a','Tỉ lệ thức · Dạng 1: Lập tỉ lệ thức','①','Từ ad = bc (a, b, c, d ≠ 0) lập được 4 tỉ lệ thức: a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau.'),
   ('t7f','Tỉ lệ thức · Dạng 2: Tìm số hạng chưa biết','②','Từ a/b = c/d suy ra ad = bc, nên a = bc/d, d = bc/a… Khi ẩn xuất hiện ở cả hai mẫu, tích chéo có thể ra bình phương: (x + p)² = m² cho hai nghiệm.'),
   ('t7g','Tỉ lệ thức · Dạng 3: Tìm x, y, z (dãy tỉ số bằng nhau)','③','Có tổng/hiệu: x/a = y/b = z/c = (mx ± ny ± pz)/(ma ± nb ± pc). Có tích hoặc bình phương: đặt tỉ số chung bằng k (x = ak, y = bk…). Có ax = by = cz: chia cho BCNN(a, b, c).'),
   ('t7h','Tỉ lệ thức · Dạng 4: Chia theo tỉ lệ, toán thực tế','④','Gọi ẩn, đặt điều kiện; lập dãy tỉ số từ đề (tỉ lệ thuận: x/a = y/b; tỉ lệ nghịch: ax = by); dùng tổng, hiệu đã biết để tìm tỉ số chung; đối chiếu điều kiện rồi kết luận.'),
   ('t7i','Tỉ lệ thức · Dạng 5: Chứng minh tỉ lệ thức','⑤','Đặt a/b = c/d = k thì a = bk, c = dk. Thay vào hai vế, rút gọn: nếu hai vế ra cùng một biểu thức của k thì tỉ lệ thức đúng.'),
   ('t7b','Biểu thức đại số & đa thức một biến','✖️',''),('t7c','Biến cố & xác suất','🎲',''),('t7d','Quan hệ giữa các yếu tố trong tam giác','📐',''),('t7e','Hình khối trong thực tiễn','🧊','')]},
 {'id':'m8','name':'Lớp 8','ic':'8️⃣','chs':[('t8a','Đa thức, hằng đẳng thức, nhân tử','🧮',''),('t8b','Phân thức đại số','➗',''),('t8c','Phương trình & hàm số bậc nhất','📈',''),('t8d','Pythagore, tứ giác, Thales, đồng dạng','📐',''),('t8e','Dữ liệu & xác suất','📊','')]},
 {'id':'m9','name':'Lớp 9','ic':'9️⃣','chs':[('t9a','Hệ phương trình & bất phương trình','⚖️',''),('t9b','Căn thức','√',''),('t9c','Hàm số y = ax², PT bậc hai, Viète','📉',''),('t9d','Tỉ số lượng giác & hệ thức lượng','📏',''),('t9e','Đường tròn','⭕',''),('t9f','Hình trụ, nón, cầu & thống kê','🥫','')]},
 {'id':'ms','name':'Đề Sở TP.HCM','ic':'🏫','chs':[('s1','Bài 1 · Hàm số y = ax²','📉',''),('s2','Bài 2 · PT bậc hai & Viète','🔢',''),('s3','Bài 3 · Xác suất, thống kê thực tế','🎲',''),('s4','Bài 4 · Toán thực tế với biểu thức','💰',''),('s5','Bài 5 · Hình học thực tế','🥫',''),('s6','Bài 6 · PT, hệ PT, BPT thực tế','⚖️',''),('s7','Bài 7 · Hình học phẳng, đường tròn','⭕','')]},
 {'id':'mp','name':'PTNK','ic':'🎓','chs':[('p1','Đại số: biến đổi, PT, hệ, Viète','🧮',''),('p2','Bất đẳng thức & cực trị','📈',''),('p3','Số học','🔢',''),('p4','Tổ hợp: Dirichlet, đếm','🧩',''),('p5','Hình học nâng cao','⭕','')]}]
used={c[0] for t in tracks for c in t['chs']}; assert {q[0] for q in ALL}<=used,({q[0] for q in ALL}-used)
src=open('/tmp/khtn7-fresh/source/src/toan.js',encoding='utf-8').read()
head=src[:src.index('const MATH_TR=')]; tail=src[src.index("const MATH=MATH_RAW"):]
mid=('const MATH_TR='+json.dumps([{**{k:v for k,v in t.items() if k!='chs'},'chs':[c[0] for c in t['chs']]} for t in tracks],ensure_ascii=False)+';\n'
     'const MATH_CH='+json.dumps({c[0]:{'name':c[1],'ic':c[2],'tip':c[3],'tr':t['id']} for t in tracks for c in t['chs']},ensure_ascii=False)+';\n'
     'const MATH_RAW='+json.dumps(ALL,ensure_ascii=False,indent=0)+';\n')
tail=tail.replace("""<div class="small muted">${cnt(c)} câu · ${pct(c)}</div></div>""","""<div class="small muted">${cnt(c)} câu · ${pct(c)}</div>${m.tip?`<details class="small" style="margin-top:4px"><summary class="muted" style="cursor:pointer">📘 Phương pháp giải</summary><div style="margin-top:4px">${esc(m.tip)}</div></details>`:''}</div>""")
assert 'Phương pháp giải' in tail or 'Phương pháp giải' in src
open('/tmp/khtn7-fresh/source/src/toan.js','w',encoding='utf-8').write(head+mid+tail)
from collections import Counter
c=Counter(q[0] for q in ALL); print(len(ALL), {k:c[k] for k in ['t7a','t7f','t7g','t7h','t7i']}, 'm7 total', sum(c[k] for k in tracks[0] and [x[0] for x in tracks[0]['chs']]))
