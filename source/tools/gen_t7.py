# Sinh bài tập Toán 7 HK2 (các chuyên đề sau Tỉ lệ thức) theo đề cương 52 buổi.
# Bài tự soạn, số liệu sinh có hạt giống cố định; đáp số kiểm bằng phân số chính xác.
from fractions import Fraction as F
from math import gcd, comb
import random, itertools
R = random.Random(7072)

def fmt(v):
    v = F(v)
    if v.denominator == 1: s = str(v.numerator)
    else:
        t = v.denominator
        while t % 2 == 0: t //= 2
        while t % 5 == 0: t //= 5
        s = ('%.6f' % float(v)).rstrip('0').rstrip('.') if t == 1 else '%d/%d' % (v.numerator, v.denominator)
    return s.replace('.', ',').replace('-', '−')
def frac(v):  # xác suất: luôn viết dạng phân số tối giản
    v = F(v); return str(v.numerator) if v.denominator == 1 else f'{v.numerator}/{v.denominator}'
def P(v): return fmt(v) if F(v) >= 0 else '(' + fmt(v) + ')'
def nice(v): return (F(v) * 100).denominator == 1
def nz(lo, hi):
    while True:
        v = R.randint(lo, hi)
        if v: return v
OUT = []; SEEN = set()
def fresh(k):
    if k in SEEN: return False
    SEEN.add(k); return True
def MCQ(ch, lv, q, ok, wrong, ex):
    opts = [ok] + [w for w in dict.fromkeys(wrong) if w != ok][:3]
    assert len(opts) == 4 and len(set(opts)) == 4, (q, opts)
    OUT.append([ch, lv, q, opts, ex])
def NUM(ch, lv, q, ans, ex, labels):
    ans = [F(a) for a in ans]
    for a in ans: assert nice(a), (q, a)
    s = ' ; '.join(fmt(v) for v in ans)
    alt = [' ; '.join(fmt(v + d) for v in ans) for d in (1, -1, 2)]
    OUT.append([ch, lv, q, [s] + alt, ex, {'n': [int(a) if a.denominator == 1 else float(a) for a in ans], 'l': labels}])

