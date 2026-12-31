# Sinh bài tập Tỉ lệ thức & dãy tỉ số bằng nhau (Toán 7) theo 5 dạng.
# Bài tự soạn theo dạng, số liệu sinh ngẫu nhiên có hạt giống cố định; mọi đáp số kiểm bằng phân số chính xác.
from fractions import Fraction as F
from math import gcd
import random
R = random.Random(2027)

def fmt(v):
    v = F(v)
    if v.denominator == 1: s = str(v.numerator)
    else:
        d = v.denominator; t = d
        while t % 2 == 0: t //= 2
        while t % 5 == 0: t //= 5
        if t == 1:
            s = ('%.6f' % float(v)).rstrip('0').rstrip('.')
        else:
            s = '%d/%d' % (v.numerator, v.denominator)
    return s.replace('.', ',').replace('-', '−')
def P(v):  # số âm đặt trong ngoặc khi đứng giữa biểu thức
    return fmt(v) if F(v) >= 0 else '(' + fmt(v) + ')'
def nice(v):  # đáp số tự điền: số nguyên hoặc thập phân hữu hạn ≤ 2 chữ số
    v = F(v); return (v * 100).denominator == 1
def lcm(a, b): return a * b // gcd(a, b)

OUT = []
def MCQ(ch, lv, q, ok, wrong, ex):
    opts = [ok] + [w for w in dict.fromkeys(wrong) if w != ok][:3]
    assert len(opts) == 4 and len(set(opts)) == 4, (q, opts)
    OUT.append([ch, lv, q, opts, ex])
def NUM(ch, lv, q, ans, ex, labels):
    ans = [F(a) for a in ans]
    for a in ans: assert nice(a), (q, a)
    f = lambda v: fmt(v)
    s = ' ; '.join(f(v) for v in ans)
    alt = [' ; '.join(f(v + d) for v in ans) for d in (1, -1, 2)]
    OUT.append([ch, lv, q, [s] + alt, ex, {'n': [float(a) if a.denominator != 1 else int(a) for a in ans], 'l': labels}])

SEEN = set()
def fresh(key):
    if key in SEEN: return False
    SEEN.add(key); return True

# ---------------- DẠNG 1: LẬP TỈ LỆ THỨC (t7a) ----------------
DEC = [F(1, 10) * k for k in (2, 4, 5, 6, 8, 12, 15, 25)]
def rnd_nz(lo, hi):
    while True:
        v = R.randint(lo, hi)
        if v: return v
n = 0
while n < 13:  # từ đẳng thức a·d = b·c
    a, b = F(rnd_nz(-9, 9)), F(R.randint(2, 9))
    m = R.choice([F(2), F(3), F(-2), F(1, 2), F(3, 2), F(5)])
    if R.random() < 0.4: a = a / 10 * 3
    c, d = a * m, b * m
    if len({a, b, c, d}) < 4 or not fresh(('d1', a, b, c, d)): continue
    ok = f'{P(a)}/{P(b)} = {P(c)}/{P(d)}'
    good = [(a, b, c, d), (a, c, b, d), (d, b, c, a), (d, c, b, a)]
    cand = [(a, b, d, c), (a, d, b, c), (b, a, c, d), (a, c, d, b), (c, a, b, d), (d, a, c, b)]
    wrong = [f'{P(x)}/{P(y)} = {P(z)}/{P(t)}' for x, y, z, t in cand if x / y != z / t]
    R.shuffle(wrong)
    pick = R.choice(good); ok = f'{P(pick[0])}/{P(pick[1])} = {P(pick[2])}/{P(pick[3])}'
    MCQ('t7a', 1, f'Từ đẳng thức {P(a)} · {P(d)} = {P(b)} · {P(c)}, lập được tỉ lệ thức nào sau đây?', ok, wrong,
        f'Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau.')
    n += 1
