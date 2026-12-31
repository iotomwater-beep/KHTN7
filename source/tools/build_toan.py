import json
from data import Q
import data_x  # thêm câu nối x1–x7 vào Q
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
MACH=[
 {'id':'k1','no':'①','name':'Đại số, biến đổi','chs':['t7b','t8a','t8b','t9b','t9c','s2','x1','p1','p2','p3'],
  'core':'Biến đổi tương đương: viết một biểu thức thành dạng khác bằng nó để dễ tính, dễ giải.',
  'g':['Lớp 7: biểu thức đại số, đa thức một biến, nghiệm của đa thức.','Lớp 8: hằng đẳng thức, phân tích nhân tử, phân thức.','Lớp 9: căn thức, phương trình bậc hai, Viète (Bài 2 đề Sở).'],
  'ex':'x² − 4: lớp 7 tìm nghiệm ±2; lớp 8 viết (x − 2)(x + 2); lớp 9 giải x² = 4 và dùng Viète cho phương trình bậc hai.'},
 {'id':'k2','no':'②','name':'Tỉ số, tỉ lệ','chs':['t7a','t7f','t7g','t7h','t7i','t8d','t9d','x2'],
  'core':'So sánh hai đại lượng bằng tỉ số; khi nhiều tỉ số bằng nhau thì đặt chung bằng k.',
  'g':['Lớp 7: tỉ lệ thức, dãy tỉ số bằng nhau, chia theo tỉ lệ.','Lớp 8: định lí Thales, tam giác đồng dạng (các cạnh tỉ lệ).','Lớp 9: tỉ số lượng giác sin, cos, tan; hệ thức lượng trong tam giác vuông.'],
  'ex':'DE ∥ BC thì AD/AB = DE/BC (lớp 8) là một tỉ lệ thức (lớp 7); tan B = AC/AB (lớp 9) cũng là một tỉ số giữa hai cạnh.'},
 {'id':'k3','no':'③','name':'Hàm số','chs':['t8c','s1','x3'],
  'core':'Một đại lượng thay đổi theo đại lượng kia; mỗi x cho đúng một y, vẽ được thành đồ thị.',
  'g':['Lớp 7: đại lượng tỉ lệ thuận y = kx, tỉ lệ nghịch y = a/x (học trong Tỉ lệ thức · Dạng 4).','Lớp 8: hàm số bậc nhất y = ax + b, hệ số góc, đồ thị là đường thẳng.','Lớp 9: hàm số y = ax², parabol, giao điểm parabol và đường thẳng (Bài 1 đề Sở).'],
  'ex':'Tiền taxi y = 10x + 12 là hàm bậc nhất; tìm giao điểm của y = x² và y = 2x + 3 là giải phương trình bậc hai x² − 2x − 3 = 0.'},
 {'id':'k4','no':'④','name':'Phương trình, toán thực tế','chs':['t9a','s4','s6','x4'],
  'core':'Gọi ẩn và đặt điều kiện → lập phương trình (hệ phương trình) → giải → đối chiếu điều kiện, trả lời.',
  'g':['Lớp 7: tìm x trong tỉ lệ thức, bài toán chia theo tỉ lệ.','Lớp 8: phương trình bậc nhất, giải bài toán bằng cách lập phương trình.','Lớp 9: hệ phương trình, bất phương trình, phương trình bậc hai thực tế (Bài 4, 6 đề Sở).'],
  'ex':'"Chia 180 kg theo tỉ lệ 4 : 5" (lớp 7) và "tổng 40, hiệu 8" (hệ phương trình lớp 9) đều theo đúng 4 bước gọi ẩn – lập – giải – kết luận.'},
 {'id':'k5','no':'⑤','name':'Hình học phẳng','chs':['t7d','t9e','s7','x5','p5'],
  'core':'Chứng minh qua tam giác: tam giác bằng nhau, đồng dạng, vuông; góc và cạnh liên hệ với nhau.',
  'g':['Lớp 7: tam giác bằng nhau, quan hệ cạnh – góc, các đường đồng quy trong tam giác.','Lớp 8: tứ giác, định lí Pythagore (luyện ở mạch ② và trong chặng Lớp 8).','Lớp 9: đường tròn, góc nội tiếp, tứ giác nội tiếp, tiếp tuyến (Bài 7 đề Sở).'],
  'ex':'Tiếp tuyến vuông góc bán kính (lớp 9) tạo tam giác vuông, nên tính độ dài tiếp tuyến bằng Pythagore (lớp 8).'},
 {'id':'k6','no':'⑥','name':'Hình khối','chs':['t7e','t9f','s5','x6'],
  'core':'Hình thẳng đứng: V = S đáy × h; hình nhọn (chóp, nón): V = 1/3 S đáy × h.',
  'g':['Lớp 7: hình hộp chữ nhật, lập phương, lăng trụ đứng.','Lớp 8: hình chóp tam giác đều, tứ giác đều.','Lớp 9: hình trụ, hình nón, hình cầu (Bài 5 đề Sở).'],
  'ex':'Lăng trụ ↔ hình chóp, hình trụ ↔ hình nón: cùng đáy, cùng chiều cao thì thể tích hình nhọn bằng 1/3.'},
 {'id':'k7','no':'⑦','name':'Thống kê, xác suất','chs':['t7c','t8e','s3','x7','p4'],
  'core':'Đếm khả năng: xác suất = số kết quả thuận lợi : số kết quả có thể (khi các kết quả như nhau).',
  'g':['Lớp 7: biến cố chắc chắn, không thể, ngẫu nhiên; xác suất đơn giản.','Lớp 8: xác suất thực nghiệm, thu thập và biểu diễn dữ liệu.','Lớp 9: tần số, tần số tương đối, không gian mẫu (Bài 3 đề Sở).'],
  'ex':'Gieo hai đồng xu: liệt kê không gian mẫu {NN, NS, SN, SS} (lớp 9) rồi đếm như lớp 7: P(hai mặt ngửa) = 1/4.'}]
