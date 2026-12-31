# Hình khối lớp 7 (KNTT): 3 chuyên mục, nhiều dạng, có hình vẽ SVG. Tự soạn, số liệu kiểm bằng phân số.
#  t7e  Hình hộp chữ nhật, hình lập phương
#  t7q  Hình lăng trụ đứng tam giác, tứ giác
#  t7r  Hình khối: toán thực tế và nâng cao (bể nước, sơn, lát gạch, xếp hộp, khối lập phương sơn mặt, nối lớp 8–9)
from fractions import Fraction as F
from math import ceil
import random
R = random.Random(7710)
OUT = []; SEEN = set()

def fmt(v):
    v = F(v)
    if v.denominator == 1: s = str(v.numerator)
    else: s = ('%.6f' % float(v)).rstrip('0').rstrip('.')
    return s.replace('.', ',').replace('-', '−')
def nice(v): return (F(v) * 100).denominator == 1
def fresh(k):
    if k in SEEN: return False
    SEEN.add(k); return True
def MCQ(ch, lv, q, ok, wrong, ex, fig=None, n=4):
    opts = [ok] + [w for w in dict.fromkeys(wrong) if w != ok][:n - 1]
    assert len(opts) == n and len(set(opts)) == n, (q, opts)
    OUT.append([ch, lv, q, opts, ex, None, None, fig])
def NUM(ch, lv, q, ans, ex, labels, fig=None):
    ans = [F(a) for a in ans]
    for a in ans: assert nice(a), (q, a)
    s = ' ; '.join(fmt(v) for v in ans)
    alt = [' ; '.join(fmt(v + d) for v in ans) for d in (1, -1, 2)]
    OUT.append([ch, lv, q, [s] + alt, ex, {'n': [int(a) if a.denominator == 1 else float(a) for a in ans], 'l': labels}, None, fig])

