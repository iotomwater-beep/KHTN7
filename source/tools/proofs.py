# Bài chứng minh hình học lớp 7 nhiều ý (kiểu bài hình trong đề tuyển sinh 10), tự soạn.
# Mỗi bài: đề a, b, c (+ d nâng cao), hình vẽ SVG sinh từ tọa độ, lời giải trình bày mẫu,
# ý mở rộng lớp 8/9 và 3 câu trắc nghiệm "chọn lí do" để luyện trên app.
from math import cos, sin, radians, hypot, sqrt

# ---------- hình học tọa độ ----------
def mid(a, b): return ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
def sub(a, b): return (a[0] - b[0], a[1] - b[1])
def add(a, b): return (a[0] + b[0], a[1] + b[1])
def mul(a, k): return (a[0] * k, a[1] * k)
def dot(a, b): return a[0] * b[0] + a[1] * b[1]
def dist(a, b): return hypot(a[0] - b[0], a[1] - b[1])
def foot(p, a, b):
    d = sub(b, a); t = dot(sub(p, a), d) / dot(d, d); return add(a, mul(d, t))
def inter(a, b, c, d):
    x1, y1 = a; x2, y2 = b; x3, y3 = c; x4, y4 = d
    den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / den
    py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / den
    return (px, py)
def along(a, b, L):
    d = sub(b, a); n = hypot(*d); return add(a, mul(d, L / n))
def ext(a, b, k): return add(a, mul(sub(b, a), k))  # điểm trên đường thẳng ab, a + k(b − a)
def ray(o, deg, L): return (o[0] + L * cos(radians(deg)), o[1] + L * sin(radians(deg)))
def perp_dir(a, b): d = sub(b, a); return (-d[1], d[0])
def incenter(A, B, C):
    a, b, c = dist(B, C), dist(A, C), dist(A, B); s = a + b + c
    return ((a * A[0] + b * B[0] + c * C[0]) / s, (a * A[1] + b * B[1] + c * C[1]) / s)
def circum(A, B, C):
    m1, m2 = mid(A, B), mid(A, C)
    return inter(m1, add(m1, perp_dir(A, B)), m2, add(m2, perp_dir(A, C)))
def ortho(A, B, C):
    return inter(A, foot(A, B, C), B, foot(B, A, C))

# ---------- vẽ SVG ----------
def svg(fig, W=260, H=210):
    P = fig['pts']; xs = [p[0] for p in P.values()]; ys = [p[1] for p in P.values()]
    mnx, mxx, mny, mxy = min(xs), max(xs), min(ys), max(ys)
    m = 22; s = min((W - 2 * m) / max(mxx - mnx, 1e-6), (H - 2 * m) / max(mxy - mny, 1e-6))
    w = (mxx - mnx) * s + 2 * m; h = (mxy - mny) * s + 2 * m
    T = lambda p: (m + (p[0] - mnx) * s, m + (mxy - p[1]) * s)
    cx = sum(T(p)[0] for p in P.values()) / len(P); cy = sum(T(p)[1] for p in P.values()) / len(P)
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}" style="max-width:100%;height:auto" font-family="Times New Roman,serif">']
    def line(a, b, dash=False, extend=0):
        p, q = T(P[a]), T(P[b])
        if extend:
            d = (q[0] - p[0], q[1] - p[1]); n = hypot(*d) or 1
            p = (p[0] - d[0] / n * extend, p[1] - d[1] / n * extend); q = (q[0] + d[0] / n * extend, q[1] + d[1] / n * extend)
        out.append(f'<line x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{q[0]:.1f}" y2="{q[1]:.1f}" stroke="#222" stroke-width="1.4"{" stroke-dasharray=\"4 3\"" if dash else ""}/>')
    for a, b in fig.get('seg', []): line(a, b)
    for a, b in fig.get('dash', []): line(a, b, True)
    for a, b in fig.get('long', []): line(a, b, False, 14)
    for v, a, b in fig.get('right', []):
        V, A, B = T(P[v]), T(P[a]), T(P[b]); k = 7
        ua = ((A[0] - V[0]) / dist(A, V), (A[1] - V[1]) / dist(A, V)); ub = ((B[0] - V[0]) / dist(B, V), (B[1] - V[1]) / dist(B, V))
        p1 = (V[0] + ua[0] * k, V[1] + ua[1] * k); p2 = (p1[0] + ub[0] * k, p1[1] + ub[1] * k); p3 = (V[0] + ub[0] * k, V[1] + ub[1] * k)
        out.append(f'<polyline points="{p1[0]:.1f},{p1[1]:.1f} {p2[0]:.1f},{p2[1]:.1f} {p3[0]:.1f},{p3[1]:.1f}" fill="none" stroke="#222" stroke-width="1"/>')
    for gi, grp in enumerate(fig.get('tick', [])):
        for a, b in grp:
            p, q = T(P[a]), T(P[b]); mm = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); d = (q[0] - p[0], q[1] - p[1]); n = hypot(*d)
            u = (d[0] / n, d[1] / n); nv = (-u[1], u[0])
            for j in range(gi + 1):
                off = (j - gi / 2) * 3.5; c = (mm[0] + u[0] * off, mm[1] + u[1] * off)
                out.append(f'<line x1="{c[0] - nv[0] * 4:.1f}" y1="{c[1] - nv[1] * 4:.1f}" x2="{c[0] + nv[0] * 4:.1f}" y2="{c[1] + nv[1] * 4:.1f}" stroke="#c00" stroke-width="1.2"/>')
    for name, p in P.items():
        if name in fig.get('hide', []): continue
        X, Y = T(p)
        if name not in fig.get('nodot', []): out.append(f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="1.8" fill="#222"/>')
        dx, dy = X - cx, Y - cy; n = hypot(dx, dy) or 1
        ox, oy = fig.get('lab', {}).get(name, (dx / n * 11, dy / n * 11))
        out.append(f'<text x="{X + ox:.1f}" y="{Y + oy + 4:.1f}" font-size="13" text-anchor="middle" font-style="italic">{name}</text>')
    out.append('</svg>')
    return ''.join(out)

PR = []
def pr(id, grp, lv, title, de, fig, sol, ext, mcq):
    PR.append(dict(id=id, grp=grp, lv=lv, title=title, de=de, fig=svg(fig), sol=sol, ext=ext, mcq=mcq))

CASES = ['c.c.c', 'c.g.c', 'g.c.g', 'cạnh huyền – góc nhọn', 'cạnh huyền – cạnh góc vuông']
def case_q(stem, ok, ex):
    return [stem, ok, [c for c in CASES if c != ok][:3], ex]

# =============================== NHÓM A: tam giác bằng nhau, tam giác cân ===============================
A, B, C = (0, 8), (-6, 0), (6, 0); M = (0, 0); H = foot(M, A, B); K = foot(M, A, C)
pr('A1', 'A', 2, 'Tam giác cân và trung điểm cạnh đáy',
   ['Cho tam giác ABC cân tại A, M là trung điểm của BC.',
    'a) Chứng minh ΔABM = ΔACM.', 'b) Chứng minh AM ⊥ BC.',
    'c) Kẻ MH ⊥ AB (H ∈ AB), MK ⊥ AC (K ∈ AC). Chứng minh MH = MK.'],
   dict(pts=dict(A=A, B=B, C=C, M=M, H=H, K=K), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('A', 'M'), ('M', 'H'), ('M', 'K')],
        right=[('M', 'A', 'C'), ('H', 'M', 'A'), ('K', 'M', 'A')], tick=[[('A', 'B'), ('A', 'C')], [('B', 'M'), ('M', 'C')]]),
   [('a', ['Xét ΔABM và ΔACM có:', 'AB = AC (ΔABC cân tại A)', 'MB = MC (M là trung điểm BC)', 'AM là cạnh chung', 'Do đó ΔABM = ΔACM (c.c.c).']),
    ('b', ['Từ câu a: ∠AMB = ∠AMC (hai góc tương ứng).', 'Mà ∠AMB + ∠AMC = 180° (hai góc kề bù)', 'nên ∠AMB = ∠AMC = 90°, tức AM ⊥ BC.']),
    ('c', ['Xét ΔMHB vuông tại H và ΔMKC vuông tại K có:', 'MB = MC (giả thiết)', '∠B = ∠C (ΔABC cân tại A)', 'Do đó ΔMHB = ΔMKC (cạnh huyền – góc nhọn), suy ra MH = MK.'])],
   'Lớp 8 (định lí Pythagore): nếu AB = 10 cm, BC = 12 cm thì BM = 6 cm, AM² = AB² − BM² = 100 − 36 = 64, nên AM = 8 cm.',
   [case_q('Bài A1, ý a: ΔABM = ΔACM theo trường hợp nào?', 'c.c.c', 'Ba cặp cạnh bằng nhau: AB = AC, MB = MC, AM chung.'),
    ['Bài A1, ý b: vì sao ∠AMB = 90°?', 'Hai góc AMB, AMC bằng nhau và kề bù', ['Vì M là trung điểm BC', 'Vì AB = AC', 'Vì tam giác ABM cân'], 'Hai góc bằng nhau có tổng 180° thì mỗi góc bằng 90°.'],
    case_q('Bài A1, ý c: ΔMHB = ΔMKC theo trường hợp nào?', 'cạnh huyền – góc nhọn', 'Hai tam giác vuông có cạnh huyền MB = MC và góc nhọn ∠B = ∠C.')])