n = 0
while n < 11:  # cặp tỉ số lập thành tỉ lệ thức
    p, q = R.randint(1, 9), R.randint(2, 9)
    if gcd(p, q) != 1 or p == q: continue
    r = F(p, q)
    def pair(rr, kind):
        k = R.choice([F(3, 10), F(12, 10), F(5, 2), F(4), F(-2), F(6, 10), F(15, 10)])
        x, y = rr * q * k, F(q) * k
        return x, y
    x1, y1 = pair(r, 0); x2, y2 = pair(r, 1)
    if x1 / y1 != x2 / y2 or (x1, y1) == (x2, y2): continue
    if not fresh(('d1b', x1, y1, x2, y2)): continue
    ok = f'{fmt(x1)} : {fmt(y1)} và {fmt(x2)} : {fmt(y2)}'
    wrong = []
    for dx in (F(1), F(-1), F(1, 2), F(2)):
        u, v = pair(r, 0); w, z = x2 + dx, y2
        if u / v != w / z and z: wrong.append(f'{fmt(u)} : {fmt(v)} và {fmt(w)} : {fmt(z)}')
    w2 = f'{fmt(y1)} : {fmt(x1)} và {fmt(x2)} : {fmt(y2)}'
    if y1 / x1 != x2 / y2: wrong.insert(0, w2)
    MCQ('t7a', 1, 'Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?', ok, wrong,
        f'Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây {fmt(x1)} : {fmt(y1)} = {fmt(x2)} : {fmt(y2)} = {fmt(r)}. Các cặp còn lại rút gọn ra hai giá trị khác nhau.')
    n += 1

# ---------------- DẠNG 2: TÌM SỐ HẠNG CHƯA BIẾT (t7f) ----------------
n = 0
while n < 7:  # x/a = b/c
    a, c = R.choice([2, 3, 4, 5, 6, 8, -3, -4, F(12, 10), F(5, 2)]), R.choice([3, 4, 5, 6, 9, 12, -6])
    x = F(rnd_nz(-12, 15))
    b = x * c / F(a)
    if not nice(b) or b == 0 or not fresh(('d2a', a, c, x)): continue
    NUM('t7f', 1, f'Tìm x biết x/{P(a)} = {P(b)}/{P(c)}.', [x],
        f'Từ tỉ lệ thức suy ra x = {P(a)} · {P(b)} : {P(c)} = {fmt(x)} (tích chéo: x · {P(c)} = {P(a)} · {P(b)}).', ['x'])
    n += 1
n = 0
while n < 7:  # b/(m x + n) = c/e
    m, k = R.choice([1, 2, 3, 4, 5]), rnd_nz(-6, 6)
    x = F(rnd_nz(-6, 9), R.choice([1, 1, 1, 2]))
    v = m * x + k
    if v == 0: continue
    c, e = R.choice([(2, 3), (3, 4), (4, 5), (5, 2), (6, 5), (2, 7), (3, 8)])
    b = v * c / e
    if b.denominator != 1 or not nice(x) or not fresh(('d2b', m, k, x)): continue
    den = (f'{m}x' if m != 1 else 'x') + (f' + {k}' if k > 0 else f' − {-k}')
    NUM('t7f', 2, f'Tìm x biết {fmt(b)}/({den}) = {c}/{e}.', [x],
        f'Tích chéo: {c} · ({den}) = {fmt(b)} · {e}, nên {den} = {fmt(b * e)} : {c} = {fmt(v)}. Suy ra x = {fmt(x)}.', ['x'])
    n += 1
n = 0
while n < 7:  # (x + p)/q = r/(x + p)
    s = R.randint(2, 9); qq = [d for d in range(1, s * s + 1) if s * s % d == 0 and 1 < d < s * s]
    q = R.choice(qq); r = s * s // q; p = R.randint(-5, 5)
    if not fresh(('d2c', s, q, p)): continue
    xp = 'x' if p == 0 else (f'x + {p}' if p > 0 else f'x − {-p}')
    lhs = xp if p == 0 else f'({xp})'
    NUM('t7f', 3, f'Tìm x biết {lhs}/{q} = {r}/{lhs}. Nhập nghiệm lớn hơn trước.', [s - p, -s - p],
        f'Tích chéo: {lhs}² = {q} · {r} = {s * s} = {s}². Nên {xp} = {s} hoặc {xp} = −{s}, tức x = {fmt(s - p)} hoặc x = {fmt(-s - p)}.',
        ['Nghiệm lớn hơn', 'Nghiệm nhỏ hơn'])
    n += 1