# ---------- đa thức: biểu diễn bằng dict {bậc: hệ số} ----------
def poly(cs):  # cs: dict deg->coef (Fraction/int); trả chuỗi sắp xếp bậc giảm
    terms = [(d, F(c)) for d, c in sorted(cs.items(), reverse=True) if c != 0]
    if not terms: return '0'
    out = ''
    for i, (d, c) in enumerate(terms):
        a = abs(c); sign = '−' if c < 0 else '+'
        body = ('' if (a == 1 and d > 0) else fmt(a)) + ('' if d == 0 else 'x' if d == 1 else 'x' + '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] if d < 10 else '')
        out += (('−' if c < 0 else '') + body) if i == 0 else f' {sign} {body}'
    return out
def padd(a, b, s=1):
    r = dict(a)
    for d, c in b.items(): r[d] = r.get(d, 0) + s * c
    return {d: c for d, c in r.items() if c != 0}
def pmul(a, b):
    r = {}
    for d1, c1 in a.items():
        for d2, c2 in b.items(): r[d1 + d2] = r.get(d1 + d2, 0) + c1 * c2
    return {d: c for d, c in r.items() if c != 0}
def pext(r):  # phương án nhiễu dự phòng cho câu đa thức
    m = max(r) if r else 0
    return [poly(padd(r, {0: 1})), poly(padd(r, {1: -1})), poly(padd(r, {m: -2 * r.get(m, 1)})), poly(padd(r, {0: -2})), poly(padd(r, {1: 2}))]
def peval(a, x): return sum(F(c) * F(x) ** d for d, c in a.items())
def rpoly(deg, lo=-6, hi=6, lead_nz=True):
    cs = {d: R.randint(lo, hi) for d in range(deg + 1)}
    if lead_nz and cs[deg] == 0: cs[deg] = nz(lo, hi)
    return {d: c for d, c in cs.items() if c != 0}

# =================== t7j: ĐẠI LƯỢNG TỈ LỆ THUẬN ===================
n = 0
while n < 6:
    k = F(R.choice([2, 3, 4, 5, -2, -3, F(1, 2), F(3, 2), F(5, 2), F(3, 4)])); x0 = F(nz(-6, 8)); y0 = k * x0
    if not nice(y0) or not fresh(('j1', k, x0)): continue
    NUM('t7j', 1, f'Cho y tỉ lệ thuận với x. Khi x = {fmt(x0)} thì y = {fmt(y0)}. Tìm hệ số tỉ lệ k của y đối với x.', [k],
        f'y = kx nên k = y : x = {fmt(y0)} : {P(x0)} = {fmt(k)}.', ['k']); n += 1
n = 0
while n < 6:
    k = F(R.choice([2, 3, 4, -2, -4, F(1, 2), F(5, 2), F(2, 5)])); x0, x1 = F(nz(-5, 8)), F(nz(-9, 12))
    y0, y1 = k * x0, k * x1
    if x0 == x1 or not (nice(y0) and nice(y1)) or not fresh(('j2', k, x0, x1)): continue
    NUM('t7j', 1, f'Cho y tỉ lệ thuận với x, khi x = {fmt(x0)} thì y = {fmt(y0)}. Tính y khi x = {fmt(x1)}.', [y1],
        f'Hệ số k = {fmt(y0)} : {P(x0)} = {fmt(k)}, nên y = {fmt(k)} · {P(x1)} = {fmt(y1)}.', ['y']); n += 1
for k in [F(3), F(-2), F(2, 5), F(-5, 3)]:
    MCQ('t7j', 2, f'y tỉ lệ thuận với x theo hệ số tỉ lệ {fmt(k)}. Khi đó x tỉ lệ thuận với y theo hệ số tỉ lệ',
        fmt(1 / k), [fmt(k), fmt(-k), fmt(-1 / k), fmt(k * k)], f'y = {fmt(k)}x nên x = y : {P(k)} = {fmt(1 / k)} · y. Hệ số mới là nghịch đảo của hệ số cũ.')
n = 0
while n < 4:
    k = R.choice([2, 3, -2, 4, F(1, 2)]); xs = [1, 2, 3, 4]
    good = ' ; '.join(fmt(k * x) for x in xs)
    bad1 = ' ; '.join(fmt(k * x + (1 if i == 2 else 0)) for i, x in enumerate(xs))
    bad2 = ' ; '.join(fmt(F(12) / x) for x in xs)
    bad3 = ' ; '.join(fmt(k * x + 1) for x in xs)
    if not fresh(('j3', k)): continue
    MCQ('t7j', 1, 'Với x lần lượt bằng 1 ; 2 ; 3 ; 4, dãy giá trị y nào cho thấy y tỉ lệ thuận với x?', good, [bad1, bad2, bad3],
        f'y tỉ lệ thuận với x khi tỉ số y/x luôn bằng một hằng số. Ở dãy đúng, y/x luôn bằng {fmt(k)}. Dãy y = x + hằng số hay y = 12/x không thỏa mãn.'); n += 1
CTXJ = [
    ('Mua {a} quyển vở hết {b} nghìn đồng. Mua {c} quyển vở cùng loại hết bao nhiêu nghìn đồng?', 'Số tiền (nghìn đồng)', [3, 4, 5, 6], [6, 7, 8, 9, 12]),
    ('Một ô tô chạy đều đi {a} giờ được {b} km. Trong {c} giờ ô tô đi được bao nhiêu km?', 'Quãng đường (km)', [2, 3, 4], [45, 50, 55, 60]),
    ('Làm {a} cái bánh cần {b} gam bột. Làm {c} cái bánh cùng loại cần bao nhiêu gam bột?', 'Khối lượng bột (g)', [4, 5, 6, 8], [40, 50, 60, 75]),
    ('Một thanh sắt dài {a} m nặng {b} kg. Thanh sắt cùng loại dài {c} m nặng bao nhiêu kg?', 'Khối lượng (kg)', [2, 4, 5], [3, 4, 6, 8]),
    ('Một máy bơm bơm được {a} m³ nước trong {b} phút. Bơm {c} m³ nước hết bao nhiêu phút?', 'Thời gian (phút)', [3, 4, 5], [6, 8, 10, 12])]
n = 0
while n < 7:
    tm, lab, As, rates = CTXJ[n % 5]
    a = R.choice(As); r = R.choice(rates); c = R.choice([x for x in range(2, 13) if x != a])
    if 'máy bơm' in tm:  # thời gian tỉ lệ thuận với thể tích
        b = a * r; ans = F(c * r)
        q = tm.format(a=a, b=b, c=c); ex = f'Thời gian tỉ lệ thuận với lượng nước: {b} : {a} = {r} phút cho 1 m³, nên {c} m³ hết {c} · {r} = {fmt(ans)} phút.'
    else:
        b = a * r; ans = F(c * r)
        q = tm.format(a=a, b=b, c=c); ex = f'Hai đại lượng tỉ lệ thuận nên tỉ số không đổi: mỗi đơn vị ứng với {b} : {a} = {r}, vậy {c} đơn vị ứng với {c} · {r} = {fmt(ans)}.'
    if not fresh(('j4', tm, a, r, c)): continue
    NUM('t7j', 2, q, [ans], ex, [lab]); n += 1

# =================== t7k: ĐẠI LƯỢNG TỈ LỆ NGHỊCH ===================
n = 0
while n < 6:
    x0 = F(nz(-6, 9)); y0 = F(nz(-8, 12)); a = x0 * y0
    if not fresh(('k1', x0, y0)): continue
    NUM('t7k', 1, f'Cho y tỉ lệ nghịch với x. Khi x = {fmt(x0)} thì y = {fmt(y0)}. Tìm hệ số tỉ lệ a.', [a],
        f'y = a/x nên a = x · y = {fmt(x0)} · {P(y0)} = {fmt(a)}.', ['a']); n += 1
n = 0
while n < 6:
    a = R.choice([12, 18, 24, 36, 48, 60, -24, -36]); x0 = R.choice([d for d in range(2, 13) if a % d == 0]); x1 = R.choice([d for d in range(2, 25) if a % d == 0 and d != x0])
    if not fresh(('k2', a, x0, x1)): continue
    NUM('t7k', 1, f'Cho y tỉ lệ nghịch với x, khi x = {x0} thì y = {fmt(F(a, x0))}. Tính y khi x = {x1}.', [F(a, x1)],
        f'Hệ số a = x · y = {x0} · {P(F(a, x0))} = {fmt(a)}, nên y = {fmt(a)} : {x1} = {fmt(F(a, x1))}.', ['y']); n += 1
n = 0
while n < 4:
    a = R.choice([12, 24, 36, 60]); xs = [1, 2, 3, 4]
    good = ' ; '.join(fmt(F(a, x)) for x in xs)
    bad1 = ' ; '.join(fmt(F(a // 12) * x * 3) for x in xs)
    bad2 = ' ; '.join(fmt(F(a, x) + (1 if i == 3 else 0)) for i, x in enumerate(xs))
    bad3 = ' ; '.join(fmt(F(a) - 2 * x) for x in xs)
    if not fresh(('k3', a)): continue
    MCQ('t7k', 1, 'Với x lần lượt bằng 1 ; 2 ; 3 ; 4, dãy giá trị y nào cho thấy y tỉ lệ nghịch với x?', good, [bad1, bad2, bad3],
        f'y tỉ lệ nghịch với x khi tích x · y luôn bằng một hằng số. Ở dãy đúng, x · y luôn bằng {a}.'); n += 1
CTXK = [
    ('{a} công nhân làm xong một công việc trong {b} ngày. Hỏi {c} công nhân (năng suất như nhau) làm xong công việc đó trong bao nhiêu ngày?', 'Số ngày'),
    ('Một ô tô đi từ A đến B với vận tốc {a} km/h hết {b} giờ. Nếu đi với vận tốc {c} km/h thì hết bao nhiêu giờ?', 'Số giờ'),
    ('Với số tiền đủ mua {a} kg gạo loại giá {b} nghìn đồng/kg thì mua được bao nhiêu kg gạo loại giá {c} nghìn đồng/kg?', 'Số kg'),
    ('Hai bánh răng ăn khớp: bánh thứ nhất có {a} răng quay {b} vòng thì bánh thứ hai có {c} răng quay bao nhiêu vòng?', 'Số vòng'),
    ('{a} máy cày cày xong một cánh đồng trong {b} ngày. Hỏi {c} máy cày (cùng năng suất) cày xong cánh đồng đó trong bao nhiêu ngày?', 'Số ngày')]
n = 0
while n < 10:
    tm, lab = CTXK[n % 5]
    a = R.choice([4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 45, 50, 60]); b = R.choice([2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 20, 24, 25, 30])
    if 'gạo' in tm: a, b = R.choice([10, 12, 15, 20, 24, 30]), R.choice([12, 15, 16, 18, 20, 24, 25])
    if 'vận tốc' in tm: a, b = R.choice([30, 40, 45, 50, 60]), R.choice([2, 3, 4, 5, 6])
    if 'răng' in tm: a, b = R.choice([20, 24, 30, 36, 40, 48]), R.choice([10, 12, 15, 18, 20, 30])
    divs = [c for c in range(2, a * b + 1) if (a * b) % c == 0 and c != a and abs(c - a) <= max(a, 12) and (a * b) // c > 1]
    if not divs: continue
    c = R.choice(divs); ans = F(a * b, c)
    if not fresh(('k4', tm, a, b, c)): continue
    NUM('t7k', 2, tm.format(a=a, b=b, c=c), [ans],
        f'Hai đại lượng tỉ lệ nghịch nên tích không đổi: {a} · {b} = {c} · x, suy ra x = {a * b} : {c} = {fmt(ans)}.', [lab]); n += 1
n = 0
while n < 4:
    t1, t2, t3 = R.sample([2, 3, 4, 5, 6, 8, 10, 12], 3)
    from math import lcm
    L = lcm(t1, t2, t3); u, v, w = L // t1, L // t2, L // t3; k = R.randint(1, 3); N = k * (u + v + w)
    if N > 60 or not fresh(('k5', t1, t2, t3)): continue
    NUM('t7k', 3, f'Ba đội máy san đất làm ba khối lượng công việc như nhau. Đội I xong trong {t1} ngày, đội II trong {t2} ngày, đội III trong {t3} ngày. Ba đội có tất cả {N} máy (cùng năng suất). Mỗi đội có bao nhiêu máy?', [k * u, k * v, k * w],
        f'Số máy tỉ lệ nghịch với số ngày: {t1}x = {t2}y = {t3}z, tức x/{u} = y/{v} = z/{w} = {N}/{u + v + w} = {k}. Vậy ba đội có {k * u}, {k * v}, {k * w} máy.', ['Đội I', 'Đội II', 'Đội III']); n += 1
MCQ('t7k', 1, 'Cặp đại lượng nào sau đây tỉ lệ nghịch với nhau?', 'Số công nhân và số ngày hoàn thành cùng một công việc',
    ['Số quyển vở và số tiền mua vở', 'Quãng đường và thời gian khi vận tốc không đổi', 'Cạnh hình vuông và chu vi hình vuông'], 'Nhiều công nhân hơn thì xong sớm hơn, tích (số người · số ngày) không đổi. Ba cặp còn lại tỉ lệ thuận.')
MCQ('t7k', 2, 'Nếu y tỉ lệ nghịch với x theo hệ số a thì x tỉ lệ nghịch với y theo hệ số', 'a', ['1/a', '−a', 'a²'], 'y = a/x ⇔ x · y = a ⇔ x = a/y. Hệ số vẫn là a.')
MCQ('t7k', 2, 'x và y tỉ lệ nghịch. Nếu x tăng lên 3 lần thì y', 'giảm đi 3 lần', ['tăng lên 3 lần', 'không đổi', 'giảm đi 9 lần'], 'x · y không đổi, nên x gấp 3 thì y phải bằng 1/3 lúc đầu.')
MCQ('t7k', 2, 'x và y tỉ lệ thuận. Nếu x giảm đi 2 lần thì y', 'giảm đi 2 lần', ['tăng lên 2 lần', 'không đổi', 'giảm đi 4 lần'], 'y = kx nên y thay đổi cùng tỉ lệ với x.')

# =================== t7b: BIỂU THỨC ĐẠI SỐ (bổ sung) ===================
n = 0
while n < 7:
    a, b, c = nz(-4, 4), nz(-6, 6), R.randint(-9, 9); x0 = nz(-4, 4)
    val = a * x0 * x0 + b * x0 + c
    if not fresh(('b1', a, b, c, x0)): continue
    NUM('t7b', 1, f'Tính giá trị của biểu thức {poly({2: a, 1: b, 0: c})} tại x = {fmt(x0)}.', [val],
        f'Thay x = {fmt(x0)}: {fmt(a)} · {P(x0)}² + {P(b)} · {P(x0)} + {P(c)} = {fmt(a * x0 * x0)} + {P(b * x0)} + {P(c)} = {fmt(val)}.', ['Giá trị']); n += 1
n = 0
while n < 4:
    x0, y0 = nz(-4, 5), nz(-4, 5)
    if not fresh(('b2', x0, y0)): continue
    val = 2 * x0 * y0 - y0 * y0 + 3 * x0
    NUM('t7b', 2, f'Tính giá trị của biểu thức 2xy − y² + 3x tại x = {fmt(x0)}, y = {fmt(y0)}.', [val],
        f'2 · {P(x0)} · {P(y0)} − {P(y0)}² + 3 · {P(x0)} = {fmt(2 * x0 * y0)} − {y0 * y0} + {P(3 * x0)} = {fmt(val)}.', ['Giá trị']); n += 1
for q, ok, wr, ex in [
    ('Biểu thức đại số biểu thị "tổng của a và bình phương của b" là', 'a + b²', ['(a + b)²', 'a² + b', '2(a + b)'], 'Bình phương của b là b², cộng thêm a.'),
    ('Biểu thức đại số biểu thị "bình phương của tổng a và b" là', '(a + b)²', ['a + b²', 'a² + b²', '2a + 2b'], 'Tính tổng trước rồi bình phương cả tổng.'),
    ('Một hình chữ nhật có chiều dài x (m), chiều rộng kém chiều dài 3 m. Biểu thức biểu thị chu vi là', '2(2x − 3)', ['2x − 3', 'x(x − 3)', '4x − 3'], 'Chiều rộng x − 3, chu vi = 2(x + x − 3) = 2(2x − 3).'),
    ('Giá một quyển vở là a nghìn đồng, một cây bút là b nghìn đồng. Mua 5 quyển vở và 3 cây bút hết', '5a + 3b (nghìn đồng)', ['8ab (nghìn đồng)', '5b + 3a (nghìn đồng)', '15ab (nghìn đồng)'], '5 quyển vở giá 5a, 3 cây bút giá 3b, cộng lại.')]:
    MCQ('t7b', 1, q, ok, wr, ex)

# =================== t7l: ĐA THỨC MỘT BIẾN: THU GỌN, BẬC, HỆ SỐ ===================
SUP = {1: '', 2: '²', 3: '³', 4: '⁴'}
def raw_terms(cs):  # viết lộn xộn, có hạng tử đồng dạng
    parts = []
    for d, c in cs.items():
        c1 = R.randint(-5, 5); c2 = c - c1
        for cc in (c1, c2):
            if cc: parts.append((d, cc))
    R.shuffle(parts)
    s = ''
    for i, (d, c) in enumerate(parts):
        a = abs(c); body = ('' if a == 1 and d else str(a)) + ('' if d == 0 else 'x' + SUP[d])
        s += (('−' if c < 0 else '') + body) if i == 0 else f" {'−' if c < 0 else '+'} {body}"
    return s
n = 0
while n < 16:
    deg = R.choice([2, 3, 3, 4]); cs = rpoly(deg)
    if len(cs) < 3 or not fresh(('l', tuple(sorted(cs.items())))): continue
    raw = raw_terms(cs); kind = n % 4
    if kind == 0:
        w = [poly({d: (c if d != deg else -c) for d, c in cs.items()}), poly({d: c + (1 if d == 0 else 0) for d, c in cs.items()} | ({0: cs.get(0, 0) + 1})), poly({(d + 1 if d == deg else d): c for d, c in cs.items()})]
        MCQ('t7l', 1, f'Thu gọn và sắp xếp theo lũy thừa giảm của biến đa thức P(x) = {raw}.', poly(cs), w + pext(cs),
            f'Cộng các hạng tử đồng dạng (cùng lũy thừa của x) rồi sắp xếp: P(x) = {poly(cs)}.')
    elif kind == 1:
        NUM('t7l', 1, f'Tìm bậc của đa thức P(x) = {raw} (sau khi thu gọn).', [deg], f'Thu gọn: P(x) = {poly(cs)}. Lũy thừa cao nhất có hệ số khác 0 là x{SUP[deg] or "¹"}, nên bậc là {deg}.', ['Bậc'])
    elif kind == 2:
        NUM('t7l', 2, f'Tìm hệ số cao nhất của đa thức P(x) = {raw} (sau khi thu gọn).', [cs[deg]], f'Thu gọn: P(x) = {poly(cs)}. Hệ số của hạng tử bậc cao nhất là {fmt(cs[deg])}.', ['Hệ số cao nhất'])
    else:
        NUM('t7l', 2, f'Tìm hệ số tự do của đa thức P(x) = {raw} (sau khi thu gọn).', [cs.get(0, 0)], f'Thu gọn: P(x) = {poly(cs)}. Hệ số tự do (hạng tử không chứa x) là {fmt(cs.get(0, 0))}.', ['Hệ số tự do'])
    n += 1

# =================== t7m: CỘNG, TRỪ ĐA THỨC ===================
n = 0
while n < 24:
    A = rpoly(R.choice([2, 3])); B = rpoly(R.choice([2, 3]))
    if len(A) < 2 or len(B) < 2 or not fresh(('m', tuple(sorted(A.items())), tuple(sorted(B.items())))): continue
    kind = n % 4
    if kind in (0, 1):
        s = 1 if kind == 0 else -1; res = padd(A, B, s); op = '+' if s > 0 else '−'
        wrong = [poly(padd(A, B, -s)), poly(padd(A, {d: (c if d == 0 else -c) for d, c in B.items()}, s) if s < 0 else padd(A, {d: c for d, c in B.items() if d != 0}, s)), poly(padd(padd(A, B, s), {0: 1}))]
        MCQ('t7m', 1 if s > 0 else 2, f'Cho A(x) = {poly(A)} và B(x) = {poly(B)}. Tính A(x) {op} B(x).', poly(res), wrong + pext(res),
            f'Cộng (trừ) các hệ số của các hạng tử cùng bậc{"; khi trừ phải đổi dấu mọi hạng tử của B(x)" if s < 0 else ""}: A(x) {op} B(x) = {poly(res)}.')
    elif kind == 2:
        C = padd(A, B)
        wrong = [poly(padd(C, A)), poly(padd(A, C, -1)), poly(padd(B, {0: 1}))]
        MCQ('t7m', 2, f'Tìm đa thức Q(x) biết Q(x) + ({poly(A)}) = {poly(C)}.', poly(B), wrong + pext(B),
            f'Q(x) = ({poly(C)}) − ({poly(A)}) = {poly(B)}.')
    else:
        x0 = nz(-3, 3); res = padd(A, B, -1); val = peval(res, x0)
        NUM('t7m', 2, f'Cho A(x) = {poly(A)} và B(x) = {poly(B)}. Tính giá trị của A(x) − B(x) tại x = {fmt(x0)}.', [val],
            f'A(x) − B(x) = {poly(res)}. Thay x = {fmt(x0)} được {fmt(val)}. (Hoặc tính A({fmt(x0)}) = {fmt(peval(A, x0))}, B({fmt(x0)}) = {fmt(peval(B, x0))} rồi trừ.)', ['Giá trị'])
    n += 1

# =================== t7n: NHÂN, CHIA ĐA THỨC ===================
n = 0
while n < 12:  # (ax + b)(cx + d)
    a, b, c, d = nz(-4, 5), nz(-7, 7), nz(-4, 5), nz(-7, 7)
    if not fresh(('n1', a, b, c, d)): continue
    res = pmul({1: a, 0: b}, {1: c, 0: d})
    wrong = [poly({2: a * c, 0: b * d}), poly({2: a * c, 1: a * d - b * c, 0: b * d}), poly({2: a * c, 1: a * d + b * c, 0: -b * d})]
    wrong += pext(res)
    MCQ('t7n', 1 if n < 6 else 2, f'Tính tích ({poly({1: a, 0: b})})({poly({1: c, 0: d})}).', poly(res), wrong,
        f'Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: {fmt(a * c)}x² + ({fmt(a * d)} + {P(b * c)})x + {P(b * d)} = {poly(res)}.'); n += 1
n = 0
while n < 6:  # đơn thức × đa thức
    m, k = nz(-4, 4), R.choice([1, 2]); A = rpoly(2)
    if len(A) < 2 or not fresh(('n2', m, k, tuple(sorted(A.items())))): continue
    mono = {k: m}; res = pmul(mono, A)
    wrong = [poly(pmul({k: -m}, A)), poly(pmul({k + 1: m}, A)), poly({d + k: c * m if d == max(A) else c for d, c in A.items()})]
    wrong += pext(res)
    MCQ('t7n', 1, f'Tính tích {poly(mono)} · ({poly(A)}).', poly(res), wrong, f'Nhân {poly(mono)} với từng hạng tử (cộng số mũ của x): kết quả {poly(res)}.'); n += 1
n = 0
while n < 6:  # hệ số trong tích (x + a)(x² + bx + c)
    a, b, c = nz(-5, 5), nz(-5, 5), nz(-6, 6); res = pmul({1: 1, 0: a}, {2: 1, 1: b, 0: c})
    dd = R.choice([2, 1])
    if not fresh(('n3', a, b, c, dd)): continue
    NUM('t7n', 2, f'Tìm hệ số của x{SUP[dd] or ""} trong tích ({poly({1: 1, 0: a})})({poly({2: 1, 1: b, 0: c})}).', [res.get(dd, 0)],
        f'Khai triển: ({poly({1: 1, 0: a})})({poly({2: 1, 1: b, 0: c})}) = {poly(res)}. Hệ số của x{SUP[dd] or ""} là {fmt(res.get(dd, 0))}.', ['Hệ số']); n += 1
n = 0
while n < 6:  # chia hết cho (x − r): thương
    r = nz(-4, 4); Qd = rpoly(R.choice([1, 2]), -5, 5)
    if Qd.get(max(Qd), 0) <= 0: continue
    Pd = pmul({1: 1, 0: -r}, Qd)
    if not fresh(('n4', r, tuple(sorted(Qd.items())))): continue
    wrong = [poly(pmul({1: 1, 0: r}, {0: 1}) if False else padd(Qd, {0: 1})), poly({d: (-c if d == 0 else c) for d, c in Qd.items()} if 0 in Qd else padd(Qd, {0: 2})), poly({(d + 1): c for d, c in Qd.items()})]
    wrong += pext(Qd)
    MCQ('t7n', 2, f'Thực hiện phép chia ({poly(Pd)}) : ({poly({1: 1, 0: -r})}). Thương là', poly(Qd), wrong,
        f'Đặt phép chia: ({poly({1: 1, 0: -r})})({poly(Qd)}) = {poly(Pd)}, nên phép chia hết và thương là {poly(Qd)}.'); n += 1
n = 0
while n < 4:  # số dư khi chia cho (x − r)
    r = nz(-3, 3); Pd = rpoly(R.choice([2, 3]))
    if not fresh(('n5', r, tuple(sorted(Pd.items())))): continue
    NUM('t7n', 3, f'Tìm số dư khi chia đa thức {poly(Pd)} cho x {"−" if r > 0 else "+"} {abs(r)}.', [peval(Pd, r)],
        f'Đặt tính chia, hoặc dùng nhận xét: số dư khi chia P(x) cho x − {P(r)} bằng P({fmt(r)}) = {fmt(peval(Pd, r))}.', ['Số dư']); n += 1

# =================== t7o: NGHIỆM CỦA ĐA THỨC ===================
n = 0
while n < 6:
    a = nz(-6, 6); x0 = F(nz(-8, 8), R.choice([1, 1, 2])); b = -a * x0
    if not nice(x0) or b.denominator != 1 or not fresh(('o1', a, x0)): continue
    NUM('t7o', 1, f'Tìm nghiệm của đa thức {poly({1: a, 0: b})}.', [x0], f'{poly({1: a, 0: b})} = 0 ⇔ {fmt(a)}x = {fmt(-b)} ⇔ x = {fmt(x0)}.', ['x']); n += 1
n = 0
while n < 6:
    r1, r2 = R.sample([x for x in range(-6, 7) if x], 2); Pd = pmul({1: 1, 0: -r1}, {1: 1, 0: -r2})
    c = R.choice([r1, r2]); others = [v for v in range(-6, 7) if v not in (r1, r2)]
    R.shuffle(others)
    if not fresh(('o2', min(r1, r2), max(r1, r2))): continue
    MCQ('t7o', 1, f'Số nào sau đây là nghiệm của đa thức {poly(Pd)}?', f'x = {fmt(c)}', [f'x = {fmt(v)}' for v in others[:3]],
        f'Thay x = {fmt(c)}: giá trị bằng 0. Thực ra {poly(Pd)} = (x {"−" if r1 > 0 else "+"} {abs(r1)})(x {"−" if r2 > 0 else "+"} {abs(r2)}), có hai nghiệm {fmt(r1)} và {fmt(r2)}.'); n += 1
n = 0
while n < 6:
    r1, r2 = sorted(R.sample([x for x in range(-7, 8) if x], 2), reverse=True); Pd = pmul({1: 1, 0: -r1}, {1: 1, 0: -r2})
    if not fresh(('o3', r1, r2)): continue
    NUM('t7o', 2, f'Tìm các nghiệm của đa thức {poly(Pd)}, biết nó viết được thành tích (x − a)(x − b). Nhập nghiệm lớn hơn trước.', [r1, r2],
        f'Tìm hai số có tổng {fmt(r1 + r2)} và tích {fmt(r1 * r2)}: đó là {fmt(r1)} và {fmt(r2)}. Vậy {poly(Pd)} = (x {"−" if r1 > 0 else "+"} {abs(r1)})(x {"−" if r2 > 0 else "+"} {abs(r2)}), nghiệm x = {fmt(r1)} và x = {fmt(r2)}.', ['Nghiệm lớn', 'Nghiệm nhỏ']); n += 1
n = 0
while n < 4:
    a, r = nz(-4, 4), nz(-3, 3); b = R.randint(-5, 5)
    m = -(a * r * r + b * r)
    if not fresh(('o4', a, r, b)): continue
    NUM('t7o', 3, f'Tìm m để x = {fmt(r)} là nghiệm của đa thức {poly({2: a, 1: b})} + m.', [m],
        f'Thay x = {fmt(r)}: {fmt(a)} · {P(r)}² + {P(b)} · {P(r)} + m = 0 ⇔ {fmt(a * r * r + b * r)} + m = 0 ⇔ m = {fmt(m)}.', ['m']); n += 1
MCQ('t7o', 2, 'Đa thức nào sau đây không có nghiệm?', 'x² + 1', ['x² − 1', 'x² − 2x', '2x + 4'], 'x² ≥ 0 nên x² + 1 ≥ 1 > 0 với mọi x, không bao giờ bằng 0.')
MCQ('t7o', 3, 'Đa thức nào sau đây không có nghiệm?', 'x² + 2x + 3', ['x² + 2x − 3', 'x² − 4', 'x² + 2x'], 'x² + 2x + 3 = (x + 1)² + 2 ≥ 2 > 0 với mọi x.')

# =================== t7c: BIẾN CỐ, XÁC SUẤT (bổ sung) ===================
EV = [('Gieo một con xúc xắc. Biến cố "mặt xuất hiện có số chấm lớn hơn 0"', 'Biến cố chắc chắn'),
      ('Gieo một con xúc xắc. Biến cố "mặt xuất hiện có số chấm là số chẵn"', 'Biến cố ngẫu nhiên'),
      ('Rút một thẻ từ hộp chỉ có thẻ ghi số lẻ. Biến cố "rút được thẻ ghi số chẵn"', 'Biến cố không thể'),
      ('Hôm nay là thứ Hai. Biến cố "ngày mai là thứ Ba"', 'Biến cố chắc chắn'),
      ('Gieo hai đồng xu. Biến cố "có ít nhất một mặt ngửa"', 'Biến cố ngẫu nhiên'),
      ('Lấy một viên bi từ hộp chỉ có bi đỏ. Biến cố "lấy được bi xanh"', 'Biến cố không thể')]
for q, ok in EV:
    MCQ('t7c', 1, q + ' là', ok, ['Biến cố chắc chắn', 'Biến cố không thể', 'Biến cố ngẫu nhiên', 'Không phải là biến cố'],
        {'Biến cố chắc chắn': 'Biến cố luôn xảy ra.', 'Biến cố không thể': 'Biến cố không bao giờ xảy ra.', 'Biến cố ngẫu nhiên': 'Biến cố có thể xảy ra hoặc không.'}[ok])
def prob_mcq(q, p, ex, lv=2):
    p = F(p); wrong = [frac(x) for x in [1 - p, p / 2 if p < 1 else F(1, 2), F(p.numerator, p.denominator + 1), F(p.numerator + 1, p.denominator) if p < 1 else F(1, 3)] if 0 <= x <= 1 and x != p]
    MCQ('t7c', lv, q, frac(p), wrong + [frac(F(1, 7)), frac(F(2, 9))], ex)
n = 0
while n < 8:  # bi trong hộp
    r, g, y = R.randint(1, 9), R.randint(1, 9), R.randint(0, 6); col = R.choice(['đỏ', 'xanh', 'vàng'] if y else ['đỏ', 'xanh'])
    cnt = {'đỏ': r, 'xanh': g, 'vàng': y}[col]; T = r + g + y
    if not fresh(('c1', r, g, y, col)): continue
    prob_mcq(f'Một hộp có {r} bi đỏ, {g} bi xanh{f", {y} bi vàng" if y else ""} cùng kích thước. Lấy ngẫu nhiên một bi. Xác suất lấy được bi {col} là',
             F(cnt, T), f'Có {T} bi, trong đó {cnt} bi {col}. Xác suất = {cnt}/{T} = {frac(F(cnt, T))}.'); n += 1
n = 0
CONDS = [('chia hết cho 3', lambda x: x % 3 == 0), ('là số nguyên tố', lambda x: x > 1 and all(x % d for d in range(2, int(x ** .5) + 1))), ('là số chẵn', lambda x: x % 2 == 0),
         ('chia hết cho 4', lambda x: x % 4 == 0), ('là số chính phương', lambda x: int(x ** .5) ** 2 == x), ('có hai chữ số', lambda x: 10 <= x <= 99)]
while n < 8:  # chọn số
    N = R.choice([10, 12, 15, 20, 25, 30]); name, f = R.choice(CONDS)
    c = sum(1 for x in range(1, N + 1) if f(x))
    if c == 0 or c == N or not fresh(('c2', N, name)): continue
    prob_mcq(f'Chọn ngẫu nhiên một số từ 1 đến {N}. Xác suất chọn được số {name} là', F(c, N),
             f'Trong {N} số có {c} số {name}, nên xác suất là {c}/{N} = {frac(F(c, N))}.'); n += 1
DICE = [('số chấm là số lẻ', [1, 3, 5]), ('số chấm lớn hơn 4', [5, 6]), ('số chấm là số nguyên tố', [2, 3, 5]), ('số chấm chia hết cho 3', [3, 6]), ('số chấm nhỏ hơn 3', [1, 2])]
for name, s in DICE:
    prob_mcq(f'Gieo một con xúc xắc cân đối. Xác suất mặt xuất hiện có {name} là', F(len(s), 6), f'Các mặt thỏa mãn: {", ".join(map(str, s))} ({len(s)} mặt trong 6 mặt). Xác suất {frac(F(len(s), 6))}.', 1)
for tot in [5, 8, 9, 11]:
    c = sum(1 for a in range(1, 7) for b in range(1, 7) if a + b == tot)
    prob_mcq(f'Gieo hai con xúc xắc cân đối. Xác suất tổng số chấm bằng {tot} là', F(c, 36), f'Có 36 kết quả như nhau, trong đó {c} kết quả có tổng {tot}. Xác suất {c}/36 = {frac(F(c, 36))}.', 3)

# =================== t7d: GÓC – CẠNH, ĐƯỜNG VUÔNG GÓC – XIÊN, BẤT ĐẲNG THỨC TAM GIÁC ===================
n = 0
while n < 6:  # so sánh góc theo cạnh
    s = R.sample(range(3, 13), 3); AB, BC, CA = s
    # góc đối diện: C đối AB, A đối BC, B đối CA
    if not (max(s) < sum(s) - max(s)) or not fresh(('d1', AB, BC, CA)): continue
    ang = sorted([('∠C', AB), ('∠A', BC), ('∠B', CA)], key=lambda t: t[1])
    ok = f'{ang[0][0]} < {ang[1][0]} < {ang[2][0]}'
    wr = [f'{ang[2][0]} < {ang[1][0]} < {ang[0][0]}', f'{ang[1][0]} < {ang[0][0]} < {ang[2][0]}', f'{ang[0][0]} < {ang[2][0]} < {ang[1][0]}']
    MCQ('t7d', 1, f'Tam giác ABC có AB = {AB} cm, BC = {BC} cm, CA = {CA} cm. Sắp xếp các góc theo thứ tự từ nhỏ đến lớn.', ok, wr,
        f'Góc đối diện cạnh lớn hơn thì lớn hơn: AB đối ∠C, BC đối ∠A, CA đối ∠B. Vì {ang[0][1]} < {ang[1][1]} < {ang[2][1]} nên {ok}.'); n += 1
n = 0
while n < 4:  # so sánh cạnh theo góc
    A = R.randint(30, 100); B = R.randint(20, 150 - A); C = 180 - A - B
    if len({A, B, C}) < 3 or C <= 10 or not fresh(('d2', A, B)): continue
    sides = sorted([('BC', A), ('CA', B), ('AB', C)], key=lambda t: t[1])
    ok = f'{sides[0][0]} < {sides[1][0]} < {sides[2][0]}'
    wr = [f'{sides[2][0]} < {sides[1][0]} < {sides[0][0]}', f'{sides[1][0]} < {sides[0][0]} < {sides[2][0]}', f'{sides[0][0]} < {sides[2][0]} < {sides[1][0]}']
    MCQ('t7d', 2, f'Tam giác ABC có ∠A = {A}°, ∠B = {B}°. Sắp xếp các cạnh theo thứ tự từ nhỏ đến lớn.', ok, wr,
        f'∠C = 180° − {A}° − {B}° = {C}°. Cạnh đối diện góc lớn hơn thì lớn hơn: BC đối ∠A, CA đối ∠B, AB đối ∠C, nên {ok}.'); n += 1
n = 0
while n < 6:  # bộ ba độ dài
    a, b = R.randint(2, 9), R.randint(2, 9); c_ok = R.randint(abs(a - b) + 1, a + b - 1); c_bad = a + b + R.randint(0, 3)
    c_bad2 = max(1, abs(a - b) - R.randint(0, 1)) if abs(a - b) > 0 else a + b
    if not fresh(('d3', a, b, c_ok)): continue
    w = [f'{a} cm, {b} cm, {a + b} cm', f'{a} cm, {b} cm, {a + b + R.randint(1, 4)} cm', f'{a + b + 5} cm, {a} cm, {b} cm', f'1 cm, {a} cm, {a + 3} cm']
    MCQ('t7d', 1, 'Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?', f'{a} cm, {b} cm, {c_ok} cm', w,
        f'Bất đẳng thức tam giác: mỗi cạnh nhỏ hơn tổng hai cạnh kia. {a} + {b} > {c_ok}, {a} + {c_ok} > {b}, {b} + {c_ok} > {a} đều đúng.'); n += 1
n = 0
while n < 4:  # số giá trị nguyên của cạnh thứ ba
    a, b = R.randint(2, 12), R.randint(2, 12)
    if a == b or not fresh(('d4', min(a, b), max(a, b))): continue
    cnt = (a + b - 1) - (abs(a - b) + 1) + 1
    NUM('t7d', 2, f'Tam giác có hai cạnh dài {a} cm và {b} cm. Cạnh thứ ba có độ dài là số nguyên (cm). Có bao nhiêu giá trị có thể của cạnh thứ ba?', [cnt],
        f'{abs(a - b)} < cạnh thứ ba < {a + b}, nên cạnh thứ ba nhận các giá trị nguyên từ {abs(a - b) + 1} đến {a + b - 1}: có {cnt} giá trị.', ['Số giá trị']); n += 1
n = 0
while n < 4:  # tam giác cân biết hai cạnh
    a, b = R.randint(2, 9), R.randint(2, 9)
    if a == b: continue
    big, small = max(a, b), min(a, b)
    if 2 * small > big: continue  # chỉ một khả năng hợp lệ
    if not fresh(('d5', small, big)): continue
    NUM('t7d', 3, f'Một tam giác cân có hai cạnh dài {small} cm và {big} cm. Tính chu vi tam giác (cm).', [2 * big + small],
        f'Nếu cạnh bên là {small} thì {small} + {small} = {2 * small} ≤ {big}, không lập được tam giác. Vậy cạnh bên là {big}, chu vi = {big} + {big} + {small} = {2 * big + small} cm.', ['Chu vi (cm)']); n += 1
for hb, hc in [(3, 5), (4, 2), (6, 7)]:
    ok = 'AB < AC' if hb < hc else 'AB > AC'
    MCQ('t7d', 2, f'Từ điểm A nằm ngoài đường thẳng d, kẻ AH ⊥ d (H thuộc d) và hai đường xiên AB, AC (B, C thuộc d) với HB = {hb} cm, HC = {hc} cm. So sánh AB và AC.',
        ok, ['AB > AC' if hb < hc else 'AB < AC', 'AB = AC', 'Không so sánh được'], f'Đường xiên nào có hình chiếu lớn hơn thì lớn hơn. HB = {hb}, HC = {hc} nên {ok}.')

# =================== t7p: CÁC ĐƯỜNG ĐỒNG QUY TRONG TAM GIÁC ===================
n = 0
while n < 8:  # trọng tâm
    m = R.choice([6, 9, 12, 15, 18, 21, 24, 27, 30]); kind = n % 4
    if not fresh(('p1', m, kind)): continue
    if kind == 0: NUM('t7p', 1, f'Tam giác ABC có đường trung tuyến AM = {m} cm, G là trọng tâm. Tính AG (cm).', [F(2 * m, 3)], f'AG = 2/3 · AM = 2/3 · {m} = {fmt(F(2 * m, 3))} cm.', ['AG (cm)'])
    elif kind == 1: NUM('t7p', 1, f'Tam giác ABC có đường trung tuyến AM = {m} cm, G là trọng tâm. Tính GM (cm).', [F(m, 3)], f'GM = 1/3 · AM = {fmt(F(m, 3))} cm.', ['GM (cm)'])
    elif kind == 2: NUM('t7p', 2, f'G là trọng tâm tam giác ABC, AM là trung tuyến, AG = {fmt(F(2 * m, 3))} cm. Tính AM (cm).', [m], f'AG = 2/3 AM nên AM = AG : 2/3 = {fmt(F(2 * m, 3))} · 3/2 = {m} cm.', ['AM (cm)'])
    else: NUM('t7p', 2, f'G là trọng tâm tam giác ABC, trung tuyến AM, GM = {fmt(F(m, 3))} cm. Tính AG (cm).', [F(2 * m, 3)], f'AG = 2 · GM = {fmt(F(2 * m, 3))} cm (vì AG = 2/3 AM và GM = 1/3 AM).', ['AG (cm)'])
    n += 1
n = 0
while n < 8:  # phân giác: ∠BIC = 90° + A/2
    A = R.choice(range(30, 131, 2)); B = R.choice(range(20, 150 - A, 2)); C = 180 - A - B
    if C <= 10 or not fresh(('p2', A, B)): continue
    if n % 2 == 0:
        NUM('t7p', 2, f'Tam giác ABC có ∠A = {A}°. Hai đường phân giác của góc B và góc C cắt nhau tại I. Tính ∠BIC (độ).', [90 + F(A, 2)],
            f'∠IBC + ∠ICB = (∠B + ∠C)/2 = (180° − {A}°)/2 = {fmt(F(180 - A, 2))}°, nên ∠BIC = 180° − {fmt(F(180 - A, 2))}° = {fmt(90 + F(A, 2))}°.', ['∠BIC (độ)'])
    else:
        NUM('t7p', 2, f'Tam giác ABC có ∠B = {B}°, ∠C = {C}°. Tia phân giác của góc A cắt BC tại D. Tính ∠ADC (độ).', [180 - F(A, 2) - C],
            f'∠A = 180° − {B}° − {C}° = {A}°, ∠DAC = {fmt(F(A, 2))}°. Trong tam giác ADC: ∠ADC = 180° − {fmt(F(A, 2))}° − {C}° = {fmt(180 - F(A, 2) - C)}°.', ['∠ADC (độ)'])
    n += 1
n = 0
while n < 6:  # trực tâm ∠BHC = 180 − A
    A = R.choice(range(30, 86, 2))
    if not fresh(('p3', A)): continue
    NUM('t7p', 3, f'H là trực tâm của tam giác nhọn ABC có ∠A = {A}°. Tính ∠BHC (độ).', [180 - A],
        f'Gọi BE, CF là hai đường cao. Tứ giác AEHF có hai góc vuông tại E, F nên ∠EHF = 360° − 90° − 90° − {A}° = {180 - A}°, và ∠BHC = ∠EHF (đối đỉnh) = {180 - A}°.', ['∠BHC (độ)']); n += 1
n = 0
while n < 4:  # tam giác cân: đường trung tuyến cũng là đường cao, phân giác
    b = R.choice([10, 13, 15, 17, 25]); half = {10: 6, 13: 5, 15: 9, 17: 8, 25: 7}[b]; h = int((b * b - half * half) ** .5)
    if h * h + half * half != b * b or not fresh(('p4', b)): continue
    NUM('t7p', 3, f'Tam giác ABC cân tại A có AB = AC = {b} cm, BC = {2 * half} cm. AM là đường trung tuyến. Biết AM ⊥ BC, tính AM (cm).', [h],
        f'Trong tam giác cân, trung tuyến AM cũng là đường cao nên tam giác ABM vuông tại M, BM = {half}. AM² = {b}² − {half}² = {h * h}, AM = {h} cm (định lí Pythagore, học kĩ ở lớp 8).', ['AM (cm)']); n += 1
for q, ok, wr, ex in [
    ('Giao điểm ba đường trung tuyến của tam giác gọi là', 'trọng tâm', ['trực tâm', 'tâm đường tròn nội tiếp', 'tâm đường tròn ngoại tiếp'], 'Ba trung tuyến đồng quy tại trọng tâm G, cách mỗi đỉnh 2/3 trung tuyến đi qua đỉnh đó.'),
    ('Giao điểm ba đường cao của tam giác gọi là', 'trực tâm', ['trọng tâm', 'tâm đường tròn nội tiếp', 'tâm đường tròn ngoại tiếp'], 'Ba đường cao đồng quy tại trực tâm H.'),
    ('Điểm nằm trong tam giác và cách đều ba cạnh của tam giác là giao điểm của ba đường', 'phân giác', ['trung tuyến', 'trung trực', 'cao'], 'Mỗi điểm trên phân giác của một góc cách đều hai cạnh của góc đó.'),
    ('Điểm cách đều ba đỉnh của tam giác là giao điểm của ba đường', 'trung trực', ['trung tuyến', 'phân giác', 'cao'], 'Mỗi điểm trên trung trực của một đoạn cách đều hai đầu đoạn thẳng.'),
    ('Trong tam giác cân, đường trung tuyến ứng với cạnh đáy đồng thời là', 'đường cao, đường phân giác và đường trung trực', ['chỉ là đường cao', 'chỉ là đường phân giác', 'đường song song với cạnh đáy'], 'Tam giác cân đối xứng qua đường trung tuyến ứng với cạnh đáy, nên đường này đóng cả ba vai trò.'),
    ('Trong tam giác vuông, trực tâm là', 'đỉnh góc vuông', ['trung điểm cạnh huyền', 'trọng tâm', 'một điểm nằm ngoài tam giác'], 'Hai cạnh góc vuông chính là hai đường cao, chúng cắt nhau tại đỉnh góc vuông.'),
    ('Trong tam giác tù, trực tâm nằm', 'ngoài tam giác', ['trong tam giác', 'trên một cạnh', 'tại một đỉnh'], 'Hai đường cao kẻ từ hai đỉnh góc nhọn nằm ngoài tam giác nên trực tâm ở ngoài.'),
    ('Trọng tâm G của tam giác ABC với trung tuyến BN. Tỉ số GN : BN bằng', '1/3', ['2/3', '1/2', '3/2'], 'BG = 2/3 BN nên GN = BN − BG = 1/3 BN.'),
    ('Trong tam giác đều, trọng tâm, trực tâm, điểm cách đều ba cạnh và điểm cách đều ba đỉnh', 'trùng nhau', ['tạo thành một tam giác', 'thẳng hàng nhưng khác nhau', 'chỉ hai điểm trùng nhau'], 'Trong tam giác đều mỗi đường trung tuyến đồng thời là đường cao, phân giác, trung trực, nên bốn điểm trùng nhau.'),
    ('Nếu tam giác có một đường trung tuyến đồng thời là đường cao thì tam giác đó là', 'tam giác cân', ['tam giác vuông', 'tam giác đều', 'tam giác tù'], 'Đường trung tuyến vuông góc với cạnh nên là trung trực, hai cạnh còn lại bằng nhau.')]:
    MCQ('t7p', 1, q, ok, wr, ex)


n = 0
while n < 8:  # trung trực, tâm đường tròn ngoại tiếp
    kind = n % 2
    if kind == 0:
        a = R.randint(3, 15)
        if not fresh(('p5', a)): continue
        NUM('t7p', 1, f'Điểm O là giao điểm ba đường trung trực của tam giác ABC và OA = {a} cm. Tính OB + OC (cm).', [2 * a], f'O cách đều ba đỉnh: OB = OC = OA = {a} cm, nên OB + OC = {2 * a} cm.', ['OB + OC (cm)'])
    else:
        p, q, r = R.choice([(3, 4, 5), (6, 8, 10), (5, 12, 13), (9, 12, 15), (8, 15, 17), (12, 16, 20)])
        if not fresh(('p6', p)): continue
        NUM('t7p', 3, f'Tam giác ABC vuông tại A có BC = {r} cm. O là giao điểm ba đường trung trực. Tính OA (cm).', [F(r, 2)], f'Trong tam giác vuông, giao điểm ba đường trung trực là trung điểm cạnh huyền, nên OA = OB = OC = BC/2 = {fmt(F(r, 2))} cm.', ['OA (cm)'])
    n += 1

# =================== t7e: HÌNH KHỐI TRONG THỰC TIỄN (bổ sung) ===================
n = 0
while n < 8:  # hộp chữ nhật
    a, b, c = R.randint(2, 12), R.randint(2, 10), R.randint(2, 9); kind = n % 4
    if len({a, b, c}) < 3 or not fresh(('e1', a, b, c, kind)): continue
    if kind == 0: NUM('t7e', 1, f'Hình hộp chữ nhật có chiều dài {a} cm, chiều rộng {b} cm, chiều cao {c} cm. Tính thể tích (cm³).', [a * b * c], f'V = {a} · {b} · {c} = {a * b * c} cm³.', ['V (cm³)'])
    elif kind == 1: NUM('t7e', 1, f'Hình hộp chữ nhật có chiều dài {a} cm, chiều rộng {b} cm, chiều cao {c} cm. Tính diện tích xung quanh (cm²).', [2 * (a + b) * c], f'Sxq = chu vi đáy · chiều cao = 2 · ({a} + {b}) · {c} = {2 * (a + b) * c} cm².', ['Sxq (cm²)'])
    elif kind == 2: NUM('t7e', 2, f'Hình hộp chữ nhật có chiều dài {a} cm, chiều rộng {b} cm, chiều cao {c} cm. Tính diện tích toàn phần (cm²).', [2 * (a + b) * c + 2 * a * b], f'Stp = Sxq + 2 S đáy = {2 * (a + b) * c} + 2 · {a * b} = {2 * (a + b) * c + 2 * a * b} cm².', ['Stp (cm²)'])
    else: NUM('t7e', 2, f'Hình hộp chữ nhật có thể tích {a * b * c} cm³, chiều dài {a} cm, chiều rộng {b} cm. Tính chiều cao (cm).', [c], f'h = V : (dài · rộng) = {a * b * c} : {a * b} = {c} cm.', ['Chiều cao (cm)'])
    n += 1
n = 0
while n < 4:  # lập phương
    a = R.randint(2, 12); kind = n % 2
    if not fresh(('e2', a, kind)): continue
    if kind == 0: NUM('t7e', 1, f'Hình lập phương cạnh {a} cm. Tính thể tích (cm³).', [a ** 3], f'V = {a}³ = {a ** 3} cm³.', ['V (cm³)'])
    else: NUM('t7e', 2, f'Hình lập phương có diện tích toàn phần {6 * a * a} cm². Tính độ dài cạnh (cm).', [a], f'Mỗi mặt có diện tích {6 * a * a} : 6 = {a * a} cm², nên cạnh = {a} cm.', ['Cạnh (cm)'])
    n += 1
TRI = [(3, 4, 5), (6, 8, 10), (5, 12, 13), (9, 12, 15), (8, 15, 17)]
n = 0
while n < 8:  # lăng trụ đứng tam giác vuông
    p, q, r = R.choice(TRI); h = R.randint(4, 15); kind = n % 2
    if not fresh(('e3', p, h, kind)): continue
    if kind == 0: NUM('t7e', 2, f'Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông {p} cm và {q} cm, chiều cao lăng trụ {h} cm. Tính thể tích (cm³).', [F(p * q, 2) * h], f'S đáy = {p} · {q} : 2 = {fmt(F(p * q, 2))} cm², V = S đáy · h = {fmt(F(p * q, 2) * h)} cm³.', ['V (cm³)'])
    else: NUM('t7e', 2, f'Lăng trụ đứng có đáy là tam giác với ba cạnh {p} cm, {q} cm, {r} cm và chiều cao {h} cm. Tính diện tích xung quanh (cm²).', [(p + q + r) * h], f'Sxq = chu vi đáy · chiều cao = ({p} + {q} + {r}) · {h} = {(p + q + r) * h} cm².', ['Sxq (cm²)'])
    n += 1
n = 0
while n < 4:  # lăng trụ đứng đáy hình thang
    a, b, hh, H = R.randint(4, 10), R.randint(2, 6), R.choice([2, 3, 4, 5]), R.randint(5, 12)
    if b >= a or not fresh(('e4', a, b, hh, H)): continue
    S = F((a + b) * hh, 2)
    NUM('t7e', 3, f'Một lăng trụ đứng có đáy là hình thang với hai đáy {a} cm và {b} cm, chiều cao hình thang {hh} cm; chiều cao lăng trụ {H} cm. Tính thể tích (cm³).', [S * H],
        f'S đáy = ({a} + {b}) · {hh} : 2 = {fmt(S)} cm², V = {fmt(S)} · {H} = {fmt(S * H)} cm³.', ['V (cm³)']); n += 1
n = 0
while n < 6:  # thực tế
    kind = n % 3
    if kind == 0:
        a, b, c = R.choice([1.2, 1.5, 2, 2.5]), R.choice([0.8, 1, 1.2]), R.choice([0.8, 1, 1.2, 1.5]); V = F(str(a)) * F(str(b)) * F(str(c)) * 1000
        if not nice(V) or not fresh(('e5', a, b, c)): continue
        NUM('t7e', 2, f'Một bể nước hình hộp chữ nhật có kích thước trong lòng {fmt(F(str(a)))} m × {fmt(F(str(b)))} m × {fmt(F(str(c)))} m. Bể chứa được tối đa bao nhiêu lít nước?', [V],
            f'V = {fmt(F(str(a)))} · {fmt(F(str(b)))} · {fmt(F(str(c)))} = {fmt(V / 1000)} m³ = {fmt(V)} lít.', ['Số lít'])
    elif kind == 1:
        L, W, Hh = R.randint(4, 7), R.randint(3, 5), 3; door = R.choice([2, 3, 4])
        S = 2 * (L + W) * Hh - door
        if not fresh(('e6', L, W, door)): continue
        NUM('t7e', 3, f'Một căn phòng hình hộp chữ nhật dài {L} m, rộng {W} m, cao {Hh} m. Người ta sơn bốn bức tường, trừ cửa có tổng diện tích {door} m². Tính diện tích cần sơn (m²).', [S],
            f'Diện tích bốn tường = Sxq = 2 · ({L} + {W}) · {Hh} = {2 * (L + W) * Hh} m², trừ cửa còn {S} m².', ['Diện tích (m²)'])
    else:
        a = R.randint(10, 30); b = R.randint(8, 20); c = R.randint(5, 15)
        if not fresh(('e7', a, b, c)): continue
        S = 2 * (a * b + b * c + c * a)
        NUM('t7e', 2, f'Một hộp quà hình hộp chữ nhật có kích thước {a} cm × {b} cm × {c} cm. Cần ít nhất bao nhiêu cm² giấy để bọc kín hộp (không tính phần gấp mép)?', [S],
            f'Bọc kín = diện tích toàn phần = 2 · ({a} · {b} + {b} · {c} + {c} · {a}) = {S} cm².', ['Diện tích (cm²)'])
    n += 1

if __name__ == '__main__':
    from collections import Counter
    print(len(OUT), Counter(q[0] for q in OUT))