A, B, C = (1, 6), (-3, 0), (9, 0); D = add(mul(B, dist(A, C) / (dist(A, B) + dist(A, C))), mul(C, dist(A, B) / (dist(A, B) + dist(A, C))))
E = along(A, C, dist(A, B)); I = inter(A, D, B, E)
pr('A2', 'A', 2, 'Tia phân giác và điểm lấy trên cạnh',
   ['Cho tam giác ABC có AB < AC. Tia phân giác của góc A cắt BC tại D. Trên cạnh AC lấy điểm E sao cho AE = AB.',
    'a) Chứng minh ΔABD = ΔAED.', 'b) Chứng minh DB = DE.',
    'c) Gọi I là giao điểm của AD và BE. Chứng minh AD ⊥ BE và I là trung điểm của BE.'],
   dict(pts=dict(A=A, B=B, C=C, D=D, E=E, I=I), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('A', 'D'), ('D', 'E'), ('B', 'E')],
        right=[('I', 'A', 'E')], tick=[[('A', 'B'), ('A', 'E')]]),
   [('a', ['Xét ΔABD và ΔAED có:', 'AB = AE (giả thiết)', '∠BAD = ∠EAD (AD là tia phân giác góc A)', 'AD là cạnh chung', 'Do đó ΔABD = ΔAED (c.g.c).']),
    ('b', ['Từ câu a suy ra DB = DE (hai cạnh tương ứng).']),
    ('c', ['Xét ΔABI và ΔAEI có: AB = AE, ∠BAI = ∠EAI, AI chung, nên ΔABI = ΔAEI (c.g.c).', 'Suy ra IB = IE (I là trung điểm BE) và ∠AIB = ∠AIE.', 'Mà ∠AIB + ∠AIE = 180° nên ∠AIB = 90°, tức AD ⊥ BE.', '(Cách khác: AB = AE và DB = DE nên AD là đường trung trực của BE.)'])],
   'Lớp 8 (tính chất đường phân giác): DB/DC = AB/AC. Nếu AB = 6 cm, AC = 9 cm, BC = 10 cm thì DB = 10 · 6/15 = 4 cm.',
   [case_q('Bài A2, ý a: ΔABD = ΔAED theo trường hợp nào?', 'c.g.c', 'Hai cạnh AB = AE, AD chung và góc xen giữa ∠BAD = ∠EAD.'),
    ['Bài A2: vì sao AD là đường trung trực của BE?', 'A và D đều cách đều B và E', ['AD là tia phân giác góc A', 'AB < AC', 'D nằm giữa B và C'], 'AB = AE và DB = DE, nên A và D cùng nằm trên trung trực của BE.'],
    ['Bài A2, ý c: từ ΔABI = ΔAEI suy ra điều gì?', 'IB = IE và ∠AIB = ∠AIE', ['AB = AC', 'ΔABE đều', 'DB = DC'], 'Các cạnh và góc tương ứng của hai tam giác bằng nhau thì bằng nhau.']])

A, B, C = (0, 0), (0, 6), (8, 0); D = along(B, C, 6); E = inter(D, add(D, perp_dir(B, C)), A, C)
pr('A3', 'A', 2, 'Tam giác vuông, lấy điểm sao cho BD = BA',
   ['Cho tam giác ABC vuông tại A (AB < AC). Trên cạnh BC lấy điểm D sao cho BD = BA. Đường thẳng vuông góc với BC tại D cắt AC tại E.',
    'a) Chứng minh ΔABE = ΔDBE.', 'b) Chứng minh BE là tia phân giác của góc ABC và BE là đường trung trực của AD.',
    'c) So sánh AE và EC.'],
   dict(pts=dict(A=A, B=B, C=C, D=D, E=E), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('B', 'E'), ('D', 'E')], dash=[('A', 'D')],
        right=[('A', 'B', 'C'), ('D', 'E', 'C')], tick=[[('B', 'A'), ('B', 'D')]]),
   [('a', ['Xét ΔABE vuông tại A và ΔDBE vuông tại D có:', 'BE là cạnh huyền chung', 'BA = BD (giả thiết)', 'Do đó ΔABE = ΔDBE (cạnh huyền – cạnh góc vuông).']),
    ('b', ['Từ câu a: ∠ABE = ∠DBE nên BE là tia phân giác của góc ABC.', 'Cũng từ câu a: EA = ED; lại có BA = BD.', 'Vậy B và E cùng cách đều A và D, nên BE là đường trung trực của AD.']),
    ('c', ['Từ câu a: AE = DE.', 'Tam giác EDC vuông tại D nên cạnh huyền EC là cạnh lớn nhất: DE < EC.', 'Vậy AE < EC.'])],
   'Lớp 8: nếu AB = 6 cm, AC = 8 cm thì BC = 10 cm, DC = 4 cm. Đặt AE = DE = x thì EC = 8 − x; trong ΔEDC vuông: x² + 4² = (8 − x)², giải ra x = 3 cm.',
   [case_q('Bài A3, ý a: ΔABE = ΔDBE theo trường hợp nào?', 'cạnh huyền – cạnh góc vuông', 'Hai tam giác vuông có cạnh huyền BE chung và cạnh góc vuông BA = BD.'),
    ['Bài A3, ý c: vì sao DE < EC?', 'EC là cạnh huyền của tam giác vuông EDC', ['Vì D nằm giữa B và C', 'Vì BE là tia phân giác', 'Vì AB < AC'], 'Trong tam giác vuông, cạnh huyền là cạnh lớn nhất.'],
    ['Bài A3, ý b: BE là trung trực của AD vì', 'BA = BD và EA = ED', ['BE ⊥ AC', 'BE là tia phân giác góc B', 'E nằm trên AC'], 'Hai điểm B, E cùng cách đều hai đầu đoạn AD.']])

A, B, C, M, N = (0, 6), (-3, 0), (3, 0), (-7, 0), (7, 0); H = foot(B, A, M); K = foot(C, A, N)
pr('A4', 'A', 3, 'Kéo dài cạnh đáy của tam giác cân',
   ['Cho tam giác ABC cân tại A. Trên tia đối của tia BC lấy điểm M, trên tia đối của tia CB lấy điểm N sao cho BM = CN.',
    'a) Chứng minh tam giác AMN cân.', 'b) Kẻ BH ⊥ AM (H ∈ AM), CK ⊥ AN (K ∈ AN). Chứng minh BH = CK.',
    'c) Chứng minh AH = AK và HK // BC.'],
   dict(pts=dict(A=A, B=B, C=C, M=M, N=N, H=H, K=K), seg=[('A', 'B'), ('A', 'C'), ('M', 'N'), ('A', 'M'), ('A', 'N'), ('B', 'H'), ('C', 'K')], dash=[('H', 'K')],
        right=[('H', 'B', 'A'), ('K', 'C', 'A')], tick=[[('A', 'B'), ('A', 'C')], [('M', 'B'), ('C', 'N')]]),
   [('a', ['∠ABC = ∠ACB (ΔABC cân) nên hai góc kề bù với chúng bằng nhau: ∠ABM = ∠ACN.', 'Xét ΔABM và ΔACN có: AB = AC, ∠ABM = ∠ACN, BM = CN.', 'Do đó ΔABM = ΔACN (c.g.c), suy ra AM = AN, tức ΔAMN cân tại A.']),
    ('b', ['Xét ΔBHM vuông tại H và ΔCKN vuông tại K có:', 'BM = CN (giả thiết), ∠M = ∠N (ΔAMN cân tại A)', 'Do đó ΔBHM = ΔCKN (cạnh huyền – góc nhọn), suy ra BH = CK.']),
    ('c', ['Từ câu b: HM = KN. Mà AM = AN nên AH = AM − HM = AN − KN = AK.', 'ΔAHK cân tại A nên ∠AHK = (180° − ∠A)/2; ΔAMN cân tại A nên ∠AMN = (180° − ∠A)/2.', 'Vậy ∠AHK = ∠AMN, hai góc này ở vị trí đồng vị nên HK // MN, tức HK // BC.'])],
   'Lớp 9: gọi O là giao điểm của HB và KC. Vì ∠AHO = ∠AKO = 90° nên bốn điểm A, H, O, K cùng nằm trên đường tròn đường kính AO.',
   [case_q('Bài A4, ý a: ΔABM = ΔACN theo trường hợp nào?', 'c.g.c', 'AB = AC, ∠ABM = ∠ACN (kề bù với hai góc bằng nhau), BM = CN.'),
    ['Bài A4, ý a: vì sao ∠ABM = ∠ACN?', 'Chúng kề bù với hai góc đáy bằng nhau của ΔABC', ['Chúng đối đỉnh', 'Chúng so le trong', 'Vì BM = CN'], '∠ABM = 180° − ∠ABC, ∠ACN = 180° − ∠ACB và ∠ABC = ∠ACB.'],
    ['Bài A4, ý c: HK // BC vì', '∠AHK = ∠AMN ở vị trí đồng vị', ['∠AHK = ∠AKH', 'AH = AK', 'BH = CK'], 'Hai góc đồng vị bằng nhau thì hai đường thẳng song song.']])

A, B, C = (0, 0), (0, 5), (7, 0); M = mid(B, C); D = ext(A, M, 2)
pr('A5', 'A', 2, 'Kéo dài trung tuyến gấp đôi',
   ['Cho tam giác ABC vuông tại A, M là trung điểm của BC. Trên tia đối của tia MA lấy điểm D sao cho MD = MA.',
    'a) Chứng minh ΔAMB = ΔDMC.', 'b) Chứng minh AB // CD và CD ⊥ AC.',
    'c) Chứng minh ΔABC = ΔCDA, từ đó suy ra AM = BC/2.'],
   dict(pts=dict(A=A, B=B, C=C, M=M, D=D), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('A', 'D'), ('C', 'D')], dash=[('B', 'D')],
        right=[('A', 'B', 'C'), ('C', 'A', 'D')], tick=[[('B', 'M'), ('M', 'C')], [('A', 'M'), ('M', 'D')]]),
   [('a', ['Xét ΔAMB và ΔDMC có:', 'MA = MD (giả thiết), ∠AMB = ∠DMC (đối đỉnh), MB = MC (M là trung điểm BC)', 'Do đó ΔAMB = ΔDMC (c.g.c).']),
    ('b', ['Từ câu a: ∠BAM = ∠CDM, hai góc này ở vị trí so le trong nên AB // CD.', 'Mà AB ⊥ AC nên CD ⊥ AC.']),
    ('c', ['Xét ΔABC và ΔCDA có: AB = CD (từ câu a), ∠BAC = ∠DCA = 90°, AC chung.', 'Do đó ΔABC = ΔCDA (c.g.c), suy ra BC = DA.', 'Mà AM = AD/2 nên AM = BC/2.'])],
   'Lớp 8: tứ giác ABDC là hình chữ nhật. Kết quả “trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền” dùng rất nhiều ở lớp 9. Nếu AB = 6 cm, AC = 8 cm thì BC = 10 cm và AM = 5 cm.',
   [case_q('Bài A5, ý a: ΔAMB = ΔDMC theo trường hợp nào?', 'c.g.c', 'MA = MD, góc đối đỉnh ∠AMB = ∠DMC, MB = MC.'),
    ['Bài A5, ý b: AB // CD vì', '∠BAM = ∠CDM ở vị trí so le trong', ['AB = CD', 'M là trung điểm BC', 'AB ⊥ AC'], 'Hai góc so le trong bằng nhau thì hai đường thẳng song song.'],
    ['Bài A5: kết luận quan trọng rút ra ở ý c là', 'Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền', ['Trung tuyến bằng cạnh góc vuông', 'Ba trung tuyến bằng nhau', 'AM ⊥ BC'], 'AM = BC/2 trong tam giác vuông tại A.']])