CTX2 = [
    ('Một ô tô đi {a} km hết {t} giờ. Với cùng tốc độ, ô tô đi {b} km hết bao nhiêu giờ?', 'Số giờ'),
    ('Một máy in in được {a} trang trong {t} phút. Với cùng năng suất, máy in {b} trang hết bao nhiêu phút?', 'Số phút'),
    ('Một vòi nước chảy được {a} lít trong {t} phút. Với cùng lưu lượng, vòi chảy {b} lít hết bao nhiêu phút?', 'Số phút'),
    ('Bạn An đọc {a} trang sách trong {t} ngày. Với cùng tốc độ đọc, An đọc {b} trang hết bao nhiêu ngày?', 'Số ngày')]
n = 0
while n < 6:
    tmpl, lab = CTX2[n % len(CTX2)]
    t = F(R.choice([2, 3, 4, 5, 6, F(5, 2), F(3, 2)])); rate = F(R.choice([12, 15, 18, 20, 24, 30, 40, 45]))
    a = rate * t
    tb = F(R.choice([1, 2, 3, 5, 7, F(5, 2), F(1, 2), F(7, 2)]))
    b = rate * tb
    if a.denominator != 1 or b.denominator != 1 or tb == t or not fresh(('d2d', tmpl, a, b)): continue
    NUM('t7f', 2, tmpl.format(a=fmt(a), t=fmt(t), b=fmt(b)), [tb],
        f'Gọi x là thời gian cần tìm. Năng suất không đổi nên {fmt(a)}/{fmt(t)} = {fmt(b)}/x, suy ra x = {fmt(b)} · {fmt(t)} : {fmt(a)} = {fmt(tb)}.', [lab])
    n += 1

# ---------------- DẠNG 3: TÌM x, y, z TỪ DÃY TỈ SỐ (t7g) ----------------
def coef(c, v, first=False):
    if c == 0: return ''
    term = ('' if abs(c) == 1 else fmt(abs(c))) + v
    if first: return ('−' if c < 0 else '') + term
    return f" {'−' if c < 0 else '+'} {term}"
n = 0
while n < 7:  # x/a = y/b, x ± y = S
    a, b = rnd_nz(-7, 9), rnd_nz(-7, 9)
    if a == b or a == -b or abs(a) == 1 or abs(b) == 1: continue
    k = F(rnd_nz(-6, 7)); sg = R.choice([1, -1])
    S = k * (a + sg * b)
    if not fresh(('d3a', a, b, k, sg)): continue
    op = '+' if sg > 0 else '−'
    NUM('t7g', 1, f'Tìm x, y biết x/{P(a)} = y/{P(b)} và x {op} y = {fmt(S)}.', [k * a, k * b],
        f'Theo tính chất dãy tỉ số bằng nhau: x/{P(a)} = y/{P(b)} = (x {op} y)/({P(a)} {op} {P(b)}) = {fmt(S)}/{fmt(a + sg * b)} = {fmt(k)}. Vậy x = {fmt(k * a)}, y = {fmt(k * b)}.', ['x', 'y'])
    n += 1
n = 0
while n < 7:  # x/a = y/b = z/c, αx + βy + γz = S
    a, b, c = rnd_nz(-6, 8), rnd_nz(-6, 8), rnd_nz(-6, 8)
    al, be, ga = R.choice([1, 2, 3]), R.choice([1, -1, 2, -2, 3]), R.choice([1, -1, 2, 3, -3])
    den = al * a + be * b + ga * c
    if den == 0 or len({a, b, c}) < 3 or 1 in (abs(a), abs(b), abs(c)): continue
    k = F(rnd_nz(-5, 6)); S = k * den
    if not fresh(('d3b', a, b, c, al, be, ga)): continue
    expr = coef(al, 'x', True) + coef(be, 'y') + coef(ga, 'z')
    NUM('t7g', 2, f'Tìm x, y, z biết x/{P(a)} = y/{P(b)} = z/{P(c)} và {expr} = {fmt(S)}.', [k * a, k * b, k * c],
        f'Nhân tử và mẫu cho hệ số rồi áp dụng dãy tỉ số bằng nhau: x/{P(a)} = y/{P(b)} = z/{P(c)} = ({expr})/{P(den)} = {fmt(S)}/{P(den)} = {fmt(k)}. Vậy x = {fmt(k * a)}, y = {fmt(k * b)}, z = {fmt(k * c)}.', ['x', 'y', 'z'])
    n += 1
