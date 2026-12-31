// ===================== TOÁN: LỘ TRÌNH HK2 LỚP 7 → TUYỂN SINH 10 (ĐỀ SỞ TP.HCM, PTNK) =====================
// Mỗi câu: [chương, mức, câu hỏi, [đúng, sai, sai, sai], lời giải, {n:[đáp số], l:[nhãn ô]}?]
// Câu có phần tử thứ 6 làm ở dạng tự điền đáp số + bắt buộc ghi phép tính (dùng chung với đề cương HK1).
const MATH_TR=[{"id": "m7", "name": "Toán 7 · HK2", "ic": "7️⃣", "chs": ["t7a", "t7f", "t7g", "t7h", "t7i", "t7b", "t7c", "t7d", "t7e"]}, {"id": "m8", "name": "Lớp 8", "ic": "8️⃣", "chs": ["t8a", "t8b", "t8c", "t8d", "t8e"]}, {"id": "m9", "name": "Lớp 9", "ic": "9️⃣", "chs": ["t9a", "t9b", "t9c", "t9d", "t9e", "t9f"]}, {"id": "ms", "name": "Đề Sở TP.HCM", "ic": "🏫", "chs": ["s1", "s2", "s3", "s4", "s5", "s6", "s7"]}, {"id": "mp", "name": "PTNK", "ic": "🎓", "chs": ["p1", "p2", "p3", "p4", "p5"]}];
const MATH_CH={"t7a": {"name": "Tỉ lệ thức · Dạng 1: Lập tỉ lệ thức", "ic": "①", "tip": "Từ ad = bc (a, b, c, d ≠ 0) lập được 4 tỉ lệ thức: a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau.", "tr": "m7"}, "t7f": {"name": "Tỉ lệ thức · Dạng 2: Tìm số hạng chưa biết", "ic": "②", "tip": "Từ a/b = c/d suy ra ad = bc, nên a = bc/d, d = bc/a… Khi ẩn xuất hiện ở cả hai mẫu, tích chéo có thể ra bình phương: (x + p)² = m² cho hai nghiệm.", "tr": "m7"}, "t7g": {"name": "Tỉ lệ thức · Dạng 3: Tìm x, y, z (dãy tỉ số bằng nhau)", "ic": "③", "tip": "Có tổng/hiệu: x/a = y/b = z/c = (mx ± ny ± pz)/(ma ± nb ± pc). Có tích hoặc bình phương: đặt tỉ số chung bằng k (x = ak, y = bk…). Có ax = by = cz: chia cho BCNN(a, b, c).", "tr": "m7"}, "t7h": {"name": "Tỉ lệ thức · Dạng 4: Chia theo tỉ lệ, toán thực tế", "ic": "④", "tip": "Gọi ẩn, đặt điều kiện; lập dãy tỉ số từ đề (tỉ lệ thuận: x/a = y/b; tỉ lệ nghịch: ax = by); dùng tổng, hiệu đã biết để tìm tỉ số chung; đối chiếu điều kiện rồi kết luận.", "tr": "m7"}, "t7i": {"name": "Tỉ lệ thức · Dạng 5: Chứng minh tỉ lệ thức", "ic": "⑤", "tip": "Đặt a/b = c/d = k thì a = bk, c = dk. Thay vào hai vế, rút gọn: nếu hai vế ra cùng một biểu thức của k thì tỉ lệ thức đúng.", "tr": "m7"}, "t7b": {"name": "Biểu thức đại số & đa thức một biến", "ic": "✖️", "tip": "", "tr": "m7"}, "t7c": {"name": "Biến cố & xác suất", "ic": "🎲", "tip": "", "tr": "m7"}, "t7d": {"name": "Quan hệ giữa các yếu tố trong tam giác", "ic": "📐", "tip": "", "tr": "m7"}, "t7e": {"name": "Hình khối trong thực tiễn", "ic": "🧊", "tip": "", "tr": "m7"}, "t8a": {"name": "Đa thức, hằng đẳng thức, nhân tử", "ic": "🧮", "tip": "", "tr": "m8"}, "t8b": {"name": "Phân thức đại số", "ic": "➗", "tip": "", "tr": "m8"}, "t8c": {"name": "Phương trình & hàm số bậc nhất", "ic": "📈", "tip": "", "tr": "m8"}, "t8d": {"name": "Pythagore, tứ giác, Thales, đồng dạng", "ic": "📐", "tip": "", "tr": "m8"}, "t8e": {"name": "Dữ liệu & xác suất", "ic": "📊", "tip": "", "tr": "m8"}, "t9a": {"name": "Hệ phương trình & bất phương trình", "ic": "⚖️", "tip": "", "tr": "m9"}, "t9b": {"name": "Căn thức", "ic": "√", "tip": "", "tr": "m9"}, "t9c": {"name": "Hàm số y = ax², PT bậc hai, Viète", "ic": "📉", "tip": "", "tr": "m9"}, "t9d": {"name": "Tỉ số lượng giác & hệ thức lượng", "ic": "📏", "tip": "", "tr": "m9"}, "t9e": {"name": "Đường tròn", "ic": "⭕", "tip": "", "tr": "m9"}, "t9f": {"name": "Hình trụ, nón, cầu & thống kê", "ic": "🥫", "tip": "", "tr": "m9"}, "s1": {"name": "Bài 1 · Hàm số y = ax²", "ic": "📉", "tip": "", "tr": "ms"}, "s2": {"name": "Bài 2 · PT bậc hai & Viète", "ic": "🔢", "tip": "", "tr": "ms"}, "s3": {"name": "Bài 3 · Xác suất, thống kê thực tế", "ic": "🎲", "tip": "", "tr": "ms"}, "s4": {"name": "Bài 4 · Toán thực tế với biểu thức", "ic": "💰", "tip": "", "tr": "ms"}, "s5": {"name": "Bài 5 · Hình học thực tế", "ic": "🥫", "tip": "", "tr": "ms"}, "s6": {"name": "Bài 6 · PT, hệ PT, BPT thực tế", "ic": "⚖️", "tip": "", "tr": "ms"}, "s7": {"name": "Bài 7 · Hình học phẳng, đường tròn", "ic": "⭕", "tip": "", "tr": "ms"}, "p1": {"name": "Đại số: biến đổi, PT, hệ, Viète", "ic": "🧮", "tip": "", "tr": "mp"}, "p2": {"name": "Bất đẳng thức & cực trị", "ic": "📈", "tip": "", "tr": "mp"}, "p3": {"name": "Số học", "ic": "🔢", "tip": "", "tr": "mp"}, "p4": {"name": "Tổ hợp: Dirichlet, đếm", "ic": "🧩", "tip": "", "tr": "mp"}, "p5": {"name": "Hình học nâng cao", "ic": "⭕", "tip": "", "tr": "mp"}, "x1": {"name": "Câu nối ① Đại số 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x2": {"name": "Câu nối ② Tỉ số 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x3": {"name": "Câu nối ③ Hàm số 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x4": {"name": "Câu nối ④ Phương trình 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x5": {"name": "Câu nối ⑤ Hình phẳng 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x6": {"name": "Câu nối ⑥ Hình khối 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x7": {"name": "Câu nối ⑦ Xác suất 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}};
const MATH_MACH=[{"id": "k1", "no": "①", "name": "Đại số, biến đổi", "chs": ["t7b", "t8a", "t8b", "t9b", "t9c", "s2", "x1", "p1", "p2", "p3"], "core": "Biến đổi tương đương: viết một biểu thức thành dạng khác bằng nó để dễ tính, dễ giải.", "g": ["Lớp 7: biểu thức đại số, đa thức một biến, nghiệm của đa thức.", "Lớp 8: hằng đẳng thức, phân tích nhân tử, phân thức.", "Lớp 9: căn thức, phương trình bậc hai, Viète (Bài 2 đề Sở)."], "ex": "x² − 4: lớp 7 tìm nghiệm ±2; lớp 8 viết (x − 2)(x + 2); lớp 9 giải x² = 4 và dùng Viète cho phương trình bậc hai."}, {"id": "k2", "no": "②", "name": "Tỉ số, tỉ lệ", "chs": ["t7a", "t7f", "t7g", "t7h", "t7i", "t8d", "t9d", "x2"], "core": "So sánh hai đại lượng bằng tỉ số; khi nhiều tỉ số bằng nhau thì đặt chung bằng k.", "g": ["Lớp 7: tỉ lệ thức, dãy tỉ số bằng nhau, chia theo tỉ lệ.", "Lớp 8: định lí Thales, tam giác đồng dạng (các cạnh tỉ lệ).", "Lớp 9: tỉ số lượng giác sin, cos, tan; hệ thức lượng trong tam giác vuông."], "ex": "DE ∥ BC thì AD/AB = DE/BC (lớp 8) là một tỉ lệ thức (lớp 7); tan B = AC/AB (lớp 9) cũng là một tỉ số giữa hai cạnh."}, {"id": "k3", "no": "③", "name": "Hàm số", "chs": ["t8c", "s1", "x3"], "core": "Một đại lượng thay đổi theo đại lượng kia; mỗi x cho đúng một y, vẽ được thành đồ thị.", "g": ["Lớp 7: đại lượng tỉ lệ thuận y = kx, tỉ lệ nghịch y = a/x (học trong Tỉ lệ thức · Dạng 4).", "Lớp 8: hàm số bậc nhất y = ax + b, hệ số góc, đồ thị là đường thẳng.", "Lớp 9: hàm số y = ax², parabol, giao điểm parabol và đường thẳng (Bài 1 đề Sở)."], "ex": "Tiền taxi y = 10x + 12 là hàm bậc nhất; tìm giao điểm của y = x² và y = 2x + 3 là giải phương trình bậc hai x² − 2x − 3 = 0."}, {"id": "k4", "no": "④", "name": "Phương trình, toán thực tế", "chs": ["t9a", "s4", "s6", "x4"], "core": "Gọi ẩn và đặt điều kiện → lập phương trình (hệ phương trình) → giải → đối chiếu điều kiện, trả lời.", "g": ["Lớp 7: tìm x trong tỉ lệ thức, bài toán chia theo tỉ lệ.", "Lớp 8: phương trình bậc nhất, giải bài toán bằng cách lập phương trình.", "Lớp 9: hệ phương trình, bất phương trình, phương trình bậc hai thực tế (Bài 4, 6 đề Sở)."], "ex": "\"Chia 180 kg theo tỉ lệ 4 : 5\" (lớp 7) và \"tổng 40, hiệu 8\" (hệ phương trình lớp 9) đều theo đúng 4 bước gọi ẩn – lập – giải – kết luận."}, {"id": "k5", "no": "⑤", "name": "Hình học phẳng", "chs": ["t7d", "t9e", "s7", "x5", "p5"], "core": "Chứng minh qua tam giác: tam giác bằng nhau, đồng dạng, vuông; góc và cạnh liên hệ với nhau.", "g": ["Lớp 7: tam giác bằng nhau, quan hệ cạnh – góc, các đường đồng quy trong tam giác.", "Lớp 8: tứ giác, định lí Pythagore (luyện ở mạch ② và trong chặng Lớp 8).", "Lớp 9: đường tròn, góc nội tiếp, tứ giác nội tiếp, tiếp tuyến (Bài 7 đề Sở)."], "ex": "Tiếp tuyến vuông góc bán kính (lớp 9) tạo tam giác vuông, nên tính độ dài tiếp tuyến bằng Pythagore (lớp 8)."}, {"id": "k6", "no": "⑥", "name": "Hình khối", "chs": ["t7e", "t9f", "s5", "x6"], "core": "Hình thẳng đứng: V = S đáy × h; hình nhọn (chóp, nón): V = 1/3 S đáy × h.", "g": ["Lớp 7: hình hộp chữ nhật, lập phương, lăng trụ đứng.", "Lớp 8: hình chóp tam giác đều, tứ giác đều.", "Lớp 9: hình trụ, hình nón, hình cầu (Bài 5 đề Sở)."], "ex": "Lăng trụ ↔ hình chóp, hình trụ ↔ hình nón: cùng đáy, cùng chiều cao thì thể tích hình nhọn bằng 1/3."}, {"id": "k7", "no": "⑦", "name": "Thống kê, xác suất", "chs": ["t7c", "t8e", "s3", "x7", "p4"], "core": "Đếm khả năng: xác suất = số kết quả thuận lợi : số kết quả có thể (khi các kết quả như nhau).", "g": ["Lớp 7: biến cố chắc chắn, không thể, ngẫu nhiên; xác suất đơn giản.", "Lớp 8: xác suất thực nghiệm, thu thập và biểu diễn dữ liệu.", "Lớp 9: tần số, tần số tương đối, không gian mẫu (Bài 3 đề Sở)."], "ex": "Gieo hai đồng xu: liệt kê không gian mẫu {NN, NS, SN, SS} (lớp 9) rồi đếm như lớp 7: P(hai mặt ngửa) = 1/4."}];
const MATH_RAW=[
[
"t7f",
1,
"Tìm x biết x/4 = 15/12.",
[
"5",
"6",
"4",
"7"
],
"Nhân chéo: 12x = 4 · 15 = 60, nên x = 5.",
{
"n": [
5
],
"l": [
"x"
]
}
],
[
"t7a",
1,
"Từ đẳng thức 3 · 8 = 4 · 6 lập được tỉ lệ thức nào?",
[
"3/4 = 6/8",
"3/6 = 8/4",
"3/8 = 4/6",
"8/3 = 4/6"
],
"Từ a · d = b · c suy ra a/b = c/d. Với 3 · 8 = 4 · 6 ta có 3/4 = 6/8 (cùng bằng 0,75)."
],
[
"t7g",
2,
"Tìm hai số x, y biết x/3 = y/5 và x + y = 32.",
[
"12 ; 20",
"13 ; 21",
"11 ; 19",
"14 ; 22"
],
"Theo tính chất dãy tỉ số bằng nhau: x/3 = y/5 = (x + y)/(3 + 5) = 32/8 = 4. Vậy x = 12, y = 20.",
{
"n": [
12,
20
],
"l": [
"x",
"y"
]
}
],
[
"t7h",
2,
"Ba lớp 7A, 7B, 7C trồng tổng cộng 120 cây, số cây ba lớp tỉ lệ với 3; 4; 5. Lớp 7C trồng bao nhiêu cây?",
[
"50",
"51",
"49",
"52"
],
"Gọi số cây là a, b, c: a/3 = b/4 = c/5 = 120/12 = 10. Lớp 7C trồng c = 5 · 10 = 50 cây.",
{
"n": [
50
],
"l": [
"Số cây"
]
}
],
[
"t7h",
1,
"Cho y tỉ lệ thuận với x, khi x = 4 thì y = 10. Hệ số tỉ lệ của y đối với x là",
[
"2,5",
"0,4",
"40",
"6"
],
"y = kx nên k = y/x = 10/4 = 2,5."
],
[
"t7h",
1,
"Cho y tỉ lệ nghịch với x, khi x = 3 thì y = 8. Khi x = 6 thì y bằng bao nhiêu?",
[
"4",
"5",
"3",
"6"
],
"y = a/x với a = x · y = 3 · 8 = 24. Khi x = 6 thì y = 24/6 = 4.",
{
"n": [
4
],
"l": [
"y"
]
}
],
[
"t7h",
2,
"5 công nhân làm xong một công việc trong 12 ngày. Hỏi 6 công nhân (năng suất như nhau) làm xong công việc đó trong bao nhiêu ngày?",
[
"10",
"11",
"9",
"12"
],
"Số người và số ngày là hai đại lượng tỉ lệ nghịch: 5 · 12 = 6 · x, nên x = 60/6 = 10 ngày.",
{
"n": [
10
],
"l": [
"Số ngày"
]
}
],
[
"t7f",
2,
"Mua 3 kg táo hết 105 nghìn đồng. Mua 5 kg táo cùng loại hết bao nhiêu nghìn đồng?",
[
"175",
"176",
"174",
"177"
],
"Giá 1 kg là 105 : 3 = 35 nghìn đồng. Số tiền mua 5 kg là 35 · 5 = 175 nghìn đồng.",
{
"n": [
175
],
"l": [
"Số tiền (nghìn đồng)"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/2 = y/3 = z/4 và x + 2y − z = 12.",
[
"6 ; 9 ; 12",
"7 ; 10 ; 13",
"5 ; 8 ; 11",
"8 ; 11 ; 14"
],
"Đặt x/2 = y/3 = z/4 = k thì x = 2k, y = 3k, z = 4k. Thay vào: 2k + 6k − 4k = 4k = 12, nên k = 3. Vậy x = 6, y = 9, z = 12.",
{
"n": [
6,
9,
12
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7b",
1,
"Tính giá trị của biểu thức 2x² − 3x + 1 tại x = −2.",
[
"15",
"16",
"14",
"17"
],
"2 · (−2)² − 3 · (−2) + 1 = 8 + 6 + 1 = 15.",
{
"n": [
15
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
1,
"Bậc của đa thức P(x) = 5x³ − 2x⁴ + x − 7 là",
[
"4",
"3",
"5",
"7"
],
"Bậc của đa thức là số mũ lớn nhất của biến: hạng tử −2x⁴ có bậc 4."
],
[
"t7b",
1,
"Hệ số tự do của đa thức Q(x) = 3x² − x + 8 là",
[
"8",
"3",
"−1",
"2"
],
"Hệ số tự do là hạng tử không chứa biến, ở đây là 8."
],
[
"t7b",
2,
"Cho A(x) = 3x² − 2x + 5 và B(x) = x² + 4x − 1. Tính A(x) − B(x).",
[
"2x² − 6x + 6",
"2x² + 2x + 4",
"4x² + 2x + 4",
"2x² − 6x + 4"
],
"A(x) − B(x) = (3 − 1)x² + (−2 − 4)x + (5 + 1) = 2x² − 6x + 6. Nhớ đổi dấu cả hạng tử −1 của B(x)."
],
[
"t7b",
2,
"Tích (x − 2)(x + 3) bằng",
[
"x² + x − 6",
"x² − x − 6",
"x² + 5x − 6",
"x² − 6"
],
"(x − 2)(x + 3) = x² + 3x − 2x − 6 = x² + x − 6."
],
[
"t7b",
1,
"x = 2 là nghiệm của đa thức nào sau đây?",
[
"x² − 4",
"x² + 4",
"x + 2",
"2x + 1"
],
"Thay x = 2: 2² − 4 = 0, nên x = 2 là nghiệm của x² − 4. Các đa thức còn lại cho giá trị khác 0."
],
[
"t7b",
2,
"Tìm nghiệm của đa thức P(x) = 3x − 12.",
[
"4",
"5",
"3",
"6"
],
"3x − 12 = 0 nên 3x = 12, x = 4.",
{
"n": [
4
],
"l": [
"x"
]
}
],
[
"t7b",
2,
"Chia đa thức x² − 5x + 6 cho x − 2 được thương là",
[
"x − 3",
"x + 3",
"x − 2",
"x + 2"
],
"(x − 2)(x − 3) = x² − 5x + 6, nên thương là x − 3 (dư 0)."
],
[
"t7b",
3,
"Cho P(x) = ax + 3. Tìm a biết P(2) = 11.",
[
"4",
"5",
"3",
"6"
],
"P(2) = 2a + 3 = 11, nên 2a = 8, a = 4.",
{
"n": [
4
],
"l": [
"a"
]
}
],
[
"t7c",
1,
"Gieo một con xúc xắc 6 mặt. Biến cố \"mặt xuất hiện có số chấm nhỏ hơn 7\" là",
[
"Biến cố chắc chắn",
"Biến cố không thể",
"Biến cố ngẫu nhiên",
"Không xác định được"
],
"Mọi mặt đều có từ 1 đến 6 chấm, luôn nhỏ hơn 7, nên biến cố này chắc chắn xảy ra."
],
[
"t7c",
1,
"Gieo một con xúc xắc 6 mặt. Biến cố \"mặt xuất hiện có 7 chấm\" là",
[
"Biến cố không thể",
"Biến cố chắc chắn",
"Biến cố ngẫu nhiên",
"Biến cố có xác suất 1/7"
],
"Xúc xắc chỉ có các mặt 1 đến 6 chấm, không thể có 7 chấm."
],
[
"t7c",
1,
"Gieo một đồng xu cân đối. Xác suất xuất hiện mặt ngửa là",
[
"1/2",
"1",
"0",
"1/4"
],
"Đồng xu có 2 mặt khả năng như nhau, nên xác suất mặt ngửa là 1/2."
],
[
"t7c",
2,
"Gieo một con xúc xắc cân đối. Xác suất mặt xuất hiện có số chấm chẵn là",
[
"1/2",
"1/3",
"1/6",
"2/3"
],
"Có 3 mặt chẵn (2, 4, 6) trong 6 mặt, nên xác suất là 3/6 = 1/2."
],
[
"t7c",
2,
"Hộp có 3 bi đỏ, 5 bi xanh, 2 bi vàng cùng kích thước. Lấy ngẫu nhiên 1 bi. Xác suất lấy được bi xanh là",
[
"1/2",
"1/5",
"3/10",
"5/8"
],
"Có 5 bi xanh trong tổng 10 bi, xác suất là 5/10 = 1/2."
],
[
"t7c",
2,
"Chọn ngẫu nhiên một số trong các số 1, 2, 3, …, 20. Xác suất chọn được số chia hết cho 5 là",
[
"1/5",
"1/4",
"1/10",
"1/2"
],
"Các số chia hết cho 5 là 5, 10, 15, 20 (4 số). Xác suất 4/20 = 1/5."
],
[
"t7c",
3,
"Một túi có 4 viên bi trắng và một số bi đen. Xác suất lấy được bi trắng là 1/3. Túi có bao nhiêu bi đen?",
[
"8",
"9",
"7",
"10"
],
"Tổng số bi là 4 : (1/3) = 12, nên số bi đen là 12 − 4 = 8.",
{
"n": [
8
],
"l": [
"Số bi đen"
]
}
],
[
"t7d",
1,
"Tam giác ABC có AB = 5 cm, AC = 7 cm. So sánh góc B và góc C.",
[
"∠B > ∠C",
"∠B < ∠C",
"∠B = ∠C",
"Không so sánh được"
],
"Góc đối diện cạnh lớn hơn thì lớn hơn. AC = 7 (đối diện góc B) lớn hơn AB = 5 (đối diện góc C), nên ∠B > ∠C."
],
[
"t7d",
1,
"Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
[
"3 cm, 4 cm, 6 cm",
"2 cm, 3 cm, 5 cm",
"1 cm, 2 cm, 4 cm",
"4 cm, 5 cm, 10 cm"
],
"Bất đẳng thức tam giác: tổng hai cạnh nhỏ phải lớn hơn cạnh lớn nhất. 3 + 4 = 7 > 6 thỏa mãn. 2 + 3 = 5 không lớn hơn 5."
],
[
"t7d",
2,
"Tam giác ABC có AB = 2 cm, AC = 7 cm, độ dài BC (tính bằng cm) là một số nguyên tố. Tính BC.",
[
"7",
"8",
"6",
"9"
],
"Theo bất đẳng thức tam giác: 7 − 2 < BC < 7 + 2, tức 5 < BC < 9, nên BC ∈ {6; 7; 8}. Số nguyên tố duy nhất là 7.",
{
"n": [
7
],
"l": [
"BC (cm)"
]
}
],
[
"t7d",
1,
"G là trọng tâm tam giác ABC, AM là đường trung tuyến. Khẳng định nào đúng?",
[
"AG = 2/3 AM",
"AG = 1/2 AM",
"AG = 1/3 AM",
"AG = 3/4 AM"
],
"Trọng tâm nằm trên mỗi trung tuyến, cách đỉnh 2/3 độ dài trung tuyến đó."
],
[
"t7d",
2,
"Tam giác ABC có trung tuyến AM = 9 cm, G là trọng tâm. Tính GM.",
[
"3",
"4",
"2",
"5"
],
"AG = 2/3 AM = 6 cm, nên GM = AM − AG = 3 cm (bằng 1/3 AM).",
{
"n": [
3
],
"l": [
"GM (cm)"
]
}
],
[
"t7d",
1,
"Giao điểm của ba đường trung trực của tam giác",
[
"cách đều ba đỉnh của tam giác",
"cách đều ba cạnh của tam giác",
"là trọng tâm của tam giác",
"là trực tâm của tam giác"
],
"Mỗi điểm trên trung trực cách đều hai đầu đoạn thẳng, nên giao điểm ba đường trung trực cách đều ba đỉnh."
],
[
"t7d",
1,
"Giao điểm của ba đường phân giác của tam giác",
[
"cách đều ba cạnh của tam giác",
"cách đều ba đỉnh của tam giác",
"là trọng tâm của tam giác",
"luôn nằm ngoài tam giác"
],
"Mỗi điểm trên phân giác cách đều hai cạnh của góc, nên giao điểm ba phân giác cách đều ba cạnh."
],
[
"t7d",
2,
"Tam giác ABC cân tại A có ∠A = 40°. Tính số đo ∠B (độ).",
[
"70",
"71",
"69",
"72"
],
"Hai góc đáy bằng nhau: ∠B = (180° − 40°) : 2 = 70°.",
{
"n": [
70
],
"l": [
"∠B (độ)"
]
}
],
[
"t7d",
2,
"Điểm A nằm ngoài đường thẳng d, AH ⊥ d tại H, B là điểm thuộc d khác H. Khẳng định nào đúng?",
[
"AH < AB",
"AH > AB",
"AH = AB",
"AH ≥ AB"
],
"Đường vuông góc ngắn hơn mọi đường xiên: AH < AB."
],
[
"t7e",
1,
"Tính thể tích hình hộp chữ nhật có ba kích thước 5 cm, 4 cm, 3 cm (cm³).",
[
"60",
"61",
"59",
"62"
],
"V = 5 · 4 · 3 = 60 cm³.",
{
"n": [
60
],
"l": [
"V (cm³)"
]
}
],
[
"t7e",
1,
"Tính diện tích xung quanh của hình lập phương cạnh 4 cm (cm²).",
[
"64",
"65",
"63",
"66"
],
"Diện tích xung quanh gồm 4 mặt: 4 · 4² = 64 cm².",
{
"n": [
64
],
"l": [
"Sxq (cm²)"
]
}
],
[
"t7e",
2,
"Một bể nước hình hộp chữ nhật dài 2 m, rộng 1,5 m, cao 1 m. Bể chứa được tối đa bao nhiêu lít nước?",
[
"3000",
"3001",
"2999",
"3002"
],
"V = 2 · 1,5 · 1 = 3 m³ = 3000 lít (1 m³ = 1000 lít).",
{
"n": [
3000
],
"l": [
"Số lít"
]
}
],
[
"t7e",
2,
"Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông 3 cm và 4 cm, chiều cao lăng trụ 10 cm. Tính thể tích (cm³).",
[
"60",
"61",
"59",
"62"
],
"Diện tích đáy S = 3 · 4 : 2 = 6 cm², V = S · h = 6 · 10 = 60 cm³.",
{
"n": [
60
],
"l": [
"V (cm³)"
]
}
],
[
"t7e",
2,
"Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông 3 cm, 4 cm và chiều cao 10 cm. Tính diện tích xung quanh (cm²).",
[
"120",
"121",
"119",
"122"
],
"Cạnh huyền đáy = 5 cm, chu vi đáy 3 + 4 + 5 = 12 cm. Sxq = chu vi đáy · chiều cao = 12 · 10 = 120 cm².",
{
"n": [
120
],
"l": [
"Sxq (cm²)"
]
}
],
[
"t7e",
1,
"Hình lập phương có",
[
"6 mặt, 12 cạnh, 8 đỉnh",
"6 mặt, 8 cạnh, 12 đỉnh",
"8 mặt, 12 cạnh, 6 đỉnh",
"4 mặt, 12 cạnh, 8 đỉnh"
],
"Hình lập phương có 6 mặt vuông, 12 cạnh và 8 đỉnh."
],
[
"t8a",
1,
"(x + 3)² bằng",
[
"x² + 6x + 9",
"x² + 9",
"x² + 3x + 9",
"x² + 6x + 6"
],
"Bình phương một tổng: (a + b)² = a² + 2ab + b², nên (x + 3)² = x² + 6x + 9."
],
[
"t8a",
1,
"Phân tích x² − 16 thành nhân tử.",
[
"(x − 4)(x + 4)",
"(x − 4)²",
"(x − 8)(x + 8)",
"(x − 16)(x + 1)"
],
"Hiệu hai bình phương: x² − 4² = (x − 4)(x + 4)."
],
[
"t8a",
2,
"Phân tích x³ − 8 thành nhân tử.",
[
"(x − 2)(x² + 2x + 4)",
"(x − 2)(x² − 2x + 4)",
"(x − 2)³",
"(x + 2)(x² − 2x + 4)"
],
"Hiệu hai lập phương: a³ − b³ = (a − b)(a² + ab + b²), với a = x, b = 2."
],
[
"t8a",
2,
"Tính nhanh 101² − 99².",
[
"400",
"401",
"399",
"402"
],
"101² − 99² = (101 − 99)(101 + 99) = 2 · 200 = 400.",
{
"n": [
400
],
"l": [
"Kết quả"
]
}
],
[
"t8a",
2,
"Phân tích x² − 2xy + y² − 9 thành nhân tử.",
[
"(x − y − 3)(x − y + 3)",
"(x − y − 9)(x − y + 1)",
"(x + y − 3)(x + y + 3)",
"(x − 3y)(x + 3y)"
],
"Nhóm (x − y)² − 3² rồi dùng hiệu hai bình phương: (x − y − 3)(x − y + 3)."
],
[
"t8a",
2,
"Tìm x biết x² − 9 = 0. Nhập nghiệm dương và nghiệm âm.",
[
"3 ; -3",
"4 ; -2",
"2 ; -4",
"5 ; -1"
],
"x² − 9 = (x − 3)(x + 3) = 0 nên x = 3 hoặc x = −3.",
{
"n": [
3,
-3
],
"l": [
"Nghiệm dương",
"Nghiệm âm"
]
}
],
[
"t8a",
3,
"Cho x + y = 5 và xy = 6. Tính x² + y².",
[
"13",
"14",
"12",
"15"
],
"x² + y² = (x + y)² − 2xy = 25 − 12 = 13.",
{
"n": [
13
],
"l": [
"x² + y²"
]
}
],
[
"t8a",
3,
"Tìm giá trị nhỏ nhất của A = x² − 4x + 7.",
[
"3",
"4",
"2",
"5"
],
"A = (x − 2)² + 3 ≥ 3, dấu \"=\" khi x = 2. Giá trị nhỏ nhất là 3.",
{
"n": [
3
],
"l": [
"GTNN"
]
}
],
[
"t8b",
1,
"Phân thức (x − 1)/(x + 2) xác định khi",
[
"x ≠ −2",
"x ≠ 1",
"x ≠ 2",
"x ≠ −1"
],
"Phân thức xác định khi mẫu khác 0: x + 2 ≠ 0, tức x ≠ −2."
],
[
"t8b",
2,
"Rút gọn (x² − 4)/(x + 2) với x ≠ −2.",
[
"x − 2",
"x + 2",
"x − 4",
"1/(x − 2)"
],
"(x² − 4)/(x + 2) = (x − 2)(x + 2)/(x + 2) = x − 2."
],
[
"t8b",
2,
"Tính 1/x + 1/(x + 1).",
[
"(2x + 1)/(x(x + 1))",
"2/(2x + 1)",
"2/(x(x + 1))",
"(x + 2)/(x(x + 1))"
],
"Quy đồng mẫu x(x + 1): (x + 1 + x)/(x(x + 1)) = (2x + 1)/(x(x + 1))."
],
[
"t8b",
2,
"Tính giá trị của phân thức (x² − 1)/(x − 1) tại x = 3.",
[
"4",
"5",
"3",
"6"
],
"Rút gọn thành x + 1 (với x ≠ 1), tại x = 3 có giá trị 4. Thay trực tiếp: 8/2 = 4.",
{
"n": [
4
],
"l": [
"Giá trị"
]
}
],
[
"t8b",
2,
"Rút gọn x/(x − 3) · (x² − 9)/x² với x ≠ 0, x ≠ 3.",
[
"(x + 3)/x",
"(x − 3)/x",
"x + 3",
"x/(x + 3)"
],
"= x(x − 3)(x + 3)/((x − 3)x²) = (x + 3)/x."
],
[
"t8c",
1,
"Giải phương trình 3x − 7 = 2x + 5.",
[
"12",
"13",
"11",
"14"
],
"Chuyển vế: 3x − 2x = 5 + 7, nên x = 12.",
{
"n": [
12
],
"l": [
"x"
]
}
],
[
"t8c",
2,
"Giải phương trình 2(x − 1) − 3 = 5x + 4.",
[
"-3",
"-2",
"-4",
"-1"
],
"2x − 5 = 5x + 4, nên −3x = 9, x = −3.",
{
"n": [
-3
],
"l": [
"x"
]
}
],
[
"t8c",
1,
"Đường thẳng y = 2x − 3 cắt trục tung tại điểm có tung độ bằng bao nhiêu?",
[
"-3",
"-2",
"-4",
"-1"
],
"Cho x = 0 thì y = −3.",
{
"n": [
-3
],
"l": [
"Tung độ"
]
}
],
[
"t8c",
1,
"Hệ số góc của đường thẳng y = −3x + 1 là",
[
"−3",
"1",
"3",
"−1"
],
"Đường thẳng y = ax + b có hệ số góc a, ở đây a = −3."
],
[
"t8c",
2,
"Tìm m để hai đường thẳng y = 2x + 1 và y = (m − 1)x + 3 song song.",
[
"3",
"4",
"2",
"5"
],
"Hai đường thẳng song song khi hệ số góc bằng nhau và tung độ gốc khác nhau: m − 1 = 2 nên m = 3 (1 ≠ 3).",
{
"n": [
3
],
"l": [
"m"
]
}
],
[
"t8c",
2,
"Một người đi xe đạp từ A đến B với vận tốc 15 km/h, lúc về với vận tốc 12 km/h nên thời gian về nhiều hơn thời gian đi 30 phút. Tính quãng đường AB (km).",
[
"30",
"31",
"29",
"32"
],
"Gọi AB = x km: x/12 − x/15 = 1/2, nên x/60 = 1/2, x = 30 km.",
{
"n": [
30
],
"l": [
"AB (km)"
]
}
],
[
"t8c",
2,
"Cước taxi: km đầu tiên 12 nghìn đồng, mỗi km tiếp theo 10 nghìn đồng. Đi 15 km phải trả bao nhiêu nghìn đồng?",
[
"152",
"153",
"151",
"154"
],
"Số tiền = 12 + 10 · (15 − 1) = 12 + 140 = 152 nghìn đồng.",
{
"n": [
152
],
"l": [
"Số tiền (nghìn đồng)"
]
}
],
[
"t8d",
1,
"Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm. Tính cạnh huyền (cm).",
[
"10",
"11",
"9",
"12"
],
"Định lí Pythagore: cạnh huyền² = 36 + 64 = 100, nên cạnh huyền = 10 cm.",
{
"n": [
10
],
"l": [
"Cạnh huyền (cm)"
]
}
],
[
"t8d",
1,
"Bộ ba nào là độ dài ba cạnh của một tam giác vuông?",
[
"5, 12, 13",
"4, 5, 6",
"6, 7, 9",
"3, 5, 7"
],
"Kiểm tra a² + b² = c²: 25 + 144 = 169 = 13²."
],
[
"t8d",
1,
"Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường là",
[
"Hình bình hành",
"Hình thang cân",
"Hình thang",
"Tứ giác bất kì"
],
"Đây là một dấu hiệu nhận biết hình bình hành."
],
[
"t8d",
2,
"Hình bình hành có một góc vuông là",
[
"Hình chữ nhật",
"Hình thoi",
"Hình thang cân",
"Tứ giác bất kì"
],
"Hình bình hành có một góc vuông thì cả bốn góc đều vuông, đó là hình chữ nhật."
],
[
"t8d",
2,
"Tam giác ABC có DE ∥ BC (D thuộc AB, E thuộc AC), AD = 3 cm, DB = 2 cm, AE = 4,5 cm. Tính EC (cm).",
[
"3",
"4",
"2",
"5"
],
"Định lí Thales: AD/DB = AE/EC, nên EC = 4,5 · 2 : 3 = 3 cm.",
{
"n": [
3
],
"l": [
"EC (cm)"
]
}
],
[
"t8d",
2,
"Tam giác ABC có M, N lần lượt là trung điểm AB, AC và BC = 12 cm. Tính MN (cm).",
[
"6",
"7",
"5",
"8"
],
"MN là đường trung bình nên MN = BC/2 = 6 cm.",
{
"n": [
6
],
"l": [
"MN (cm)"
]
}
],
[
"t8d",
2,
"△ABC đồng dạng △DEF theo tỉ số k = 2/3. Chu vi △DEF là 30 cm. Tính chu vi △ABC (cm).",
[
"20",
"21",
"19",
"22"
],
"Tỉ số chu vi bằng tỉ số đồng dạng: chu vi ABC = 2/3 · 30 = 20 cm.",
{
"n": [
20
],
"l": [
"Chu vi (cm)"
]
}
],
[
"t8d",
3,
"Một cây cột cao 3 m có bóng dài 2 m. Cùng lúc đó bóng một tòa nhà dài 24 m. Tính chiều cao tòa nhà (m).",
[
"36",
"37",
"35",
"38"
],
"Hai tam giác tạo bởi vật và bóng đồng dạng: h/24 = 3/2, nên h = 36 m.",
{
"n": [
36
],
"l": [
"Chiều cao (m)"
]
}
],
[
"t8e",
2,
"Lớp có 40 học sinh, trong đó 16 bạn thích bóng đá. Chọn ngẫu nhiên một bạn, xác suất chọn được bạn thích bóng đá là",
[
"2/5",
"2/3",
"1/16",
"3/5"
],
"Xác suất = 16/40 = 2/5."
],
[
"t8e",
2,
"Gieo hai đồng xu cân đối. Xác suất được hai mặt ngửa là",
[
"1/4",
"1/2",
"1/3",
"3/4"
],
"Có 4 kết quả như nhau: NN, NS, SN, SS. Chỉ 1 kết quả là NN nên xác suất 1/4."
],
[
"t8e",
2,
"Một xạ thủ bắn 50 phát, trúng 40 phát. Xác suất thực nghiệm của biến cố \"bắn trúng\" là",
[
"0,8",
"0,4",
"0,2",
"40"
],
"Xác suất thực nghiệm = số lần xảy ra / tổng số lần = 40/50 = 0,8."
],
[
"t8e",
1,
"Loại biểu đồ thích hợp để biểu diễn sự thay đổi nhiệt độ trong ngày theo từng giờ là",
[
"Biểu đồ đoạn thẳng",
"Biểu đồ hình quạt tròn",
"Biểu đồ tranh",
"Bảng thống kê"
],
"Biểu đồ đoạn thẳng thể hiện rõ xu hướng tăng giảm của dữ liệu theo thời gian."
],
[
"t9a",
1,
"Giải hệ phương trình x + y = 7 và x − y = 1.",
[
"4 ; 3",
"5 ; 4",
"3 ; 2",
"6 ; 5"
],
"Cộng hai phương trình: 2x = 8, x = 4. Suy ra y = 3.",
{
"n": [
4,
3
],
"l": [
"x",
"y"
]
}
],
[
"t9a",
2,
"Giải hệ phương trình 2x + 3y = 13 và x − y = −1.",
[
"2 ; 3",
"3 ; 4",
"1 ; 2",
"4 ; 5"
],
"Từ x = y − 1 thế vào: 2y − 2 + 3y = 13, 5y = 15, y = 3, x = 2.",
{
"n": [
2,
3
],
"l": [
"x",
"y"
]
}
],
[
"t9a",
1,
"Nghiệm của bất phương trình 2x − 6 > 0 là",
[
"x > 3",
"x < 3",
"x > −3",
"x > 6"
],
"2x > 6 nên x > 3."
],
[
"t9a",
2,
"Giải bất phương trình 3 − 2x ≤ 7.",
[
"x ≥ −2",
"x ≤ −2",
"x ≥ 2",
"x ≤ 2"
],
"−2x ≤ 4. Chia cho −2 phải đổi chiều bất đẳng thức: x ≥ −2."
],
[
"t9a",
2,
"Cặp số nào là nghiệm của phương trình 2x − y = 3?",
[
"(2; 1)",
"(1; 2)",
"(0; 3)",
"(3; 2)"
],
"Thay (2; 1): 2 · 2 − 1 = 3, đúng. Các cặp còn lại không thỏa mãn."
],
[
"t9a",
3,
"Phương trình (x − 2)(2x + 3) = 0 có nghiệm là",
[
"x = 2 và x = −3/2",
"x = −2 và x = 3/2",
"x = 2 và x = 3/2",
"x = 2 và x = −3"
],
"Tích bằng 0 khi x − 2 = 0 hoặc 2x + 3 = 0, tức x = 2 hoặc x = −3/2."
],
[
"t9b",
1,
"Tính √49 + √16.",
[
"11",
"12",
"10",
"13"
],
"√49 = 7, √16 = 4, tổng bằng 11.",
{
"n": [
11
],
"l": [
"Kết quả"
]
}
],
[
"t9b",
1,
"Điều kiện xác định của √(x − 3) là",
[
"x ≥ 3",
"x > 3",
"x ≤ 3",
"x ≥ −3"
],
"Biểu thức dưới căn bậc hai phải không âm: x − 3 ≥ 0, tức x ≥ 3."
],
[
"t9b",
2,
"Rút gọn √50 − √18.",
[
"2√2",
"√2",
"4√2",
"8"
],
"√50 = 5√2, √18 = 3√2, nên hiệu bằng 2√2."
],
[
"t9b",
2,
"Trục căn thức ở mẫu: 6/√3 bằng",
[
"2√3",
"√3",
"6√3",
"3√2"
],
"6/√3 = 6√3/3 = 2√3."
],
[
"t9b",
2,
"√((1 − √2)²) bằng",
[
"√2 − 1",
"1 − √2",
"1 + √2",
"−1 − √2"
],
"√(A²) = |A|. Vì 1 − √2 < 0 nên |1 − √2| = √2 − 1."
],
[
"t9b",
3,
"Tính A = 1/(√3 − 1) − 1/(√3 + 1).",
[
"1",
"2",
"0",
"3"
],
"Quy đồng: A = ((√3 + 1) − (√3 − 1))/((√3)² − 1) = 2/2 = 1.",
{
"n": [
1
],
"l": [
"A"
]
}
],
[
"t9b",
2,
"∛(−27) bằng",
[
"−3",
"3",
"−9",
"Không xác định"
],
"(−3)³ = −27, nên ∛(−27) = −3. Căn bậc ba xác định với mọi số thực."
],
[
"t9c",
1,
"Điểm nào thuộc đồ thị hàm số y = 2x²?",
[
"(−1; 2)",
"(1; −2)",
"(2; 4)",
"(−2; −8)"
],
"Thay x = −1: y = 2 · 1 = 2, đúng. Với x = 2 thì y = 8 chứ không phải 4."
],
[
"t9c",
2,
"Parabol y = ax² đi qua điểm A(2; −8). Tìm a.",
[
"-2",
"-1",
"-3",
"0"
],
"Thay x = 2, y = −8: −8 = 4a, nên a = −2.",
{
"n": [
-2
],
"l": [
"a"
]
}
],
[
"t9c",
1,
"Phương trình x² − 5x + 6 = 0 có hai nghiệm là",
[
"2 và 3",
"−2 và −3",
"1 và 6",
"−1 và 6"
],
"Tổng 2 nghiệm bằng 5, tích bằng 6, nên hai nghiệm là 2 và 3."
],
[
"t9c",
2,
"Gọi x₁, x₂ là hai nghiệm của x² − 7x + 3 = 0. Tính x₁ + x₂ và x₁ · x₂.",
[
"7 ; 3",
"8 ; 4",
"6 ; 2",
"9 ; 5"
],
"Δ = 49 − 12 > 0. Theo Viète: x₁ + x₂ = 7, x₁x₂ = 3.",
{
"n": [
7,
3
],
"l": [
"x₁ + x₂",
"x₁ · x₂"
]
}
],
[
"t9c",
2,
"Gọi x₁, x₂ là hai nghiệm của x² − 7x + 3 = 0. Tính x₁² + x₂².",
[
"43",
"44",
"42",
"45"
],
"x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 49 − 6 = 43.",
{
"n": [
43
],
"l": [
"x₁² + x₂²"
]
}
],
[
"t9c",
2,
"Tìm m để phương trình x² − 4x + m = 0 có nghiệm kép.",
[
"4",
"5",
"3",
"6"
],
"Δ' = 4 − m = 0 nên m = 4.",
{
"n": [
4
],
"l": [
"m"
]
}
],
[
"t9c",
3,
"Tìm m để phương trình x² − 2x + m − 3 = 0 có hai nghiệm phân biệt.",
[
"m < 4",
"m > 4",
"m ≤ 4",
"m < 3"
],
"Δ' = 1 − (m − 3) = 4 − m > 0, tức m < 4."
],
[
"t9c",
2,
"Tìm giao điểm có hoành độ dương của (P): y = x² và (d): y = x + 2.",
[
"2 ; 4",
"3 ; 5",
"1 ; 3",
"4 ; 6"
],
"Phương trình hoành độ: x² − x − 2 = 0, có nghiệm x = 2 hoặc x = −1. Với x = 2 thì y = 4.",
{
"n": [
2,
4
],
"l": [
"Hoành độ x",
"Tung độ y"
]
}
],
[
"t9d",
1,
"Tam giác ABC vuông tại A có AB = 3, AC = 4, BC = 5. sin B bằng",
[
"4/5",
"3/5",
"3/4",
"4/3"
],
"sin B = cạnh đối / cạnh huyền = AC/BC = 4/5."
],
[
"t9d",
1,
"tan 45° bằng",
[
"1",
"0",
"√3",
"√2/2"
],
"Tam giác vuông cân có hai cạnh góc vuông bằng nhau, nên tan 45° = 1."
],
[
"t9d",
2,
"Một cái thang dài 4 m dựa vào tường, chân thang tạo với mặt đất góc 60°. Chân thang cách tường bao nhiêu mét?",
[
"2",
"3",
"1",
"4"
],
"Khoảng cách = 4 · cos 60° = 4 · 0,5 = 2 m.",
{
"n": [
2
],
"l": [
"Khoảng cách (m)"
]
}
],
[
"t9d",
2,
"Tính sin 30° + cos 60°.",
[
"1",
"2",
"0",
"3"
],
"sin 30° = cos 60° = 1/2, tổng bằng 1.",
{
"n": [
1
],
"l": [
"Kết quả"
]
}
],
[
"t9d",
3,
"Một người đứng cách chân tòa nhà 20 m, nhìn đỉnh tòa nhà với góc nâng 45° (bỏ qua chiều cao mắt). Tính chiều cao tòa nhà (m).",
[
"20",
"21",
"19",
"22"
],
"h = 20 · tan 45° = 20 m.",
{
"n": [
20
],
"l": [
"Chiều cao (m)"
]
}
],
[
"t9d",
2,
"Tam giác ABC vuông tại A, đường cao AH, BH = 4 cm, CH = 9 cm. Tính AH (cm).",
[
"6",
"7",
"5",
"8"
],
"AH² = BH · CH = 36, nên AH = 6 cm.",
{
"n": [
6
],
"l": [
"AH (cm)"
]
}
],
[
"t9e",
1,
"Góc nội tiếp chắn cung có số đo 100° thì có số đo bao nhiêu độ?",
[
"50",
"51",
"49",
"52"
],
"Số đo góc nội tiếp bằng nửa số đo cung bị chắn: 100° : 2 = 50°.",
{
"n": [
50
],
"l": [
"Số đo (độ)"
]
}
],
[
"t9e",
1,
"Góc nội tiếp chắn nửa đường tròn có số đo bao nhiêu độ?",
[
"90",
"91",
"89",
"92"
],
"Nửa đường tròn có số đo 180°, góc nội tiếp bằng một nửa: 90°.",
{
"n": [
90
],
"l": [
"Số đo (độ)"
]
}
],
[
"t9e",
2,
"Tứ giác ABCD nội tiếp đường tròn có ∠A = 75°. Tính ∠C (độ).",
[
"105",
"106",
"104",
"107"
],
"Hai góc đối của tứ giác nội tiếp có tổng 180°: ∠C = 105°.",
{
"n": [
105
],
"l": [
"∠C (độ)"
]
}
],
[
"t9e",
2,
"Từ điểm M nằm ngoài đường tròn (O; 3 cm), kẻ tiếp tuyến MA (A là tiếp điểm), OM = 5 cm. Tính MA (cm).",
[
"4",
"5",
"3",
"6"
],
"OA ⊥ MA nên MA² = OM² − OA² = 25 − 9 = 16, MA = 4 cm.",
{
"n": [
4
],
"l": [
"MA (cm)"
]
}
],
[
"t9e",
1,
"Tính độ dài đường tròn bán kính 5 cm (lấy π ≈ 3,14).",
[
"31,4",
"32,4",
"30,4",
"33,4"
],
"C = 2πR = 2 · 3,14 · 5 = 31,4 cm.",
{
"n": [
31.4
],
"l": [
"C (cm)"
]
}
],
[
"t9e",
2,
"Tính diện tích hình quạt tròn bán kính 6 cm, góc ở tâm 60° (lấy π ≈ 3,14), đơn vị cm².",
[
"18,84",
"19,84",
"17,84",
"20,84"
],
"S = πR² · 60/360 = 3,14 · 36 : 6 = 18,84 cm².",
{
"n": [
18.84
],
"l": [
"S (cm²)"
]
}
],
[
"t9e",
2,
"Hai tiếp tuyến tại A và B của đường tròn (O) cắt nhau tại M. Khẳng định nào đúng?",
[
"MA = MB và MO là tia phân giác của góc AMB",
"MA = MO",
"MA luôn vuông góc với MB",
"OM ⊥ OA"
],
"Tính chất hai tiếp tuyến cắt nhau: MA = MB, MO là phân giác góc AMB và OM là phân giác góc AOB."
],
[
"t9f",
1,
"Thể tích hình trụ bán kính đáy 2 cm, chiều cao 5 cm là kπ cm³. Tìm k.",
[
"20",
"21",
"19",
"22"
],
"V = πr²h = π · 4 · 5 = 20π.",
{
"n": [
20
],
"l": [
"k"
]
}
],
[
"t9f",
2,
"Thể tích hình nón bán kính đáy 3 cm, chiều cao 4 cm là kπ cm³. Tìm k.",
[
"12",
"13",
"11",
"14"
],
"V = (1/3)πr²h = (1/3) · 9 · 4 · π = 12π.",
{
"n": [
12
],
"l": [
"k"
]
}
],
[
"t9f",
2,
"Diện tích mặt cầu bán kính 3 cm là kπ cm². Tìm k.",
[
"36",
"37",
"35",
"38"
],
"S = 4πR² = 36π.",
{
"n": [
36
],
"l": [
"k"
]
}
],
[
"t9f",
2,
"Thể tích hình cầu bán kính 3 cm là kπ cm³. Tìm k.",
[
"36",
"37",
"35",
"38"
],
"V = (4/3)πR³ = (4/3) · 27 · π = 36π.",
{
"n": [
36
],
"l": [
"k"
]
}
],
[
"t9f",
2,
"Điểm kiểm tra của một nhóm: điểm 6 có 4 bạn, điểm 7 có 6 bạn, điểm 8 có 8 bạn, điểm 9 có 2 bạn. Tần số tương đối của điểm 8 là",
[
"40%",
"8%",
"20%",
"50%"
],
"Tổng 20 bạn, điểm 8 có 8 bạn: 8/20 = 40%."
],
[
"t9f",
2,
"Hộp có 4 thẻ ghi số 1, 2, 3, 4. Rút ngẫu nhiên cùng lúc 2 thẻ. Xác suất tổng hai số là số chẵn là",
[
"1/3",
"1/2",
"2/3",
"1/6"
],
"Có 6 cặp. Tổng chẵn khi hai số cùng tính chẵn lẻ: (1; 3) và (2; 4), nên xác suất 2/6 = 1/3."
],
[
"s1",
1,
"Cho (P): y = −x²/2. Điểm nào thuộc (P)?",
[
"(2; −2)",
"(2; 2)",
"(−2; 2)",
"(1; −2)"
],
"Thay x = 2: y = −4/2 = −2. Vì hệ số âm nên mọi điểm của (P) có tung độ ≤ 0."
],
[
"s1",
2,
"Cho (P): y = x²/4. Tìm các điểm thuộc (P) có tung độ bằng 4. Nhập hoành độ dương và hoành độ âm.",
[
"4 ; -4",
"5 ; -3",
"3 ; -5",
"6 ; -2"
],
"x²/4 = 4 nên x² = 16, x = 4 hoặc x = −4. Hai điểm là (4; 4) và (−4; 4).",
{
"n": [
4,
-4
],
"l": [
"Hoành độ dương",
"Hoành độ âm"
]
}
],
[
"s1",
2,
"Cho (P): y = 2x². Tìm điểm khác gốc O thuộc (P) có tung độ gấp đôi hoành độ.",
[
"1 ; 2",
"2 ; 3",
"0 ; 1",
"3 ; 4"
],
"y = 2x và y = 2x² nên 2x² = 2x, x(x − 1) = 0. Khác O nên x = 1, y = 2.",
{
"n": [
1,
2
],
"l": [
"Hoành độ",
"Tung độ"
]
}
],
[
"s1",
3,
"Một cổng có dạng parabol y = −x²/4 (gốc tọa độ ở đỉnh cổng, đơn vị mét). Hai chân cổng cách nhau 8 m. Tính chiều cao cổng (m).",
[
"4",
"5",
"3",
"6"
],
"Hai chân cổng ở x = ±4, khi đó y = −16/4 = −4. Chiều cao cổng là 4 m.",
{
"n": [
4
],
"l": [
"Chiều cao (m)"
]
}
],
[
"s2",
1,
"Tính biệt thức Δ của phương trình 2x² − 5x + 1 = 0.",
[
"17",
"18",
"16",
"19"
],
"Δ = b² − 4ac = 25 − 8 = 17.",
{
"n": [
17
],
"l": [
"Δ"
]
}
],
[
"s2",
2,
"Phương trình x² − 6x + 4 = 0 có hai nghiệm x₁, x₂. Tính A = 1/x₁ + 1/x₂.",
[
"1,5",
"2,5",
"0,5",
"3,5"
],
"Δ' = 9 − 4 > 0. Viète: x₁ + x₂ = 6, x₁x₂ = 4. A = (x₁ + x₂)/(x₁x₂) = 6/4 = 1,5.",
{
"n": [
1.5
],
"l": [
"A"
]
}
],
[
"s2",
2,
"Phương trình x² − 6x + 4 = 0 có hai nghiệm x₁, x₂. Tính B = x₁²x₂ + x₁x₂².",
[
"24",
"25",
"23",
"26"
],
"B = x₁x₂(x₁ + x₂) = 4 · 6 = 24.",
{
"n": [
24
],
"l": [
"B"
]
}
],
[
"s2",
3,
"Phương trình x² − 6x + 4 = 0 có hai nghiệm x₁, x₂. Tính |x₁ − x₂|.",
[
"2√5",
"√5",
"4",
"20"
],
"(x₁ − x₂)² = (x₁ + x₂)² − 4x₁x₂ = 36 − 16 = 20, nên |x₁ − x₂| = √20 = 2√5."
],
[
"s2",
2,
"Phương trình x² − 3x − 5 = 0 có a · c = −5 < 0. Kết luận nào đúng?",
[
"Phương trình có hai nghiệm trái dấu",
"Phương trình vô nghiệm",
"Phương trình có nghiệm kép",
"Phương trình có hai nghiệm cùng dương"
],
"Khi a · c < 0 thì Δ = b² − 4ac > 0 và tích hai nghiệm c/a < 0, nên có hai nghiệm trái dấu."
],
[
"s3",
2,
"Hộp có 20 thẻ đánh số 1 đến 20. Rút ngẫu nhiên 1 thẻ. Xác suất rút được thẻ ghi số nguyên tố là",
[
"2/5",
"9/20",
"1/2",
"7/20"
],
"Các số nguyên tố từ 1 đến 20: 2, 3, 5, 7, 11, 13, 17, 19 (8 số). Xác suất 8/20 = 2/5."
],
[
"s3",
2,
"Khảo sát thời gian tự học mỗi ngày của 40 học sinh: 1 giờ có 8 bạn, 2 giờ có 18 bạn, 3 giờ có 10 bạn, 4 giờ có 4 bạn. Tính tần số tương đối của nhóm tự học 2 giờ (%).",
[
"45",
"46",
"44",
"47"
],
"18/40 = 0,45 = 45%.",
{
"n": [
45
],
"l": [
"Tần số tương đối (%)"
]
}
],
[
"s3",
2,
"Gieo hai con xúc xắc cân đối. Xác suất tổng số chấm bằng 7 là",
[
"1/6",
"7/36",
"1/12",
"1/7"
],
"Có 36 kết quả. Tổng bằng 7 có 6 kết quả: (1;6), (2;5), (3;4), (4;3), (5;2), (6;1). Xác suất 6/36 = 1/6."
],
[
"s3",
2,
"Nhóm có 2 bạn nam (An, Bình) và 2 bạn nữ (Chi, Dung). Chọn ngẫu nhiên 2 bạn. Xác suất chọn được 1 nam và 1 nữ là",
[
"2/3",
"1/2",
"1/3",
"1/4"
],
"Có 6 cách chọn 2 bạn. Chọn 1 nam, 1 nữ có 2 · 2 = 4 cách. Xác suất 4/6 = 2/3."
],
[
"s4",
2,
"Một chiếc áo giá niêm yết 250 nghìn đồng, được giảm 20%, sau đó giảm thêm 10% trên giá đã giảm. Giá cuối cùng là bao nhiêu nghìn đồng?",
[
"180",
"181",
"179",
"182"
],
"Giá sau lần 1: 250 · 0,8 = 200. Sau lần 2: 200 · 0,9 = 180 nghìn đồng. Không phải giảm 30% (175).",
{
"n": [
180
],
"l": [
"Giá (nghìn đồng)"
]
}
],
[
"s4",
2,
"Gửi tiết kiệm 100 triệu đồng, lãi suất 6%/năm, lãi nhập gốc. Sau 2 năm, tổng tiền gốc và lãi là bao nhiêu triệu đồng?",
[
"112,36",
"113,36",
"111,36",
"114,36"
],
"Sau 2 năm: 100 · 1,06² = 112,36 triệu đồng.",
{
"n": [
112.36
],
"l": [
"Số tiền (triệu đồng)"
]
}
],
[
"s4",
2,
"Độ F và độ C liên hệ theo công thức F = 1,8C + 32. Đổi 35°C sang °F.",
[
"95",
"96",
"94",
"97"
],
"F = 1,8 · 35 + 32 = 63 + 32 = 95°F.",
{
"n": [
95
],
"l": [
"F"
]
}
],
[
"s4",
2,
"Giả sử giá điện: 50 kWh đầu tiên giá 1,9 nghìn đồng/kWh, từ kWh thứ 51 trở đi giá 2 nghìn đồng/kWh. Dùng 120 kWh hết bao nhiêu nghìn đồng (chưa tính thuế)?",
[
"235",
"236",
"234",
"237"
],
"50 · 1,9 + 70 · 2 = 95 + 140 = 235 nghìn đồng.",
{
"n": [
235
],
"l": [
"Số tiền (nghìn đồng)"
]
}
],
[
"s4",
3,
"Chi phí sản xuất x sản phẩm là C = 50 000 + 30x (nghìn đồng), giá bán mỗi sản phẩm 80 nghìn đồng. Cần bán ít nhất bao nhiêu sản phẩm để không bị lỗ?",
[
"1000",
"1001",
"999",
"1002"
],
"Không lỗ khi 80x ≥ 50 000 + 30x, tức 50x ≥ 50 000, x ≥ 1000.",
{
"n": [
1000
],
"l": [
"Số sản phẩm"
]
}
],
[
"s5",
2,
"Một bồn nước hình trụ có đường kính đáy 1,2 m, chiều cao 1,5 m. Bồn chứa tối đa bao nhiêu m³ nước (π ≈ 3,14, làm tròn đến hàng phần trăm)?",
[
"1,7",
"2,7",
"0,7",
"3,7"
],
"Bán kính 0,6 m. V = 3,14 · 0,6² · 1,5 ≈ 1,6956 ≈ 1,70 m³.",
{
"n": [
1.7
],
"l": [
"V (m³)"
]
}
],
[
"s5",
2,
"Một chiếc nón lá có đường kính vành nón 40 cm, chiều cao 15 cm. Tính độ dài đường sinh của nón (cm).",
[
"25",
"26",
"24",
"27"
],
"Bán kính 20 cm. Đường sinh l = √(20² + 15²) = √625 = 25 cm.",
{
"n": [
25
],
"l": [
"Đường sinh (cm)"
]
}
],
[
"s5",
2,
"Một quả bóng hình cầu có đường kính 22 cm. Tính diện tích mặt quả bóng (cm², π ≈ 3,14, làm tròn đến hàng đơn vị).",
[
"1520",
"1521",
"1519",
"1522"
],
"R = 11 cm. S = 4πR² = 4 · 3,14 · 121 ≈ 1519,76 ≈ 1520 cm².",
{
"n": [
1520
],
"l": [
"S (cm²)"
]
}
],
[
"s5",
3,
"Một chiếc ly hình nón (đỉnh ở dưới) cao 12 cm, bán kính miệng 4 cm. Rót nước đến độ cao 6 cm. Thể tích nước bằng bao nhiêu phần thể tích ly?",
[
"1/8",
"1/2",
"1/4",
"1/6"
],
"Phần nước là hình nón đồng dạng với ly theo tỉ số 1/2, nên thể tích bằng (1/2)³ = 1/8 thể tích ly."
],
[
"s6",
2,
"Một khu vườn hình chữ nhật có chu vi 56 m, chiều dài hơn chiều rộng 4 m. Tính chiều dài và chiều rộng (m).",
[
"16 ; 12",
"17 ; 13",
"15 ; 11",
"18 ; 14"
],
"Dài + rộng = 28, dài − rộng = 4. Suy ra dài = 16 m, rộng = 12 m.",
{
"n": [
16,
12
],
"l": [
"Chiều dài (m)",
"Chiều rộng (m)"
]
}
],
[
"s6",
2,
"Mua 3 cây bút và 2 quyển vở hết 46 nghìn đồng; mua 1 cây bút và 3 quyển vở hết 34 nghìn đồng. Tính giá một cây bút và một quyển vở (nghìn đồng).",
[
"10 ; 8",
"11 ; 9",
"9 ; 7",
"12 ; 10"
],
"Hệ 3b + 2v = 46, b + 3v = 34. Thế b = 34 − 3v: 102 − 9v + 2v = 46, nên v = 8, b = 10.",
{
"n": [
10,
8
],
"l": [
"Bút (nghìn đồng)",
"Vở (nghìn đồng)"
]
}
],
[
"s6",
2,
"Thang máy chở tối đa 600 kg. Một người nặng 60 kg đi cùng thang máy để chuyển các thùng hàng, mỗi thùng 45 kg. Mỗi chuyến chở được nhiều nhất bao nhiêu thùng?",
[
"12",
"13",
"11",
"14"
],
"60 + 45x ≤ 600 nên x ≤ 12. Nhiều nhất 12 thùng.",
{
"n": [
12
],
"l": [
"Số thùng"
]
}
],
[
"s6",
3,
"Hai vòi nước cùng chảy vào một bể thì đầy sau 6 giờ. Nếu chảy riêng, vòi thứ nhất làm đầy bể nhanh hơn vòi thứ hai 5 giờ. Hỏi vòi thứ nhất chảy riêng mất bao nhiêu giờ?",
[
"10",
"11",
"9",
"12"
],
"Gọi thời gian vòi 1 là x giờ: 1/x + 1/(x + 5) = 1/6, đưa về x² − 7x − 30 = 0, có nghiệm x = 10 (loại x = −3).",
{
"n": [
10
],
"l": [
"Thời gian (giờ)"
]
}
],
[
"s7",
2,
"Từ điểm M nằm ngoài (O), kẻ hai tiếp tuyến MA, MB (A, B là tiếp điểm). Tứ giác MAOB nội tiếp đường tròn vì",
[
"∠MAO + ∠MBO = 180°",
"∠AMB = ∠AOB",
"MA = MB",
"OA = OB"
],
"∠MAO = ∠MBO = 90° (tiếp tuyến vuông góc bán kính), tổng hai góc đối bằng 180° nên tứ giác nội tiếp."
],
[
"s7",
3,
"Từ điểm M nằm ngoài (O; 6 cm), kẻ hai tiếp tuyến MA, MB với OM = 10 cm. Tính độ dài dây AB (cm).",
[
"9,6",
"10,6",
"8,6",
"11,6"
],
"MA = √(100 − 36) = 8. AB ⊥ OM tại H, AH = MA · OA/OM = 8 · 6 : 10 = 4,8. AB = 2AH = 9,6 cm.",
{
"n": [
9.6
],
"l": [
"AB (cm)"
]
}
],
[
"s7",
2,
"Tứ giác ABCD nội tiếp đường tròn (O), ∠BAC = 35°. Tính ∠BDC (độ).",
[
"35",
"36",
"34",
"37"
],
"Hai góc nội tiếp cùng chắn cung BC thì bằng nhau: ∠BDC = ∠BAC = 35°.",
{
"n": [
35
],
"l": [
"∠BDC (độ)"
]
}
],
[
"s7",
3,
"Từ M nằm ngoài (O), kẻ tiếp tuyến MA và cát tuyến MCD (C nằm giữa M và D), MC = 4 cm, CD = 5 cm. Tính MA (cm).",
[
"6",
"7",
"5",
"8"
],
"Hệ thức tiếp tuyến – cát tuyến: MA² = MC · MD = 4 · 9 = 36, nên MA = 6 cm.",
{
"n": [
6
],
"l": [
"MA (cm)"
]
}
],
[
"s7",
2,
"AB là đường kính của (O), C thuộc đường tròn, AC = 6 cm, BC = 8 cm. Tính bán kính đường tròn (cm).",
[
"5",
"6",
"4",
"7"
],
"∠ACB = 90° (chắn nửa đường tròn), AB = √(36 + 64) = 10 cm, bán kính 5 cm.",
{
"n": [
5
],
"l": [
"R (cm)"
]
}
],
[
"p1",
3,
"Giải hệ x + y = 5, xy = 6 với x > y.",
[
"3 ; 2",
"4 ; 3",
"2 ; 1",
"5 ; 4"
],
"x, y là nghiệm của t² − 5t + 6 = 0, tức t = 2 hoặc t = 3. Vì x > y nên x = 3, y = 2.",
{
"n": [
3,
2
],
"l": [
"x",
"y"
]
}
],
[
"p1",
3,
"Phương trình x⁴ − 5x² + 4 = 0 có bao nhiêu nghiệm?",
[
"4",
"5",
"3",
"6"
],
"Đặt t = x² ≥ 0: t² − 5t + 4 = 0, t = 1 hoặc t = 4. Suy ra x = ±1, x = ±2: có 4 nghiệm.",
{
"n": [
4
],
"l": [
"Số nghiệm"
]
}
],
[
"p1",
3,
"Tìm m để x² − 2(m + 1)x + m² + 3 = 0 có hai nghiệm x₁, x₂ thỏa x₁² + x₂² = 22.",
[
"2",
"3",
"1",
"4"
],
"Δ' = 2m − 2 ≥ 0 nên m ≥ 1. x₁² + x₂² = 4(m + 1)² − 2(m² + 3) = 2m² + 8m − 2 = 22, nên m² + 4m − 12 = 0, m = 2 hoặc m = −6. Chọn m = 2.",
{
"n": [
2
],
"l": [
"m"
]
}
],
[
"p1",
3,
"Cho a + b = 3, ab = 1. Tính a³ + b³.",
[
"18",
"19",
"17",
"20"
],
"a³ + b³ = (a + b)³ − 3ab(a + b) = 27 − 9 = 18.",
{
"n": [
18
],
"l": [
"a³ + b³"
]
}
],
[
"p1",
3,
"Giải phương trình √(x + 3) = x − 3.",
[
"6",
"7",
"5",
"8"
],
"Điều kiện x ≥ 3. Bình phương: x + 3 = x² − 6x + 9, nên x² − 7x + 6 = 0, x = 1 (loại) hoặc x = 6.",
{
"n": [
6
],
"l": [
"x"
]
}
],
[
"p1",
3,
"Cho x > 0 và x + 1/x = 3. Tính x² + 1/x².",
[
"7",
"8",
"6",
"9"
],
"x² + 1/x² = (x + 1/x)² − 2 = 9 − 2 = 7.",
{
"n": [
7
],
"l": [
"Kết quả"
]
}
],
[
"p2",
3,
"Với a, b > 0 và a + b = 4, tìm giá trị lớn nhất của ab.",
[
"4",
"5",
"3",
"6"
],
"Theo bất đẳng thức Cô-si: ab ≤ ((a + b)/2)² = 4, dấu \"=\" khi a = b = 2.",
{
"n": [
4
],
"l": [
"GTLN"
]
}
],
[
"p2",
3,
"Với x > 0, tìm giá trị nhỏ nhất của x + 9/x.",
[
"6",
"7",
"5",
"8"
],
"Cô-si: x + 9/x ≥ 2√9 = 6, dấu \"=\" khi x = 3.",
{
"n": [
6
],
"l": [
"GTNN"
]
}
],
[
"p2",
3,
"Tìm giá trị nhỏ nhất của P = x² + y² biết x + y = 6.",
[
"18",
"19",
"17",
"20"
],
"x² + y² ≥ (x + y)²/2 = 18, dấu \"=\" khi x = y = 3.",
{
"n": [
18
],
"l": [
"GTNN"
]
}
],
[
"p2",
3,
"Với mọi số thực a, b, c, bất đẳng thức nào luôn đúng?",
[
"a² + b² + c² ≥ ab + bc + ca",
"a + b ≥ 2√(ab)",
"a² + b² ≥ 3ab",
"(a + b)² ≤ 2ab"
],
"2(a² + b² + c²) − 2(ab + bc + ca) = (a − b)² + (b − c)² + (c − a)² ≥ 0. Bất đẳng thức Cô-si chỉ dùng được khi a, b ≥ 0."
],
[
"p2",
3,
"Tìm giá trị lớn nhất của A = −x² + 6x − 5.",
[
"4",
"5",
"3",
"6"
],
"A = −(x − 3)² + 4 ≤ 4, dấu \"=\" khi x = 3.",
{
"n": [
4
],
"l": [
"GTLN"
]
}
],
[
"p3",
3,
"Tìm số dư khi chia 2¹⁰⁰ cho 3.",
[
"1",
"2",
"0",
"3"
],
"2 ≡ −1 (mod 3) nên 2¹⁰⁰ ≡ (−1)¹⁰⁰ = 1 (mod 3).",
{
"n": [
1
],
"l": [
"Số dư"
]
}
],
[
"p3",
3,
"Tìm chữ số tận cùng của 7²⁰²⁷.",
[
"3",
"4",
"2",
"5"
],
"Chữ số tận cùng của lũy thừa 7 lặp chu kì 4: 7, 9, 3, 1. Vì 2027 chia 4 dư 3 nên chữ số tận cùng là 3.",
{
"n": [
3
],
"l": [
"Chữ số tận cùng"
]
}
],
[
"p3",
3,
"Có bao nhiêu số nguyên dương n ≤ 100 chia hết cho 3 hoặc cho 5?",
[
"47",
"48",
"46",
"49"
],
"Nguyên lí bù trừ: 33 số chia hết cho 3, 20 số chia hết cho 5, 6 số chia hết cho 15. Có 33 + 20 − 6 = 47 số.",
{
"n": [
47
],
"l": [
"Số lượng"
]
}
],
[
"p3",
3,
"Tìm số nguyên tố p sao cho p + 2 và p + 4 cũng là số nguyên tố.",
[
"3",
"4",
"2",
"5"
],
"Một trong ba số p, p + 2, p + 4 chia hết cho 3, nên số đó phải bằng 3. Vì vậy p = 3, khi đó có bộ 3, 5, 7.",
{
"n": [
3
],
"l": [
"p"
]
}
],
[
"p3",
3,
"Có bao nhiêu cặp số nguyên dương (x; y) thỏa mãn xy = x + y + 3?",
[
"3",
"4",
"2",
"5"
],
"Biến đổi: (x − 1)(y − 1) = 4. Các cặp là (2; 5), (3; 3), (5; 2), tổng cộng 3 cặp.",
{
"n": [
3
],
"l": [
"Số cặp"
]
}
],
[
"p3",
3,
"Với mọi số tự nhiên n, biểu thức n² + 3n + 2 luôn chia hết cho",
[
"2",
"3",
"4",
"5"
],
"n² + 3n + 2 = (n + 1)(n + 2) là tích hai số tự nhiên liên tiếp nên chia hết cho 2. Với n = 0 biểu thức bằng 2, không chia hết cho 3, 4, 5."
],
[
"p4",
3,
"Một nhóm có 13 học sinh. Theo nguyên lí Dirichlet, chắc chắn có ít nhất bao nhiêu bạn sinh cùng một tháng?",
[
"2",
"3",
"1",
"4"
],
"13 bạn, 12 tháng: có ít nhất ⌈13/12⌉ = 2 bạn sinh cùng tháng.",
{
"n": [
2
],
"l": [
"Số bạn"
]
}
],
[
"p4",
3,
"Túi có 5 bi đỏ, 7 bi xanh, 9 bi vàng. Phải lấy ra ít nhất bao nhiêu bi (không nhìn) để chắc chắn có 3 bi cùng màu?",
[
"7",
"8",
"6",
"9"
],
"Trường hợp xấu nhất lấy 2 bi mỗi màu (6 bi) mà chưa có 3 bi cùng màu. Lấy thêm 1 bi thì chắc chắn có. Cần 7 bi.",
{
"n": [
7
],
"l": [
"Số bi"
]
}
],
[
"p4",
3,
"Có bao nhiêu cách xếp 4 bạn ngồi thành một hàng ngang?",
[
"24",
"25",
"23",
"26"
],
"Có 4 · 3 · 2 · 1 = 24 cách.",
{
"n": [
24
],
"l": [
"Số cách"
]
}
],
[
"p4",
3,
"Một giải đấu vòng tròn có 8 đội, mỗi cặp đội đấu với nhau đúng 1 trận. Tính tổng số trận.",
[
"28",
"29",
"27",
"30"
],
"Số trận = 8 · 7 : 2 = 28.",
{
"n": [
28
],
"l": [
"Số trận"
]
}
],
[
"p4",
3,
"Có bao nhiêu số tự nhiên có 3 chữ số khác nhau lập từ các chữ số 1, 2, 3, 4, 5?",
[
"60",
"61",
"59",
"62"
],
"5 cách chọn chữ số hàng trăm, 4 cách hàng chục, 3 cách hàng đơn vị: 5 · 4 · 3 = 60.",
{
"n": [
60
],
"l": [
"Số lượng"
]
}
],
[
"p5",
3,
"Tam giác ABC đều cạnh 6 cm nội tiếp đường tròn (O). Bán kính đường tròn là",
[
"2√3 cm",
"3√3 cm",
"√3 cm",
"3 cm"
],
"Tâm O là trọng tâm. Đường cao h = 6√3/2 = 3√3, R = 2/3 · h = 2√3 cm."
],
[
"p5",
3,
"Tam giác ABC vuông tại A có AB = 6, AC = 8. Tính bán kính đường tròn nội tiếp.",
[
"2",
"3",
"1",
"4"
],
"BC = 10. Với tam giác vuông, r = (AB + AC − BC)/2 = 2.",
{
"n": [
2
],
"l": [
"r"
]
}
],
[
"p5",
3,
"Lục giác đều nội tiếp đường tròn bán kính 4 cm. Tính độ dài cạnh lục giác (cm).",
[
"4",
"5",
"3",
"6"
],
"Lục giác đều chia thành 6 tam giác đều có cạnh bằng bán kính, nên cạnh bằng 4 cm.",
{
"n": [
4
],
"l": [
"Cạnh (cm)"
]
}
],
[
"p5",
3,
"Tam giác ABC có đường phân giác AD (D thuộc BC), AB = 6, AC = 9, BC = 10. Tính BD.",
[
"4",
"5",
"3",
"6"
],
"Tính chất phân giác: BD/DC = AB/AC = 6/9 = 2/3, nên BD = 10 · 2/5 = 4.",
{
"n": [
4
],
"l": [
"BD"
]
}
],
[
"p5",
3,
"H là trực tâm của tam giác nhọn ABC, ∠BAC = 60°. Tính ∠BHC (độ).",
[
"120",
"121",
"119",
"122"
],
"∠BHC = 180° − ∠BAC = 120° (vì tứ giác tạo bởi hai chân đường cao, A và H nội tiếp).",
{
"n": [
120
],
"l": [
"∠BHC (độ)"
]
}
],
[
"x1",
2,
"Giải phương trình x² − 5x + 6 = 0 bằng cách phân tích vế trái thành nhân tử (lớp 8) rồi giải phương trình tích (lớp 9). Nhập nghiệm lớn hơn trước.",
[
"3 ; 2",
"4 ; 3",
"2 ; 1",
"5 ; 4"
],
"x² − 5x + 6 = (x − 2)(x − 3) = 0, nên x = 2 hoặc x = 3.",
{
"n": [
3,
2
],
"l": [
"Nghiệm lớn hơn",
"Nghiệm nhỏ hơn"
]
}
],
[
"x1",
2,
"Rút gọn A = (x² − 9)/(x − 3) với x ≠ 3 (lớp 8), rồi tính A tại x = √16 (lớp 9).",
[
"7",
"8",
"6",
"9"
],
"A = (x − 3)(x + 3)/(x − 3) = x + 3. Với x = √16 = 4 thì A = 7.",
{
"n": [
7
],
"l": [
"A"
]
}
],
[
"x1",
3,
"Tính giá trị của đa thức P(x) = x² − 2x − 1 (lớp 7) tại x = 1 + √2 (lớp 9).",
[
"0",
"1",
"-1",
"2"
],
"P(x) = (x − 1)² − 2 (hằng đẳng thức lớp 8). Với x = 1 + √2: (√2)² − 2 = 0.",
{
"n": [
0
],
"l": [
"P"
]
}
],
[
"x1",
2,
"Phương trình x² − 6x + m = 0 có một nghiệm x = 2. Tìm m và nghiệm còn lại.",
[
"8 ; 4",
"9 ; 5",
"7 ; 3",
"10 ; 6"
],
"Thay x = 2: 4 − 12 + m = 0 nên m = 8. Theo Viète, tổng hai nghiệm bằng 6 nên nghiệm còn lại là 4.",
{
"n": [
8,
4
],
"l": [
"m",
"Nghiệm còn lại"
]
}
],
[
"x1",
3,
"Gọi x₁, x₂ là hai nghiệm của x² − 4x + 1 = 0. Dùng hằng đẳng thức (lớp 8) và Viète (lớp 9), tính x₁³ + x₂³.",
[
"52",
"53",
"51",
"54"
],
"S = 4, P = 1. x₁³ + x₂³ = (x₁ + x₂)³ − 3x₁x₂(x₁ + x₂) = 64 − 12 = 52.",
{
"n": [
52
],
"l": [
"x₁³ + x₂³"
]
}
],
[
"x1",
2,
"Đa thức x² − 4 (lớp 7) có nghiệm ±2; ở lớp 8 ta viết x² − 4 = (x − 2)(x + 2). Ở lớp 9, phương trình x² = 4 được giải đúng là",
[
"x = 2 hoặc x = −2 (lấy căn bậc hai hai phía)",
"Chỉ có x = 2",
"x = 4 : 2 = 2",
"Vô nghiệm"
],
"x² = 4 ⇔ x = ±√4 = ±2. Không được bỏ nghiệm âm."
],
[
"x2",
2,
"Tam giác ABC có DE ∥ BC (D thuộc AB, E thuộc AC), AD/AB = 2/5 và BC = 15 cm. Tính DE (cm).",
[
"6",
"7",
"5",
"8"
],
"Hệ quả Thales (lớp 8): DE/BC = AD/AB = 2/5, nên DE = 15 · 2/5 = 6 cm. Đây chính là tỉ lệ thức của lớp 7.",
{
"n": [
6
],
"l": [
"DE (cm)"
]
}
],
[
"x2",
2,
"Hai tam giác đồng dạng có tỉ số chu vi là 3/4. Cạnh nhỏ nhất của tam giác lớn là 8 cm. Tính cạnh nhỏ nhất của tam giác nhỏ (cm).",
[
"6",
"7",
"5",
"8"
],
"Tỉ số đồng dạng bằng tỉ số chu vi: x/8 = 3/4, nên x = 6 cm.",
{
"n": [
6
],
"l": [
"Cạnh (cm)"
]
}
],
[
"x2",
2,
"Tam giác ABC vuông tại A có AB = 8 cm, AC = 6 cm. Tính tan B (lớp 9).",
[
"0,75",
"1,75",
"-0,25",
"2,75"
],
"tan B = cạnh đối/cạnh kề = AC/AB = 6/8 = 0,75. Tỉ số lượng giác cũng là một tỉ số.",
{
"n": [
0.75
],
"l": [
"tan B"
]
}
],
[
"x2",
3,
"Ba cạnh của một tam giác tỉ lệ với 3; 4; 5 và chu vi là 36 cm (lớp 7). Tam giác này vuông (Pythagore, lớp 8). Tính diện tích tam giác (cm²).",
[
"54",
"55",
"53",
"56"
],
"Dãy tỉ số: a/3 = b/4 = c/5 = 36/12 = 3, nên ba cạnh 9; 12; 15. Vì 9² + 12² = 15² nên tam giác vuông, diện tích = 9 · 12 : 2 = 54 cm².",
{
"n": [
54
],
"l": [
"Diện tích (cm²)"
]
}
],
[
"x2",
3,
"Một cây có bóng dài 12 m trên mặt đất; tia nắng tạo với mặt đất góc α có tan α = 0,75. Tính chiều cao cây (m).",
[
"9",
"10",
"8",
"11"
],
"tan α = chiều cao/bóng, nên chiều cao = 12 · 0,75 = 9 m.",
{
"n": [
9
],
"l": [
"Chiều cao (m)"
]
}
],
[
"x2",
2,
"Nếu △ABC đồng dạng △A′B′C′ theo tỉ số k (các cạnh tương ứng tỉ lệ như một dãy tỉ số bằng nhau) thì tỉ số diện tích hai tam giác là",
[
"k²",
"k",
"2k",
"√k"
],
"Diện tích tỉ lệ với tích hai kích thước (đáy × chiều cao), mỗi kích thước nhân k, nên tỉ số diện tích là k²."
],
[
"x3",
1,
"y tỉ lệ thuận với x theo hệ số k = 3 (lớp 7); đồ thị y = 3x là đường thẳng qua gốc tọa độ (lớp 8). Tính y khi x = −4.",
[
"-12",
"-11",
"-13",
"-10"
],
"y = 3 · (−4) = −12.",
{
"n": [
-12
],
"l": [
"y"
]
}
],
[
"x3",
2,
"Đường thẳng y = ax + 2 đi qua điểm A(1; 5). Tìm a.",
[
"3",
"4",
"2",
"5"
],
"Thay x = 1, y = 5: 5 = a + 2, nên a = 3.",
{
"n": [
3
],
"l": [
"a"
]
}
],
[
"x3",
2,
"Tìm hoành độ giao điểm của (P): y = x² và (d): y = 2x + 3. Nhập hoành độ lớn hơn trước.",
[
"3 ; -1",
"4 ; 0",
"2 ; -2",
"5 ; 1"
],
"Phương trình hoành độ giao điểm: x² = 2x + 3 ⇔ x² − 2x − 3 = 0 ⇔ x = 3 hoặc x = −1.",
{
"n": [
3,
-1
],
"l": [
"Hoành độ lớn",
"Hoành độ nhỏ"
]
}
],
[
"x3",
3,
"Tìm m để (P): y = x²/2 và (d): y = x + m tiếp xúc nhau (phương trình hoành độ có nghiệm kép).",
[
"-0,5",
"0,5",
"-1,5",
"1,5"
],
"x²/2 = x + m ⇔ x² − 2x − 2m = 0. Nghiệm kép khi Δ' = 1 + 2m = 0, tức m = −0,5.",
{
"n": [
-0.5
],
"l": [
"m"
]
}
],
[
"x3",
2,
"Cặp đại lượng nào tỉ lệ nghịch với nhau?",
[
"Vận tốc và thời gian đi hết một quãng đường cố định",
"Số ki-lô-gam táo và số tiền phải trả",
"Cạnh hình vuông và chu vi hình vuông",
"Thời gian và quãng đường khi vận tốc không đổi"
],
"v · t = s không đổi nên v và t tỉ lệ nghịch (y = a/x). Các cặp còn lại tỉ lệ thuận (y = kx)."
],
[
"x3",
2,
"Tiền taxi được tính theo hàm số y = 10x + 12 (nghìn đồng, x là số km). Đi bao nhiêu km thì hết 152 nghìn đồng?",
[
"14",
"15",
"13",
"16"
],
"10x + 12 = 152 nên 10x = 140, x = 14 km.",
{
"n": [
14
],
"l": [
"Số km"
]
}
],
[
"x4",
2,
"Chia 180 kg gạo cho hai thôn theo tỉ lệ 4 : 5. Thôn thứ hai nhận bao nhiêu kg?",
[
"100",
"101",
"99",
"102"
],
"x/4 = y/5 = 180/9 = 20, nên thôn thứ hai nhận 5 · 20 = 100 kg.",
{
"n": [
100
],
"l": [
"Số kg"
]
}
],
[
"x4",
2,
"Tổng hai số là 40, hiệu là 8. Tìm hai số (nhập số lớn trước).",
[
"24 ; 16",
"25 ; 17",
"23 ; 15",
"26 ; 18"
],
"Hệ x + y = 40, x − y = 8. Cộng lại: 2x = 48, x = 24, y = 16.",
{
"n": [
24,
16
],
"l": [
"Số lớn",
"Số bé"
]
}
],
[
"x4",
2,
"Vé xem phim trẻ em giá 50 nghìn, người lớn giá 80 nghìn. Một nhóm mua 6 vé hết 390 nghìn đồng. Hỏi nhóm mua bao nhiêu vé người lớn?",
[
"3",
"4",
"2",
"5"
],
"Gọi số vé người lớn là x: 80x + 50(6 − x) = 390, nên 30x = 90, x = 3.",
{
"n": [
3
],
"l": [
"Vé người lớn"
]
}
],
[
"x4",
3,
"Một mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng 3 m và diện tích 70 m². Tính chiều rộng (m).",
[
"7",
"8",
"6",
"9"
],
"x(x + 3) = 70 ⇔ x² + 3x − 70 = 0 ⇔ x = 7 (loại x = −10).",
{
"n": [
7
],
"l": [
"Chiều rộng (m)"
]
}
],
[
"x4",
2,
"Giá một chiếc điện thoại sau khi giảm 15% là 6120 nghìn đồng. Tính giá ban đầu (nghìn đồng).",
[
"7200",
"7201",
"7199",
"7202"
],
"Giá sau giảm bằng 85% giá ban đầu: x = 6120 : 0,85 = 7200 nghìn đồng.",
{
"n": [
7200
],
"l": [
"Giá ban đầu (nghìn đồng)"
]
}
],
[
"x4",
3,
"Một ô tô đi quãng đường 120 km. Nếu tăng vận tốc thêm 10 km/h thì đến sớm hơn 1 giờ. Tính vận tốc ban đầu (km/h).",
[
"30",
"31",
"29",
"32"
],
"120/x − 120/(x + 10) = 1 ⇔ x² + 10x − 1200 = 0 ⇔ x = 30 (loại x = −40).",
{
"n": [
30
],
"l": [
"Vận tốc (km/h)"
]
}
],
[
"x5",
2,
"Từ M ở ngoài đường tròn (O; 5 cm), kẻ tiếp tuyến MA (A là tiếp điểm), OM = 13 cm. Tính MA (cm).",
[
"12",
"13",
"11",
"14"
],
"OA ⊥ MA (lớp 9) nên theo Pythagore (lớp 8): MA² = 169 − 25 = 144, MA = 12 cm.",
{
"n": [
12
],
"l": [
"MA (cm)"
]
}
],
[
"x5",
2,
"Tam giác ABC cân tại A có ∠B = 65°. Tính ∠A (độ).",
[
"50",
"51",
"49",
"52"
],
"Tam giác cân có ∠C = ∠B = 65°, nên ∠A = 180° − 130° = 50°.",
{
"n": [
50
],
"l": [
"∠A (độ)"
]
}
],
[
"x5",
2,
"Tam giác ABC nội tiếp đường tròn (O) có ∠BAC = 50°. Tính số đo cung BC không chứa A (độ).",
[
"100",
"101",
"99",
"102"
],
"Góc nội tiếp bằng nửa số đo cung bị chắn, nên cung BC = 2 · 50° = 100°.",
{
"n": [
100
],
"l": [
"Số đo cung (độ)"
]
}
],
[
"x5",
2,
"Để chứng minh một tứ giác nội tiếp đường tròn, cách nào sau đây đúng?",
[
"Chứng minh tổng hai góc đối bằng 180°",
"Chứng minh hai cạnh đối bằng nhau",
"Chứng minh hai đường chéo bằng nhau",
"Chứng minh tứ giác có một góc vuông"
],
"Tứ giác có tổng hai góc đối bằng 180° thì nội tiếp. Các điều kiện còn lại không đủ."
],
[
"x5",
3,
"Tam giác ABC vuông tại A có AB = 9 cm, AC = 12 cm. Tính bán kính đường tròn ngoại tiếp tam giác (cm).",
[
"7,5",
"8,5",
"6,5",
"9,5"
],
"BC = √(81 + 144) = 15. Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm cạnh huyền, nên R = 7,5 cm.",
{
"n": [
7.5
],
"l": [
"R (cm)"
]
}
],
[
"x5",
2,
"Giao điểm ba đường trung trực của tam giác (lớp 7) chính là",
[
"tâm đường tròn ngoại tiếp tam giác (lớp 9)",
"tâm đường tròn nội tiếp tam giác",
"trọng tâm của tam giác",
"trực tâm của tam giác"
],
"Điểm đó cách đều ba đỉnh nên là tâm đường tròn đi qua ba đỉnh, tức đường tròn ngoại tiếp."
],
[
"x6",
2,
"Hình lập phương cạnh 6 cm và hình trụ bán kính đáy 3 cm, cao 6 cm. Thể tích hình lập phương lớn hơn thể tích hình trụ bao nhiêu cm³ (π ≈ 3,14, làm tròn đến hàng phần mười)?",
[
"46,4",
"47,4",
"45,4",
"48,4"
],
"V lập phương = 216; V trụ = 3,14 · 9 · 6 = 169,56. Hiệu ≈ 46,44 ≈ 46,4 cm³.",
{
"n": [
46.4
],
"l": [
"Hiệu (cm³)"
]
}
],
[
"x6",
2,
"Một hộp sữa hình hộp chữ nhật có đáy 6 cm × 4 cm, chứa được 240 ml sữa. Tính chiều cao hộp (cm).",
[
"10",
"11",
"9",
"12"
],
"240 ml = 240 cm³. h = 240 : (6 · 4) = 10 cm.",
{
"n": [
10
],
"l": [
"Chiều cao (cm)"
]
}
],
[
"x6",
2,
"Hình chóp tứ giác đều có cạnh đáy 6 cm, chiều cao 5 cm. Tính thể tích (cm³).",
[
"60",
"61",
"59",
"62"
],
"V = 1/3 · S đáy · h = 1/3 · 36 · 5 = 60 cm³.",
{
"n": [
60
],
"l": [
"V (cm³)"
]
}
],
[
"x6",
3,
"Hình nón và hình trụ có cùng bán kính đáy và cùng chiều cao. Thể tích hình trụ là 90 cm³. Tính thể tích hình nón (cm³).",
[
"30",
"31",
"29",
"32"
],
"V nón = 1/3 V trụ = 30 cm³ (giống quan hệ hình chóp và lăng trụ ở lớp 8).",
{
"n": [
30
],
"l": [
"V nón (cm³)"
]
}
],
[
"x6",
2,
"Công thức nào đúng cho cả hình hộp chữ nhật, hình lăng trụ đứng và hình trụ?",
[
"V = S đáy × h",
"V = 1/3 S đáy × h",
"V = 4/3 πR³",
"V = S xung quanh × h"
],
"Các hình \"thẳng đứng\" có đáy không đổi theo chiều cao đều có V = S đáy × h. Chóp và nón thì nhân thêm 1/3."
],
[
"x7",
1,
"Gieo một con xúc xắc. Xác suất của biến cố \"ra mặt 7 chấm\" là",
[
"0",
"1/6",
"1/7",
"1"
],
"Đây là biến cố không thể nên xác suất bằng 0."
],
[
"x7",
2,
"Gieo một đồng xu 200 lần, có 112 lần ra mặt ngửa. Tính xác suất thực nghiệm của mặt ngửa.",
[
"0,56",
"1,56",
"-0,44",
"2,56"
],
"112/200 = 0,56.",
{
"n": [
0.56
],
"l": [
"Xác suất"
]
}
],
[
"x7",
2,
"Gieo hai đồng xu. Không gian mẫu gồm bao nhiêu kết quả?",
[
"4",
"3",
"2",
"6"
],
"Các kết quả: NN, NS, SN, SS, tổng cộng 4 kết quả (NS và SN khác nhau)."
],
[
"x7",
2,
"Rút ngẫu nhiên 1 thẻ từ 10 thẻ ghi số 1 đến 10. Xác suất rút được số chia hết cho 3 là",
[
"3/10",
"1/3",
"3/7",
"1/10"
],
"Có 3 số chia hết cho 3 (3, 6, 9) trong 10 số."
],
[
"x7",
2,
"Lớp có 40 học sinh, tần số tương đối của nhóm thích môn Toán là 35%. Có bao nhiêu học sinh thích môn Toán?",
[
"14",
"15",
"13",
"16"
],
"40 · 35% = 14 học sinh.",
{
"n": [
14
],
"l": [
"Số học sinh"
]
}
],
[
"x7",
3,
"Gieo hai con xúc xắc cân đối. Xác suất tổng số chấm bằng 10 là",
[
"1/12",
"1/6",
"1/10",
"5/36"
],
"Có 36 kết quả. Tổng bằng 10: (4;6), (5;5), (6;4), tức 3 kết quả. Xác suất 3/36 = 1/12."
],
[
"t7a",
1,
"Từ đẳng thức (−1,8) · 18 = 9 · (−3,6), lập được tỉ lệ thức nào sau đây?",
[
"18/9 = (−3,6)/(−1,8)",
"18/(−1,8) = (−3,6)/9",
"(−1,8)/9 = 18/(−3,6)",
"(−3,6)/(−1,8) = 9/18"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức (−4) · (−12) = 6 · 8, lập được tỉ lệ thức nào sau đây?",
[
"(−12)/6 = 8/(−4)",
"(−4)/8 = (−12)/6",
"(−4)/(−12) = 6/8",
"(−12)/(−4) = 8/6"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức 4 · 15 = 5 · 12, lập được tỉ lệ thức nào sau đây?",
[
"15/12 = 5/4",
"4/5 = 15/12",
"12/4 = 5/15",
"4/12 = 15/5"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức (−4) · (−18) = 9 · 8, lập được tỉ lệ thức nào sau đây?",
[
"(−18)/9 = 8/(−4)",
"(−4)/(−18) = 9/8",
"(−18)/(−4) = 8/9",
"(−4)/8 = (−18)/9"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức 1,8 · 9 = 6 · 2,7, lập được tỉ lệ thức nào sau đây?",
[
"1,8/6 = 2,7/9",
"6/1,8 = 2,7/9",
"1,8/9 = 6/2,7",
"2,7/1,8 = 6/9"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức (−7) · 16 = 8 · (−14), lập được tỉ lệ thức nào sau đây?",
[
"(−7)/8 = (−14)/16",
"8/(−7) = (−14)/16",
"(−7)/(−14) = 16/8",
"16/(−7) = (−14)/8"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức 2,7 · 4,5 = 3 · 4,05, lập được tỉ lệ thức nào sau đây?",
[
"4,5/3 = 4,05/2,7",
"4,5/2,7 = 4,05/3",
"3/2,7 = 4,05/4,5",
"4,05/2,7 = 3/4,5"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức 0,6 · 9 = 6 · 0,9, lập được tỉ lệ thức nào sau đây?",
[
"0,6/0,9 = 6/9",
"0,6/6 = 9/0,9",
"6/0,6 = 0,9/9",
"0,9/0,6 = 6/9"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức 2,4 · 12 = 4 · 7,2, lập được tỉ lệ thức nào sau đây?",
[
"12/7,2 = 4/2,4",
"4/2,4 = 7,2/12",
"7,2/2,4 = 4/12",
"2,4/7,2 = 12/4"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức 1,2 · 20 = 4 · 6, lập được tỉ lệ thức nào sau đây?",
[
"20/4 = 6/1,2",
"1,2/4 = 20/6",
"6/1,2 = 4/20",
"1,2/6 = 20/4"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức 2 · 7,5 = 5 · 3, lập được tỉ lệ thức nào sau đây?",
[
"7,5/3 = 5/2",
"2/7,5 = 5/3",
"2/3 = 7,5/5",
"5/2 = 3/7,5"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức (−1,5) · 18 = 6 · (−4,5), lập được tỉ lệ thức nào sau đây?",
[
"(−1,5)/(−4,5) = 6/18",
"(−1,5)/6 = 18/(−4,5)",
"18/(−1,5) = (−4,5)/6",
"(−1,5)/(−4,5) = 18/6"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Từ đẳng thức 0,9 · 30 = 6 · 4,5, lập được tỉ lệ thức nào sau đây?",
[
"30/6 = 4,5/0,9",
"4,5/0,9 = 6/30",
"30/0,9 = 4,5/6",
"0,9/4,5 = 30/6"
],
"Nếu ad = bc (a, b, c, d ≠ 0) thì a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Kiểm tra lại: tích chéo của tỉ lệ thức đúng phải bằng nhau. Các phương án còn lại có tích chéo khác nhau."
],
[
"t7a",
1,
"Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
[
"2,1 : 0,9 và 28 : 12",
"0,9 : 2,1 và 28 : 12",
"2,1 : 0,9 và 29 : 12",
"10,5 : 4,5 và 27 : 12"
],
"Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây 2,1 : 0,9 = 28 : 12 = 7/3. Các cặp còn lại rút gọn ra hai giá trị khác nhau."
],
[
"t7a",
1,
"Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
[
"0,6 : 4,8 và −2 : −16",
"4,8 : 0,6 và −2 : −16",
"1,2 : 9,6 và −1 : −16",
"2,5 : 20 và −3 : −16"
],
"Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây 0,6 : 4,8 = −2 : −16 = 0,125. Các cặp còn lại rút gọn ra hai giá trị khác nhau."
],
[
"t7a",
1,
"Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
[
"1,5 : 2,4 và 3 : 4,8",
"2,4 : 1,5 và 3 : 4,8",
"1,5 : 2,4 và 4 : 4,8",
"−10 : −16 và 2 : 4,8"
],
"Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây 1,5 : 2,4 = 3 : 4,8 = 0,625. Các cặp còn lại rút gọn ra hai giá trị khác nhau."
],
[
"t7a",
1,
"Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
[
"8 : 20 và −4 : −10",
"20 : 8 và −4 : −10",
"−4 : −10 và −3 : −10",
"5 : 12,5 và −5 : −10"
],
"Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây 8 : 20 = −4 : −10 = 0,4. Các cặp còn lại rút gọn ra hai giá trị khác nhau."
],
[
"t7a",
1,
"Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
[
"4,5 : 10,5 và 12 : 28",
"10,5 : 4,5 và 12 : 28",
"12 : 28 và 13 : 28",
"1,8 : 4,2 và 11 : 28"
],
"Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây 4,5 : 10,5 = 12 : 28 = 3/7. Các cặp còn lại rút gọn ra hai giá trị khác nhau."
],
[
"t7a",
1,
"Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
[
"0,3 : 1,2 và −2 : −8",
"1,2 : 0,3 và −2 : −8",
"4 : 16 và −1 : −8",
"0,6 : 2,4 và −3 : −8"
],
"Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây 0,3 : 1,2 = −2 : −8 = 0,25. Các cặp còn lại rút gọn ra hai giá trị khác nhau."
],
[
"t7a",
1,
"Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
[
"6 : 3,6 và 20 : 12",
"3,6 : 6 và 20 : 12",
"6 : 3,6 và 21 : 12",
"3 : 1,8 và 19 : 12"
],
"Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây 6 : 3,6 = 20 : 12 = 5/3. Các cặp còn lại rút gọn ra hai giá trị khác nhau."
],
[
"t7a",
1,
"Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
[
"1,8 : 1,5 và 7,2 : 6",
"1,5 : 1,8 và 7,2 : 6",
"24 : 20 và 8,2 : 6",
"−12 : −10 và 6,2 : 6"
],
"Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây 1,8 : 1,5 = 7,2 : 6 = 1,2. Các cặp còn lại rút gọn ra hai giá trị khác nhau."
],
[
"t7a",
1,
"Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
[
"36 : 16 và 2,7 : 1,2",
"16 : 36 và 2,7 : 1,2",
"36 : 16 và 3,7 : 1,2",
"10,8 : 4,8 và 1,7 : 1,2"
],
"Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây 36 : 16 = 2,7 : 1,2 = 2,25. Các cặp còn lại rút gọn ra hai giá trị khác nhau."
],
[
"t7a",
1,
"Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
[
"4,8 : 3 và 2,4 : 1,5",
"3 : 4,8 và 2,4 : 1,5",
"9,6 : 6 và 3,4 : 1,5",
"4,8 : 3 và 1,4 : 1,5"
],
"Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây 4,8 : 3 = 2,4 : 1,5 = 1,6. Các cặp còn lại rút gọn ra hai giá trị khác nhau."
],
[
"t7a",
1,
"Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
[
"1,8 : 4,8 và −6 : −16",
"4,8 : 1,8 và −6 : −16",
"−6 : −16 và −5 : −16",
"7,5 : 20 và −7 : −16"
],
"Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau. Ở đây 1,8 : 4,8 = −6 : −16 = 0,375. Các cặp còn lại rút gọn ra hai giá trị khác nhau."
],
[
"t7f",
1,
"Tìm x biết x/2 = (−36)/12.",
[
"−6",
"−5",
"−7",
"−4"
],
"Từ tỉ lệ thức suy ra x = 2 · (−36) : 12 = −6 (tích chéo: x · 12 = 2 · (−36)).",
{
"n": [
-6
],
"l": [
"x"
]
}
],
[
"t7f",
1,
"Tìm x biết x/(−3) = 28/12.",
[
"−7",
"−6",
"−8",
"−5"
],
"Từ tỉ lệ thức suy ra x = (−3) · 28 : 12 = −7 (tích chéo: x · 12 = (−3) · 28).",
{
"n": [
-7
],
"l": [
"x"
]
}
],
[
"t7f",
1,
"Tìm x biết x/2,5 = (−21,6)/9.",
[
"−6",
"−5",
"−7",
"−4"
],
"Từ tỉ lệ thức suy ra x = 2,5 · (−21,6) : 9 = −6 (tích chéo: x · 9 = 2,5 · (−21,6)).",
{
"n": [
-6
],
"l": [
"x"
]
}
],
[
"t7f",
1,
"Tìm x biết x/6 = (−2)/3.",
[
"−4",
"−3",
"−5",
"−2"
],
"Từ tỉ lệ thức suy ra x = 6 · (−2) : 3 = −4 (tích chéo: x · 3 = 6 · (−2)).",
{
"n": [
-4
],
"l": [
"x"
]
}
],
[
"t7f",
1,
"Tìm x biết x/2 = (−24)/6.",
[
"−8",
"−7",
"−9",
"−6"
],
"Từ tỉ lệ thức suy ra x = 2 · (−24) : 6 = −8 (tích chéo: x · 6 = 2 · (−24)).",
{
"n": [
-8
],
"l": [
"x"
]
}
],
[
"t7f",
1,
"Tìm x biết x/2,5 = (−8)/5.",
[
"−4",
"−3",
"−5",
"−2"
],
"Từ tỉ lệ thức suy ra x = 2,5 · (−8) : 5 = −4 (tích chéo: x · 5 = 2,5 · (−8)).",
{
"n": [
-4
],
"l": [
"x"
]
}
],
[
"t7f",
1,
"Tìm x biết x/(−3) = (−12)/12.",
[
"3",
"4",
"2",
"5"
],
"Từ tỉ lệ thức suy ra x = (−3) · (−12) : 12 = 3 (tích chéo: x · 12 = (−3) · (−12)).",
{
"n": [
3
],
"l": [
"x"
]
}
],
[
"t7f",
2,
"Tìm x biết −2/(3x − 4) = 2/7.",
[
"−1",
"0",
"−2",
"1"
],
"Tích chéo: 2 · (3x − 4) = −2 · 7, nên 3x − 4 = −14 : 2 = −7. Suy ra x = −1.",
{
"n": [
-1
],
"l": [
"x"
]
}
],
[
"t7f",
2,
"Tìm x biết 20/(3x + 6) = 2/3.",
[
"8",
"9",
"7",
"10"
],
"Tích chéo: 2 · (3x + 6) = 20 · 3, nên 3x + 6 = 60 : 2 = 30. Suy ra x = 8.",
{
"n": [
8
],
"l": [
"x"
]
}
],
[
"t7f",
2,
"Tìm x biết 15/(x − 1) = 5/2.",
[
"7",
"8",
"6",
"9"
],
"Tích chéo: 5 · (x − 1) = 15 · 2, nên x − 1 = 30 : 5 = 6. Suy ra x = 7.",
{
"n": [
7
],
"l": [
"x"
]
}
],
[
"t7f",
2,
"Tìm x biết −6/(x − 5) = 3/4.",
[
"−3",
"−2",
"−4",
"−1"
],
"Tích chéo: 3 · (x − 5) = −6 · 4, nên x − 5 = −24 : 3 = −8. Suy ra x = −3.",
{
"n": [
-3
],
"l": [
"x"
]
}
],
[
"t7f",
2,
"Tìm x biết 105/(5x − 3) = 5/2.",
[
"9",
"10",
"8",
"11"
],
"Tích chéo: 5 · (5x − 3) = 105 · 2, nên 5x − 3 = 210 : 5 = 42. Suy ra x = 9.",
{
"n": [
9
],
"l": [
"x"
]
}
],
[
"t7f",
2,
"Tìm x biết 40/(5x + 1) = 5/2.",
[
"3",
"4",
"2",
"5"
],
"Tích chéo: 5 · (5x + 1) = 40 · 2, nên 5x + 1 = 80 : 5 = 16. Suy ra x = 3.",
{
"n": [
3
],
"l": [
"x"
]
}
],
[
"t7f",
2,
"Tìm x biết 24/(4x + 6) = 4/5.",
[
"6",
"7",
"5",
"8"
],
"Tích chéo: 4 · (4x + 6) = 24 · 5, nên 4x + 6 = 120 : 4 = 30. Suy ra x = 6.",
{
"n": [
6
],
"l": [
"x"
]
}
],
[
"t7f",
3,
"Tìm x biết (x − 3)/2 = 2/(x − 3). Nhập nghiệm lớn hơn trước.",
[
"5 ; 1",
"6 ; 2",
"4 ; 0",
"7 ; 3"
],
"Tích chéo: (x − 3)² = 2 · 2 = 4 = 2². Nên x − 3 = 2 hoặc x − 3 = −2, tức x = 5 hoặc x = 1.",
{
"n": [
5,
1
],
"l": [
"Nghiệm lớn hơn",
"Nghiệm nhỏ hơn"
]
}
],
[
"t7f",
3,
"Tìm x biết (x + 3)/8 = 2/(x + 3). Nhập nghiệm lớn hơn trước.",
[
"1 ; −7",
"2 ; −6",
"0 ; −8",
"3 ; −5"
],
"Tích chéo: (x + 3)² = 8 · 2 = 16 = 4². Nên x + 3 = 4 hoặc x + 3 = −4, tức x = 1 hoặc x = −7.",
{
"n": [
1,
-7
],
"l": [
"Nghiệm lớn hơn",
"Nghiệm nhỏ hơn"
]
}
],
[
"t7f",
3,
"Tìm x biết (x − 2)/4 = 16/(x − 2). Nhập nghiệm lớn hơn trước.",
[
"10 ; −6",
"11 ; −5",
"9 ; −7",
"12 ; −4"
],
"Tích chéo: (x − 2)² = 4 · 16 = 64 = 8². Nên x − 2 = 8 hoặc x − 2 = −8, tức x = 10 hoặc x = −6.",
{
"n": [
10,
-6
],
"l": [
"Nghiệm lớn hơn",
"Nghiệm nhỏ hơn"
]
}
],
[
"t7f",
3,
"Tìm x biết (x + 5)/2 = 2/(x + 5). Nhập nghiệm lớn hơn trước.",
[
"−3 ; −7",
"−2 ; −6",
"−4 ; −8",
"−1 ; −5"
],
"Tích chéo: (x + 5)² = 2 · 2 = 4 = 2². Nên x + 5 = 2 hoặc x + 5 = −2, tức x = −3 hoặc x = −7.",
{
"n": [
-3,
-7
],
"l": [
"Nghiệm lớn hơn",
"Nghiệm nhỏ hơn"
]
}
],
[
"t7f",
3,
"Tìm x biết (x + 2)/9 = 9/(x + 2). Nhập nghiệm lớn hơn trước.",
[
"7 ; −11",
"8 ; −10",
"6 ; −12",
"9 ; −9"
],
"Tích chéo: (x + 2)² = 9 · 9 = 81 = 9². Nên x + 2 = 9 hoặc x + 2 = −9, tức x = 7 hoặc x = −11.",
{
"n": [
7,
-11
],
"l": [
"Nghiệm lớn hơn",
"Nghiệm nhỏ hơn"
]
}
],
[
"t7f",
3,
"Tìm x biết (x + 3)/2 = 32/(x + 3). Nhập nghiệm lớn hơn trước.",
[
"5 ; −11",
"6 ; −10",
"4 ; −12",
"7 ; −9"
],
"Tích chéo: (x + 3)² = 2 · 32 = 64 = 8². Nên x + 3 = 8 hoặc x + 3 = −8, tức x = 5 hoặc x = −11.",
{
"n": [
5,
-11
],
"l": [
"Nghiệm lớn hơn",
"Nghiệm nhỏ hơn"
]
}
],
[
"t7f",
3,
"Tìm x biết (x + 4)/2 = 2/(x + 4). Nhập nghiệm lớn hơn trước.",
[
"−2 ; −6",
"−1 ; −5",
"−3 ; −7",
"0 ; −4"
],
"Tích chéo: (x + 4)² = 2 · 2 = 4 = 2². Nên x + 4 = 2 hoặc x + 4 = −2, tức x = −2 hoặc x = −6.",
{
"n": [
-2,
-6
],
"l": [
"Nghiệm lớn hơn",
"Nghiệm nhỏ hơn"
]
}
],
[
"t7f",
2,
"Một ô tô đi 120 km hết 6 giờ. Với cùng tốc độ, ô tô đi 20 km hết bao nhiêu giờ?",
[
"1",
"2",
"0",
"3"
],
"Gọi x là thời gian cần tìm. Năng suất không đổi nên 120/6 = 20/x, suy ra x = 20 · 6 : 120 = 1.",
{
"n": [
1
],
"l": [
"Số giờ"
]
}
],
[
"t7f",
2,
"Một máy in in được 72 trang trong 6 phút. Với cùng năng suất, máy in 6 trang hết bao nhiêu phút?",
[
"0,5",
"1,5",
"−0,5",
"2,5"
],
"Gọi x là thời gian cần tìm. Năng suất không đổi nên 72/6 = 6/x, suy ra x = 6 · 6 : 72 = 0,5.",
{
"n": [
0.5
],
"l": [
"Số phút"
]
}
],
[
"t7f",
2,
"Một vòi nước chảy được 72 lít trong 4 phút. Với cùng lưu lượng, vòi chảy 45 lít hết bao nhiêu phút?",
[
"2,5",
"3,5",
"1,5",
"4,5"
],
"Gọi x là thời gian cần tìm. Năng suất không đổi nên 72/4 = 45/x, suy ra x = 45 · 4 : 72 = 2,5.",
{
"n": [
2.5
],
"l": [
"Số phút"
]
}
],
[
"t7f",
2,
"Bạn An đọc 135 trang sách trong 3 ngày. Với cùng tốc độ đọc, An đọc 315 trang hết bao nhiêu ngày?",
[
"7",
"8",
"6",
"9"
],
"Gọi x là thời gian cần tìm. Năng suất không đổi nên 135/3 = 315/x, suy ra x = 315 · 3 : 135 = 7.",
{
"n": [
7
],
"l": [
"Số ngày"
]
}
],
[
"t7f",
2,
"Một ô tô đi 90 km hết 6 giờ. Với cùng tốc độ, ô tô đi 75 km hết bao nhiêu giờ?",
[
"5",
"6",
"4",
"7"
],
"Gọi x là thời gian cần tìm. Năng suất không đổi nên 90/6 = 75/x, suy ra x = 75 · 6 : 90 = 5.",
{
"n": [
5
],
"l": [
"Số giờ"
]
}
],
[
"t7f",
2,
"Một máy in in được 45 trang trong 1,5 phút. Với cùng năng suất, máy in 150 trang hết bao nhiêu phút?",
[
"5",
"6",
"4",
"7"
],
"Gọi x là thời gian cần tìm. Năng suất không đổi nên 45/1,5 = 150/x, suy ra x = 150 · 1,5 : 45 = 5.",
{
"n": [
5
],
"l": [
"Số phút"
]
}
],
[
"t7g",
1,
"Tìm x, y biết x/(−6) = y/3 và x + y = 6.",
[
"12 ; −6",
"13 ; −5",
"11 ; −7",
"14 ; −4"
],
"Theo tính chất dãy tỉ số bằng nhau: x/(−6) = y/3 = (x + y)/((−6) + 3) = 6/−3 = −2. Vậy x = 12, y = −6.",
{
"n": [
12,
-6
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
1,
"Tìm x, y biết x/6 = y/5 và x − y = −1.",
[
"−6 ; −5",
"−5 ; −4",
"−7 ; −6",
"−4 ; −3"
],
"Theo tính chất dãy tỉ số bằng nhau: x/6 = y/5 = (x − y)/(6 − 5) = −1/1 = −1. Vậy x = −6, y = −5.",
{
"n": [
-6,
-5
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
1,
"Tìm x, y biết x/5 = y/9 và x − y = 8.",
[
"−10 ; −18",
"−9 ; −17",
"−11 ; −19",
"−8 ; −16"
],
"Theo tính chất dãy tỉ số bằng nhau: x/5 = y/9 = (x − y)/(5 − 9) = 8/−4 = −2. Vậy x = −10, y = −18.",
{
"n": [
-10,
-18
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
1,
"Tìm x, y biết x/6 = y/(−2) và x − y = 32.",
[
"24 ; −8",
"25 ; −7",
"23 ; −9",
"26 ; −6"
],
"Theo tính chất dãy tỉ số bằng nhau: x/6 = y/(−2) = (x − y)/(6 − (−2)) = 32/8 = 4. Vậy x = 24, y = −8.",
{
"n": [
24,
-8
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
1,
"Tìm x, y biết x/3 = y/9 và x − y = −12.",
[
"6 ; 18",
"7 ; 19",
"5 ; 17",
"8 ; 20"
],
"Theo tính chất dãy tỉ số bằng nhau: x/3 = y/9 = (x − y)/(3 − 9) = −12/−6 = 2. Vậy x = 6, y = 18.",
{
"n": [
6,
18
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
1,
"Tìm x, y biết x/(−7) = y/8 và x − y = −75.",
[
"−35 ; 40",
"−34 ; 41",
"−36 ; 39",
"−33 ; 42"
],
"Theo tính chất dãy tỉ số bằng nhau: x/(−7) = y/8 = (x − y)/((−7) − 8) = −75/−15 = 5. Vậy x = −35, y = 40.",
{
"n": [
-35,
40
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
1,
"Tìm x, y biết x/(−3) = y/5 và x + y = 8.",
[
"−12 ; 20",
"−11 ; 21",
"−13 ; 19",
"−10 ; 22"
],
"Theo tính chất dãy tỉ số bằng nhau: x/(−3) = y/5 = (x + y)/((−3) + 5) = 8/2 = 4. Vậy x = −12, y = 20.",
{
"n": [
-12,
20
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
2,
"Tìm x, y, z biết x/(−3) = y/(−5) = z/(−6) và x + 3y − z = −72.",
[
"−18 ; −30 ; −36",
"−17 ; −29 ; −35",
"−19 ; −31 ; −37",
"−16 ; −28 ; −34"
],
"Nhân tử và mẫu cho hệ số rồi áp dụng dãy tỉ số bằng nhau: x/(−3) = y/(−5) = z/(−6) = (x + 3y − z)/(−12) = −72/(−12) = 6. Vậy x = −18, y = −30, z = −36.",
{
"n": [
-18,
-30,
-36
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
2,
"Tìm x, y, z biết x/(−4) = y/6 = z/(−2) và x + 2y − 3z = 42.",
[
"−12 ; 18 ; −6",
"−11 ; 19 ; −5",
"−13 ; 17 ; −7",
"−10 ; 20 ; −4"
],
"Nhân tử và mẫu cho hệ số rồi áp dụng dãy tỉ số bằng nhau: x/(−4) = y/6 = z/(−2) = (x + 2y − 3z)/14 = 42/14 = 3. Vậy x = −12, y = 18, z = −6.",
{
"n": [
-12,
18,
-6
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
2,
"Tìm x, y, z biết x/8 = y/(−2) = z/(−5) và 2x − 2y + 3z = −10.",
[
"−16 ; 4 ; 10",
"−15 ; 5 ; 11",
"−17 ; 3 ; 9",
"−14 ; 6 ; 12"
],
"Nhân tử và mẫu cho hệ số rồi áp dụng dãy tỉ số bằng nhau: x/8 = y/(−2) = z/(−5) = (2x − 2y + 3z)/5 = −10/5 = −2. Vậy x = −16, y = 4, z = 10.",
{
"n": [
-16,
4,
10
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
2,
"Tìm x, y, z biết x/(−2) = y/6 = z/3 và 2x + 3y − z = −44.",
[
"8 ; −24 ; −12",
"9 ; −23 ; −11",
"7 ; −25 ; −13",
"10 ; −22 ; −10"
],
"Nhân tử và mẫu cho hệ số rồi áp dụng dãy tỉ số bằng nhau: x/(−2) = y/6 = z/3 = (2x + 3y − z)/11 = −44/11 = −4. Vậy x = 8, y = −24, z = −12.",
{
"n": [
8,
-24,
-12
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
2,
"Tìm x, y, z biết x/(−4) = y/2 = z/3 và 3x − 2y + 3z = 14.",
[
"8 ; −4 ; −6",
"9 ; −3 ; −5",
"7 ; −5 ; −7",
"10 ; −2 ; −4"
],
"Nhân tử và mẫu cho hệ số rồi áp dụng dãy tỉ số bằng nhau: x/(−4) = y/2 = z/3 = (3x − 2y + 3z)/(−7) = 14/(−7) = −2. Vậy x = 8, y = −4, z = −6.",
{
"n": [
8,
-4,
-6
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
2,
"Tìm x, y, z biết x/(−5) = y/4 = z/(−3) và x − 2y − 3z = 12.",
[
"15 ; −12 ; 9",
"16 ; −11 ; 10",
"14 ; −13 ; 8",
"17 ; −10 ; 11"
],
"Nhân tử và mẫu cho hệ số rồi áp dụng dãy tỉ số bằng nhau: x/(−5) = y/4 = z/(−3) = (x − 2y − 3z)/(−4) = 12/(−4) = −3. Vậy x = 15, y = −12, z = 9.",
{
"n": [
15,
-12,
9
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
2,
"Tìm x, y, z biết x/5 = y/2 = z/(−5) và x − 2y − 3z = 80.",
[
"25 ; 10 ; −25",
"26 ; 11 ; −24",
"24 ; 9 ; −26",
"27 ; 12 ; −23"
],
"Nhân tử và mẫu cho hệ số rồi áp dụng dãy tỉ số bằng nhau: x/5 = y/2 = z/(−5) = (x − 2y − 3z)/16 = 80/16 = 5. Vậy x = 25, y = 10, z = −25.",
{
"n": [
25,
10,
-25
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y biết x/4 = y/(−5) và xy = −80. Nhập cặp nghiệm có x > 0.",
[
"8 ; −10",
"9 ; −9",
"7 ; −11",
"10 ; −8"
],
"Đặt x/4 = y/(−5) = k thì x = 4k, y = −5k. Thay vào: 4k · (−5)k = −20k² = −80, nên k² = 4, k = ±2. Với x > 0 chọn k = 2: x = 8, y = −10. (Cặp còn lại: x = -8, y = 10.)",
{
"n": [
8,
-10
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
3,
"Tìm x, y biết x/4 = y/8 và xy = 512. Nhập cặp nghiệm có x > 0.",
[
"16 ; 32",
"17 ; 33",
"15 ; 31",
"18 ; 34"
],
"Đặt x/4 = y/8 = k thì x = 4k, y = 8k. Thay vào: 4k · 8k = 32k² = 512, nên k² = 16, k = ±4. Với x > 0 chọn k = 4: x = 16, y = 32. (Cặp còn lại: x = -16, y = −32.)",
{
"n": [
16,
32
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
3,
"Tìm x, y biết x/4 = y/7 và xy = 252. Nhập cặp nghiệm có x > 0.",
[
"12 ; 21",
"13 ; 22",
"11 ; 20",
"14 ; 23"
],
"Đặt x/4 = y/7 = k thì x = 4k, y = 7k. Thay vào: 4k · 7k = 28k² = 252, nên k² = 9, k = ±3. Với x > 0 chọn k = 3: x = 12, y = 21. (Cặp còn lại: x = -12, y = −21.)",
{
"n": [
12,
21
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
3,
"Tìm x, y biết x/5 = y/(−7) và xy = −315. Nhập cặp nghiệm có x > 0.",
[
"15 ; −21",
"16 ; −20",
"14 ; −22",
"17 ; −19"
],
"Đặt x/5 = y/(−7) = k thì x = 5k, y = −7k. Thay vào: 5k · (−7)k = −35k² = −315, nên k² = 9, k = ±3. Với x > 0 chọn k = 3: x = 15, y = −21. (Cặp còn lại: x = -15, y = 21.)",
{
"n": [
15,
-21
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
3,
"Tìm x, y biết x/3 = y/(−6) và xy = −72. Nhập cặp nghiệm có x > 0.",
[
"6 ; −12",
"7 ; −11",
"5 ; −13",
"8 ; −10"
],
"Đặt x/3 = y/(−6) = k thì x = 3k, y = −6k. Thay vào: 3k · (−6)k = −18k² = −72, nên k² = 4, k = ±2. Với x > 0 chọn k = 2: x = 6, y = −12. (Cặp còn lại: x = -6, y = 12.)",
{
"n": [
6,
-12
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
3,
"Tìm x, y biết x/7 = y/6 và xy = 378. Nhập cặp nghiệm có x > 0.",
[
"21 ; 18",
"22 ; 19",
"20 ; 17",
"23 ; 20"
],
"Đặt x/7 = y/6 = k thì x = 7k, y = 6k. Thay vào: 7k · 6k = 42k² = 378, nên k² = 9, k = ±3. Với x > 0 chọn k = 3: x = 21, y = 18. (Cặp còn lại: x = -21, y = −18.)",
{
"n": [
21,
18
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
3,
"Tìm x, y biết x/7 = y/9 và xy = 567. Nhập cặp nghiệm có x > 0.",
[
"21 ; 27",
"22 ; 28",
"20 ; 26",
"23 ; 29"
],
"Đặt x/7 = y/9 = k thì x = 7k, y = 9k. Thay vào: 7k · 9k = 63k² = 567, nên k² = 9, k = ±3. Với x > 0 chọn k = 3: x = 21, y = 27. (Cặp còn lại: x = -21, y = −27.)",
{
"n": [
21,
27
],
"l": [
"x",
"y"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/5 = y/2 = z/3 và x² + y² − z² = 20. Nhập nghiệm có x > 0.",
[
"5 ; 2 ; 3",
"6 ; 3 ; 4",
"4 ; 1 ; 2",
"7 ; 4 ; 5"
],
"Đặt x/5 = y/2 = z/3 = k thì x = 5k, y = 2k, z = 3k. Thay vào được 20k² = 20, k² = 1, k = ±1. Với x > 0 chọn k = 1: x = 5, y = 2, z = 3.",
{
"n": [
5,
2,
3
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/5 = y/4 = z/6 và 2x² − y² = 34. Nhập nghiệm có x > 0.",
[
"5 ; 4 ; 6",
"6 ; 5 ; 7",
"4 ; 3 ; 5",
"7 ; 6 ; 8"
],
"Đặt x/5 = y/4 = z/6 = k thì x = 5k, y = 4k, z = 6k. Thay vào được 34k² = 34, k² = 1, k = ±1. Với x > 0 chọn k = 1: x = 5, y = 4, z = 6.",
{
"n": [
5,
4,
6
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/2 = y/6 = z/7 và x² + y² + z² = 89. Nhập nghiệm có x > 0.",
[
"2 ; 6 ; 7",
"3 ; 7 ; 8",
"1 ; 5 ; 6",
"4 ; 8 ; 9"
],
"Đặt x/2 = y/6 = z/7 = k thì x = 2k, y = 6k, z = 7k. Thay vào được 89k² = 89, k² = 1, k = ±1. Với x > 0 chọn k = 1: x = 2, y = 6, z = 7.",
{
"n": [
2,
6,
7
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/6 = y/4 = z/7 và x² + y² + z² = 909. Nhập nghiệm có x > 0.",
[
"18 ; 12 ; 21",
"19 ; 13 ; 22",
"17 ; 11 ; 20",
"20 ; 14 ; 23"
],
"Đặt x/6 = y/4 = z/7 = k thì x = 6k, y = 4k, z = 7k. Thay vào được 101k² = 909, k² = 9, k = ±3. Với x > 0 chọn k = 3: x = 18, y = 12, z = 21.",
{
"n": [
18,
12,
21
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/4 = y/6 = z/2 và x² + y² − z² = 432. Nhập nghiệm có x > 0.",
[
"12 ; 18 ; 6",
"13 ; 19 ; 7",
"11 ; 17 ; 5",
"14 ; 20 ; 8"
],
"Đặt x/4 = y/6 = z/2 = k thì x = 4k, y = 6k, z = 2k. Thay vào được 48k² = 432, k² = 9, k = ±3. Với x > 0 chọn k = 3: x = 12, y = 18, z = 6.",
{
"n": [
12,
18,
6
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/2 = y/3 = z/7 và x² + y² + z² = 558. Nhập nghiệm có x > 0.",
[
"6 ; 9 ; 21",
"7 ; 10 ; 22",
"5 ; 8 ; 20",
"8 ; 11 ; 23"
],
"Đặt x/2 = y/3 = z/7 = k thì x = 2k, y = 3k, z = 7k. Thay vào được 62k² = 558, k² = 9, k = ±3. Với x > 0 chọn k = 3: x = 6, y = 9, z = 21.",
{
"n": [
6,
9,
21
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết 4x = 5y = 8z và x + y + z = 23.",
[
"10 ; 8 ; 5",
"11 ; 9 ; 6",
"9 ; 7 ; 4",
"12 ; 10 ; 7"
],
"Chia các vế cho BCNN(4, 5, 8) = 40: x/10 = y/8 = z/5 = (x + y + z)/23 = 23/23 = 1. Vậy x = 10, y = 8, z = 5.",
{
"n": [
10,
8,
5
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết 10x = 8y = 2z và x + y + z = −29.",
[
"−4 ; −5 ; −20",
"−3 ; −4 ; −19",
"−5 ; −6 ; −21",
"−2 ; −3 ; −18"
],
"Chia các vế cho BCNN(10, 8, 2) = 40: x/4 = y/5 = z/20 = (x + y + z)/29 = −29/29 = −1. Vậy x = −4, y = −5, z = −20.",
{
"n": [
-4,
-5,
-20
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết 8x = 12y = 3z và x + y + z = 52.",
[
"12 ; 8 ; 32",
"13 ; 9 ; 33",
"11 ; 7 ; 31",
"14 ; 10 ; 34"
],
"Chia các vế cho BCNN(8, 12, 3) = 24: x/3 = y/2 = z/8 = (x + y + z)/13 = 52/13 = 4. Vậy x = 12, y = 8, z = 32.",
{
"n": [
12,
8,
32
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết 10x = 2y = 8z và x + y + z = 87.",
[
"12 ; 60 ; 15",
"13 ; 61 ; 16",
"11 ; 59 ; 14",
"14 ; 62 ; 17"
],
"Chia các vế cho BCNN(10, 2, 8) = 40: x/4 = y/20 = z/5 = (x + y + z)/29 = 87/29 = 3. Vậy x = 12, y = 60, z = 15.",
{
"n": [
12,
60,
15
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết 10x = 2y = 5z và x + y + z = 48.",
[
"6 ; 30 ; 12",
"7 ; 31 ; 13",
"5 ; 29 ; 11",
"8 ; 32 ; 14"
],
"Chia các vế cho BCNN(10, 2, 5) = 10: x/1 = y/5 = z/2 = (x + y + z)/8 = 48/8 = 6. Vậy x = 6, y = 30, z = 12.",
{
"n": [
6,
30,
12
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết 5x = 6y = 10z và x + y + z = 70.",
[
"30 ; 25 ; 15",
"31 ; 26 ; 16",
"29 ; 24 ; 14",
"32 ; 27 ; 17"
],
"Chia các vế cho BCNN(5, 6, 10) = 30: x/6 = y/5 = z/3 = (x + y + z)/14 = 70/14 = 5. Vậy x = 30, y = 25, z = 15.",
{
"n": [
30,
25,
15
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/7 = y/5; y/6 = z/3 và x + y + z = 87.",
[
"42 ; 30 ; 15",
"43 ; 31 ; 16",
"41 ; 29 ; 14",
"44 ; 32 ; 17"
],
"Đưa về một dãy tỉ số: nhân mẫu để y có cùng mẫu 30: x/42 = y/30 = z/15, rút gọn x/14 = y/10 = z/5 = 87/29 = 3. Vậy x = 42, y = 30, z = 15.",
{
"n": [
42,
30,
15
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/2 = y/3; y/7 = z/5 và x + y + z = 150.",
[
"42 ; 63 ; 45",
"43 ; 64 ; 46",
"41 ; 62 ; 44",
"44 ; 65 ; 47"
],
"Đưa về một dãy tỉ số: nhân mẫu để y có cùng mẫu 21: x/14 = y/21 = z/15, rút gọn x/14 = y/21 = z/15 = 150/50 = 3. Vậy x = 42, y = 63, z = 45.",
{
"n": [
42,
63,
45
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/7 = y/6; y/3 = z/7 và x + y + z = 54.",
[
"14 ; 12 ; 28",
"15 ; 13 ; 29",
"13 ; 11 ; 27",
"16 ; 14 ; 30"
],
"Đưa về một dãy tỉ số: nhân mẫu để y có cùng mẫu 18: x/21 = y/18 = z/42, rút gọn x/7 = y/6 = z/14 = 54/27 = 2. Vậy x = 14, y = 12, z = 28.",
{
"n": [
14,
12,
28
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/5 = y/6; y/5 = z/4 và x + y + z = 158.",
[
"50 ; 60 ; 48",
"51 ; 61 ; 49",
"49 ; 59 ; 47",
"52 ; 62 ; 50"
],
"Đưa về một dãy tỉ số: nhân mẫu để y có cùng mẫu 30: x/25 = y/30 = z/24, rút gọn x/25 = y/30 = z/24 = 158/79 = 2. Vậy x = 50, y = 60, z = 48.",
{
"n": [
50,
60,
48
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/2 = y/6; y/5 = z/6 và x + y + z = 38.",
[
"5 ; 15 ; 18",
"6 ; 16 ; 19",
"4 ; 14 ; 17",
"7 ; 17 ; 20"
],
"Đưa về một dãy tỉ số: nhân mẫu để y có cùng mẫu 30: x/10 = y/30 = z/36, rút gọn x/5 = y/15 = z/18 = 38/38 = 1. Vậy x = 5, y = 15, z = 18.",
{
"n": [
5,
15,
18
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/5 = y/6 = z/4 và xyz = −960.",
[
"−10 ; −12 ; −8",
"−9 ; −11 ; −7",
"−11 ; −13 ; −9",
"−8 ; −10 ; −6"
],
"Đặt tỉ số chung là k: x = 5k, y = 6k, z = 4k. Thay vào: 120k³ = −960, nên k³ = −8, k = −2. Vậy x = −10, y = −12, z = −8.",
{
"n": [
-10,
-12,
-8
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/4 = y/2 = z/6 và xyz = 48.",
[
"4 ; 2 ; 6",
"5 ; 3 ; 7",
"3 ; 1 ; 5",
"6 ; 4 ; 8"
],
"Đặt tỉ số chung là k: x = 4k, y = 2k, z = 6k. Thay vào: 48k³ = 48, nên k³ = 1, k = 1. Vậy x = 4, y = 2, z = 6.",
{
"n": [
4,
2,
6
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/4 = y/5 = z/2 và xyz = −40.",
[
"−4 ; −5 ; −2",
"−3 ; −4 ; −1",
"−5 ; −6 ; −3",
"−2 ; −3 ; 0"
],
"Đặt tỉ số chung là k: x = 4k, y = 5k, z = 2k. Thay vào: 40k³ = −40, nên k³ = −1, k = −1. Vậy x = −4, y = −5, z = −2.",
{
"n": [
-4,
-5,
-2
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7g",
3,
"Tìm x, y, z biết x/3 = y/5 = z/4 và xyz = 60.",
[
"3 ; 5 ; 4",
"4 ; 6 ; 5",
"2 ; 4 ; 3",
"5 ; 7 ; 6"
],
"Đặt tỉ số chung là k: x = 3k, y = 5k, z = 4k. Thay vào: 60k³ = 60, nên k³ = 1, k = 1. Vậy x = 3, y = 5, z = 4.",
{
"n": [
3,
5,
4
],
"l": [
"x",
"y",
"z"
]
}
],
[
"t7h",
2,
"Ba lớp 7A, 7B, 7C thu gom tổng cộng 126 kg giấy vụn. Số giấy của ba lớp tỉ lệ với 4; 7; 3. Tính số giấy mỗi lớp (kg).",
[
"36 ; 63 ; 27",
"37 ; 64 ; 28",
"35 ; 62 ; 26",
"38 ; 65 ; 29"
],
"Gọi ba số cần tìm là x, y, z: x/4 = y/7 = z/3 = (x + y + z)/(4 + 7 + 3) = 126/14 = 9. Vậy ba số là 36; 63; 27.",
{
"n": [
36,
63,
27
],
"l": [
"7A (kg)",
"7B (kg)",
"7C (kg)"
]
}
],
[
"t7h",
2,
"Ba bạn góp vốn mở một gian hàng hội chợ, tiền lãi 195 nghìn đồng được chia tỉ lệ với số vốn góp là 6; 3; 4. Mỗi bạn nhận bao nhiêu nghìn đồng?",
[
"90 ; 45 ; 60",
"91 ; 46 ; 61",
"89 ; 44 ; 59",
"92 ; 47 ; 62"
],
"Gọi ba số cần tìm là x, y, z: x/6 = y/3 = z/4 = (x + y + z)/(6 + 3 + 4) = 195/13 = 15. Vậy ba số là 90; 45; 60.",
{
"n": [
90,
45,
60
],
"l": [
"Bạn 1",
"Bạn 2",
"Bạn 3"
]
}
],
[
"t7h",
2,
"Một tam giác có chu vi 57 cm, độ dài ba cạnh tỉ lệ với 8; 2; 9. Tính độ dài ba cạnh (cm).",
[
"24 ; 6 ; 27",
"25 ; 7 ; 28",
"23 ; 5 ; 26",
"26 ; 8 ; 29"
],
"Gọi ba số cần tìm là x, y, z: x/8 = y/2 = z/9 = (x + y + z)/(8 + 2 + 9) = 57/19 = 3. Vậy ba số là 24; 6; 27.",
{
"n": [
24,
6,
27
],
"l": [
"Cạnh 1",
"Cạnh 2",
"Cạnh 3"
]
}
],
[
"t7h",
2,
"Ba đội trồng cây trồng được tổng cộng 36 cây, số cây ba đội tỉ lệ với 8; 4; 6. Mỗi đội trồng bao nhiêu cây?",
[
"16 ; 8 ; 12",
"17 ; 9 ; 13",
"15 ; 7 ; 11",
"18 ; 10 ; 14"
],
"Gọi ba số cần tìm là x, y, z: x/8 = y/4 = z/6 = (x + y + z)/(8 + 4 + 6) = 36/18 = 2. Vậy ba số là 16; 8; 12.",
{
"n": [
16,
8,
12
],
"l": [
"Đội 1",
"Đội 2",
"Đội 3"
]
}
],
[
"t7h",
2,
"Chia số 90 thành ba phần tỉ lệ với 2; 6; 7. Tìm ba phần đó.",
[
"12 ; 36 ; 42",
"13 ; 37 ; 43",
"11 ; 35 ; 41",
"14 ; 38 ; 44"
],
"Gọi ba số cần tìm là x, y, z: x/2 = y/6 = z/7 = (x + y + z)/(2 + 6 + 7) = 90/15 = 6. Vậy ba số là 12; 36; 42.",
{
"n": [
12,
36,
42
],
"l": [
"Phần 1",
"Phần 2",
"Phần 3"
]
}
],
[
"t7h",
2,
"Ba lớp 7A, 7B, 7C thu gom tổng cộng 138 kg giấy vụn. Số giấy của ba lớp tỉ lệ với 6; 8; 9. Tính số giấy mỗi lớp (kg).",
[
"36 ; 48 ; 54",
"37 ; 49 ; 55",
"35 ; 47 ; 53",
"38 ; 50 ; 56"
],
"Gọi ba số cần tìm là x, y, z: x/6 = y/8 = z/9 = (x + y + z)/(6 + 8 + 9) = 138/23 = 6. Vậy ba số là 36; 48; 54.",
{
"n": [
36,
48,
54
],
"l": [
"7A (kg)",
"7B (kg)",
"7C (kg)"
]
}
],
[
"t7h",
2,
"Ba bạn góp vốn mở một gian hàng hội chợ, tiền lãi 120 nghìn đồng được chia tỉ lệ với số vốn góp là 6; 4; 5. Mỗi bạn nhận bao nhiêu nghìn đồng?",
[
"48 ; 32 ; 40",
"49 ; 33 ; 41",
"47 ; 31 ; 39",
"50 ; 34 ; 42"
],
"Gọi ba số cần tìm là x, y, z: x/6 = y/4 = z/5 = (x + y + z)/(6 + 4 + 5) = 120/15 = 8. Vậy ba số là 48; 32; 40.",
{
"n": [
48,
32,
40
],
"l": [
"Bạn 1",
"Bạn 2",
"Bạn 3"
]
}
],
[
"t7h",
2,
"Một tam giác có chu vi 195 cm, độ dài ba cạnh tỉ lệ với 5; 6; 2. Tính độ dài ba cạnh (cm).",
[
"75 ; 90 ; 30",
"76 ; 91 ; 31",
"74 ; 89 ; 29",
"77 ; 92 ; 32"
],
"Gọi ba số cần tìm là x, y, z: x/5 = y/6 = z/2 = (x + y + z)/(5 + 6 + 2) = 195/13 = 15. Vậy ba số là 75; 90; 30.",
{
"n": [
75,
90,
30
],
"l": [
"Cạnh 1",
"Cạnh 2",
"Cạnh 3"
]
}
],
[
"t7h",
2,
"Ba góc của một tam giác tỉ lệ với 3; 8; 9. Tính số đo ba góc (độ).",
[
"27 ; 72 ; 81",
"28 ; 73 ; 82",
"26 ; 71 ; 80",
"29 ; 74 ; 83"
],
"Tổng ba góc là 180°: A/3 = B/8 = C/9 = 180/20 = 9. Ba góc là 27°, 72°, 81°.",
{
"n": [
27,
72,
81
],
"l": [
"Góc 1",
"Góc 2",
"Góc 3"
]
}
],
[
"t7h",
2,
"Ba góc của một tam giác tỉ lệ với 5; 4; 1. Tính số đo ba góc (độ).",
[
"90 ; 72 ; 18",
"91 ; 73 ; 19",
"89 ; 71 ; 17",
"92 ; 74 ; 20"
],
"Tổng ba góc là 180°: A/5 = B/4 = C/1 = 180/10 = 18. Ba góc là 90°, 72°, 18°.",
{
"n": [
90,
72,
18
],
"l": [
"Góc 1",
"Góc 2",
"Góc 3"
]
}
],
[
"t7h",
2,
"Ba góc của một tam giác tỉ lệ với 1; 3; 5. Tính số đo ba góc (độ).",
[
"20 ; 60 ; 100",
"21 ; 61 ; 101",
"19 ; 59 ; 99",
"22 ; 62 ; 102"
],
"Tổng ba góc là 180°: A/1 = B/3 = C/5 = 180/9 = 20. Ba góc là 20°, 60°, 100°.",
{
"n": [
20,
60,
100
],
"l": [
"Góc 1",
"Góc 2",
"Góc 3"
]
}
],
[
"t7h",
2,
"Ba góc của một tam giác tỉ lệ với 9; 3; 8. Tính số đo ba góc (độ).",
[
"81 ; 27 ; 72",
"82 ; 28 ; 73",
"80 ; 26 ; 71",
"83 ; 29 ; 74"
],
"Tổng ba góc là 180°: A/9 = B/3 = C/8 = 180/20 = 9. Ba góc là 81°, 27°, 72°.",
{
"n": [
81,
27,
72
],
"l": [
"Góc 1",
"Góc 2",
"Góc 3"
]
}
],
[
"t7h",
3,
"Số học sinh giỏi, khá, trung bình của một khối tỉ lệ với 9; 7; 4. Số học sinh giỏi nhiều hơn số học sinh trung bình 45 bạn. Tính số học sinh mỗi loại.",
[
"81 ; 63 ; 36",
"82 ; 64 ; 37",
"80 ; 62 ; 35",
"83 ; 65 ; 38"
],
"Gọi số HS giỏi, khá, TB là x, y, z: x/9 = y/7 = z/4 = (x − z)/(9 − 4) = 45/5 = 9. Vậy x = 81, y = 63, z = 36.",
{
"n": [
81,
63,
36
],
"l": [
"Giỏi",
"Khá",
"Trung bình"
]
}
],
[
"t7h",
3,
"Số học sinh giỏi, khá, trung bình của một khối tỉ lệ với 7; 6; 2. Số học sinh giỏi nhiều hơn số học sinh trung bình 40 bạn. Tính số học sinh mỗi loại.",
[
"56 ; 48 ; 16",
"57 ; 49 ; 17",
"55 ; 47 ; 15",
"58 ; 50 ; 18"
],
"Gọi số HS giỏi, khá, TB là x, y, z: x/7 = y/6 = z/2 = (x − z)/(7 − 2) = 40/5 = 8. Vậy x = 56, y = 48, z = 16.",
{
"n": [
56,
48,
16
],
"l": [
"Giỏi",
"Khá",
"Trung bình"
]
}
],
[
"t7h",
3,
"Số học sinh giỏi, khá, trung bình của một khối tỉ lệ với 8; 7; 5. Số học sinh giỏi nhiều hơn số học sinh trung bình 15 bạn. Tính số học sinh mỗi loại.",
[
"40 ; 35 ; 25",
"41 ; 36 ; 26",
"39 ; 34 ; 24",
"42 ; 37 ; 27"
],
"Gọi số HS giỏi, khá, TB là x, y, z: x/8 = y/7 = z/5 = (x − z)/(8 − 5) = 15/3 = 5. Vậy x = 40, y = 35, z = 25.",
{
"n": [
40,
35,
25
],
"l": [
"Giỏi",
"Khá",
"Trung bình"
]
}
],
[
"t7h",
3,
"Số học sinh giỏi, khá, trung bình của một khối tỉ lệ với 8; 5; 4. Số học sinh giỏi nhiều hơn số học sinh trung bình 48 bạn. Tính số học sinh mỗi loại.",
[
"96 ; 60 ; 48",
"97 ; 61 ; 49",
"95 ; 59 ; 47",
"98 ; 62 ; 50"
],
"Gọi số HS giỏi, khá, TB là x, y, z: x/8 = y/5 = z/4 = (x − z)/(8 − 4) = 48/4 = 12. Vậy x = 96, y = 60, z = 48.",
{
"n": [
96,
60,
48
],
"l": [
"Giỏi",
"Khá",
"Trung bình"
]
}
],
[
"t7h",
3,
"Một mảnh vườn hình chữ nhật có chu vi 180 m, hai cạnh tỉ lệ với 5 và 4. Tính diện tích mảnh vườn (m²).",
[
"2000",
"2001",
"1999",
"2002"
],
"Nửa chu vi 90 m. x/5 = y/4 = 90/9 = 10, nên hai cạnh 50 m và 40 m. Diện tích = 50 · 40 = 2000 m².",
{
"n": [
2000
],
"l": [
"Diện tích (m²)"
]
}
],
[
"t7h",
3,
"Một mảnh vườn hình chữ nhật có chu vi 60 m, hai cạnh tỉ lệ với 7 và 3. Tính diện tích mảnh vườn (m²).",
[
"189",
"190",
"188",
"191"
],
"Nửa chu vi 30 m. x/7 = y/3 = 30/10 = 3, nên hai cạnh 21 m và 9 m. Diện tích = 21 · 9 = 189 m².",
{
"n": [
189
],
"l": [
"Diện tích (m²)"
]
}
],
[
"t7h",
3,
"Một mảnh vườn hình chữ nhật có chu vi 176 m, hai cạnh tỉ lệ với 5 và 6. Tính diện tích mảnh vườn (m²).",
[
"1920",
"1921",
"1919",
"1922"
],
"Nửa chu vi 88 m. x/5 = y/6 = 88/11 = 8, nên hai cạnh 40 m và 48 m. Diện tích = 40 · 48 = 1920 m².",
{
"n": [
1920
],
"l": [
"Diện tích (m²)"
]
}
],
[
"t7h",
3,
"Một mảnh vườn hình chữ nhật có chu vi 42 m, hai cạnh tỉ lệ với 2 và 1. Tính diện tích mảnh vườn (m²).",
[
"98",
"99",
"97",
"100"
],
"Nửa chu vi 21 m. x/2 = y/1 = 21/3 = 7, nên hai cạnh 14 m và 7 m. Diện tích = 14 · 7 = 98 m².",
{
"n": [
98
],
"l": [
"Diện tích (m²)"
]
}
],
[
"t7h",
3,
"Ba đội máy cày cày ba cánh đồng có diện tích như nhau. Đội thứ nhất xong trong 6 ngày, đội thứ hai trong 4 ngày, đội thứ ba trong 12 ngày. Ba đội có tổng cộng 12 máy (năng suất các máy như nhau). Mỗi đội có bao nhiêu máy?",
[
"4 ; 6 ; 2",
"5 ; 7 ; 3",
"3 ; 5 ; 1",
"6 ; 8 ; 4"
],
"Số máy tỉ lệ nghịch với số ngày: 6x = 4y = 12z. Chia cho BCNN = 12: x/2 = y/3 = z/1 = 12/6 = 2. Vậy ba đội có 4, 6, 2 máy.",
{
"n": [
4,
6,
2
],
"l": [
"Đội 1",
"Đội 2",
"Đội 3"
]
}
],
[
"t7h",
3,
"Ba đội máy cày cày ba cánh đồng có diện tích như nhau. Đội thứ nhất xong trong 6 ngày, đội thứ hai trong 3 ngày, đội thứ ba trong 4 ngày. Ba đội có tổng cộng 27 máy (năng suất các máy như nhau). Mỗi đội có bao nhiêu máy?",
[
"6 ; 12 ; 9",
"7 ; 13 ; 10",
"5 ; 11 ; 8",
"8 ; 14 ; 11"
],
"Số máy tỉ lệ nghịch với số ngày: 6x = 3y = 4z. Chia cho BCNN = 12: x/2 = y/4 = z/3 = 27/9 = 3. Vậy ba đội có 6, 12, 9 máy.",
{
"n": [
6,
12,
9
],
"l": [
"Đội 1",
"Đội 2",
"Đội 3"
]
}
],
[
"t7h",
3,
"Ba đội máy cày cày ba cánh đồng có diện tích như nhau. Đội thứ nhất xong trong 3 ngày, đội thứ hai trong 12 ngày, đội thứ ba trong 6 ngày. Ba đội có tổng cộng 14 máy (năng suất các máy như nhau). Mỗi đội có bao nhiêu máy?",
[
"8 ; 2 ; 4",
"9 ; 3 ; 5",
"7 ; 1 ; 3",
"10 ; 4 ; 6"
],
"Số máy tỉ lệ nghịch với số ngày: 3x = 12y = 6z. Chia cho BCNN = 12: x/4 = y/1 = z/2 = 14/7 = 2. Vậy ba đội có 8, 2, 4 máy.",
{
"n": [
8,
2,
4
],
"l": [
"Đội 1",
"Đội 2",
"Đội 3"
]
}
],
[
"t7h",
3,
"Ba đội máy cày cày ba cánh đồng có diện tích như nhau. Đội thứ nhất xong trong 3 ngày, đội thứ hai trong 12 ngày, đội thứ ba trong 2 ngày. Ba đội có tổng cộng 22 máy (năng suất các máy như nhau). Mỗi đội có bao nhiêu máy?",
[
"8 ; 2 ; 12",
"9 ; 3 ; 13",
"7 ; 1 ; 11",
"10 ; 4 ; 14"
],
"Số máy tỉ lệ nghịch với số ngày: 3x = 12y = 2z. Chia cho BCNN = 12: x/4 = y/1 = z/6 = 22/11 = 2. Vậy ba đội có 8, 2, 12 máy.",
{
"n": [
8,
2,
12
],
"l": [
"Đội 1",
"Đội 2",
"Đội 3"
]
}
],
[
"t7h",
2,
"15 công nhân làm xong một công việc trong 12 ngày. Muốn xong công việc đó trong 9 ngày thì cần thêm bao nhiêu công nhân (năng suất như nhau)?",
[
"5",
"6",
"4",
"7"
],
"Số người và số ngày tỉ lệ nghịch: 15 · 12 = x · 9, nên x = 20 người. Cần thêm 20 − 15 = 5 công nhân.",
{
"n": [
5
],
"l": [
"Số người cần thêm"
]
}
],
[
"t7h",
2,
"15 công nhân làm xong một công việc trong 10 ngày. Muốn xong công việc đó trong 6 ngày thì cần thêm bao nhiêu công nhân (năng suất như nhau)?",
[
"10",
"11",
"9",
"12"
],
"Số người và số ngày tỉ lệ nghịch: 15 · 10 = x · 6, nên x = 25 người. Cần thêm 25 − 15 = 10 công nhân.",
{
"n": [
10
],
"l": [
"Số người cần thêm"
]
}
],
[
"t7h",
2,
"12 công nhân làm xong một công việc trong 15 ngày. Muốn xong công việc đó trong 10 ngày thì cần thêm bao nhiêu công nhân (năng suất như nhau)?",
[
"6",
"7",
"5",
"8"
],
"Số người và số ngày tỉ lệ nghịch: 12 · 15 = x · 10, nên x = 18 người. Cần thêm 18 − 12 = 6 công nhân.",
{
"n": [
6
],
"l": [
"Số người cần thêm"
]
}
],
[
"t7h",
2,
"12 công nhân làm xong một công việc trong 16 ngày. Muốn xong công việc đó trong 8 ngày thì cần thêm bao nhiêu công nhân (năng suất như nhau)?",
[
"12",
"13",
"11",
"14"
],
"Số người và số ngày tỉ lệ nghịch: 12 · 16 = x · 8, nên x = 24 người. Cần thêm 24 − 12 = 12 công nhân.",
{
"n": [
12
],
"l": [
"Số người cần thêm"
]
}
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(8a − 8b)/(3a − 7b) = (8c − 8d)/(3c − 7d)",
"(8a − 8b)/(3a − 7b) = (8c − 8d)/(7c − 3d)",
"(8a − 8b)/(3a − 7b) = (8c + 8d)/(3c − 7d)",
"(8a − 8b)/(3a − 7b) = (8c − 8d)/(3c + 7d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (8bk − 8b)/(3bk − 7b) = (8k − 8)/(3k − 7). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(6a + 6b)/(a − 5b) = (6c + 6d)/(c − 5d)",
"(6a + 6b)/(a − 5b) = (6c + 6d)/(5c − d)",
"(6a + 6b)/(a − 5b) = (6c − 6d)/(c − 5d)",
"(6a + 6b)/(a − 5b) = (6c + 6d)/(c + 5d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (6bk + 6b)/(bk − 5b) = (6k + 6)/(k − 5). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(8a + 9b)/(4a − b) = (8c + 9d)/(4c − d)",
"(8a + 9b)/(4a − b) = (9c + 8d)/(4c − d)",
"(8a + 9b)/(4a − b) = (8c + 9d)/(c − 4d)",
"(8a + 9b)/(4a − b) = (8c − 9d)/(4c − d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (8bk + 9b)/(4bk − 1b) = (8k + 9)/(4k − 1). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(4a + 5b)/(6a − 7b) = (4c + 5d)/(6c − 7d)",
"(4a + 5b)/(6a − 7b) = (5c + 4d)/(6c − 7d)",
"(4a + 5b)/(6a − 7b) = (4c + 5d)/(7c − 6d)",
"(4a + 5b)/(6a − 7b) = (4c − 5d)/(6c − 7d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (4bk + 5b)/(6bk − 7b) = (4k + 5)/(6k − 7). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(8a + 9b)/(7a + 2b) = (8c + 9d)/(7c + 2d)",
"(8a + 9b)/(7a + 2b) = (9c + 8d)/(7c + 2d)",
"(8a + 9b)/(7a + 2b) = (8c + 9d)/(2c + 7d)",
"(8a + 9b)/(7a + 2b) = (8c − 9d)/(7c + 2d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (8bk + 9b)/(7bk + 2b) = (8k + 9)/(7k + 2). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(3a − 6b)/(9a − b) = (3c − 6d)/(9c − d)",
"(3a − 6b)/(9a − b) = (6c − 3d)/(9c − d)",
"(3a − 6b)/(9a − b) = (3c − 6d)/(c − 9d)",
"(3a − 6b)/(9a − b) = (3c + 6d)/(9c − d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (3bk − 6b)/(9bk − 1b) = (3k − 6)/(9k − 1). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(3a − 3b)/(6a − 7b) = (3c − 3d)/(6c − 7d)",
"(3a − 3b)/(6a − 7b) = (3c − 3d)/(7c − 6d)",
"(3a − 3b)/(6a − 7b) = (3c + 3d)/(6c − 7d)",
"(3a − 3b)/(6a − 7b) = (3c − 3d)/(6c + 7d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (3bk − 3b)/(6bk − 7b) = (3k − 3)/(6k − 7). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(3a − 9b)/(7a + 4b) = (3c − 9d)/(7c + 4d)",
"(3a − 9b)/(7a + 4b) = (9c − 3d)/(7c + 4d)",
"(3a − 9b)/(7a + 4b) = (3c − 9d)/(4c + 7d)",
"(3a − 9b)/(7a + 4b) = (3c + 9d)/(7c + 4d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (3bk − 9b)/(7bk + 4b) = (3k − 9)/(7k + 4). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(7a − 4b)/(4a + 3b) = (7c − 4d)/(4c + 3d)",
"(7a − 4b)/(4a + 3b) = (4c − 7d)/(4c + 3d)",
"(7a − 4b)/(4a + 3b) = (7c − 4d)/(3c + 4d)",
"(7a − 4b)/(4a + 3b) = (7c + 4d)/(4c + 3d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (7bk − 4b)/(4bk + 3b) = (7k − 4)/(4k + 3). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(4a − 2b)/(7a + 6b) = (4c − 2d)/(7c + 6d)",
"(4a − 2b)/(7a + 6b) = (2c − 4d)/(7c + 6d)",
"(4a − 2b)/(7a + 6b) = (4c − 2d)/(6c + 7d)",
"(4a − 2b)/(7a + 6b) = (4c + 2d)/(7c + 6d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (4bk − 2b)/(7bk + 6b) = (4k − 2)/(7k + 6). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(a + 8b)/(4a + 4b) = (c + 8d)/(4c + 4d)",
"(a + 8b)/(4a + 4b) = (8c + d)/(4c + 4d)",
"(a + 8b)/(4a + 4b) = (c − 8d)/(4c + 4d)",
"(a + 8b)/(4a + 4b) = (c + 8d)/(4c − 4d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (bk + 8b)/(4bk + 4b) = (k + 8)/(4k + 4). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(7a + 2b)/(6a + 6b) = (7c + 2d)/(6c + 6d)",
"(7a + 2b)/(6a + 6b) = (2c + 7d)/(6c + 6d)",
"(7a + 2b)/(6a + 6b) = (7c − 2d)/(6c + 6d)",
"(7a + 2b)/(6a + 6b) = (7c + 2d)/(6c − 6d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (7bk + 2b)/(6bk + 6b) = (7k + 2)/(6k + 6). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(4a + 7b)/(6a + 9b) = (4c + 7d)/(6c + 9d)",
"(4a + 7b)/(6a + 9b) = (7c + 4d)/(6c + 9d)",
"(4a + 7b)/(6a + 9b) = (4c + 7d)/(9c + 6d)",
"(4a + 7b)/(6a + 9b) = (4c − 7d)/(6c + 9d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (4bk + 7b)/(6bk + 9b) = (4k + 7)/(6k + 9). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(7a − 6b)/(8a + 6b) = (7c − 6d)/(8c + 6d)",
"(7a − 6b)/(8a + 6b) = (6c − 7d)/(8c + 6d)",
"(7a − 6b)/(8a + 6b) = (7c − 6d)/(6c + 8d)",
"(7a − 6b)/(8a + 6b) = (7c + 6d)/(8c + 6d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (7bk − 6b)/(8bk + 6b) = (7k − 6)/(8k + 6). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(8a − 9b)/(9a − 5b) = (8c − 9d)/(9c − 5d)",
"(8a − 9b)/(9a − 5b) = (9c − 8d)/(9c − 5d)",
"(8a − 9b)/(9a − 5b) = (8c − 9d)/(5c − 9d)",
"(8a − 9b)/(9a − 5b) = (8c + 9d)/(9c − 5d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (8bk − 9b)/(9bk − 5b) = (8k − 9)/(9k − 5). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(8a + 7b)/(3a − 2b) = (8c + 7d)/(3c − 2d)",
"(8a + 7b)/(3a − 2b) = (7c + 8d)/(3c − 2d)",
"(8a + 7b)/(3a − 2b) = (8c + 7d)/(2c − 3d)",
"(8a + 7b)/(3a − 2b) = (8c − 7d)/(3c − 2d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (8bk + 7b)/(3bk − 2b) = (8k + 7)/(3k − 2). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(3a + b)/(4a + 7b) = (3c + d)/(4c + 7d)",
"(3a + b)/(4a + 7b) = (c + 3d)/(4c + 7d)",
"(3a + b)/(4a + 7b) = (3c + d)/(7c + 4d)",
"(3a + b)/(4a + 7b) = (3c − d)/(4c + 7d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (3bk + 1b)/(4bk + 7b) = (3k + 1)/(4k + 7). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Tỉ lệ thức nào sau đây luôn đúng?",
[
"(8a + 5b)/(6a + 6b) = (8c + 5d)/(6c + 6d)",
"(8a + 5b)/(6a + 6b) = (5c + 8d)/(6c + 6d)",
"(8a + 5b)/(6a + 6b) = (8c − 5d)/(6c + 6d)",
"(8a + 5b)/(6a + 6b) = (8c + 5d)/(6c − 6d)"
],
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (8bk + 5b)/(6bk + 6b) = (8k + 5)/(6k + 6). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Đẳng thức nào sau đây luôn đúng?",
[
"(a + c)/(b + d) = (a − c)/(b − d)",
"(a + c)/(b + d) = (a − c)/(b + d)",
"(a + c)/(b − d) = (a − c)/(b + d)",
"(a + b)/(c + d) = (a − b)/(c + d)"
],
"Theo tính chất dãy tỉ số bằng nhau: a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d)."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Đẳng thức nào sau đây luôn đúng?",
[
"(a − b)²/(c − d)² = ab/(cd)",
"(a − b)²/(c − d)² = (a + b)/(c + d)²",
"(a − b)/(c − d) = ab/(cd)",
"(a − b)²/(c − d)² = a/d"
],
"Đặt a = bk, c = dk: (a − b)²/(c − d)² = b²(k − 1)²/(d²(k − 1)²) = b²/d²; ab/(cd) = b²k/(d²k) = b²/d². Hai vế bằng nhau."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Đẳng thức nào sau đây luôn đúng?",
[
"a²/(a² + 2b²) = c²/(c² + 2d²)",
"a²/(a² + 2b²) = c/(c + 2d)",
"a²/(a² + 2b²) = c²/(2c² + d²)",
"a/(a + 2b) = c²/(c² + 2d²)"
],
"Đặt a = bk, c = dk: vế trái = k²b²/((k² + 2)b²) = k²/(k² + 2); vế phải = k²d²/((k² + 2)d²) = k²/(k² + 2)."
],
[
"t7i",
3,
"Cho tỉ lệ thức a/b = c/d (các tỉ số đều có nghĩa). Đẳng thức nào sau đây luôn đúng?",
[
"(a/b)² · (c/d) = ((a + c)/(b + d))³",
"(a/b)² · (c/d) = ((a + c)/(b + d))²",
"(a/b) · (c/d) = ((a + c)/(b + d))³",
"(a/b)² · (c/d) = (a + c)³/(b + d)"
],
"Đặt a/b = c/d = k: vế trái = k² · k = k³; (a + c)/(b + d) = k nên vế phải = k³."
]
];
const MATH=MATH_RAW.map((r,i)=>({id:'m'+i,ch:r[0],lv:r[1],q:r[2],opts:r[3],ex:r[4],src:'toan',num:r[5]}));
// Đề mô phỏng: số câu lấy theo từng bài, giữ thứ tự bài như đề thật
const MATH_EXAMS={
  so:{name:'Đề mô phỏng Sở TP.HCM',min:120,plan:[['s1',2],['s2',2],['s3',2],['s4',2],['s5',1],['s6',2],['s7',3]]},
  ptnk:{name:'Đề mô phỏng PTNK (Toán chuyên)',min:150,plan:[['p1',2],['p2',2],['p3',2],['p4',2],['p5',2]]},
  ptnkc:{name:'Đề mô phỏng PTNK (Toán chung)',min:120,plan:[['t9a',2],['t9b',2],['t9c',2],['t9d',1],['t9e',2],['t9f',1],['s2',1],['s6',1],['p1',2],['s7',1]]}};
function mathDeck(chs,n){ const a=MATH.filter(q=>chs.includes(q.ch)); return shuffle(a.slice()).slice(0,n).map(prep); }
function mathExamDeck(k){ return MATH_EXAMS[k].plan.flatMap(([ch,n])=>shuffle(MATH.filter(q=>q.ch===ch)).slice(0,n)).map(prep); }
function mathPrac(deck,mk){ if(!deck.length){ toast('Chưa có câu hỏi ở phần này'); return; } PS={deck,i:0,ok:0,picked:null,mk,back:'math'}; go('practice'); }
function mathExam(deck,min){ if(!deck.length){ toast('Chưa có câu hỏi ở phần này'); return; } ES={deck,ans:Array(deck.length).fill(null),i:0,end:Date.now()+min*60000,done:false,back:'math'}; go('exam'); }
function viewMath(v){
  const p=curP(); const mach=DB.mathMode==='mach'; const tr=mach?machTrack(DB.mathMk||'k1'):(MATH_TR.find(t=>t.id===DB.mathTr)||MATH_TR[0]);
  const cnt=ch=>MATH.filter(q=>q.ch===ch).length;
  const pct=ch=>{ const r=p&&p.pr&&p.pr[ch]; return r&&r.n?Math.round(r.ok/r.n*100)+'% đúng ('+r.n+' câu)':'chưa luyện'; };
  const all=tr.chs.reduce((s,c)=>s+cnt(c),0);
  v.innerHTML=`<div class="card"><h2>📐 Toán · lộ trình đến tuyển sinh 10</h2>
   <p class="small muted" style="margin:0">Học từ HK2 lớp 7, qua lớp 8, lớp 9, rồi luyện theo cấu trúc đề tuyển sinh 10 của Sở GD&ĐT TP.HCM và Trường Phổ thông Năng khiếu. Câu tính phải ghi phép tính vào ô nháp rồi tự điền đáp số.</p>
   <div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn sm ${mach?'':'acc'}" data-mode="lop">📚 Theo lớp</button><button class="btn sm ${mach?'acc':''}" data-mode="mach">🧬 Theo mạch</button></div>
   <div class="row" style="margin-top:8px;flex-wrap:wrap">${mach?MATH_MACH.map(m=>`<button class="btn sm ${m.id===tr.id?'pri':''}" data-mk="${m.id}">${m.no} ${m.name}</button>`).join(''):MATH_TR.map(t=>`<button class="btn sm ${t.id===tr.id?'pri':''}" data-tr="${t.id}">${t.ic} ${t.name}</button>`).join('')}</div></div>
   ${mach?machMapHTML(tr.id)+machSumHTML(tr.id):''}
   ${mathRoadHTML(p)}${mathPlanHTML(tr,p)}
   <div class="card"><div class="row between"><h3 style="margin:0">${tr.ic} ${tr.name} <span class="small muted">(${all} câu)</span></h3></div>
   <div class="row" style="margin:10px 0;flex-wrap:wrap"><button class="btn pri" data-all="20">Luyện trộn cả chặng (20 câu)</button><button class="btn" data-ex="tr">📝 Kiểm tra chặng (20 câu, 45 phút)</button>
   ${tr.id==='ms'?'<button class="btn acc" data-mx="so">🏫 Đề mô phỏng Sở (14 câu, 120 phút)</button>':''}
   ${tr.id==='mp'?'<button class="btn acc" data-mx="ptnk">🎓 Đề mô phỏng PTNK chuyên (10 câu, 150 phút)</button><button class="btn acc" data-mx="ptnkc">🎓 Đề mô phỏng PTNK chung (15 câu, 120 phút)</button>':''}</div>
   ${tr.chs.map(c=>{ const m=MATH_CH[c]; return `<div class="row between" style="padding:10px 0;border-top:1px solid var(--line,#e5e5e5)"><div><b>${m.ic} ${m.name}</b><div class="small muted">${cnt(c)} câu · ${pct(c)}</div>${m.tip?`<details class="small" style="margin-top:4px"><summary class="muted" style="cursor:pointer">📘 Phương pháp giải</summary><div style="margin-top:4px">${esc(m.tip)}</div></details>`:''}</div><button class="btn sm" data-ch="${c}">Luyện 10 câu</button></div>`; }).join('')}
   <p class="small muted" style="margin:10px 0 0">Đề mô phỏng gồm câu tự soạn theo dạng bài của cấu trúc đề, chưa phải đề thật. Thầy cô gửi thêm đề để bổ sung ngân hàng.</p></div>`;
  $$('[data-tr]',v).forEach(b=>b.onclick=()=>{ DB.mathTr=b.dataset.tr; save(); viewMath(v); });
  $$('[data-mode]',v).forEach(b=>b.onclick=()=>{ DB.mathMode=b.dataset.mode; save(); viewMath(v); });
  $$('[data-mk]',v).forEach(b=>b.onclick=()=>{ DB.mathMk=b.dataset.mk; save(); viewMath(v); });
  mathPlanBind(v,tr);
  $$('[data-ch]',v).forEach(b=>b.onclick=()=>{ const chs=[b.dataset.ch]; const mk=()=>mathDeck(chs,10); mathPrac(mk(),mk); });
  $$('[data-all]',v).forEach(b=>b.onclick=()=>{ const mk=()=>mathDeck(tr.chs,20); mathPrac(mk(),mk); });
  $$('[data-ex]',v).forEach(b=>b.onclick=()=>mathExam(mathDeck(tr.chs,20),45));
  $$('[data-mx]',v).forEach(b=>b.onclick=()=>{ const k=b.dataset.mx; mathExam(mathExamDeck(k),MATH_EXAMS[k].min); });
}