B, C, H, A = (0, 0), (14, 0), (5, 0), (5, 12); D = (5, -12)
pr('A6', 'A', 3, 'Đường cao và điểm đối xứng',
   ['Cho tam giác ABC nhọn có AB < AC, đường cao AH. Trên tia đối của tia HA lấy điểm D sao cho HD = HA.',
    'a) Chứng minh BC là đường trung trực của AD và ΔABC = ΔDBC.', 'b) Chứng minh HB < HC.',
    'c) So sánh ∠BAH và ∠CAH.'],
   dict(pts=dict(A=A, B=B, C=C, H=H, D=D), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('A', 'D'), ('B', 'D'), ('C', 'D')],
        right=[('H', 'A', 'C')], tick=[[('A', 'H'), ('H', 'D')]]),
   [('a', ['BC ⊥ AD tại H và HA = HD nên BC là đường trung trực của AD.', 'Suy ra BA = BD, CA = CD (điểm trên trung trực cách đều hai đầu đoạn thẳng).', 'Xét ΔABC và ΔDBC có: BA = BD, CA = CD, BC chung, nên ΔABC = ΔDBC (c.c.c).']),
    ('b', ['AB, AC là hai đường xiên kẻ từ A đến BC, HB, HC là hình chiếu tương ứng.', 'AB < AC nên HB < HC (đường xiên nhỏ hơn thì hình chiếu nhỏ hơn).']),
    ('c', ['AB < AC nên ∠C < ∠B (góc đối diện cạnh nhỏ hơn thì nhỏ hơn).', 'Trong ΔABH vuông: ∠BAH = 90° − ∠B; trong ΔACH vuông: ∠CAH = 90° − ∠C.', 'Vì ∠C < ∠B nên ∠BAH < ∠CAH.'])],
   'Lớp 8: nếu AB = 13 cm, AC = 15 cm, BC = 14 cm thì từ AB² − HB² = AC² − HC² tính được HB = 5 cm, AH = 12 cm; diện tích tứ giác ABDC = 2 · (14 · 12 : 2) = 168 cm².',
   [case_q('Bài A6, ý a: ΔABC = ΔDBC theo trường hợp nào?', 'c.c.c', 'BA = BD, CA = CD (tính chất trung trực) và BC chung.'),
    ['Bài A6, ý b: vì sao HB < HC?', 'Đường xiên AB nhỏ hơn đường xiên AC', ['Vì H là trung điểm AD', 'Vì ∠B < ∠C', 'Vì AH ⊥ BC'], 'Đường xiên nhỏ hơn thì có hình chiếu nhỏ hơn.'],
    ['Bài A6, ý c: kết quả so sánh đúng là', '∠BAH < ∠CAH', ['∠BAH > ∠CAH', '∠BAH = ∠CAH', 'Không so sánh được'], '∠BAH = 90° − ∠B, ∠CAH = 90° − ∠C và ∠C < ∠B.']])

O = (0, 0); X = (9, 0); Y = ray(O, 64, 9); Mt = ray(O, 32, 6); Ap = foot(Mt, O, X); Bp = foot(Mt, O, Y)
Cp = inter(Ap, Mt, O, Y); Dp = inter(Bp, Mt, O, X); X = (Dp[0] + 1.5, 0); Y = ray(O, 64, dist(O, Cp) + 1.5)
pr('A7', 'A', 3, 'Điểm trên tia phân giác của một góc',
   ['Cho góc nhọn xOy, M là một điểm trên tia phân giác Ot của góc đó. Kẻ MA ⊥ Ox (A ∈ Ox), MB ⊥ Oy (B ∈ Oy).',
    'a) Chứng minh MA = MB và OA = OB.', 'b) Chứng minh OM là đường trung trực của AB.',
    'c) Tia AM cắt Oy tại C, tia BM cắt Ox tại D. Chứng minh MC = MD và tam giác OCD cân.'],
   dict(pts=dict(O=O, x=X, y=Y, M=Mt, A=Ap, B=Bp, C=Cp, D=Dp), seg=[('O', 'x'), ('O', 'y'), ('O', 'M'), ('A', 'C'), ('B', 'D')], dash=[('A', 'B')],
        right=[('A', 'O', 'M'), ('B', 'O', 'M')], hide=[], nodot=['x', 'y']),
   [('a', ['Xét ΔOAM vuông tại A và ΔOBM vuông tại B có:', 'OM là cạnh huyền chung, ∠AOM = ∠BOM (Ot là tia phân giác)', 'Do đó ΔOAM = ΔOBM (cạnh huyền – góc nhọn), suy ra MA = MB và OA = OB.']),
    ('b', ['OA = OB và MA = MB nên O và M cùng cách đều A và B.', 'Vậy OM là đường trung trực của AB.']),
    ('c', ['Xét ΔAMD vuông tại A và ΔBMC vuông tại B có:', 'MA = MB (câu a), ∠AMD = ∠BMC (đối đỉnh)', 'Do đó ΔAMD = ΔBMC (g.c.g), suy ra MD = MC và AD = BC.', 'Mà OA = OB nên OD = OA + AD = OB + BC = OC, tức ΔOCD cân tại O.'])],
   'Lớp 9: ∠OAM = ∠OBM = 90° nên bốn điểm O, A, M, B cùng nằm trên đường tròn đường kính OM.',
   [case_q('Bài A7, ý a: ΔOAM = ΔOBM theo trường hợp nào?', 'cạnh huyền – góc nhọn', 'Cạnh huyền OM chung và góc nhọn ∠AOM = ∠BOM.'),
    case_q('Bài A7, ý c: ΔAMD = ΔBMC theo trường hợp nào?', 'g.c.g', 'Góc vuông tại A và B, cạnh MA = MB, góc đối đỉnh ∠AMD = ∠BMC.'),
    ['Bài A7: điều nào sau đây đúng với mọi điểm M trên tia phân giác của góc xOy?', 'M cách đều hai cạnh Ox và Oy', ['M cách đều O và A', 'OM ⊥ Ox', 'M là trung điểm AB'], 'Đây là tính chất điểm nằm trên tia phân giác của một góc.']])

A, B = (0, 0), (0, 5); C = (5 * sqrt(3), 0); D = along(B, C, 5); E = foot(D, A, C)
pr('A8', 'A', 2, 'Tam giác vuông có một góc 60°',
   ['Cho tam giác ABC vuông tại A có ∠B = 60°. Trên cạnh BC lấy điểm D sao cho BD = BA.',
    'a) Chứng minh tam giác ABD đều.', 'b) Chứng minh DA = DC, từ đó suy ra BC = 2AB.',
    'c) Kẻ DE ⊥ AC (E ∈ AC). Chứng minh E là trung điểm của AC.'],
   dict(pts=dict(A=A, B=B, C=C, D=D, E=E), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('A', 'D'), ('D', 'E')],
        right=[('A', 'B', 'C'), ('E', 'D', 'C')], tick=[[('B', 'A'), ('B', 'D')]]),
   [('a', ['ΔABD có BA = BD nên cân tại B, lại có ∠B = 60° nên ΔABD đều.']),
    ('b', ['ΔABD đều nên ∠BAD = 60°, suy ra ∠DAC = 90° − 60° = 30°.', 'Trong ΔABC: ∠C = 90° − 60° = 30°.', 'Vậy ∠DAC = ∠C nên ΔDAC cân tại D: DA = DC.', 'Do đó BC = BD + DC = AB + AD = AB + AB = 2AB.']),
    ('c', ['ΔDAC cân tại D có DE là đường cao nên DE cũng là đường trung tuyến.', 'Vậy E là trung điểm của AC.', '(Hoặc: ΔDEA = ΔDEC theo cạnh huyền – cạnh góc vuông.)'])],
   'Lớp 8–9: nếu AB = 5 cm thì BC = 10 cm, AC² = 100 − 25 = 75 nên AC = 5√3 cm (lớp 9 viết AC = AB · tan 60°).',
   [['Bài A8, ý a: ΔABD đều vì', 'ΔABD cân tại B và có một góc 60°', ['ΔABD có ba góc nhọn', 'AD là trung tuyến', 'BD = DC'], 'Tam giác cân có một góc 60° là tam giác đều.'],
    ['Bài A8, ý b: số đo ∠DAC là', '30°', ['60°', '45°', '90°'], '∠DAC = ∠BAC − ∠BAD = 90° − 60° = 30°.'],
    ['Bài A8: kết luận quan trọng của bài là', 'Trong tam giác vuông có góc 30°, cạnh đối diện góc 30° bằng nửa cạnh huyền', ['Cạnh huyền bằng tổng hai cạnh góc vuông', 'Hai cạnh góc vuông bằng nhau', 'Trung tuyến bằng cạnh góc vuông'], 'AB đối diện góc C = 30° và AB = BC/2.']])

A, B, C = (0, 8), (-4, 0), (4, 0); H = foot(B, A, C); K = foot(C, A, B); I = inter(B, H, C, K)
pr('A9', 'A', 2, 'Hai đường cao của tam giác cân',
   ['Cho tam giác ABC cân tại A, các đường cao BH (H ∈ AC) và CK (K ∈ AB) cắt nhau tại I.',
    'a) Chứng minh BH = CK.', 'b) Chứng minh tam giác IBC cân và AI ⊥ BC.', 'c) Chứng minh KH // BC.'],
   dict(pts=dict(A=A, B=B, C=C, H=H, K=K, I=I), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('B', 'H'), ('C', 'K')], dash=[('A', 'I'), ('K', 'H')],
        right=[('H', 'B', 'C'), ('K', 'C', 'B')], tick=[[('A', 'B'), ('A', 'C')]]),
   [('a', ['Xét ΔBHC vuông tại H và ΔCKB vuông tại K có:', 'BC là cạnh huyền chung, ∠HCB = ∠KBC (ΔABC cân)', 'Do đó ΔBHC = ΔCKB (cạnh huyền – góc nhọn), suy ra BH = CK.']),
    ('b', ['Từ câu a: ∠HBC = ∠KCB, tức ∠IBC = ∠ICB, nên ΔIBC cân tại I: IB = IC.', 'AB = AC và IB = IC nên AI là đường trung trực của BC, do đó AI ⊥ BC.', '(Hoặc: I là trực tâm nên AI là đường cao thứ ba.)']),
    ('c', ['Từ câu a: CH = BK, mà AC = AB nên AH = AK, ΔAKH cân tại A.', '∠AKH = (180° − ∠A)/2 = ∠ABC, hai góc đồng vị nên KH // BC.'])],
   'Lớp 9: ∠BKC = ∠BHC = 90° nên bốn điểm B, K, H, C cùng nằm trên đường tròn đường kính BC.',
   [case_q('Bài A9, ý a: ΔBHC = ΔCKB theo trường hợp nào?', 'cạnh huyền – góc nhọn', 'Cạnh huyền BC chung, góc nhọn ∠HCB = ∠KBC.'),
    ['Bài A9: điểm I là', 'trực tâm của ΔABC', ['trọng tâm của ΔABC', 'tâm đường tròn nội tiếp', 'trung điểm của BH'], 'I là giao điểm của hai đường cao.'],
    ['Bài A9, ý b: vì sao AI ⊥ BC?', 'A và I cùng cách đều B và C', ['Vì BH = CK', 'Vì KH // BC', 'Vì ∠A nhọn'], 'AB = AC và IB = IC nên AI là trung trực của BC.']])