n = 0
while n < 7:  # x/a = y/b và xy = P → đặt k, nghiệm có x > 0
    a, b = R.randint(2, 7), rnd_nz(-7, 9)
    t = R.randint(1, 4); Pv = a * b * t * t
    if a == abs(b) or not fresh(('d3c', a, b, t)): continue
    NUM('t7g', 3, f'Tìm x, y biết x/{a} = y/{P(b)} và xy = {fmt(Pv)}. Nhập cặp nghiệm có x > 0.', [a * t, b * t],
        f'Đặt x/{a} = y/{P(b)} = k thì x = {a}k, y = {fmt(b)}k. Thay vào: {a}k · {P(b)}k = {fmt(a * b)}k² = {fmt(Pv)}, nên k² = {t * t}, k = ±{t}. Với x > 0 chọn k = {t}: x = {a * t}, y = {fmt(b * t)}. (Cặp còn lại: x = {-a * t}, y = {fmt(-b * t)}.)', ['x', 'y'])
    n += 1
n = 0
while n < 6:  # x/a = y/b = z/c và x² + y² − z² = S (hoặc 2x² − y²) → k²
    a, b, c = R.randint(2, 7), R.randint(2, 7), R.randint(2, 7)
    form = R.choice([(1, 1, -1), (2, -1, 0), (1, 1, 1), (1, 2, -1)])
    den = form[0] * a * a + form[1] * b * b + form[2] * c * c
    if den <= 0 or len({a, b, c}) < 3: continue
    t = R.randint(1, 3); S = den * t * t
    if not fresh(('d3d', a, b, c, form)): continue
    terms = coef(form[0], 'x²', True) + coef(form[1], 'y²') + coef(form[2], 'z²')
    NUM('t7g', 3, f'Tìm x, y, z biết x/{a} = y/{b} = z/{c} và {terms} = {S}. Nhập nghiệm có x > 0.', [a * t, b * t, c * t],
        f'Đặt x/{a} = y/{b} = z/{c} = k thì x = {a}k, y = {b}k, z = {c}k. Thay vào được {den}k² = {S}, k² = {t * t}, k = ±{t}. Với x > 0 chọn k = {t}: x = {a * t}, y = {b * t}, z = {c * t}.', ['x', 'y', 'z'])
    n += 1
n = 0
while n < 6:  # ax = by = cz và x + y + z = S → chia cho BCNN
    a, b, c = R.sample([2, 3, 4, 5, 6, 8, 10, 12], 3)
    L = lcm(lcm(a, b), c); u, v, w = L // a, L // b, L // c
    k = F(rnd_nz(-4, 6)); S = k * (u + v + w)
    if not fresh(('d3e', a, b, c, k)): continue
    NUM('t7g', 3, f'Tìm x, y, z biết {a}x = {b}y = {c}z và x + y + z = {fmt(S)}.', [k * u, k * v, k * w],
        f'Chia các vế cho BCNN({a}, {b}, {c}) = {L}: x/{u} = y/{v} = z/{w} = (x + y + z)/{u + v + w} = {fmt(S)}/{u + v + w} = {fmt(k)}. Vậy x = {fmt(k * u)}, y = {fmt(k * v)}, z = {fmt(k * w)}.', ['x', 'y', 'z'])
    n += 1
n = 0
while n < 5:  # x/a = y/b; y/c = z/d và x + y + z = S → dãy chung
    a, b, c, d = R.randint(2, 7), R.randint(2, 7), R.randint(2, 7), R.randint(2, 7)
    if b == c or c == d or a == b: continue
    u, v, w = a * c, b * c, b * d; g = gcd(gcd(u, v), w); u, v, w = u // g, v // g, w // g
    k = F(R.randint(1, 5)); S = k * (u + v + w)
    if not fresh(('d3f', a, b, c, d)) or len({u, v, w}) < 2: continue
    NUM('t7g', 3, f'Tìm x, y, z biết x/{a} = y/{b}; y/{c} = z/{d} và x + y + z = {fmt(S)}.', [k * u, k * v, k * w],
        f'Đưa về một dãy tỉ số: nhân mẫu để y có cùng mẫu {b * c}: x/{a * c} = y/{b * c} = z/{b * d}, rút gọn x/{u} = y/{v} = z/{w} = {fmt(S)}/{u + v + w} = {fmt(k)}. Vậy x = {fmt(k * u)}, y = {fmt(k * v)}, z = {fmt(k * w)}.', ['x', 'y', 'z'])
    n += 1