# ---------------- hình vẽ ----------------
def _svg(w, h, body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" style="max-width:100%;height:auto" font-family="Times New Roman,serif" font-size="13">{body}</svg>'
def box_fig(la, lb, lc, cube=False):
    # hình hộp phối cảnh: dài (ngang), rộng (xiên), cao (đứng)
    W, D, H = (110, 45, 110) if cube else (150, 50, 80)
    x0, y0 = 20, 20 + D * 0.6
    dx, dy = D * 0.8, -D * 0.6
    A = (x0, y0 + H); B = (x0 + W, y0 + H); C = (x0 + W, y0); Dd = (x0, y0)
    A2 = (A[0] + dx, A[1] + dy); B2 = (B[0] + dx, B[1] + dy); C2 = (C[0] + dx, C[1] + dy); D2 = (Dd[0] + dx, Dd[1] + dy)
    L = lambda p, q, d=False: f'<line x1="{p[0]:.0f}" y1="{p[1]:.0f}" x2="{q[0]:.0f}" y2="{q[1]:.0f}" stroke="#222" stroke-width="1.4"{" stroke-dasharray=\"4 3\"" if d else ""}/>'
    b = ''.join([L(A, B), L(B, C), L(C, Dd), L(Dd, A), L(B, B2), L(C, C2), L(Dd, D2), L(B2, C2), L(C2, D2), L(A, A2, True), L(A2, B2, True), L(A2, D2, True)])
    b += f'<text x="{(A[0] + B[0]) / 2:.0f}" y="{A[1] + 16:.0f}" text-anchor="middle">{la}</text>'
    b += f'<text x="{(B[0] + B2[0]) / 2 + 14:.0f}" y="{(B[1] + B2[1]) / 2 + 12:.0f}" text-anchor="middle">{lb}</text>'
    b += f'<text x="{B2[0] + 6:.0f}" y="{(B2[1] + C2[1]) / 2 + 4:.0f}">{lc}</text>'
    return _svg(int(B2[0] + 40), int(A[1] + 24), b)
def prism_fig(lbase, lh, kind='tri', lb2=None):
    # lăng trụ đứng nằm ngang: đáy là tam giác vuông (tri) hoặc hình thang (trap) ở hai đầu
    if kind == 'tri': base = [(0, 70), (60, 70), (0, 0)]
    else: base = [(0, 70), (70, 70), (50, 15), (15, 15)]
    off = (150, -35)
    P = [(x + 50, y + 50) for x, y in base]; Q = [(x + off[0], y + off[1]) for x, y in P]
    L = lambda p, q, d=False: f'<line x1="{p[0]:.0f}" y1="{p[1]:.0f}" x2="{q[0]:.0f}" y2="{q[1]:.0f}" stroke="#222" stroke-width="1.4"{" stroke-dasharray=\"4 3\"" if d else ""}/>'
    n = len(P); b = ''
    for i in range(n): b += L(P[i], P[(i + 1) % n])
    for i in range(n): b += L(Q[i], Q[(i + 1) % n], d=(i == n - 1 if kind == 'tri' else i in (n - 1,)))
    for i in range(n): b += L(P[i], Q[i], d=(i == 0))
    if kind == 'tri':
        b += f'<polyline points="{P[0][0] + 8},{P[0][1]} {P[0][0] + 8},{P[0][1] - 8} {P[0][0]},{P[0][1] - 8}" fill="none" stroke="#222"/>'
    b += f'<text x="{(P[0][0] + P[1][0]) / 2:.0f}" y="{P[0][1] + 16:.0f}" text-anchor="middle">{lbase}</text>'
    if lb2: b += f'<text x="{P[0][0] - 4:.0f}" y="{(P[0][1] + P[-1][1]) / 2 + 4:.0f}" text-anchor="end">{lb2}</text>'
    b += f'<text x="{(P[1][0] + Q[1][0]) / 2 + 6:.0f}" y="{(P[1][1] + Q[1][1]) / 2 + 16:.0f}" text-anchor="middle">{lh}</text>'
    return _svg(290, 140, b)
def net_fig(cells, labels, s=34):
    mx = max(c[0] for c in cells); my = max(c[1] for c in cells)
    b = ''
    for (x, y), t in zip(cells, labels):
        b += f'<rect x="{10 + x * s}" y="{10 + y * s}" width="{s}" height="{s}" fill="#f4f8ff" stroke="#222" stroke-width="1.4"/>'
        if t: b += f'<text x="{10 + x * s + s / 2}" y="{10 + y * s + s / 2 + 5}" text-anchor="middle" font-size="15" font-weight="bold">{t}</text>'
    return _svg(20 + (mx + 1) * s, 20 + (my + 1) * s, b)

# ---------------- gấp hình khai triển (lăn khối lập phương trên lưới) ----------------
def fold(cells):
    cells = list(cells); start = cells[0]
    st = {'bot': 0, 'top': 1, 'n': 2, 's': 3, 'e': 4, 'w': 5}
    face = {start: 0}; stack = [(start, st)]; ok = True
    while stack:
        (x, y), st = stack.pop()
        for (dx, dy, d) in ((1, 0, 'e'), (-1, 0, 'w'), (0, -1, 'n'), (0, 1, 's')):
            nb = (x + dx, y + dy)
            if nb not in cells or nb in face: continue
            t = dict(st)
            if d == 'e': t.update(bot=st['e'], e=st['top'], top=st['w'], w=st['bot'])
            if d == 'w': t.update(bot=st['w'], w=st['top'], top=st['e'], e=st['bot'])
            if d == 'n': t.update(bot=st['n'], n=st['top'], top=st['s'], s=st['bot'])
            if d == 's': t.update(bot=st['s'], s=st['top'], top=st['n'], n=st['bot'])
            face[nb] = t['bot']; stack.append((nb, t))
    return face if len(set(face.values())) == 6 and len(face) == 6 else None
OPP = {0: 1, 1: 0, 2: 3, 3: 2, 4: 5, 5: 4}
NETS = [[(1, 0), (0, 1), (1, 1), (2, 1), (3, 1), (1, 2)], [(0, 0), (0, 1), (1, 1), (2, 1), (3, 1), (3, 2)], [(0, 0), (0, 1), (1, 1), (2, 1), (3, 1), (2, 2)],
        [(0, 0), (0, 1), (1, 1), (2, 1), (3, 1), (1, 2)], [(0, 0), (1, 0), (1, 1), (2, 1), (3, 1), (3, 2)], [(0, 0), (1, 0), (1, 1), (2, 1), (2, 2), (3, 2)],
        [(0, 0), (1, 0), (2, 0), (2, 1), (3, 1), (4, 1)], [(1, 0), (0, 1), (1, 1), (2, 1), (2, 2), (3, 2)]]
BAD = [[(0, 0), (1, 0), (2, 0), (3, 0), (4, 0), (2, 1)], [(0, 0), (1, 0), (0, 1), (1, 1), (2, 1), (3, 1)], [(0, 0), (1, 0), (2, 0), (0, 1), (1, 1), (2, 1)],
       [(1, 0), (0, 1), (1, 1), (2, 1), (1, 2), (2, 2)]]
for n_ in NETS: assert fold(n_), n_
for b_ in BAD: assert not fold(b_), b_

# =================== t7e: HÌNH HỘP CHỮ NHẬT, HÌNH LẬP PHƯƠNG ===================
for q, ok, wr, ex in [
    ('Hình hộp chữ nhật có bao nhiêu đỉnh, bao nhiêu cạnh, bao nhiêu mặt?', '8 đỉnh, 12 cạnh, 6 mặt', ['6 đỉnh, 12 cạnh, 8 mặt', '8 đỉnh, 6 cạnh, 12 mặt', '12 đỉnh, 8 cạnh, 6 mặt'], 'Hình hộp chữ nhật có 8 đỉnh, 12 cạnh, 6 mặt đều là hình chữ nhật.'),
    ('Hình hộp chữ nhật có bao nhiêu đường chéo?', '4', ['2', '6', '8'], 'Mỗi đường chéo nối một đỉnh với đỉnh đối diện không cùng mặt; 8 đỉnh tạo 4 đường chéo.'),
    ('Các mặt của hình lập phương là', 'các hình vuông bằng nhau', ['các hình chữ nhật', 'các hình thoi', 'các tam giác đều'], 'Hình lập phương có 6 mặt là hình vuông bằng nhau, 12 cạnh bằng nhau.'),
    ('Trong hình hộp chữ nhật, mỗi cạnh song song và bằng với bao nhiêu cạnh khác?', '3', ['1', '2', '4'], '12 cạnh chia thành 3 nhóm (dài, rộng, cao), mỗi nhóm 4 cạnh song song và bằng nhau.'),
    ('Diện tích xung quanh của hình hộp chữ nhật bằng', 'chu vi đáy nhân chiều cao', ['diện tích đáy nhân chiều cao', 'tổng diện tích 6 mặt', 'chu vi đáy nhân 2'], 'Sxq = 2(a + b) · c, là tổng diện tích 4 mặt bên.')]:
    MCQ('t7e', 1, q, ok, wr, ex)
n = 0
while n < 14:
    a, b, c = R.randint(3, 15), R.randint(2, 10), R.randint(2, 12); kind = n % 5
    if len({a, b, c}) < 3 or not fresh(('e', a, b, c)): continue
    fig = box_fig(f'{a} cm', f'{b} cm', f'{c} cm')
    if kind == 0: NUM('t7e', 1, f'Hình hộp chữ nhật có các kích thước như hình. Tính thể tích (cm³).', [a * b * c], f'V = dài · rộng · cao = {a} · {b} · {c} = {a * b * c} cm³.', ['V (cm³)'], fig)
    elif kind == 1: NUM('t7e', 1, f'Hình hộp chữ nhật có các kích thước như hình. Tính diện tích xung quanh (cm²).', [2 * (a + b) * c], f'Sxq = 2 · ({a} + {b}) · {c} = {2 * (a + b) * c} cm².', ['Sxq (cm²)'], fig)
    elif kind == 2: NUM('t7e', 2, f'Hình hộp chữ nhật có các kích thước như hình. Tính diện tích toàn phần (cm²).', [2 * (a + b) * c + 2 * a * b], f'Stp = Sxq + 2 · S đáy = {2 * (a + b) * c} + 2 · {a * b} = {2 * (a + b) * c + 2 * a * b} cm².', ['Stp (cm²)'], fig)
    elif kind == 3: NUM('t7e', 2, f'Hình hộp chữ nhật có thể tích {a * b * c} cm³, chiều dài {a} cm, chiều rộng {b} cm. Tính chiều cao (cm).', [c], f'Chiều cao = V : (dài · rộng) = {a * b * c} : {a * b} = {c} cm.', ['Chiều cao (cm)'])
    else: NUM('t7e', 2, f'Hình hộp chữ nhật có diện tích xung quanh {2 * (a + b) * c} cm², chiều dài {a} cm, chiều rộng {b} cm. Tính chiều cao (cm).', [c], f'Chu vi đáy = 2 · ({a} + {b}) = {2 * (a + b)} cm. Chiều cao = Sxq : chu vi đáy = {2 * (a + b) * c} : {2 * (a + b)} = {c} cm.', ['Chiều cao (cm)'])
    n += 1
n = 0
while n < 8:
    a = R.randint(2, 12); kind = n % 4
    if not fresh(('c', a, kind)): continue
    fig = box_fig(f'{a} cm', '', '', cube=True)
    if kind == 0: NUM('t7e', 1, 'Hình lập phương có cạnh như hình. Tính thể tích (cm³).', [a ** 3], f'V = {a}³ = {a ** 3} cm³.', ['V (cm³)'], fig)
    elif kind == 1: NUM('t7e', 1, 'Hình lập phương có cạnh như hình. Tính diện tích toàn phần (cm²).', [6 * a * a], f'Stp = 6 · {a}² = {6 * a * a} cm².', ['Stp (cm²)'], fig)
    elif kind == 2: NUM('t7e', 2, f'Hình lập phương có thể tích {a ** 3} cm³. Tính độ dài cạnh (cm).', [a], f'Tìm số a mà a · a · a = {a ** 3}: a = {a} cm.', ['Cạnh (cm)'])
    else: NUM('t7e', 2, f'Hình lập phương có diện tích xung quanh {4 * a * a} cm². Tính thể tích (cm³).', [a ** 3], f'Mỗi mặt có diện tích {4 * a * a} : 4 = {a * a} cm² nên cạnh {a} cm, V = {a ** 3} cm³.', ['V (cm³)'])
    n += 1
for k in (2, 3):
    MCQ('t7e', 2, f'Nếu tăng cạnh của hình lập phương lên {k} lần thì thể tích tăng lên bao nhiêu lần?', f'{k ** 3} lần', [f'{k} lần', f'{k * k} lần', f'{6 * k} lần'], f'V = a³; cạnh gấp {k} thì V gấp {k}³ = {k ** 3} lần.')
    MCQ('t7e', 2, f'Nếu tăng cạnh của hình lập phương lên {k} lần thì diện tích toàn phần tăng lên bao nhiêu lần?', f'{k * k} lần', [f'{k} lần', f'{k ** 3} lần', f'{6 * k} lần'], f'Stp = 6a²; cạnh gấp {k} thì Stp gấp {k}² = {k * k} lần.')
# hình khai triển
lab6 = ['1', '2', '3', '4', '5', '6']
for i, net in enumerate(NETS):
    labs = lab6[:]; R.shuffle(labs); face = fold(net); pos = {f: c for c, f in face.items()}
    c0 = net[i % 6]; f0 = face[c0]; opp = pos[OPP[f0]]
    L0 = labs[net.index(c0)]; Lo = labs[net.index(opp)]
    others = [labs[j] for j in range(6) if labs[j] not in (L0, Lo)]
    MCQ('t7e', 2 if i < 4 else 3, f'Gấp hình khai triển bên thành hình lập phương. Mặt đối diện với mặt số {L0} là mặt số mấy?', f'Mặt {Lo}', [f'Mặt {x}' for x in others[:3]],
        'Mẹo: hai ô cách nhau đúng một ô trên cùng một hàng (hoặc cột) thì đối diện nhau; nếu khó, hãy vẽ và cắt giấy gấp thử.', net_fig(net, labs))
for i, net in enumerate(NETS[:3] + BAD):
    good = fold(net) is not None
    MCQ('t7e', 2, 'Hình bên gồm 6 hình vuông bằng nhau. Có gấp được thành một hình lập phương không?', 'Gấp được' if good else 'Không gấp được',
        ['Không gấp được' if good else 'Gấp được'], 'Gấp thử từng mặt quanh một mặt đáy: nếu hai ô chồng lên cùng một mặt (hoặc có ô nằm thành khối 2 × 2) thì không gấp được.' if not good else 'Gấp quanh một mặt làm đáy, sáu ô phủ đủ sáu mặt, không ô nào chồng nhau.', net_fig(net, [''] * 6), n=2)

# =================== t7q: HÌNH LĂNG TRỤ ĐỨNG TAM GIÁC, TỨ GIÁC ===================
for q, ok, wr, ex in [
    ('Hình lăng trụ đứng tam giác có bao nhiêu đỉnh, cạnh, mặt?', '6 đỉnh, 9 cạnh, 5 mặt', ['6 đỉnh, 12 cạnh, 5 mặt', '8 đỉnh, 9 cạnh, 6 mặt', '5 đỉnh, 9 cạnh, 6 mặt'], 'Hai đáy tam giác (6 đỉnh), 3 mặt bên; cạnh: 3 + 3 cạnh đáy + 3 cạnh bên = 9.'),
    ('Hình lăng trụ đứng tứ giác có bao nhiêu đỉnh, cạnh, mặt?', '8 đỉnh, 12 cạnh, 6 mặt', ['8 đỉnh, 8 cạnh, 6 mặt', '6 đỉnh, 12 cạnh, 8 mặt', '8 đỉnh, 12 cạnh, 4 mặt'], 'Hai đáy tứ giác (8 đỉnh), 4 mặt bên; cạnh: 4 + 4 + 4 = 12.'),
    ('Các mặt bên của hình lăng trụ đứng là', 'các hình chữ nhật', ['các tam giác', 'các hình vuông bằng nhau', 'các hình thang'], 'Cạnh bên vuông góc với đáy nên mỗi mặt bên là hình chữ nhật.'),
    ('Thể tích hình lăng trụ đứng bằng', 'diện tích đáy nhân chiều cao', ['chu vi đáy nhân chiều cao', 'nửa diện tích đáy nhân chiều cao', 'tổng diện tích các mặt'], 'V = S đáy · h.'),
    ('Hình hộp chữ nhật có phải là hình lăng trụ đứng không?', 'Có, là lăng trụ đứng tứ giác có đáy là hình chữ nhật', ['Không, vì có 6 mặt', 'Không, vì đáy không phải tam giác', 'Chỉ khi nó là hình lập phương'], 'Lăng trụ đứng tứ giác có đáy là hình chữ nhật chính là hình hộp chữ nhật.')]:
    MCQ('t7q', 1, q, ok, wr, ex)
TRI = [(3, 4, 5), (6, 8, 10), (5, 12, 13), (9, 12, 15), (8, 15, 17), (12, 16, 20)]
n = 0
while n < 12:
    p, q, r = R.choice(TRI); h = R.randint(4, 20); kind = n % 4
    if not fresh(('q1', p, h, kind)): continue
    fig = prism_fig(f'{q} cm', f'{h} cm', 'tri', f'{p} cm')
    if kind == 0: NUM('t7q', 1, f'Hình lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông {p} cm, {q} cm, chiều cao {h} cm (như hình). Tính thể tích (cm³).', [F(p * q, 2) * h], f'S đáy = {p} · {q} : 2 = {fmt(F(p * q, 2))} cm²; V = S đáy · h = {fmt(F(p * q, 2) * h)} cm³.', ['V (cm³)'], fig)
    elif kind == 1: NUM('t7q', 2, f'Hình lăng trụ đứng có đáy là tam giác với ba cạnh {p} cm, {q} cm, {r} cm, chiều cao {h} cm. Tính diện tích xung quanh (cm²).', [(p + q + r) * h], f'Sxq = chu vi đáy · h = ({p} + {q} + {r}) · {h} = {(p + q + r) * h} cm².', ['Sxq (cm²)'], fig)
    elif kind == 2: NUM('t7q', 2, f'Hình lăng trụ đứng có đáy là tam giác vuông với ba cạnh {p} cm, {q} cm, {r} cm (cạnh huyền {r} cm), chiều cao {h} cm. Tính diện tích toàn phần (cm²).', [(p + q + r) * h + p * q], f'Sxq = ({p} + {q} + {r}) · {h} = {(p + q + r) * h}; 2 · S đáy = 2 · {fmt(F(p * q, 2))} = {p * q}. Stp = {(p + q + r) * h + p * q} cm².', ['Stp (cm²)'], fig)
    else: NUM('t7q', 2, f'Hình lăng trụ đứng đáy tam giác vuông có hai cạnh góc vuông {p} cm và {q} cm, thể tích {fmt(F(p * q, 2) * h)} cm³. Tính chiều cao lăng trụ (cm).', [h], f'S đáy = {fmt(F(p * q, 2))} cm²; h = V : S đáy = {fmt(F(p * q, 2) * h)} : {fmt(F(p * q, 2))} = {h} cm.', ['Chiều cao (cm)'])
    n += 1
n = 0
while n < 6:
    a, b2, hh, H = R.randint(5, 12), R.randint(2, 6), R.choice([2, 3, 4, 5, 6]), R.randint(5, 15)
    if b2 >= a or not fresh(('q2', a, b2, hh, H)): continue
    S = F((a + b2) * hh, 2); fig = prism_fig(f'{a} cm', f'{H} cm', 'trap', f'{hh} cm')
    if n % 2 == 0: NUM('t7q', 2, f'Hình lăng trụ đứng có đáy là hình thang với hai đáy {a} cm, {b2} cm, chiều cao hình thang {hh} cm; chiều cao lăng trụ {H} cm. Tính thể tích (cm³).', [S * H], f'S đáy = ({a} + {b2}) · {hh} : 2 = {fmt(S)} cm²; V = {fmt(S)} · {H} = {fmt(S * H)} cm³.', ['V (cm³)'], fig)
    else:
        d1, d2 = R.choice([(6, 8), (10, 24), (12, 16), (16, 30)]); side = {(6, 8): 5, (10, 24): 13, (12, 16): 10, (16, 30): 17}[(d1, d2)]
        NUM('t7q', 3, f'Hình lăng trụ đứng có đáy là hình thoi với hai đường chéo {d1} cm, {d2} cm, cạnh hình thoi {side} cm, chiều cao lăng trụ {H} cm. Tính thể tích (cm³) và diện tích xung quanh (cm²).', [F(d1 * d2, 2) * H, 4 * side * H],
            f'S đáy = {d1} · {d2} : 2 = {fmt(F(d1 * d2, 2))} cm², V = {fmt(F(d1 * d2, 2) * H)} cm³; Sxq = 4 · {side} · {H} = {4 * side * H} cm².', ['V (cm³)', 'Sxq (cm²)'])
    n += 1
# thực tế lăng trụ
n = 0
while n < 8:
    kind = n % 4
    if kind == 0:  # lều trại
        p, q, r = R.choice([(3, 4, 5), (6, 8, 10)]); L = R.choice([3, 4, 5, 6])
        b = 2 * q; hh = p  # đáy tam giác cân: đáy 2q, cao p, cạnh bên r
        if not fresh(('lều', p, L)): continue
        NUM('t7q', 3, f'Một chiếc lều có dạng lăng trụ đứng, hai đầu là tam giác cân có đáy {b} dm, chiều cao {hh} dm, hai cạnh bên mỗi cạnh {r} dm; chiều dài lều {L * 10} dm. Tính diện tích vải làm hai mái lều (dm²) và thể tích khoảng không bên trong (dm³).',
            [2 * r * L * 10, F(b * hh, 2) * L * 10], f'Hai mái là hai hình chữ nhật {r} × {L * 10}: 2 · {r} · {L * 10} = {2 * r * L * 10} dm². S đáy = {b} · {hh} : 2 = {fmt(F(b * hh, 2))} dm², V = {fmt(F(b * hh, 2) * L * 10)} dm³.', ['Vải (dm²)', 'V (dm³)'])
    elif kind == 1:  # mương nước đáy hình thang
        top, bot, dep, L = R.choice([2, 3, 4]), 1, R.choice([F(1), F(3, 2), F(2)]), R.choice([50, 100, 120, 200])
        if not fresh(('mương', top, dep, L)): continue
        S = (top + bot) * dep / 2
        NUM('t7q', 3, f'Một con mương dài {L} m, mặt cắt ngang là hình thang có miệng rộng {top} m, đáy rộng {bot} m, sâu {fmt(dep)} m. Tính khối lượng đất phải đào (m³).', [S * L], f'Mương là lăng trụ đứng đáy hình thang: S = ({top} + {bot}) · {fmt(dep)} : 2 = {fmt(S)} m²; V = {fmt(S)} · {L} = {fmt(S * L)} m³.', ['V (m³)'])
    elif kind == 2:  # khối bê tông tam giác
        p, q, r = R.choice(TRI[:3]); h = R.choice([10, 20, 25])
        if not fresh(('bt', p, h)): continue
        NUM('t7q', 2, f'Một khối bê tông chèn bánh xe có dạng lăng trụ đứng, đáy là tam giác vuông có hai cạnh góc vuông {p} dm và {q} dm, chiều dài {h} dm. Tính thể tích khối bê tông (dm³).', [F(p * q, 2) * h], f'V = ({p} · {q} : 2) · {h} = {fmt(F(p * q, 2) * h)} dm³.', ['V (dm³)'])
    else:  # nhà kho mái tam giác = hộp + lăng trụ
        a, b, c, t = R.choice([8, 10, 12]), R.choice([5, 6]), R.choice([3, 4]), R.choice([1, 2])
        if not fresh(('kho', a, b, c, t)): continue
        V = a * b * c + F(b * t, 2) * a
        NUM('t7q', 3, f'Một nhà kho gồm phần thân là hình hộp chữ nhật dài {a} m, rộng {b} m, cao {c} m và phần mái là lăng trụ đứng có đáy là tam giác cân với cạnh đáy {b} m, chiều cao {t} m (mái dài {a} m). Tính thể tích nhà kho (m³).', [V],
            f'Thân: {a} · {b} · {c} = {a * b * c} m³. Mái: ({b} · {t} : 2) · {a} = {fmt(F(b * t, 2) * a)} m³. Tổng {fmt(V)} m³.', ['V (m³)'])
    n += 1

# =================== t7r: THỰC TẾ VÀ NÂNG CAO ===================
n = 0
while n < 18:
    kind = n % 6
    if kind == 0:  # bơm đầy bể
        a, b, c = R.choice([F(2), F(5, 2), F(3)]), R.choice([F(3, 2), F(2)]), R.choice([F(1), F(6, 5), F(3, 2)]); rate = R.choice([50, 60, 75, 100, 120])
        V = a * b * c * 1000
        if not fresh(('bơm', a, b, c, rate)) or (V / rate).denominator != 1: continue
        NUM('t7r', 2, f'Một bể nước hình hộp chữ nhật có kích thước trong lòng {fmt(a)} m × {fmt(b)} m × {fmt(c)} m. Một vòi chảy vào bể mỗi phút {rate} lít. Bể đang cạn, sau bao nhiêu phút thì đầy?', [V / rate],
            f'V = {fmt(a)} · {fmt(b)} · {fmt(c)} = {fmt(V / 1000)} m³ = {fmt(V)} lít. Thời gian = {fmt(V)} : {rate} = {fmt(V / rate)} phút.', ['Số phút'], box_fig(f'{fmt(a)} m', f'{fmt(b)} m', f'{fmt(c)} m'))
    elif kind == 1:  # mực nước
        a, b = R.choice([10, 20, 25, 40, 50]), R.choice([10, 20, 30, 40]); L = R.choice([6, 8, 12, 15, 20, 24, 30])
        h = F(L * 1000, a * b)
        if not nice(h) or not fresh(('mực', a, b, L)): continue
        NUM('t7r', 2, f'Một bể cá hình hộp chữ nhật có đáy dài {a} cm, rộng {b} cm. Đổ vào bể {L} lít nước. Hỏi mực nước cao bao nhiêu cm?', [h], f'{L} lít = {L * 1000} cm³. Chiều cao mực nước = {L * 1000} : ({a} · {b}) = {fmt(h)} cm.', ['Chiều cao (cm)'])
    elif kind == 2:  # thả vật, nước dâng
        a, b, s = R.choice([20, 25, 30, 40]), R.choice([10, 15, 20, 25]), R.choice([5, 6, 8, 10])
        up = F(s ** 3, a * b)
        if not nice(up) or not fresh(('dâng', a, b, s)): continue
        NUM('t7r', 3, f'Một bể kính hình hộp chữ nhật có đáy {a} cm × {b} cm đang chứa nước. Thả chìm hẳn một khối đá hình lập phương cạnh {s} cm vào bể (nước không tràn). Mực nước dâng thêm bao nhiêu cm?', [up],
            f'Thể tích nước dâng bằng thể tích khối đá: {s}³ = {s ** 3} cm³. Mực dâng = {s ** 3} : ({a} · {b}) = {fmt(up)} cm.', ['Dâng thêm (cm)'])
    elif kind == 3:  # sơn tường
        L, W, H = R.randint(4, 8), R.randint(3, 6), R.choice([3, 4]); door = R.choice([2, 3, 4, 5]); m = R.choice([4, 5, 6])
        S = 2 * (L + W) * H + L * W - door; cans = ceil(F(S, 2 * m))
        if not fresh(('sơn', L, W, H, door, m)): continue
        NUM('t7r', 3, f'Một căn phòng hình hộp chữ nhật dài {L} m, rộng {W} m, cao {H} m. Cần sơn 4 bức tường và trần nhà, trừ cửa có tổng diện tích {door} m². Mỗi lít sơn phủ được {m} m², sơn bán theo hộp 2 lít. Cần mua ít nhất bao nhiêu hộp sơn?', [cans],
            f'Diện tích sơn = Sxq + trần − cửa = 2 · ({L} + {W}) · {H} + {L} · {W} − {door} = {S} m². Mỗi hộp phủ 2 · {m} = {2 * m} m². Số hộp = {S} : {2 * m} = {fmt(F(S, 2 * m)) if nice(F(S, 2 * m)) else "hơn " + str(cans - 1)}, phải mua đủ nên làm tròn lên: {cans} hộp.', ['Số hộp'])
    elif kind == 4:  # lát gạch đáy và thành bể
        a, b, c, g = R.choice([2, 3]), R.choice([1, 2]), 1, R.choice([F(1, 5), F(1, 4)])
        S = a * b + 2 * (a + b) * c; tiles = S / (g * g)
        if tiles.denominator != 1 or not fresh(('gạch', a, b, g)): continue
        NUM('t7r', 3, f'Một bể chứa hình hộp chữ nhật (không nắp) dài {a} m, rộng {b} m, sâu {c} m. Người ta lát đáy và bốn thành bên trong bằng gạch men hình vuông cạnh {fmt(g * 100)} cm. Cần bao nhiêu viên gạch (mạch vữa không đáng kể)?', [tiles],
            f'Diện tích cần lát = đáy + 4 thành = {a} · {b} + 2 · ({a} + {b}) · {c} = {S} m². Một viên = {fmt(g)} · {fmt(g)} = {fmt(g * g)} m². Số viên = {S} : {fmt(g * g)} = {fmt(tiles)}.', ['Số viên'])
    else:  # xếp hộp
        s = R.choice([2, 3, 4, 5]); A, B, C = s * R.randint(2, 6), s * R.randint(2, 5), s * R.randint(2, 4)
        if not fresh(('xếp', s, A, B, C)): continue
        cnt = (A // s) * (B // s) * (C // s)
        NUM('t7r', 2, f'Một thùng hình hộp chữ nhật có kích thước trong lòng {A} cm × {B} cm × {C} cm. Có thể xếp vừa khít bao nhiêu hộp hình lập phương cạnh {s} cm?', [cnt],
            f'Mỗi chiều xếp được {A // s}, {B // s}, {C // s} hộp; tổng {A // s} · {B // s} · {C // s} = {cnt} hộp. (Cũng bằng V thùng : V hộp = {A * B * C} : {s ** 3}.)', ['Số hộp'])
    n += 1
# khối lập phương sơn mặt (HSG)
for k in (3, 4, 5, 6):
    NUM('t7r', 3, f'Một khối gỗ hình lập phương cạnh {k} cm được sơn kín 6 mặt, rồi cắt thành các khối lập phương nhỏ cạnh 1 cm. Có bao nhiêu khối nhỏ có đúng 2 mặt được sơn, và bao nhiêu khối không có mặt nào được sơn?',
        [12 * (k - 2), (k - 2) ** 3], f'Khối có 2 mặt sơn nằm trên 12 cạnh, trừ 2 đỉnh mỗi cạnh: 12 · ({k} − 2) = {12 * (k - 2)}. Khối không sơn nằm bên trong, tạo khối lập phương cạnh {k} − 2: ({k - 2})³ = {(k - 2) ** 3}. (Kiểm tra: 8 khối 3 mặt, 6 · ({k - 2})² = {6 * (k - 2) ** 2} khối 1 mặt; tổng {8 + 12 * (k - 2) + 6 * (k - 2) ** 2 + (k - 2) ** 3} = {k}³.)', ['2 mặt sơn', 'Không sơn'])
for k in (2, 3):
    MCQ('t7r', 2, f'Tăng chiều dài, chiều rộng, chiều cao của một hình hộp chữ nhật đều lên {k} lần thì thể tích tăng bao nhiêu lần?', f'{k ** 3} lần', [f'{k} lần', f'{6 * k} lần', f'{k * k} lần'], f'V mới = ({k}a)({k}b)({k}c) = {k ** 3}abc.')
MCQ('t7r', 3, 'Giữ nguyên chiều cao, tăng chiều dài lên 2 lần và giảm chiều rộng đi 2 lần thì thể tích hình hộp chữ nhật', 'không đổi', ['tăng 2 lần', 'giảm 2 lần', 'tăng 4 lần'], '(2a) · (b/2) · c = abc.')
# nối lớp 8–9
for h, a in ((6, 4), (9, 6), (12, 5)):
    NUM('t7r', 3, f'(Nối lớp 8) Hình chóp tứ giác đều có cạnh đáy {a} cm, chiều cao {h} cm. Biết thể tích hình chóp bằng 1/3 thể tích hình lăng trụ đứng có cùng đáy và chiều cao. Tính thể tích hình chóp (cm³).', [F(a * a * h, 3)],
        f'Lăng trụ cùng đáy, cùng chiều cao: {a}² · {h} = {a * a * h} cm³. Hình chóp: {a * a * h} : 3 = {fmt(F(a * a * h, 3))} cm³.', ['V (cm³)'])
for r, h in ((2, 10), (3, 5), (5, 4)):
    V = F(314, 100) * r * r * h
    NUM('t7r', 3, f'(Nối lớp 9) Một hộp sữa hình trụ có bán kính đáy {r} cm, chiều cao {h} cm. Thể tích hình trụ tính bằng diện tích đáy nhân chiều cao như lăng trụ, với diện tích đáy = 3,14 · r². Tính thể tích hộp (cm³), làm tròn đến hàng đơn vị.', [round(V)],
        f'S đáy = 3,14 · {r}² = {fmt(F(314, 100) * r * r)} cm²; V = {fmt(F(314, 100) * r * r)} · {h} = {fmt(V)} ≈ {round(V)} cm³.', ['V (cm³)'])
for nb, rr in ((3, 3), (4, 2)):
    box = (2 * rr) * (2 * rr) * (2 * rr * nb); balls = F(4, 3) * F(314, 100) * rr ** 3 * nb
    NUM('t7r', 3, f'(Nối lớp 9, kiểu đề TP.HCM) Một hộp hình hộp chữ nhật đựng vừa khít {nb} quả bóng xếp thẳng hàng, mỗi quả bán kính {rr} cm. Tính kích thước hộp và thể tích phần không gian trống trong hộp (cm³), làm tròn đến hàng đơn vị; biết thể tích một quả bóng là 4/3 · 3,14 · r³.',
        [round(box - balls)], f'Hộp vừa khít nên đáy là hình vuông cạnh {2 * rr} cm, chiều cao {nb} · {2 * rr} = {2 * rr * nb} cm; V hộp = {box} cm³. V {nb} quả bóng = {nb} · 4/3 · 3,14 · {rr}³ = {fmt(balls)} cm³. Phần trống ≈ {box} − {fmt(balls)} ≈ {round(box - balls)} cm³.', ['V trống (cm³)'])

if __name__ == '__main__':
    from collections import Counter
    print(len(OUT), Counter(q[0] for q in OUT), sum(1 for q in OUT if q[7]))