A, B, C, D = (-5, 2), (5, -2), (-2, -4), (2, 4); O = (0, 0); M = ext(A, C, 0.45); N = ext(B, D, 0.45)
pr('A10', 'A', 2, 'Hai đoạn thẳng cắt nhau tại trung điểm',
   ['Cho hai đoạn thẳng AB và CD cắt nhau tại O, O là trung điểm của mỗi đoạn.',
    'a) Chứng minh ΔAOC = ΔBOD và AC // BD.', 'b) Trên AC lấy M, trên BD lấy N sao cho AM = BN. Chứng minh ΔAOM = ΔBON.',
    'c) Chứng minh ba điểm M, O, N thẳng hàng và O là trung điểm của MN.'],
   dict(pts=dict(A=A, B=B, C=C, D=D, O=O, M=M, N=N), seg=[('A', 'B'), ('C', 'D'), ('A', 'C'), ('B', 'D')], dash=[('M', 'N')],
        tick=[[('A', 'O'), ('O', 'B')], [('C', 'O'), ('O', 'D')], [('A', 'M'), ('B', 'N')]]),
   [('a', ['Xét ΔAOC và ΔBOD có: OA = OB, ∠AOC = ∠BOD (đối đỉnh), OC = OD.', 'Do đó ΔAOC = ΔBOD (c.g.c), suy ra ∠OAC = ∠OBD.', 'Hai góc này so le trong nên AC // BD.']),
    ('b', ['Xét ΔAOM và ΔBON có: OA = OB, ∠OAM = ∠OBN (câu a), AM = BN.', 'Do đó ΔAOM = ΔBON (c.g.c).']),
    ('c', ['Từ câu b: OM = ON và ∠AOM = ∠BON.', 'Mà ∠AOM + ∠MOB = 180° (kề bù, vì A, O, B thẳng hàng) nên ∠BON + ∠MOB = 180°.', 'Vậy ba điểm M, O, N thẳng hàng; kết hợp OM = ON suy ra O là trung điểm MN.'])],
   'Lớp 8: tứ giác ACBD có hai đường chéo cắt nhau tại trung điểm mỗi đường nên là hình bình hành.',
   [case_q('Bài A10, ý a: ΔAOC = ΔBOD theo trường hợp nào?', 'c.g.c', 'OA = OB, góc đối đỉnh, OC = OD.'),
    ['Bài A10, ý c: để chứng minh M, O, N thẳng hàng ta chứng minh', '∠MOB + ∠BON = 180°', ['OM = ON', 'AM = BN', 'AC // BD'], 'Hai tia OM, ON tạo thành góc bẹt thì M, O, N thẳng hàng.'],
    ['Bài A10: tứ giác ACBD (học ở lớp 8) là', 'hình bình hành', ['hình thang cân', 'hình chữ nhật', 'hình thoi'], 'Hai đường chéo cắt nhau tại trung điểm mỗi đường.']])

# =============================== NHÓM B: đường đồng quy, trung trực, phân giác, trọng tâm ===============================
A, B, C = (1, 7), (-4, 0), (6, 0); Mm = mid(A, C); Nn = mid(A, B); G = ((A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3); P = mid(B, C); E = ext(G, Mm, 2)
pr('B1', 'B', 2, 'Trọng tâm và điểm đối xứng qua trung điểm',
   ['Cho tam giác ABC, hai đường trung tuyến BM và CN cắt nhau tại G. Tia AG cắt BC tại P.',
    'a) Chứng minh P là trung điểm của BC và AG = 2GP.', 'b) Trên tia đối của tia MG lấy điểm E sao cho ME = MG. Chứng minh AE = CG và AE // CG.',
    'c) Chứng minh G là trung điểm của BE.'],
   dict(pts=dict(A=A, B=B, C=C, M=Mm, N=Nn, G=G, P=P, E=E), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('B', 'E'), ('C', 'N'), ('A', 'P'), ('A', 'E')], dash=[('C', 'E')],
        tick=[[('A', 'M'), ('M', 'C')], [('G', 'M'), ('M', 'E')]]),
   [('a', ['G là giao điểm của hai trung tuyến nên G là trọng tâm ΔABC.', 'Ba trung tuyến đồng quy tại G nên AP là trung tuyến, P là trung điểm BC.', 'Theo tính chất trọng tâm: AG = 2/3 AP, GP = 1/3 AP, nên AG = 2GP.']),
    ('b', ['Xét ΔAME và ΔCMG có: MA = MC, ∠AME = ∠CMG (đối đỉnh), ME = MG.', 'Do đó ΔAME = ΔCMG (c.g.c), suy ra AE = CG và ∠MAE = ∠MCG.', 'Hai góc này so le trong nên AE // CG.']),
    ('c', ['G là trọng tâm nên BG = 2/3 BM và GM = 1/3 BM, suy ra BG = 2GM.', 'Mà GE = GM + ME = 2GM nên BG = GE, G là trung điểm BE.'])],
   'Lớp 8: tứ giác AGCE có hai đường chéo cắt nhau tại trung điểm M nên là hình bình hành.',
   [['Bài B1: G là giao điểm của hai trung tuyến nên G là', 'trọng tâm của tam giác', ['trực tâm của tam giác', 'tâm đường tròn nội tiếp', 'trung điểm của BM'], 'Giao điểm của các đường trung tuyến là trọng tâm.'],
    ['Bài B1, ý c: tỉ số BG : GM bằng', '2 : 1', ['1 : 2', '3 : 1', '1 : 1'], 'BG = 2/3 BM, GM = 1/3 BM.'],
    case_q('Bài B1, ý b: ΔAME = ΔCMG theo trường hợp nào?', 'c.g.c', 'MA = MC, góc đối đỉnh, ME = MG.')])

A, B, C = (0, 9), (-4, 0), (4, 0); Mm = mid(A, C); Nn = mid(A, B); G = (0, 3)
pr('B2', 'B', 2, 'Trung tuyến của tam giác cân',
   ['Cho tam giác ABC cân tại A, hai đường trung tuyến BM và CN cắt nhau tại G.',
    'a) Chứng minh BM = CN.', 'b) Chứng minh tam giác GBC cân.', 'c) Chứng minh AG ⊥ BC.'],
   dict(pts=dict(A=A, B=B, C=C, M=Mm, N=Nn, G=G), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('B', 'M'), ('C', 'N')], dash=[('A', 'G'), ('M', 'N')],
        tick=[[('A', 'N'), ('N', 'B'), ('A', 'M'), ('M', 'C')]]),
   [('a', ['AB = AC nên BN = AB/2 = AC/2 = CM.', 'Xét ΔBNC và ΔCMB có: BN = CM, ∠NBC = ∠MCB (ΔABC cân), BC chung.', 'Do đó ΔBNC = ΔCMB (c.g.c), suy ra CN = BM.']),
    ('b', ['G là trọng tâm nên GB = 2/3 BM, GC = 2/3 CN. Mà BM = CN nên GB = GC, ΔGBC cân tại G.']),
    ('c', ['AB = AC và GB = GC nên A và G cùng nằm trên đường trung trực của BC.', 'Vậy AG là đường trung trực của BC, do đó AG ⊥ BC.'])],
   'Lớp 8 (đường trung bình): MN // BC và MN = BC/2. Nếu BC = 8 cm thì MN = 4 cm.',
   [case_q('Bài B2, ý a: ΔBNC = ΔCMB theo trường hợp nào?', 'c.g.c', 'BN = CM, ∠NBC = ∠MCB, BC chung.'),
    ['Bài B2, ý b: vì sao GB = GC?', 'GB = 2/3 BM, GC = 2/3 CN và BM = CN', ['Vì G là trực tâm', 'Vì AB = AC', 'Vì MN // BC'], 'Dùng tính chất trọng tâm.'],
    ['Bài B2, ý c: AG ⊥ BC vì', 'AG là đường trung trực của BC', ['AG là trung tuyến của ΔABM', 'G nằm giữa B và M', 'MN = BC/2'], 'A và G cùng cách đều B và C.']])

B, C = (0, 0), (8, 0); ax = 51 / 16; A = (ax, sqrt(36 - ax * ax)); I = incenter(A, B, C); Hh = foot(I, B, C); Kk = foot(I, A, B); D = inter(B, I, A, C); E = inter(C, I, A, B)
pr('B3', 'B', 3, 'Giao điểm hai đường phân giác',
   ['Cho tam giác ABC, các tia phân giác BD và CE cắt nhau tại I.',
    'a) Chứng minh I cách đều ba cạnh của tam giác và AI là tia phân giác của góc A.', 'b) Biết ∠A = 70°, tính ∠BIC.',
    'c) Kẻ IH ⊥ BC (H ∈ BC), IK ⊥ AB (K ∈ AB). Chứng minh BH = BK.'],
   dict(pts=dict(A=A, B=B, C=C, I=I, H=Hh, K=Kk, D=D, E=E), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('B', 'D'), ('C', 'E'), ('I', 'H'), ('I', 'K')], dash=[('A', 'I')],
        right=[('H', 'I', 'C'), ('K', 'I', 'A')], lab={'K': (2, -12), 'E': (-12, 6)}),
   [('a', ['I nằm trên tia phân giác của góc B nên I cách đều AB và BC.', 'I nằm trên tia phân giác của góc C nên I cách đều CA và CB.', 'Vậy I cách đều ba cạnh; I cách đều AB và AC nên I nằm trên tia phân giác góc A.']),
    ('b', ['∠B + ∠C = 180° − 70° = 110°, nên ∠IBC + ∠ICB = 110° : 2 = 55°.', 'Trong ΔIBC: ∠BIC = 180° − 55° = 125°.']),
    ('c', ['Xét ΔBHI vuông tại H và ΔBKI vuông tại K có: BI là cạnh huyền chung, ∠HBI = ∠KBI.', 'Do đó ΔBHI = ΔBKI (cạnh huyền – góc nhọn), suy ra BH = BK.'])],
   'Lớp 9 (đường tròn nội tiếp, tiếp tuyến): BH = (AB + BC − AC)/2. Với AB = 6, BC = 8, AC = 7 thì BH = 3,5. Công thức này chứng minh được ngay bằng lớp 7: kẻ thêm IL ⊥ AC rồi dùng các cặp đoạn bằng nhau như ý c.',
   [['Bài B3, ý b: công thức tính nhanh ∠BIC là', '∠BIC = 90° + ∠A/2', ['∠BIC = 180° − ∠A', '∠BIC = 2∠A', '∠BIC = 90° − ∠A/2'], '∠BIC = 180° − (180° − ∠A)/2 = 90° + ∠A/2.'],
    case_q('Bài B3, ý c: ΔBHI = ΔBKI theo trường hợp nào?', 'cạnh huyền – góc nhọn', 'Cạnh huyền BI chung, ∠HBI = ∠KBI.'),
    ['Bài B3: điểm I cách đều', 'ba cạnh của tam giác', ['ba đỉnh của tam giác', 'hai đỉnh B và C', 'trung điểm ba cạnh'], 'Giao điểm ba đường phân giác cách đều ba cạnh.']])