n = 0
while n < 4:  # x/a = y/b = z/c và xyz = P → k³
    a, b, c = rnd_nz(-5, 6), R.randint(2, 6), R.randint(2, 6)
    if abs(a) == 1: continue
    k = rnd_nz(-3, 3); Pv = a * b * c * k ** 3
    if len({abs(a), b, c}) < 3 or not fresh(('d3g', a, b, c, k)): continue
    NUM('t7g', 3, f'Tìm x, y, z biết x/{P(a)} = y/{b} = z/{c} và xyz = {fmt(Pv)}.', [a * k, b * k, c * k],
        f'Đặt tỉ số chung là k: x = {fmt(a)}k, y = {b}k, z = {c}k. Thay vào: {fmt(a * b * c)}k³ = {fmt(Pv)}, nên k³ = {fmt(k ** 3)}, k = {fmt(k)}. Vậy x = {fmt(a * k)}, y = {fmt(b * k)}, z = {fmt(c * k)}.', ['x', 'y', 'z'])
    n += 1

# ---------------- DẠNG 4: CHIA THEO TỈ LỆ, TOÁN THỰC TẾ (t7h) ----------------
CTX4 = [
    ('Ba lớp 7A, 7B, 7C thu gom tổng cộng {S} kg giấy vụn. Số giấy của ba lớp tỉ lệ với {a}; {b}; {c}. Tính số giấy mỗi lớp (kg).', ['7A (kg)', '7B (kg)', '7C (kg)']),
    ('Ba bạn góp vốn mở một gian hàng hội chợ, tiền lãi {S} nghìn đồng được chia tỉ lệ với số vốn góp là {a}; {b}; {c}. Mỗi bạn nhận bao nhiêu nghìn đồng?', ['Bạn 1', 'Bạn 2', 'Bạn 3']),
    ('Một tam giác có chu vi {S} cm, độ dài ba cạnh tỉ lệ với {a}; {b}; {c}. Tính độ dài ba cạnh (cm).', ['Cạnh 1', 'Cạnh 2', 'Cạnh 3']),
    ('Ba đội trồng cây trồng được tổng cộng {S} cây, số cây ba đội tỉ lệ với {a}; {b}; {c}. Mỗi đội trồng bao nhiêu cây?', ['Đội 1', 'Đội 2', 'Đội 3']),
    ('Chia số {S} thành ba phần tỉ lệ với {a}; {b}; {c}. Tìm ba phần đó.', ['Phần 1', 'Phần 2', 'Phần 3'])]
n = 0
while n < 8:
    tmpl, labs = CTX4[n % len(CTX4)]
    a, b, c = R.sample(range(2, 10), 3)
    if 'tam giác' in tmpl:
        s = sorted([a, b, c])
        if s[0] + s[1] <= s[2]: continue
    k = R.randint(2, 15); S = k * (a + b + c)
    if not fresh(('d4a', tmpl, a, b, c)): continue
    NUM('t7h', 2, tmpl.format(S=S, a=a, b=b, c=c), [k * a, k * b, k * c],
        f'Gọi ba số cần tìm là x, y, z: x/{a} = y/{b} = z/{c} = (x + y + z)/({a} + {b} + {c}) = {S}/{a + b + c} = {k}. Vậy ba số là {k * a}; {k * b}; {k * c}.', labs)
    n += 1
n = 0
while n < 4:  # ba góc tam giác tỉ lệ
    a, b, c = R.sample(range(1, 10), 3)
    if 180 % (a + b + c): continue
    k = 180 // (a + b + c)
    if not fresh(('d4b', a, b, c)): continue
    NUM('t7h', 2, f'Ba góc của một tam giác tỉ lệ với {a}; {b}; {c}. Tính số đo ba góc (độ).', [a * k, b * k, c * k],
        f'Tổng ba góc là 180°: A/{a} = B/{b} = C/{c} = 180/{a + b + c} = {k}. Ba góc là {a * k}°, {b * k}°, {c * k}°.', ['Góc 1', 'Góc 2', 'Góc 3'])
    n += 1