XCH={'x1':'Câu nối ① Đại số 7 → 8 → 9','x2':'Câu nối ② Tỉ số 7 → 8 → 9','x3':'Câu nối ③ Hàm số 7 → 8 → 9','x4':'Câu nối ④ Phương trình 7 → 8 → 9','x5':'Câu nối ⑤ Hình phẳng 7 → 8 → 9','x6':'Câu nối ⑥ Hình khối 7 → 8 → 9','x7':'Câu nối ⑦ Xác suất 7 → 8 → 9'}
used={c[0] for t in tracks for c in t['chs']}|set(XCH); assert {q[0] for q in ALL}<=used,({q[0] for q in ALL}-used)
src=open('/tmp/khtn7-fresh/source/src/toan.js',encoding='utf-8').read()
head=src[:src.index('const MATH_TR=')]; tail=src[src.index("const MATH=MATH_RAW"):]
mid=('const MATH_TR='+json.dumps([{**{k:v for k,v in t.items() if k!='chs'},'chs':[c[0] for c in t['chs']]} for t in tracks],ensure_ascii=False)+';\n'
     'const MATH_CH='+json.dumps({**{c[0]:{'name':c[1],'ic':c[2],'tip':c[3],'tr':t['id']} for t in tracks for c in t['chs']},**{k:{'name':v,'ic':'🔗','tip':'Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.','tr':'mx'} for k,v in XCH.items()}},ensure_ascii=False)+';\n'
     'const MATH_MACH='+json.dumps(MACH,ensure_ascii=False)+';\n'
     'const MATH_RAW='+json.dumps(ALL,ensure_ascii=False,indent=0)+';\n')
tail=tail.replace("""<div class="small muted">${cnt(c)} câu · ${pct(c)}</div></div>""","""<div class="small muted">${cnt(c)} câu · ${pct(c)}</div>${m.tip?`<details class="small" style="margin-top:4px"><summary class="muted" style="cursor:pointer">📘 Phương pháp giải</summary><div style="margin-top:4px">${esc(m.tip)}</div></details>`:''}</div>""")
assert 'Phương pháp giải' in tail or 'Phương pháp giải' in src
open('/tmp/khtn7-fresh/source/src/toan.js','w',encoding='utf-8').write(head+mid+tail)
from collections import Counter
c=Counter(q[0] for q in ALL); print(len(ALL), {k:c[k] for k in ['t7a','t7f','t7g','t7h','t7i']}, 'm7 total', sum(c[k] for k in tracks[0] and [x[0] for x in tracks[0]['chs']]))