A, B, C = (1, 7), (-3, 0), (5, 0); O = circum(A, B, C); Mm = mid(B, C)
pr('B4', 'B', 3, 'Giao điểm các đường trung trực',
   ['Cho tam giác ABC nhọn. Các đường trung trực của AB và AC cắt nhau tại O. Gọi M là trung điểm của BC.',
    'a) Chứng minh OA = OB = OC và OM ⊥ BC.', 'b) Chứng minh các tam giác OAB, OBC, OCA cân.',
    'c) Chứng minh ∠OBC = 90° − ∠BAC.'],
   dict(pts=dict(A=A, B=B, C=C, O=O, M=Mm), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('O', 'A'), ('O', 'B'), ('O', 'C'), ('O', 'M')],
        right=[('M', 'O', 'C')], tick=[[('B', 'M'), ('M', 'C')]]),
   [('a', ['O nằm trên trung trực của AB nên OA = OB; O nằm trên trung trực của AC nên OA = OC.', 'Vậy OA = OB = OC. Vì OB = OC nên O nằm trên trung trực của BC.', 'Mà M là trung điểm BC nên OM là đường trung trực của BC, OM ⊥ BC.']),
    ('b', ['Từ OA = OB = OC suy ra các tam giác OAB, OBC, OCA cân tại O.']),
    ('c', ['Đặt ∠OAB = ∠OBA = x, ∠OBC = ∠OCB = y, ∠OCA = ∠OAC = z (các tam giác cân).', 'Tổng ba góc ΔABC: 2x + 2y + 2z = 180°, nên x + y + z = 90°.', 'Vậy ∠OBC = y = 90° − (x + z) = 90° − ∠BAC.'])],
   'Lớp 9 (góc ở tâm): ∠BOC = 180° − 2∠OBC = 2∠BAC. O là tâm đường tròn ngoại tiếp ΔABC; đây là kiến thức nền của bài hình trong đề tuyển sinh 10.',
   [['Bài B4: O cách đều', 'ba đỉnh của tam giác', ['ba cạnh của tam giác', 'A và M', 'trung điểm ba cạnh'], 'Giao điểm các đường trung trực cách đều ba đỉnh.'],
    ['Bài B4, ý c: nếu ∠BAC = 50° thì ∠OBC bằng', '40°', ['50°', '25°', '80°'], '∠OBC = 90° − 50° = 40°.'],
    ['Bài B4, ý a: vì sao O nằm trên trung trực của BC?', 'Vì OB = OC', ['Vì OA = OB', 'Vì M là trung điểm BC', 'Vì ΔABC nhọn'], 'Điểm cách đều hai đầu đoạn thẳng thì nằm trên trung trực của đoạn đó.']])

A, B, C = (1, 7), (-3, 0), (6, 0); D = foot(B, A, C); E = foot(C, A, B); H = inter(B, D, C, E); F = foot(A, B, C)
pr('B5', 'B', 2, 'Trực tâm của tam giác nhọn',
   ['Cho tam giác ABC nhọn, các đường cao BD (D ∈ AC) và CE (E ∈ AB) cắt nhau tại H.',
    'a) Chứng minh AH ⊥ BC.', 'b) Chứng minh ∠ABD = ∠ACE.', 'c) Biết ∠BAC = 60°, tính ∠BHC.'],
   dict(pts=dict(A=A, B=B, C=C, D=D, E=E, H=H, F=F), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('B', 'D'), ('C', 'E')], dash=[('A', 'F')],
        right=[('D', 'B', 'C'), ('E', 'C', 'B'), ('F', 'A', 'C')]),
   [('a', ['BD và CE là hai đường cao cắt nhau tại H nên H là trực tâm ΔABC.', 'Ba đường cao đồng quy nên AH là đường cao thứ ba: AH ⊥ BC.']),
    ('b', ['Trong ΔABD vuông tại D: ∠ABD = 90° − ∠A.', 'Trong ΔACE vuông tại E: ∠ACE = 90° − ∠A.', 'Vậy ∠ABD = ∠ACE (cùng phụ với góc A).']),
    ('c', ['∠HBC + ∠HCB = (∠B − ∠ABD) + (∠C − ∠ACE) = ∠B + ∠C − 2(90° − ∠A) = 120° − 60° = 60°.', 'Vậy ∠BHC = 180° − 60° = 120° (tổng quát: ∠BHC = 180° − ∠A).'])],
   'Lớp 8: ΔADB ∽ ΔAEC nên AD · AC = AE · AB. Lớp 9: ∠BDC = ∠BEC = 90° nên B, E, D, C cùng nằm trên đường tròn đường kính BC (dạng “tứ giác nội tiếp” có trong ý a của đề TP.HCM).',
   [['Bài B5: H là', 'trực tâm của ΔABC', ['trọng tâm của ΔABC', 'tâm đường tròn ngoại tiếp', 'trung điểm BD'], 'Giao của hai đường cao là trực tâm.'],
    ['Bài B5, ý b: ∠ABD = ∠ACE vì', 'cùng phụ với góc A', ['đối đỉnh', 'so le trong', 'ΔABC cân'], 'Mỗi góc bằng 90° − ∠A.'],
    ['Bài B5, ý c: với ∠A = 60°, ∠BHC bằng', '120°', ['60°', '150°', '90°'], '∠BHC = 180° − ∠A = 120°.']])

A, B, C = (0, 0), (0, 6), (8, 0); F = mid(A, C); Mm = inter(F, add(F, (0, 1)), B, C)
pr('B6', 'B', 2, 'Trung trực cắt cạnh huyền',
   ['Cho tam giác ABC vuông tại A. Đường trung trực của AC cắt AC tại F và cắt BC tại M.',
    'a) Chứng minh MA = MC.', 'b) Chứng minh ∠MAB = ∠MBA, từ đó suy ra M là trung điểm của BC.',
    'c) Chứng minh AM = BC/2.'],
   dict(pts=dict(A=A, B=B, C=C, F=F, M=Mm), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('F', 'M'), ('A', 'M')],
        right=[('A', 'B', 'C'), ('F', 'M', 'C')], tick=[[('A', 'F'), ('F', 'C')]]),
   [('a', ['M nằm trên đường trung trực của AC nên MA = MC.']),
    ('b', ['ΔMAC cân tại M nên ∠MAC = ∠C.', '∠MAB = 90° − ∠MAC = 90° − ∠C, và ∠MBA = ∠B = 90° − ∠C.', 'Vậy ∠MAB = ∠MBA, ΔMAB cân tại M: MA = MB.', 'Từ MB = MA = MC suy ra M là trung điểm BC.']),
    ('c', ['MA = MB = MC = BC/2.'])],
   'Lớp 9: M cách đều A, B, C nên M là tâm đường tròn ngoại tiếp tam giác vuông ABC (tâm là trung điểm cạnh huyền). Nếu AB = 6, AC = 8 thì bán kính R = 5.',
   [['Bài B6, ý a: MA = MC vì', 'M nằm trên trung trực của AC', ['M là trung điểm BC', 'AM ⊥ BC', 'ΔABC vuông'], 'Điểm trên trung trực cách đều hai đầu đoạn thẳng.'],
    ['Bài B6, ý b: ∠MBA bằng', '90° − ∠C', ['∠C', '90°', '2∠C'], 'Trong tam giác vuông ABC hai góc nhọn phụ nhau.'],
    ['Bài B6: tâm đường tròn đi qua ba đỉnh của tam giác vuông là', 'trung điểm cạnh huyền', ['đỉnh góc vuông', 'trọng tâm', 'giao ba đường phân giác'], 'MA = MB = MC.']])

A, B, C = (1, 6), (-2, 0), (8, 0); Mm = mid(B, C); D = ext(A, Mm, 2)
pr('B7', 'B', 3, 'Trung tuyến và bất đẳng thức',
   ['Cho tam giác ABC có AB < AC, AM là đường trung tuyến. Trên tia đối của tia MA lấy điểm D sao cho MD = MA.',
    'a) Chứng minh CD = AB và ∠MAB > ∠MAC.', 'b) Chứng minh AM < (AB + AC)/2.',
    'c) Chứng minh AM > (AB + AC − BC)/2.'],
   dict(pts=dict(A=A, B=B, C=C, M=Mm, D=D), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('A', 'D'), ('C', 'D')],
        tick=[[('B', 'M'), ('M', 'C')], [('A', 'M'), ('M', 'D')]]),
   [('a', ['ΔAMB = ΔDMC (c.g.c: MA = MD, góc đối đỉnh, MB = MC) nên CD = AB và ∠MAB = ∠MDC.', 'Trong ΔACD: CD = AB < AC nên ∠CAD < ∠CDA (góc đối diện cạnh nhỏ hơn thì nhỏ hơn).', 'Vậy ∠MAC < ∠MDC = ∠MAB.']),
    ('b', ['Trong ΔACD: AD < AC + CD = AC + AB (bất đẳng thức tam giác).', 'Mà AD = 2AM nên AM < (AB + AC)/2.']),
    ('c', ['Trong ΔABM: AM > AB − BM. Trong ΔACM: AM > AC − CM.', 'Cộng lại: 2AM > AB + AC − (BM + CM) = AB + AC − BC.', 'Vậy AM > (AB + AC − BC)/2.'])],
   'Lớp 8: tứ giác ABDC là hình bình hành. Kĩ thuật “kéo dài trung tuyến gấp đôi” dùng rất nhiều trong đề học sinh giỏi và đề chuyên.',
   [['Bài B7, ý b: bất đẳng thức tam giác dùng trong ΔACD là', 'AD < AC + CD', ['AD > AC + CD', 'AC < AD − CD', 'CD > AC + AD'], 'Mỗi cạnh nhỏ hơn tổng hai cạnh kia.'],
    ['Bài B7, ý a: trong ΔACD, vì CD < AC nên', '∠CAD < ∠CDA', ['∠CAD > ∠CDA', '∠ACD < ∠CAD', '∠CDA = ∠CAD'], 'Góc đối diện cạnh nhỏ hơn thì nhỏ hơn: CD đối diện ∠CAD, AC đối diện ∠CDA.'],
    ['Bài B7: với AB = 5, AC = 9, BC = 8, độ dài AM nằm trong khoảng', 'từ 3 đến 7', ['từ 1 đến 3', 'từ 7 đến 11', 'từ 8 đến 14'], '(5 + 9 − 8)/2 = 3 < AM < (5 + 9)/2 = 7.']])