n = 0
while n < 4:  # biết hiệu
    a, b, c = sorted(R.sample(range(2, 10), 3))
    k = R.randint(2, 12); D = k * (c - a)
    if not fresh(('d4c', a, b, c, k)): continue
    NUM('t7h', 3, f'Số học sinh giỏi, khá, trung bình của một khối tỉ lệ với {c}; {b}; {a}. Số học sinh giỏi nhiều hơn số học sinh trung bình {D} bạn. Tính số học sinh mỗi loại.', [k * c, k * b, k * a],
        f'Gọi số HS giỏi, khá, TB là x, y, z: x/{c} = y/{b} = z/{a} = (x − z)/({c} − {a}) = {D}/{c - a} = {k}. Vậy x = {k * c}, y = {k * b}, z = {k * a}.', ['Giỏi', 'Khá', 'Trung bình'])
    n += 1
n = 0
while n < 4:  # hình chữ nhật: chu vi + tỉ số cạnh → diện tích
    a, b = R.sample(range(1, 9), 2)
    if gcd(a, b) != 1: continue
    k = R.randint(2, 10); Pm = 2 * k * (a + b)
    if not fresh(('d4d', a, b, k)): continue
    NUM('t7h', 3, f'Một mảnh vườn hình chữ nhật có chu vi {Pm} m, hai cạnh tỉ lệ với {a} và {b}. Tính diện tích mảnh vườn (m²).', [k * a * k * b],
        f'Nửa chu vi {Pm // 2} m. x/{a} = y/{b} = {Pm // 2}/{a + b} = {k}, nên hai cạnh {k * a} m và {k * b} m. Diện tích = {k * a} · {k * b} = {k * a * k * b} m².', ['Diện tích (m²)'])
    n += 1
n = 0
while n < 4:  # tỉ lệ nghịch: ba đội máy, cùng khối lượng việc
    t1, t2, t3 = R.sample([2, 3, 4, 5, 6, 8, 10, 12], 3)
    L = lcm(lcm(t1, t2), t3); u, v, w = L // t1, L // t2, L // t3
    k = R.randint(1, 3); N = k * (u + v + w)
    if N > 60 or not fresh(('d4e', t1, t2, t3)): continue
    NUM('t7h', 3, f'Ba đội máy cày cày ba cánh đồng có diện tích như nhau. Đội thứ nhất xong trong {t1} ngày, đội thứ hai trong {t2} ngày, đội thứ ba trong {t3} ngày. Ba đội có tổng cộng {N} máy (năng suất các máy như nhau). Mỗi đội có bao nhiêu máy?', [k * u, k * v, k * w],
        f'Số máy tỉ lệ nghịch với số ngày: {t1}x = {t2}y = {t3}z. Chia cho BCNN = {L}: x/{u} = y/{v} = z/{w} = {N}/{u + v + w} = {k}. Vậy ba đội có {k * u}, {k * v}, {k * w} máy.', ['Đội 1', 'Đội 2', 'Đội 3'])
    n += 1
n = 0
while n < 4:  # tỉ lệ nghịch: thêm người
    a = R.choice([12, 15, 18, 20, 24, 30]); d = R.choice([10, 12, 14, 15, 16, 18, 20])
    d2 = R.choice([x for x in range(6, d) if (a * d) % x == 0] or [0])
    if not d2 or not fresh(('d4f', a, d, d2)): continue
    need = a * d // d2 - a
    NUM('t7h', 2, f'{a} công nhân làm xong một công việc trong {d} ngày. Muốn xong công việc đó trong {d2} ngày thì cần thêm bao nhiêu công nhân (năng suất như nhau)?', [need],
        f'Số người và số ngày tỉ lệ nghịch: {a} · {d} = x · {d2}, nên x = {a * d // d2} người. Cần thêm {a * d // d2} − {a} = {need} công nhân.', ['Số người cần thêm'])
    n += 1

# ---------------- DẠNG 5: CHỨNG MINH TỈ LỆ THỨC (t7i) ----------------
import itertools
def holds(fun, trials=6):
    rr = random.Random(5)
    for _ in range(trials):
        b, d = F(rr.randint(1, 9)), F(rr.randint(1, 9)); k = F(rr.randint(2, 7), rr.randint(1, 3))
        a, c = b * k, d * k
        try:
            l, r = fun(a, b, c, d)
        except ZeroDivisionError:
            continue
        if l != r: return False
    return True
def lin(m, n, p, q, sgn1, sgn2):
    s1 = '+' if sgn1 > 0 else '−'; s2 = '+' if sgn2 > 0 else '−'
    t = lambda k, v: (v if k == 1 else f'{k}{v}')
    return (lambda a, b: (m * a + sgn1 * n * b) / (p * a + sgn2 * q * b)), \
           (lambda x, y: f'({t(m, x)} {s1} {t(n, y)})/({t(p, x)} {s2} {t(q, y)})')