A, B, C = (0, 2), (-5, 0), (5, 0); D = foot(B, A, C); E = foot(C, A, B); H = inter(B, D, C, E)
pr('B8', 'B', 3, 'Tam giác có góc tù và trực tâm',
   ['Cho tam giác ABC có góc A tù. Kẻ BD vuông góc với đường thẳng AC (D thuộc tia đối của tia AC), CE vuông góc với đường thẳng AB (E thuộc tia đối của tia AB). Hai đường thẳng BD và CE cắt nhau tại H.',
    'a) Chứng minh A là trực tâm của tam giác HBC.', 'b) Chứng minh HA ⊥ BC.', 'c) Chứng minh ∠ABD = ∠ACE.'],
   dict(pts=dict(A=A, B=B, C=C, D=D, E=E, H=H), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('B', 'H'), ('C', 'H'), ('A', 'D'), ('A', 'E')], dash=[('H', 'A')],
        right=[('D', 'B', 'A'), ('E', 'C', 'A')]),
   [('a', ['Trong ΔHBC: CA ⊥ HB (vì AC ⊥ BD tại D) nên CA là một đường cao.', 'BA ⊥ HC (vì AB ⊥ CE tại E) nên BA là một đường cao.', 'Hai đường cao cắt nhau tại A, nên A là trực tâm ΔHBC.']),
    ('b', ['A là trực tâm ΔHBC nên HA là đường cao thứ ba: HA ⊥ BC.']),
    ('c', ['∠BAD = ∠CAE (đối đỉnh).', 'ΔABD vuông tại D: ∠ABD = 90° − ∠BAD; ΔACE vuông tại E: ∠ACE = 90° − ∠CAE.', 'Vậy ∠ABD = ∠ACE.'])],
   'Lớp 9: ∠BDC = ∠BEC = 90° nên B, C, D, E cùng nằm trên đường tròn đường kính BC.',
   [['Bài B8: trong tam giác có góc tù, trực tâm nằm', 'ngoài tam giác', ['trong tam giác', 'trên cạnh lớn nhất', 'tại đỉnh góc tù'], 'Hai đường cao kẻ từ hai đỉnh góc nhọn nằm ngoài tam giác.'],
    ['Bài B8, ý a: trong ΔHBC, A là', 'trực tâm', ['trọng tâm', 'giao điểm ba đường phân giác', 'giao điểm ba đường trung trực'], 'CA và BA là hai đường cao của ΔHBC.'],
    ['Bài B8, ý c: ∠BAD = ∠CAE vì', 'hai góc đối đỉnh', ['hai góc kề bù', 'hai góc so le trong', 'ΔABC cân'], 'Tia AD đối tia AC, tia AE đối tia AB.']])

A, B, C = (1, 7), (-4, 0), (6, 0); Mm = mid(B, C); G = ((A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3); N = inter(B, G, A, C); K = ext(G, Mm, 2)
pr('B9', 'B', 3, 'Trọng tâm và bất đẳng thức',
   ['Cho tam giác ABC, trung tuyến AM. Trên đoạn AM lấy điểm G sao cho AG = 2GM. Tia BG cắt AC tại N.',
    'a) Chứng minh G là trọng tâm tam giác ABC và N là trung điểm AC.', 'b) Trên tia đối của tia MG lấy điểm K sao cho MK = MG. Chứng minh BK = CG và GK = AG.',
    'c) Chứng minh AG < BG + CG.'],
   dict(pts=dict(A=A, B=B, C=C, M=Mm, G=G, N=N, K=K), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('A', 'K'), ('B', 'N'), ('B', 'K'), ('C', 'G')],
        tick=[[('B', 'M'), ('M', 'C')], [('G', 'M'), ('M', 'K')]]),
   [('a', ['G nằm trên trung tuyến AM và AG = 2GM, tức AG = 2/3 AM, nên G là trọng tâm ΔABC.', 'Do đó BG là trung tuyến, N là trung điểm AC.']),
    ('b', ['ΔBMK = ΔCMG (c.g.c: MB = MC, góc đối đỉnh, MK = MG) nên BK = CG.', 'GK = GM + MK = 2GM = AG.']),
    ('c', ['Trong ΔBGK: GK < BG + BK.', 'Thay GK = AG, BK = CG được AG < BG + CG.'])],
   'Lớp 8: tứ giác BGCK là hình bình hành. Bất đẳng thức này cho thấy ba đoạn GA, GB, GC luôn là độ dài ba cạnh của một tam giác.',
   [['Bài B9, ý a: G là trọng tâm vì', 'G nằm trên trung tuyến AM và AG = 2/3 AM', ['G nằm giữa A và M', 'GB = GC', 'BG ⊥ AC'], 'Đây là cách nhận biết trọng tâm.'],
    case_q('Bài B9, ý b: ΔBMK = ΔCMG theo trường hợp nào?', 'c.g.c', 'MB = MC, góc đối đỉnh, MK = MG.'),
    ['Bài B9, ý c: bất đẳng thức tam giác áp dụng cho tam giác nào?', 'ΔBGK', ['ΔABC', 'ΔAGN', 'ΔBMG'], 'GK < BG + BK, rồi thay GK = AG, BK = CG.']])

A, B, C = (0, 0), (0, 6), (8, 0); bd = (0 + 6 * 8 / 16, 0); D = (3, 0); E = foot(D, B, C); Fp = inter(E, D, A, B)
pr('B10', 'B', 3, 'Tia phân giác trong tam giác vuông',
   ['Cho tam giác ABC vuông tại A, tia phân giác của góc B cắt AC tại D. Kẻ DE ⊥ BC (E ∈ BC). Đường thẳng ED cắt đường thẳng BA tại F.',
    'a) Chứng minh ΔABD = ΔEBD và DA < DC.', 'b) Chứng minh ΔADF = ΔEDC, từ đó suy ra BF = BC.',
    'c) Chứng minh BD ⊥ FC.'],
   dict(pts=dict(A=A, B=B, C=C, D=D, E=E, F=Fp), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('B', 'D'), ('D', 'E'), ('A', 'F'), ('D', 'F')], dash=[('F', 'C')],
        right=[('A', 'B', 'C'), ('E', 'D', 'C')]),
   [('a', ['ΔABD vuông tại A và ΔEBD vuông tại E có: BD chung, ∠ABD = ∠EBD.', 'Do đó ΔABD = ΔEBD (cạnh huyền – góc nhọn), suy ra DA = DE, BA = BE.', 'ΔDEC vuông tại E nên DE < DC (cạnh huyền lớn nhất). Vậy DA < DC.']),
    ('b', ['ΔADF vuông tại A và ΔEDC vuông tại E có: DA = DE, ∠ADF = ∠EDC (đối đỉnh).', 'Do đó ΔADF = ΔEDC (g.c.g), suy ra AF = EC.', 'Vậy BF = BA + AF = BE + EC = BC.']),
    ('c', ['Trong ΔBFC: CA ⊥ BF và FE ⊥ BC là hai đường cao, cắt nhau tại D.', 'Nên D là trực tâm ΔBFC, do đó BD ⊥ FC.', '(Hoặc: ΔBFC cân tại B, BD là phân giác nên cũng là đường cao.)'])],
   'Lớp 9: ∠BAD = ∠BED = 90° nên A, E cùng nằm trên đường tròn đường kính BD.',
   [case_q('Bài B10, ý b: ΔADF = ΔEDC theo trường hợp nào?', 'g.c.g', 'Góc vuông, cạnh DA = DE, góc đối đỉnh ∠ADF = ∠EDC.'),
    ['Bài B10, ý c: D là', 'trực tâm của ΔBFC', ['trọng tâm của ΔBFC', 'trung điểm FC', 'tâm đường tròn nội tiếp ΔBFC'], 'D là giao của hai đường cao CA và FE.'],
    ['Bài B10, ý a: vì sao DE < DC?', 'DC là cạnh huyền của ΔDEC vuông tại E', ['Vì BD là phân giác', 'Vì AB < BC', 'Vì DA = DE'], 'Cạnh huyền là cạnh lớn nhất trong tam giác vuông.']])

# =============================== NHÓM C: tổng hợp kiểu đề thi ===============================
B, C, H, A, D = (0, 0), (10, 0), (3, 0), (3, 6), (6, 0); E = foot(C, A, D); K = inter(A, H, C, E)
pr('C1', 'C', 3, 'Đường cao, điểm đối xứng và trực tâm',
   ['Cho tam giác ABC nhọn (AB < AC), đường cao AH. Trên đoạn HC lấy điểm D sao cho HD = HB. Kẻ CE vuông góc với đường thẳng AD (E thuộc đường thẳng AD).',
    'a) Chứng minh ΔAHB = ΔAHD và tam giác ABD cân.', 'b) Chứng minh ∠ECD = ∠BAH.',
    'c) Gọi K là giao điểm của AH và CE. Chứng minh DK ⊥ AC.'],
   dict(pts=dict(A=A, B=B, C=C, H=H, D=D, E=E, K=K), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('A', 'H'), ('A', 'E'), ('C', 'E'), ('H', 'K'), ('K', 'E')], dash=[('D', 'K')],
        right=[('H', 'A', 'C'), ('E', 'C', 'A')], tick=[[('B', 'H'), ('H', 'D')]]),
   [('a', ['ΔAHB và ΔAHD vuông tại H có: AH chung, HB = HD.', 'Do đó ΔAHB = ΔAHD (c.g.c), suy ra AB = AD: ΔABD cân tại A.']),
    ('b', ['Từ câu a: ∠BAH = ∠DAH.', 'ΔAHD vuông: ∠DAH = 90° − ∠ADH. ΔCED vuông: ∠ECD = 90° − ∠EDC.', '∠ADH = ∠EDC (đối đỉnh) nên ∠ECD = ∠DAH = ∠BAH.']),
    ('c', ['Xét ΔADC: AH ⊥ DC và CE ⊥ AD là hai đường cao, cắt nhau tại K.', 'Vậy K là trực tâm ΔADC, nên DK ⊥ AC.'])],
   'Lớp 9: ∠AHC = ∠AEC = 90° nên A, H, E, C cùng nằm trên đường tròn đường kính AC (tứ giác AHEC nội tiếp), giống ý a bài hình đề TP.HCM 2025.',
   [['Bài C1, ý a: tam giác ABD cân tại', 'A', ['B', 'D', 'H'], 'AB = AD (hai cạnh tương ứng).'],
    ['Bài C1, ý b: ∠ADH = ∠EDC vì', 'hai góc đối đỉnh', ['hai góc kề bù', 'ΔABD cân', 'AH ⊥ BC'], 'Tia DA đối tia DE, tia DH đối tia DC.'],
    ['Bài C1, ý c: K là trực tâm của tam giác nào?', 'ΔADC', ['ΔABC', 'ΔABD', 'ΔAHC'], 'AH và CE là hai đường cao của ΔADC.']])