n = 0
while n < 18:
    m, nn, p, q = [R.randint(1, 9) for _ in range(4)]
    s1, s2 = R.choice([1, -1]), R.choice([1, -1])
    if len({m, nn, p, q}) < 3: continue
    fv, fs = lin(m, nn, p, q, s1, s2)
    left = fs('a', 'b')
    ok = f'{left} = {fs("c", "d")}'
    if not holds(lambda a, b, c, d: (fv(a, b), fv(c, d))) or not fresh(('d5', m, nn, p, q, s1, s2)): continue
    cands = []
    for (m2, n2, p2, q2, t1, t2) in [(nn, m, p, q, s1, s2), (m, nn, q, p, s1, s2), (m, nn, p, q, -s1, s2), (m, nn, p, q, s1, -s2), (p, q, m, nn, s2, s1)]:
        gv, gs = lin(m2, n2, p2, q2, t1, t2)
        cand = f'{left} = {gs("c", "d")}'
        if cand != ok and not holds(lambda a, b, c, d: (fv(a, b), gv(c, d))): cands.append(cand)
    MCQ('t7i', 3, 'Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?', ok, cands,
        (lambda c1, c3: f'Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = ({c1}bk {"+" if s1 > 0 else "−"} {"" if nn == 1 else nn}b)/({c3}bk {"+" if s2 > 0 else "−"} {"" if q == 1 else q}b) = ({c1}k {"+" if s1 > 0 else "−"} {nn})/({c3}k {"+" if s2 > 0 else "−"} {q}). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau.')('' if m == 1 else m, '' if p == 1 else p))
    n += 1
FIX = [
    ('(a + c)/(b + d) = (a − c)/(b − d)', lambda a, b, c, d: ((a + c) / (b + d), (a - c) / (b - d)),
     ['(a + c)/(b + d) = (a − c)/(b + d)', '(a + c)/(b − d) = (a − c)/(b + d)', '(a + b)/(c + d) = (a − b)/(c + d)'],
     'Theo tính chất dãy tỉ số bằng nhau: a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d).'),
    ('(a − b)²/(c − d)² = ab/(cd)', lambda a, b, c, d: ((a - b) ** 2 / (c - d) ** 2, a * b / (c * d)),
     ['(a − b)²/(c − d)² = (a + b)/(c + d)²', '(a − b)/(c − d) = ab/(cd)', '(a − b)²/(c − d)² = a/d'],
     'Đặt a = bk, c = dk: (a − b)²/(c − d)² = b²(k − 1)²/(d²(k − 1)²) = b²/d²; ab/(cd) = b²k/(d²k) = b²/d². Hai vế bằng nhau.'),
    ('a²/(a² + 2b²) = c²/(c² + 2d²)', lambda a, b, c, d: (a * a / (a * a + 2 * b * b), c * c / (c * c + 2 * d * d)),
     ['a²/(a² + 2b²) = c/(c + 2d)', 'a²/(a² + 2b²) = c²/(2c² + d²)', 'a/(a + 2b) = c²/(c² + 2d²)'],
     'Đặt a = bk, c = dk: vế trái = k²b²/((k² + 2)b²) = k²/(k² + 2); vế phải = k²d²/((k² + 2)d²) = k²/(k² + 2).'),
    ('(a/b)² · (c/d) = ((a + c)/(b + d))³', lambda a, b, c, d: ((a / b) ** 2 * (c / d), ((a + c) / (b + d)) ** 3),
     ['(a/b)² · (c/d) = ((a + c)/(b + d))²', '(a/b) · (c/d) = ((a + c)/(b + d))³', '(a/b)² · (c/d) = (a + c)³/(b + d)'],
     'Đặt a/b = c/d = k: vế trái = k² · k = k³; (a + c)/(b + d) = k nên vế phải = k³.'),
]
for ok, fn, wr, ex in FIX:
    assert holds(fn)
    wr2 = [w for w in wr]
    MCQ('t7i', 3, 'Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Đẳng thức nào sau đây luôn đúng?', ok, wr2, ex)

if __name__ == '__main__':
    from collections import Counter
    print(len(OUT), Counter(q[0] for q in OUT))