A, B, C = (0, 0), (0, 6), (8, 0); H = foot(A, B, C); D = along(B, C, 6); K = foot(D, A, C)
pr('C2', 'C', 3, 'Tam giác vuông, đường cao và tia phân giác',
   ['Cho tam giác ABC vuông tại A (AB < AC), đường cao AH. Trên cạnh BC lấy điểm D sao cho BD = BA.',
    'a) Chứng minh ∠BAD = ∠BDA.', 'b) Chứng minh AD là tia phân giác của góc HAC.',
    'c) Kẻ DK ⊥ AC (K ∈ AC). Chứng minh AH = AK.'],
   dict(pts=dict(A=A, B=B, C=C, H=H, D=D, K=K), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('A', 'H'), ('A', 'D'), ('D', 'K')],
        right=[('A', 'B', 'C'), ('H', 'A', 'C'), ('K', 'D', 'C')], tick=[[('B', 'A'), ('B', 'D')]]),
   [('a', ['BA = BD nên ΔBAD cân tại B, suy ra ∠BAD = ∠BDA.']),
    ('b', ['ΔAHD vuông tại H: ∠HAD = 90° − ∠BDA.', '∠DAC = 90° − ∠BAD (vì ∠BAC = 90°).', 'Mà ∠BAD = ∠BDA nên ∠HAD = ∠DAC: AD là tia phân giác góc HAC.']),
    ('c', ['ΔAHD vuông tại H và ΔAKD vuông tại K có: AD chung, ∠HAD = ∠KAD.', 'Do đó ΔAHD = ΔAKD (cạnh huyền – góc nhọn), suy ra AH = AK.'])],
   'Lớp 8–9: AB = 6, AC = 8 thì BC = 10, AH = AB · AC : BC = 4,8 (tính diện tích hai cách); lớp 9 có hệ thức AB² = BH · BC nên BH = 3,6.',
   [['Bài C2, ý a: ΔBAD cân tại', 'B', ['A', 'D', 'H'], 'BA = BD.'],
    ['Bài C2, ý b: ∠HAD và ∠DAC cùng bằng', '90° trừ đi hai góc bằng nhau ∠BDA và ∠BAD', ['góc B', 'góc C', 'nửa góc BAC'], '∠HAD = 90° − ∠BDA, ∠DAC = 90° − ∠BAD.'],
    case_q('Bài C2, ý c: ΔAHD = ΔAKD theo trường hợp nào?', 'cạnh huyền – góc nhọn', 'Cạnh huyền AD chung, ∠HAD = ∠KAD.')])

A, B, C = (0, 8), (-5, 0), (5, 0); Mm = (0, 0); D = foot(Mm, A, B); E = foot(Mm, A, C)
O = inter(B, add(B, perp_dir(A, B)), C, add(C, perp_dir(A, C)))
pr('C3', 'C', 3, 'Tam giác cân và hai đường vuông góc tại B, C',
   ['Cho tam giác ABC cân tại A, M là trung điểm của BC. Kẻ MD ⊥ AB (D ∈ AB), ME ⊥ AC (E ∈ AC).',
    'a) Chứng minh MD = ME và AD = AE.', 'b) Chứng minh AM là đường trung trực của DE, từ đó suy ra DE // BC.',
    'c) Đường thẳng vuông góc với AB tại B và đường thẳng vuông góc với AC tại C cắt nhau tại O. Chứng minh ba điểm A, M, O thẳng hàng.'],
   dict(pts=dict(A=A, B=B, C=C, M=Mm, D=D, E=E, O=O), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('A', 'O'), ('M', 'D'), ('M', 'E'), ('B', 'O'), ('C', 'O')], dash=[('D', 'E')],
        right=[('D', 'M', 'A'), ('E', 'M', 'A'), ('B', 'A', 'O'), ('C', 'A', 'O')], tick=[[('B', 'M'), ('M', 'C')]]),
   [('a', ['ΔMDB vuông tại D và ΔMEC vuông tại E có: MB = MC, ∠B = ∠C.', 'Do đó ΔMDB = ΔMEC (cạnh huyền – góc nhọn): MD = ME, BD = CE.', 'AD = AB − BD = AC − CE = AE.']),
    ('b', ['AD = AE và MD = ME nên AM là đường trung trực của DE, AM ⊥ DE.', 'ΔABC cân có AM là trung tuyến nên AM ⊥ BC.', 'DE và BC cùng vuông góc với AM nên DE // BC.']),
    ('c', ['ΔABO vuông tại B và ΔACO vuông tại C có: AO chung, AB = AC.', 'Do đó ΔABO = ΔACO (cạnh huyền – cạnh góc vuông), suy ra OB = OC.', 'O, A, M đều cách đều B và C (AB = AC, MB = MC, OB = OC) nên cùng nằm trên trung trực của BC: A, M, O thẳng hàng.'])],
   'Lớp 9: OB ⊥ AB, OC ⊥ AC và OB = OC nên AB, AC là hai tiếp tuyến của đường tròn (O; OB) kẻ từ A — đúng dạng “hai tiếp tuyến cắt nhau” trong đề tuyển sinh, và OA ⊥ BC như bước chứng minh “OA là trung trực của BC” trong đề TP.HCM 2025.',
   [case_q('Bài C3, ý c: ΔABO = ΔACO theo trường hợp nào?', 'cạnh huyền – cạnh góc vuông', 'Cạnh huyền AO chung, cạnh góc vuông AB = AC.'),
    ['Bài C3, ý b: DE // BC vì', 'DE và BC cùng vuông góc với AM', ['DE = BC', 'AD = AE', 'MD = ME'], 'Hai đường thẳng cùng vuông góc với một đường thẳng thì song song.'],
    ['Bài C3, ý c: A, M, O thẳng hàng vì', 'cả ba điểm cùng nằm trên trung trực của BC', ['AO là phân giác', 'MD = ME', 'BO ⊥ AB'], 'Mỗi điểm đều cách đều B và C.']])

O = (0, 0); X = (9, 0); Y = ray(O, 55, 9); A = (7, 0); B = ray(O, 55, 7); H = foot(A, O, Y); K = foot(B, O, X); I = inter(A, H, B, K)
pr('C4', 'C', 2, 'Hai đường vuông góc trong một góc',
   ['Cho góc nhọn xOy. Trên Ox lấy điểm A, trên Oy lấy điểm B sao cho OA = OB. Kẻ AH ⊥ Oy (H ∈ Oy), BK ⊥ Ox (K ∈ Ox); AH cắt BK tại I.',
    'a) Chứng minh AH = BK và OH = OK.', 'b) Chứng minh OI là tia phân giác của góc xOy.',
    'c) Chứng minh tam giác IAB cân và OI ⊥ AB.'],
   dict(pts=dict(O=O, x=X, y=Y, A=A, B=B, H=H, K=K, I=I), seg=[('O', 'x'), ('O', 'y'), ('A', 'H'), ('B', 'K'), ('O', 'I')], dash=[('A', 'B')],
        right=[('H', 'A', 'O'), ('K', 'B', 'O')], tick=[[('O', 'A'), ('O', 'B')]], nodot=['x', 'y']),
   [('a', ['ΔOHA vuông tại H và ΔOKB vuông tại K có: OA = OB, ∠O chung.', 'Do đó ΔOHA = ΔOKB (cạnh huyền – góc nhọn): AH = BK, OH = OK.']),
    ('b', ['ΔOHI vuông tại H và ΔOKI vuông tại K có: OI chung, OH = OK.', 'Do đó ΔOHI = ΔOKI (cạnh huyền – cạnh góc vuông), suy ra ∠HOI = ∠KOI: OI là tia phân giác góc xOy.']),
    ('c', ['Từ câu b: IH = IK; mà AH = BK nên IA = AH − IH = BK − IK = IB: ΔIAB cân tại I.', 'OA = OB và IA = IB nên OI là trung trực của AB: OI ⊥ AB.'])],
   'Lớp 9: ∠AHB = ∠AKB = 90° nên A, B, H, K cùng nằm trên đường tròn đường kính AB.',
   [case_q('Bài C4, ý a: ΔOHA = ΔOKB theo trường hợp nào?', 'cạnh huyền – góc nhọn', 'Cạnh huyền OA = OB, góc nhọn O chung.'),
    case_q('Bài C4, ý b: ΔOHI = ΔOKI theo trường hợp nào?', 'cạnh huyền – cạnh góc vuông', 'Cạnh huyền OI chung, cạnh góc vuông OH = OK.'),
    ['Bài C4, ý c: OI ⊥ AB vì', 'O và I cùng cách đều A và B', ['OI là phân giác góc O', 'AH = BK', 'I là trực tâm ΔOAB'], 'OI là đường trung trực của AB.']])

B, C = (0, 0), (10, 0); A = inter(B, ray(B, 70, 1), C, ray(C, 145, 1)); H = foot(A, B, C); E = (2 * H[0] - B[0], 0)
pr('C5', 'C', 3, 'Tam giác có góc B gấp đôi góc C',
   ['Cho tam giác ABC có ∠B = 2∠C, đường cao AH. Trên đoạn HC lấy điểm E sao cho HE = HB.',
    'a) Chứng minh AB = AE và ∠AEB = ∠B.', 'b) Chứng minh tam giác AEC cân.', 'c) Chứng minh HC = AB + BH.'],
   dict(pts=dict(A=A, B=B, C=C, H=H, E=E), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('A', 'H'), ('A', 'E')],
        right=[('H', 'A', 'C')], tick=[[('B', 'H'), ('H', 'E')]]),
   [('a', ['ΔAHB và ΔAHE vuông tại H có: AH chung, HB = HE, nên ΔAHB = ΔAHE (c.g.c).', 'Suy ra AB = AE và ∠AEB = ∠B.']),
    ('b', ['∠AEB là góc ngoài của ΔAEC nên ∠AEB = ∠EAC + ∠C.', 'Suy ra ∠EAC = ∠AEB − ∠C = 2∠C − ∠C = ∠C.', 'Vậy ΔAEC cân tại E: EA = EC.']),
    ('c', ['HC = HE + EC = BH + AE = BH + AB.'])],
   'Lớp 8: nếu AB = 5 cm, BH = 3 cm thì HC = 8 cm, AH = 4 cm, AC² = 4² + 8² = 80. Dạng “góc gấp đôi” là bài quen thuộc của đề học sinh giỏi lớp 7.',
   [['Bài C5, ý b: ∠AEB là góc ngoài của tam giác nào?', 'ΔAEC', ['ΔAHB', 'ΔABC', 'ΔAHE'], 'E nằm giữa H và C, ∠AEB kề bù với ∠AEC.'],
    ['Bài C5, ý b: số đo ∠EAC bằng', '∠C', ['∠B', '2∠C', '90° − ∠C'], '∠EAC = ∠AEB − ∠C = 2∠C − ∠C.'],
    ['Bài C5: nếu AB = 5 cm, BH = 2 cm thì HC bằng', '7 cm', ['3 cm', '10 cm', '5 cm'], 'HC = AB + BH = 7 cm.']])

A, B, C = (1, 6), (-2, 0), (9, 0); Mm = mid(B, C)
u1 = sub(B, A); u2 = sub(C, A); bis = add(mul(u1, 1 / hypot(*u1)), mul(u2, 1 / hypot(*u2))); pdir = (-bis[1], bis[0])
D = inter(Mm, add(Mm, pdir), A, B); E = inter(Mm, add(Mm, pdir), A, C); F = inter(Mm, add(Mm, pdir), B, add(B, sub(C, A)))
pr('C6', 'C', 3, 'Đường thẳng qua trung điểm vuông góc với phân giác',
   ['Cho tam giác ABC có AB < AC, M là trung điểm của BC. Đường thẳng qua M vuông góc với tia phân giác của góc A cắt đường thẳng AB tại D và cắt AC tại E. Qua B kẻ đường thẳng song song với AC, cắt DE tại F.',
    'a) Chứng minh tam giác ADE cân.', 'b) Chứng minh BD = BF và BF = CE.',
    'c) Chứng minh AD = (AB + AC)/2 và BD = (AC − AB)/2.'],
   dict(pts=dict(A=A, B=B, C=C, M=Mm, D=D, E=E, F=F), seg=[('A', 'D'), ('B', 'C'), ('A', 'C'), ('D', 'E'), ('B', 'F')],
        tick=[[('B', 'M'), ('M', 'C')]]),
   [('a', ['Gọi I là giao điểm của DE với tia phân giác góc A. ΔAID và ΔAIE vuông tại I có AI chung, ∠DAI = ∠EAI.', 'Do đó ΔAID = ΔAIE (g.c.g), suy ra AD = AE: ΔADE cân tại A.']),
    ('b', ['BF // AE nên ∠BFD = ∠AED (đồng vị); mà ∠AED = ∠ADE nên ∠BFD = ∠BDF: ΔBDF cân, BD = BF.', 'ΔBMF và ΔCME có: MB = MC, ∠BMF = ∠CME (đối đỉnh), ∠MBF = ∠MCE (so le trong).', 'Do đó ΔBMF = ΔCME (g.c.g), suy ra BF = CE.']),
    ('c', ['Từ b: BD = CE. AD = AB + BD, AE = AC − CE.', 'Cộng lại: AD + AE = AB + AC, mà AD = AE nên AD = (AB + AC)/2.', 'BD = AD − AB = (AC − AB)/2.'])],
   'Đây là dạng nâng cao kiểu đề học sinh giỏi và đề chuyên: “vẽ thêm đường song song để tạo tam giác bằng nhau”. Lớp 8 giải lại nhanh hơn bằng đường trung bình.',
   [['Bài C6, ý a: ΔADE cân vì', 'tia phân giác góc A đồng thời là đường cao', ['DE đi qua trung điểm BC', 'AB < AC', 'BF // AC'], 'Tam giác có đường phân giác đồng thời là đường cao thì cân.'],
    case_q('Bài C6, ý b: ΔBMF = ΔCME theo trường hợp nào?', 'g.c.g', 'Hai góc (đối đỉnh, so le trong) và cạnh xen giữa MB = MC.'),
    ['Bài C6: nếu AB = 6 cm, AC = 10 cm thì AD bằng', '8 cm', ['4 cm', '2 cm', '16 cm'], 'AD = (6 + 10)/2 = 8 cm.']])

A, B, C = (0, 8), (-3, 0), (7, 0); H = ortho(A, B, C); Mm = mid(B, C); D = ext(H, Mm, 2); Oo = mid(A, D)
pr('C7', 'C', 3, 'Trực tâm và điểm đối xứng qua trung điểm cạnh',
   ['Cho tam giác ABC nhọn có trực tâm H. Gọi M là trung điểm BC. Trên tia đối của tia MH lấy điểm D sao cho MD = MH.',
    'a) Chứng minh ΔMHB = ΔMDC và CD // BH.', 'b) Chứng minh AC ⊥ CD và AB ⊥ BD.',
    'c) Gọi O là trung điểm của AD. Chứng minh OA = OB = OC = OD.'],
   dict(pts=dict(A=A, B=B, C=C, H=H, M=Mm, D=D, O=Oo), seg=[('A', 'B'), ('B', 'C'), ('C', 'A'), ('B', 'H'), ('C', 'H'), ('H', 'D'), ('C', 'D'), ('B', 'D')], dash=[('A', 'D'), ('A', 'H')],
        right=[('C', 'A', 'D'), ('B', 'A', 'D')], tick=[[('B', 'M'), ('M', 'C')], [('H', 'M'), ('M', 'D')]]),
   [('a', ['Xét ΔMHB và ΔMDC có: MH = MD, ∠HMB = ∠DMC (đối đỉnh), MB = MC.', 'Do đó ΔMHB = ΔMDC (c.g.c), suy ra ∠MBH = ∠MCD, so le trong nên CD // BH.']),
    ('b', ['H là trực tâm nên BH ⊥ AC; mà CD // BH nên AC ⊥ CD.', 'Tương tự ΔMHC = ΔMDB nên BD // CH; CH ⊥ AB nên AB ⊥ BD.']),
    ('c', ['ΔACD vuông tại C có CO là trung tuyến ứng với cạnh huyền nên OC = AD/2 (kết quả bài A5).', 'ΔABD vuông tại B tương tự: OB = AD/2. Vậy OA = OB = OC = OD = AD/2.'])],
   'Lớp 8–9: O là tâm đường tròn ngoại tiếp ΔABC, AD là đường kính; ΔHAD có OM là đường trung bình nên AH = 2OM — kết quả rất hay gặp trong đề chuyên và PTNK.',
   [case_q('Bài C7, ý a: ΔMHB = ΔMDC theo trường hợp nào?', 'c.g.c', 'MH = MD, góc đối đỉnh, MB = MC.'),
    ['Bài C7, ý b: AC ⊥ CD vì', 'CD // BH và BH ⊥ AC', ['AC = CD', 'M là trung điểm BC', 'H là trọng tâm'], 'Đường thẳng vuông góc với một trong hai đường song song thì vuông góc với đường còn lại.'],
    ['Bài C7, ý c: dùng kết quả nào?', 'Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền', ['Ba đường cao đồng quy', 'Tính chất tia phân giác', 'Bất đẳng thức tam giác'], 'OC là trung tuyến của tam giác vuông ACD.']])

A, B = (0, 3), (6, 5); A2 = (0, -3); Mm = inter(A2, B, (0, 0), (1, 0)); Hh = (0, 0); Kk = (6, 0); N = (4.2, 0)
pr('C8', 'C', 2, 'Bài toán thực tế: đường đi ngắn nhất',
   ['Hai ngôi nhà A và B ở cùng một phía bờ sông thẳng d. Cần đặt một trạm bơm M trên bờ sông để tổng độ dài đường ống MA + MB ngắn nhất. Gọi A′ là điểm sao cho d là đường trung trực của AA′.',
    'a) Chứng minh với mọi điểm N trên d thì NA = NA′.', 'b) Gọi M là giao điểm của A′B với d. Chứng minh MA + MB ≤ NA + NB với mọi điểm N trên d.',
    'c) Giải thích vì sao vị trí M ở câu b là vị trí cần tìm.'],
   dict(pts=dict(A=A, B=B, **{'A′':A2}, M=Mm, H=Hh, K=Kk, N=N), seg=[('A', 'M'), ('M', 'B'), ('A′', 'M'), ('A', 'N'), ('N', 'B')], dash=[('A', 'A′'), ('A′', 'N')], long=[('H', 'K')],
        right=[('H', 'A', 'K')], hide=['K'], nodot=['K'], lab={'H': (-8, 12)}),
   [('a', ['d là đường trung trực của AA′ nên mọi điểm N trên d cách đều A và A′: NA = NA′.']),
    ('b', ['MA + MB = MA′ + MB = A′B (vì M nằm trên đoạn A′B).', 'Với N bất kì trên d: NA + NB = NA′ + NB ≥ A′B (bất đẳng thức tam giác trong ΔNA′B, dấu bằng khi N trùng M).', 'Vậy MA + MB ≤ NA + NB.']),
    ('c', ['Tổng độ dài đường ống tại M không lớn hơn tại bất kì vị trí nào khác trên bờ sông, nên M là vị trí đặt trạm bơm tốt nhất.'])],
   'Lớp 8 (Pythagore): nếu A cách bờ 3 km, B cách bờ 5 km, hình chiếu của A và B trên bờ cách nhau 6 km thì đường ống ngắn nhất dài A′B = √(6² + 8²) = 10 km.',
   [['Bài C8, ý a: NA = NA′ vì', 'N nằm trên đường trung trực của AA′', ['N nằm giữa A và B', 'AA′ // d', 'NA ⊥ d'], 'Tính chất đường trung trực.'],
    ['Bài C8, ý b: bất đẳng thức NA′ + NB ≥ A′B là', 'bất đẳng thức tam giác', ['tính chất trọng tâm', 'quan hệ đường vuông góc – đường xiên', 'tính chất tia phân giác'], 'Áp dụng trong ΔNA′B, dấu bằng khi N nằm trên đoạn A′B.'],
    ['Bài C8: vị trí đặt trạm bơm là', 'giao điểm của A′B với bờ sông', ['trung điểm của hình chiếu A, B trên bờ', 'hình chiếu của A trên bờ', 'hình chiếu của B trên bờ'], 'Đường gấp khúc A′MB thẳng thì ngắn nhất.']])

if __name__ == '__main__':
    import collections
    print(len(PR), collections.Counter(p['grp'] for p in PR), sum(len(p['mcq']) for p in PR))
    for p in PR:
        for m in p['mcq']:
            q, ok, wr, ex = m; assert len(wr) == 3 and ok not in wr and len(set(wr)) == 3, (p['id'], q)
