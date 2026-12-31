// ===================== TOÁN: LỘ TRÌNH HK2 LỚP 7 → TUYỂN SINH 10 (ĐỀ SỞ TP.HCM, PTNK) =====================
// Mỗi câu: [chương, mức, câu hỏi, [đúng, sai, sai, sai], lời giải, {n:[đáp số], l:[nhãn ô]}?]
// Câu có phần tử thứ 6 làm ở dạng tự điền đáp số + bắt buộc ghi phép tính (dùng chung với đề cương HK1).
const MATH_TR=[{"id": "m7", "name": "Toán 7 · HK2", "ic": "7️⃣", "chs": ["t7a", "t7f", "t7g", "t7h", "t7i", "t7j", "t7k", "t7b", "t7l", "t7m", "t7n", "t7o", "t7c", "t7d", "t7p", "h7a", "h7b", "h7c", "t7e", "t7q", "t7r"]}, {"id": "m8", "name": "Lớp 8", "ic": "8️⃣", "chs": ["t8a", "t8b", "t8c", "t8d", "t8e"]}, {"id": "m9", "name": "Lớp 9", "ic": "9️⃣", "chs": ["t9a", "t9b", "t9c", "t9d", "t9e", "t9f"]}, {"id": "ms", "name": "Đề Sở TP.HCM", "ic": "🏫", "chs": ["s1", "s2", "s3", "s4", "s5", "s6", "s7"]}, {"id": "mp", "name": "PTNK", "ic": "🎓", "chs": ["p1", "p2", "p3", "p4", "p5"]}];
const MATH_CH={"t7a": {"name": "Tỉ lệ thức · Dạng 1: Lập tỉ lệ thức", "ic": "①", "tip": "Từ ad = bc (a, b, c, d ≠ 0) lập được 4 tỉ lệ thức: a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Hai tỉ số lập thành tỉ lệ thức khi chúng bằng nhau.", "tr": "m7"}, "t7f": {"name": "Tỉ lệ thức · Dạng 2: Tìm số hạng chưa biết", "ic": "②", "tip": "Từ a/b = c/d suy ra ad = bc, nên a = bc/d, d = bc/a… Khi ẩn xuất hiện ở cả hai mẫu, tích chéo có thể ra bình phương: (x + p)² = m² cho hai nghiệm.", "tr": "m7"}, "t7g": {"name": "Tỉ lệ thức · Dạng 3: Tìm x, y, z (dãy tỉ số bằng nhau)", "ic": "③", "tip": "Có tổng/hiệu: x/a = y/b = z/c = (mx ± ny ± pz)/(ma ± nb ± pc). Có tích hoặc bình phương: đặt tỉ số chung bằng k (x = ak, y = bk…). Có ax = by = cz: chia cho BCNN(a, b, c).", "tr": "m7"}, "t7h": {"name": "Tỉ lệ thức · Dạng 4: Chia theo tỉ lệ, toán thực tế", "ic": "④", "tip": "Gọi ẩn, đặt điều kiện; lập dãy tỉ số từ đề (tỉ lệ thuận: x/a = y/b; tỉ lệ nghịch: ax = by); dùng tổng, hiệu đã biết để tìm tỉ số chung; đối chiếu điều kiện rồi kết luận.", "tr": "m7"}, "t7i": {"name": "Tỉ lệ thức · Dạng 5: Chứng minh tỉ lệ thức", "ic": "⑤", "tip": "Đặt a/b = c/d = k thì a = bk, c = dk. Thay vào hai vế, rút gọn: nếu hai vế ra cùng một biểu thức của k thì tỉ lệ thức đúng.", "tr": "m7"}, "t7j": {"name": "Đại lượng tỉ lệ thuận", "ic": "📈", "tip": "y tỉ lệ thuận với x khi y = kx (k ≠ 0): tỉ số y/x luôn bằng k. Khi đó x tỉ lệ thuận với y theo hệ số 1/k. Bài toán: tìm k từ một cặp giá trị rồi tính giá trị còn lại.", "tr": "m7"}, "t7k": {"name": "Đại lượng tỉ lệ nghịch", "ic": "📉", "tip": "y tỉ lệ nghịch với x khi y = a/x (a ≠ 0): tích x · y luôn bằng a. Bài toán: tích không đổi (số người × số ngày, vận tốc × thời gian); chia tỉ lệ nghịch thì đưa về ax = by = cz.", "tr": "m7"}, "t7b": {"name": "Biểu thức đại số, giá trị của biểu thức", "ic": "✖️", "tip": "Viết biểu thức từ lời: đọc kĩ thứ tự phép tính (tổng của bình phương khác bình phương của tổng). Tính giá trị: thay số vào, số âm đặt trong ngoặc, tính lũy thừa trước rồi nhân, chia, cộng, trừ.", "tr": "m7"}, "t7l": {"name": "Đa thức một biến: thu gọn, bậc, hệ số", "ic": "🧮", "tip": "Thu gọn: cộng các hạng tử cùng lũy thừa của x, rồi sắp xếp theo lũy thừa giảm. Bậc = số mũ lớn nhất (sau khi thu gọn); hệ số cao nhất = hệ số của hạng tử đó; hệ số tự do = hạng tử không chứa x.", "tr": "m7"}, "t7m": {"name": "Cộng, trừ đa thức một biến", "ic": "➕", "tip": "Đặt các hạng tử cùng bậc thẳng cột rồi cộng (trừ) hệ số. Khi trừ, đổi dấu TẤT CẢ hạng tử của đa thức trừ. Tìm đa thức chưa biết: chuyển vế như với số.", "tr": "m7"}, "t7n": {"name": "Nhân, chia đa thức một biến", "ic": "✳️", "tip": "Nhân: nhân mỗi hạng tử của đa thức này với mỗi hạng tử của đa thức kia (cộng số mũ), rồi thu gọn. Chia: đặt tính như chia số; số dư khi chia P(x) cho x − a bằng P(a).", "tr": "m7"}, "t7o": {"name": "Nghiệm của đa thức một biến", "ic": "🎯", "tip": "a là nghiệm của P(x) khi P(a) = 0. Đa thức bậc nhất ax + b có nghiệm x = −b/a. Viết được thành tích thì cho từng nhân tử bằng 0. Biểu thức luôn dương (như x² + 1) thì vô nghiệm.", "tr": "m7"}, "t7c": {"name": "Biến cố & xác suất", "ic": "🎲", "tip": "Biến cố chắc chắn có xác suất 1, không thể có xác suất 0, ngẫu nhiên nằm giữa 0 và 1. Khi các kết quả khả năng như nhau: xác suất = số kết quả thuận lợi : tổng số kết quả.", "tr": "m7"}, "t7d": {"name": "Tam giác: góc – cạnh, đường vuông góc – đường xiên, bất đẳng thức tam giác", "ic": "📐", "tip": "Góc đối diện cạnh lớn hơn thì lớn hơn (và ngược lại). Đường vuông góc ngắn hơn đường xiên; đường xiên có hình chiếu lớn hơn thì lớn hơn. Mỗi cạnh nhỏ hơn tổng và lớn hơn hiệu hai cạnh kia.", "tr": "m7"}, "t7p": {"name": "Tam giác: các đường đồng quy", "ic": "🔺", "tip": "Trung tuyến → trọng tâm G, AG = 2/3 AM. Phân giác → điểm cách đều ba cạnh. Trung trực → điểm cách đều ba đỉnh. Đường cao → trực tâm H; tam giác nhọn có ∠BHC = 180° − ∠A. Tam giác cân: trung tuyến ứng với đáy cũng là đường cao, phân giác, trung trực.", "tr": "m7"}, "h7a": {"name": "Chứng minh hình · Tam giác bằng nhau, tam giác cân", "ic": "✍️", "tip": "Trình bày 3 bước: “Xét ΔABC và ΔDEF có: … (lí do từng cặp)” → “Do đó ΔABC = ΔDEF (trường hợp …)” → “Suy ra … (cạnh, góc tương ứng)”. Muốn chứng minh hai đoạn hoặc hai góc bằng nhau, hãy tìm hai tam giác chứa chúng.", "tr": "m7"}, "h7b": {"name": "Chứng minh hình · Đường đồng quy, trung trực, phân giác", "ic": "✍️", "tip": "Nhận ra điểm đặc biệt: giao hai trung tuyến là trọng tâm (chia 2 : 1), giao hai đường cao là trực tâm (đường thứ ba cũng vuông góc), giao hai phân giác cách đều ba cạnh, giao hai trung trực cách đều ba đỉnh. Kéo dài trung tuyến gấp đôi để tạo tam giác bằng nhau.", "tr": "m7"}, "h7c": {"name": "Chứng minh hình · Bài tổng hợp kiểu đề thi", "ic": "🏆", "tip": "Ý a thường là tam giác bằng nhau hoặc tam giác cân; ý b dùng kết quả ý a; ý c cần nhìn ra trực tâm, trung trực hoặc vẽ thêm hình. Ghi rõ lí do từng bước vì đề thi chấm theo bước.", "tr": "m7"}, "t7e": {"name": "Hình hộp chữ nhật, hình lập phương", "ic": "🧊", "tip": "Hộp chữ nhật: 8 đỉnh, 12 cạnh, 6 mặt; V = a · b · c, Sxq = 2(a + b) · c, Stp = Sxq + 2ab. Lập phương: V = a³, Stp = 6a²; cạnh gấp k lần thì diện tích gấp k² lần, thể tích gấp k³ lần. Hình khai triển: hai ô cách nhau một ô trên cùng hàng là hai mặt đối diện.", "tr": "m7"}, "t7q": {"name": "Hình lăng trụ đứng tam giác, tứ giác", "ic": "🔺", "tip": "Mặt bên là hình chữ nhật. Sxq = chu vi đáy · h; Stp = Sxq + 2 · S đáy; V = S đáy · h. Tìm đúng hình đáy (tam giác, hình thang, hình thoi) rồi tính diện tích đáy trước. Lều, mương, khối bê tông, mái nhà đều là lăng trụ đứng.", "tr": "m7"}, "t7r": {"name": "Hình khối: toán thực tế và nâng cao", "ic": "🏗️", "tip": "Đổi đơn vị trước: 1 dm³ = 1 lít, 1 m³ = 1000 lít. Bể: thời gian = thể tích : lưu lượng; mực nước = thể tích : diện tích đáy; vật chìm làm nước dâng đúng bằng thể tích vật. Sơn, lát gạch: tính diện tích các mặt cần làm, mua vật liệu thì làm tròn lên.", "tr": "m7"}, "t8a": {"name": "Đa thức, hằng đẳng thức, nhân tử", "ic": "🧮", "tip": "", "tr": "m8"}, "t8b": {"name": "Phân thức đại số", "ic": "➗", "tip": "", "tr": "m8"}, "t8c": {"name": "Phương trình & hàm số bậc nhất", "ic": "📈", "tip": "", "tr": "m8"}, "t8d": {"name": "Pythagore, tứ giác, Thales, đồng dạng", "ic": "📐", "tip": "", "tr": "m8"}, "t8e": {"name": "Dữ liệu & xác suất", "ic": "📊", "tip": "", "tr": "m8"}, "t9a": {"name": "Hệ phương trình & bất phương trình", "ic": "⚖️", "tip": "", "tr": "m9"}, "t9b": {"name": "Căn thức", "ic": "√", "tip": "", "tr": "m9"}, "t9c": {"name": "Hàm số y = ax², PT bậc hai, Viète", "ic": "📉", "tip": "", "tr": "m9"}, "t9d": {"name": "Tỉ số lượng giác & hệ thức lượng", "ic": "📏", "tip": "", "tr": "m9"}, "t9e": {"name": "Đường tròn", "ic": "⭕", "tip": "", "tr": "m9"}, "t9f": {"name": "Hình trụ, nón, cầu & thống kê", "ic": "🥫", "tip": "", "tr": "m9"}, "s1": {"name": "Bài 1 · Hàm số y = ax²", "ic": "📉", "tip": "", "tr": "ms"}, "s2": {"name": "Bài 2 · PT bậc hai & Viète", "ic": "🔢", "tip": "", "tr": "ms"}, "s3": {"name": "Bài 3 · Xác suất, thống kê thực tế", "ic": "🎲", "tip": "", "tr": "ms"}, "s4": {"name": "Bài 4 · Toán thực tế với biểu thức", "ic": "💰", "tip": "", "tr": "ms"}, "s5": {"name": "Bài 5 · Hình học thực tế", "ic": "🥫", "tip": "", "tr": "ms"}, "s6": {"name": "Bài 6 · PT, hệ PT, BPT thực tế", "ic": "⚖️", "tip": "", "tr": "ms"}, "s7": {"name": "Bài 7 · Hình học phẳng, đường tròn", "ic": "⭕", "tip": "", "tr": "ms"}, "p1": {"name": "Đại số: biến đổi, PT, hệ, Viète", "ic": "🧮", "tip": "", "tr": "mp"}, "p2": {"name": "Bất đẳng thức & cực trị", "ic": "📈", "tip": "", "tr": "mp"}, "p3": {"name": "Số học", "ic": "🔢", "tip": "", "tr": "mp"}, "p4": {"name": "Tổ hợp: Dirichlet, đếm", "ic": "🧩", "tip": "", "tr": "mp"}, "p5": {"name": "Hình học nâng cao", "ic": "⭕", "tip": "", "tr": "mp"}, "x1": {"name": "Câu nối ① Đại số 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x2": {"name": "Câu nối ② Tỉ số 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x3": {"name": "Câu nối ③ Hàm số 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x4": {"name": "Câu nối ④ Phương trình 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x5": {"name": "Câu nối ⑤ Hình phẳng 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x6": {"name": "Câu nối ⑥ Hình khối 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}, "x7": {"name": "Câu nối ⑦ Xác suất 7 → 8 → 9", "ic": "🔗", "tip": "Bài dùng kiến thức của nhiều lớp trong cùng một mạch. Nhận ra bài thuộc phần nào của lớp 7, 8, 9 rồi nối các bước lại.", "tr": "mx"}};
const MATH_MACH=[{"id": "k1", "no": "①", "name": "Đại số, biến đổi", "chs": ["t7b", "t7l", "t7m", "t7n", "t7o", "t8a", "t8b", "t9b", "t9c", "s2", "x1", "p1", "p2", "p3"], "core": "Biến đổi tương đương: viết một biểu thức thành dạng khác bằng nó để dễ tính, dễ giải.", "g": ["Lớp 7: biểu thức đại số, đa thức một biến, nghiệm của đa thức.", "Lớp 8: hằng đẳng thức, phân tích nhân tử, phân thức.", "Lớp 9: căn thức, phương trình bậc hai, Viète (Bài 2 đề Sở)."], "ex": "x² − 4: lớp 7 tìm nghiệm ±2; lớp 8 viết (x − 2)(x + 2); lớp 9 giải x² = 4 và dùng Viète cho phương trình bậc hai."}, {"id": "k2", "no": "②", "name": "Tỉ số, tỉ lệ", "chs": ["t7a", "t7f", "t7g", "t7h", "t7i", "t8d", "t9d", "x2"], "core": "So sánh hai đại lượng bằng tỉ số; khi nhiều tỉ số bằng nhau thì đặt chung bằng k.", "g": ["Lớp 7: tỉ lệ thức, dãy tỉ số bằng nhau, chia theo tỉ lệ.", "Lớp 8: định lí Thales, tam giác đồng dạng (các cạnh tỉ lệ).", "Lớp 9: tỉ số lượng giác sin, cos, tan; hệ thức lượng trong tam giác vuông."], "ex": "DE ∥ BC thì AD/AB = DE/BC (lớp 8) là một tỉ lệ thức (lớp 7); tan B = AC/AB (lớp 9) cũng là một tỉ số giữa hai cạnh."}, {"id": "k3", "no": "③", "name": "Hàm số", "chs": ["t7j", "t7k", "t8c", "s1", "x3"], "core": "Một đại lượng thay đổi theo đại lượng kia; mỗi x cho đúng một y, vẽ được thành đồ thị.", "g": ["Lớp 7: đại lượng tỉ lệ thuận y = kx, tỉ lệ nghịch y = a/x (học trong Tỉ lệ thức · Dạng 4).", "Lớp 8: hàm số bậc nhất y = ax + b, hệ số góc, đồ thị là đường thẳng.", "Lớp 9: hàm số y = ax², parabol, giao điểm parabol và đường thẳng (Bài 1 đề Sở)."], "ex": "Tiền taxi y = 10x + 12 là hàm bậc nhất; tìm giao điểm của y = x² và y = 2x + 3 là giải phương trình bậc hai x² − 2x − 3 = 0."}, {"id": "k4", "no": "④", "name": "Phương trình, toán thực tế", "chs": ["t9a", "s4", "s6", "x4"], "core": "Gọi ẩn và đặt điều kiện → lập phương trình (hệ phương trình) → giải → đối chiếu điều kiện, trả lời.", "g": ["Lớp 7: tìm x trong tỉ lệ thức, bài toán chia theo tỉ lệ.", "Lớp 8: phương trình bậc nhất, giải bài toán bằng cách lập phương trình.", "Lớp 9: hệ phương trình, bất phương trình, phương trình bậc hai thực tế (Bài 4, 6 đề Sở)."], "ex": "\"Chia 180 kg theo tỉ lệ 4 : 5\" (lớp 7) và \"tổng 40, hiệu 8\" (hệ phương trình lớp 9) đều theo đúng 4 bước gọi ẩn – lập – giải – kết luận."}, {"id": "k5", "no": "⑤", "name": "Hình học phẳng", "chs": ["t7d", "t7p", "h7a", "h7b", "h7c", "t9e", "s7", "x5", "p5"], "core": "Chứng minh qua tam giác: tam giác bằng nhau, đồng dạng, vuông; góc và cạnh liên hệ với nhau.", "g": ["Lớp 7: tam giác bằng nhau, quan hệ cạnh – góc, các đường đồng quy trong tam giác.", "Lớp 8: tứ giác, định lí Pythagore (luyện ở mạch ② và trong chặng Lớp 8).", "Lớp 9: đường tròn, góc nội tiếp, tứ giác nội tiếp, tiếp tuyến (Bài 7 đề Sở)."], "ex": "Tiếp tuyến vuông góc bán kính (lớp 9) tạo tam giác vuông, nên tính độ dài tiếp tuyến bằng Pythagore (lớp 8)."}, {"id": "k6", "no": "⑥", "name": "Hình khối", "chs": ["t7e", "t7q", "t7r", "t9f", "s5", "x6"], "core": "Hình thẳng đứng: V = S đáy × h; hình nhọn (chóp, nón): V = 1/3 S đáy × h.", "g": ["Lớp 7: hình hộp chữ nhật, lập phương, lăng trụ đứng.", "Lớp 8: hình chóp tam giác đều, tứ giác đều.", "Lớp 9: hình trụ, hình nón, hình cầu (Bài 5 đề Sở)."], "ex": "Lăng trụ ↔ hình chóp, hình trụ ↔ hình nón: cùng đáy, cùng chiều cao thì thể tích hình nhọn bằng 1/3."}, {"id": "k7", "no": "⑦", "name": "Thống kê, xác suất", "chs": ["t7c", "t8e", "s3", "x7", "p4"], "core": "Đếm khả năng: xác suất = số kết quả thuận lợi : số kết quả có thể (khi các kết quả như nhau).", "g": ["Lớp 7: biến cố chắc chắn, không thể, ngẫu nhiên; xác suất đơn giản.", "Lớp 8: xác suất thực nghiệm, thu thập và biểu diễn dữ liệu.", "Lớp 9: tần số, tần số tương đối, không gian mẫu (Bài 3 đề Sở)."], "ex": "Gieo hai đồng xu: liệt kê không gian mẫu {NN, NS, SN, SS} (lớp 9) rồi đếm như lớp 7: P(hai mặt ngửa) = 1/4."}];
const MATH_PROOF=[{"id": "A1", "grp": "A", "lv": 2, "title": "Tam giác cân và trung điểm cạnh đáy", "de": ["Cho tam giác ABC cân tại A, M là trung điểm của BC.", "a) Chứng minh ΔABM = ΔACM.", "b) Chứng minh AM ⊥ BC.", "c) Kẻ MH ⊥ AB (H ∈ AB), MK ⊥ AC (K ∈ AC). Chứng minh MH = MK."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 188\" width=\"260\" height=\"188\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"130.0\" y1=\"22.0\" x2=\"22.0\" y2=\"166.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"166.0\" x2=\"238.0\" y2=\"166.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"166.0\" x2=\"130.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"22.0\" x2=\"130.0\" y2=\"166.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"166.0\" x2=\"60.9\" y2=\"114.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"166.0\" x2=\"199.1\" y2=\"114.2\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"130.0,159.0 137.0,159.0 137.0,166.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"66.5,118.4 70.7,112.8 65.1,108.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"193.5,118.4 189.3,112.8 194.9,108.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"79.2\" y1=\"96.4\" x2=\"72.8\" y2=\"91.6\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"187.2\" y1=\"91.6\" x2=\"180.8\" y2=\"96.4\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"74.2\" y1=\"162.0\" x2=\"74.2\" y2=\"170.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"77.8\" y1=\"162.0\" x2=\"77.8\" y2=\"170.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"182.2\" y1=\"162.0\" x2=\"182.2\" y2=\"170.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"185.8\" y1=\"162.0\" x2=\"185.8\" y2=\"170.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"130.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"130.0\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"166.0\" r=\"1.8\" fill=\"#222\"/><text x=\"11.7\" y=\"173.9\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"238.0\" cy=\"166.0\" r=\"1.8\" fill=\"#222\"/><text x=\"248.3\" y=\"173.9\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"130.0\" cy=\"166.0\" r=\"1.8\" fill=\"#222\"/><text x=\"130.0\" y=\"181.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"60.9\" cy=\"114.2\" r=\"1.8\" fill=\"#222\"/><text x=\"50.0\" y=\"116.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"199.1\" cy=\"114.2\" r=\"1.8\" fill=\"#222\"/><text x=\"210.0\" y=\"116.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">K</text></svg>", "sol": [["a", ["Xét ΔABM và ΔACM có:", "AB = AC (ΔABC cân tại A)", "MB = MC (M là trung điểm BC)", "AM là cạnh chung", "Do đó ΔABM = ΔACM (c.c.c)."]], ["b", ["Từ câu a: ∠AMB = ∠AMC (hai góc tương ứng).", "Mà ∠AMB + ∠AMC = 180° (hai góc kề bù)", "nên ∠AMB = ∠AMC = 90°, tức AM ⊥ BC."]], ["c", ["Xét ΔMHB vuông tại H và ΔMKC vuông tại K có:", "MB = MC (giả thiết)", "∠B = ∠C (ΔABC cân tại A)", "Do đó ΔMHB = ΔMKC (cạnh huyền – góc nhọn), suy ra MH = MK."]]], "ext": "Lớp 8 (định lí Pythagore): nếu AB = 10 cm, BC = 12 cm thì BM = 6 cm, AM² = AB² − BM² = 100 − 36 = 64, nên AM = 8 cm."}, {"id": "A2", "grp": "A", "lv": 2, "title": "Tia phân giác và điểm lấy trên cạnh", "de": ["Cho tam giác ABC có AB < AC. Tia phân giác của góc A cắt BC tại D. Trên cạnh AC lấy điểm E sao cho AE = AB.", "a) Chứng minh ΔABD = ΔAED.", "b) Chứng minh DB = DE.", "c) Gọi I là giao điểm của AD và BE. Chứng minh AD ⊥ BE và I là trung điểm của BE."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 152\" width=\"260\" height=\"152\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"94.0\" y1=\"22.0\" x2=\"22.0\" y2=\"130.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"130.0\" x2=\"238.0\" y2=\"130.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"130.0\" x2=\"94.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"94.0\" y1=\"22.0\" x2=\"112.5\" y2=\"130.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"112.5\" y1=\"130.0\" x2=\"197.8\" y2=\"99.9\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"130.0\" x2=\"197.8\" y2=\"99.9\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"108.7,108.0 115.6,106.9 116.8,113.8\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"61.3\" y1=\"78.2\" x2=\"54.7\" y2=\"73.8\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"148.3\" y1=\"57.7\" x2=\"143.5\" y2=\"64.1\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"94.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"89.7\" y=\"15.9\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"130.0\" r=\"1.8\" fill=\"#222\"/><text x=\"11.3\" y=\"136.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"238.0\" cy=\"130.0\" r=\"1.8\" fill=\"#222\"/><text x=\"248.7\" y=\"136.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"112.5\" cy=\"130.0\" r=\"1.8\" fill=\"#222\"/><text x=\"106.5\" y=\"143.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"197.8\" cy=\"99.9\" r=\"1.8\" fill=\"#222\"/><text x=\"208.8\" y=\"103.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text><circle cx=\"109.9\" cy=\"114.9\" r=\"1.8\" fill=\"#222\"/><text x=\"100.3\" y=\"124.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">I</text></svg>", "sol": [["a", ["Xét ΔABD và ΔAED có:", "AB = AE (giả thiết)", "∠BAD = ∠EAD (AD là tia phân giác góc A)", "AD là cạnh chung", "Do đó ΔABD = ΔAED (c.g.c)."]], ["b", ["Từ câu a suy ra DB = DE (hai cạnh tương ứng)."]], ["c", ["Xét ΔABI và ΔAEI có: AB = AE, ∠BAI = ∠EAI, AI chung, nên ΔABI = ΔAEI (c.g.c).", "Suy ra IB = IE (I là trung điểm BE) và ∠AIB = ∠AIE.", "Mà ∠AIB + ∠AIE = 180° nên ∠AIB = 90°, tức AD ⊥ BE.", "(Cách khác: AB = AE và DB = DE nên AD là đường trung trực của BE.)"]]], "ext": "Lớp 8 (tính chất đường phân giác): DB/DC = AB/AC. Nếu AB = 6 cm, AC = 9 cm, BC = 10 cm thì DB = 10 · 6/15 = 4 cm."}, {"id": "A3", "grp": "A", "lv": 2, "title": "Tam giác vuông, lấy điểm sao cho BD = BA", "de": ["Cho tam giác ABC vuông tại A (AB < AC). Trên cạnh BC lấy điểm D sao cho BD = BA. Đường thẳng vuông góc với BC tại D cắt AC tại E.", "a) Chứng minh ΔABE = ΔDBE.", "b) Chứng minh BE là tia phân giác của góc ABC và BE là đường trung trực của AD.", "c) So sánh AE và EC."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 206\" width=\"260\" height=\"206\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"22.0\" y1=\"184.0\" x2=\"22.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"238.0\" y2=\"184.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"184.0\" x2=\"22.0\" y2=\"184.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"103.0\" y2=\"184.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"151.6\" y1=\"119.2\" x2=\"103.0\" y2=\"184.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"184.0\" x2=\"151.6\" y2=\"119.2\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"22.0,177.0 29.0,177.0 29.0,184.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"147.4,124.8 153.0,129.0 157.2,123.4\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"26.0\" y1=\"103.0\" x2=\"18.0\" y2=\"103.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"89.2\" y1=\"67.4\" x2=\"84.4\" y2=\"73.8\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"22.0\" cy=\"184.0\" r=\"1.8\" fill=\"#222\"/><text x=\"12.3\" y=\"193.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"15.5\" y=\"17.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"238.0\" cy=\"184.0\" r=\"1.8\" fill=\"#222\"/><text x=\"248.4\" y=\"191.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"151.6\" cy=\"119.2\" r=\"1.8\" fill=\"#222\"/><text x=\"161.7\" y=\"118.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"103.0\" cy=\"184.0\" r=\"1.8\" fill=\"#222\"/><text x=\"102.0\" y=\"199.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text></svg>", "sol": [["a", ["Xét ΔABE vuông tại A và ΔDBE vuông tại D có:", "BE là cạnh huyền chung", "BA = BD (giả thiết)", "Do đó ΔABE = ΔDBE (cạnh huyền – cạnh góc vuông)."]], ["b", ["Từ câu a: ∠ABE = ∠DBE nên BE là tia phân giác của góc ABC.", "Cũng từ câu a: EA = ED; lại có BA = BD.", "Vậy B và E cùng cách đều A và D, nên BE là đường trung trực của AD."]], ["c", ["Từ câu a: AE = DE.", "Tam giác EDC vuông tại D nên cạnh huyền EC là cạnh lớn nhất: DE < EC.", "Vậy AE < EC."]]], "ext": "Lớp 8: nếu AB = 6 cm, AC = 8 cm thì BC = 10 cm, DC = 4 cm. Đặt AE = DE = x thì EC = 8 − x; trong ΔEDC vuông: x² + 4² = (8 − x)², giải ra x = 3 cm."}, {"id": "A4", "grp": "A", "lv": 3, "title": "Kéo dài cạnh đáy của tam giác cân", "de": ["Cho tam giác ABC cân tại A. Trên tia đối của tia BC lấy điểm M, trên tia đối của tia CB lấy điểm N sao cho BM = CN.", "a) Chứng minh tam giác AMN cân.", "b) Kẻ BH ⊥ AM (H ∈ AM), CK ⊥ AN (K ∈ AN). Chứng minh BH = CK.", "c) Chứng minh AH = AK và HK // BC."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 137\" width=\"260\" height=\"137\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"130.0\" y1=\"22.0\" x2=\"83.7\" y2=\"114.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"22.0\" x2=\"176.3\" y2=\"114.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"114.6\" x2=\"238.0\" y2=\"114.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"22.0\" x2=\"22.0\" y2=\"114.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"22.0\" x2=\"238.0\" y2=\"114.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"83.7\" y1=\"114.6\" x2=\"57.6\" y2=\"84.1\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"176.3\" y1=\"114.6\" x2=\"202.4\" y2=\"84.1\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"57.6\" y1=\"84.1\" x2=\"202.4\" y2=\"84.1\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"62.1,89.4 67.4,84.8 62.9,79.5\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"197.9,89.4 192.6,84.8 197.1,79.5\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"110.4\" y1=\"70.1\" x2=\"103.3\" y2=\"66.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"156.7\" y1=\"66.5\" x2=\"149.6\" y2=\"70.1\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"51.1\" y1=\"110.6\" x2=\"51.1\" y2=\"118.6\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"54.6\" y1=\"110.6\" x2=\"54.6\" y2=\"118.6\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"205.4\" y1=\"110.6\" x2=\"205.4\" y2=\"118.6\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"208.9\" y1=\"110.6\" x2=\"208.9\" y2=\"118.6\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"130.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"130.0\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"83.7\" cy=\"114.6\" r=\"1.8\" fill=\"#222\"/><text x=\"73.8\" y=\"123.3\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"176.3\" cy=\"114.6\" r=\"1.8\" fill=\"#222\"/><text x=\"186.2\" y=\"123.3\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"22.0\" cy=\"114.6\" r=\"1.8\" fill=\"#222\"/><text x=\"11.2\" y=\"120.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"238.0\" cy=\"114.6\" r=\"1.8\" fill=\"#222\"/><text x=\"248.8\" y=\"120.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">N</text><circle cx=\"57.6\" cy=\"84.1\" r=\"1.8\" fill=\"#222\"/><text x=\"46.7\" y=\"86.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"202.4\" cy=\"84.1\" r=\"1.8\" fill=\"#222\"/><text x=\"213.3\" y=\"86.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">K</text></svg>", "sol": [["a", ["∠ABC = ∠ACB (ΔABC cân) nên hai góc kề bù với chúng bằng nhau: ∠ABM = ∠ACN.", "Xét ΔABM và ΔACN có: AB = AC, ∠ABM = ∠ACN, BM = CN.", "Do đó ΔABM = ΔACN (c.g.c), suy ra AM = AN, tức ΔAMN cân tại A."]], ["b", ["Xét ΔBHM vuông tại H và ΔCKN vuông tại K có:", "BM = CN (giả thiết), ∠M = ∠N (ΔAMN cân tại A)", "Do đó ΔBHM = ΔCKN (cạnh huyền – góc nhọn), suy ra BH = CK."]], ["c", ["Từ câu b: HM = KN. Mà AM = AN nên AH = AM − HM = AN − KN = AK.", "ΔAHK cân tại A nên ∠AHK = (180° − ∠A)/2; ΔAMN cân tại A nên ∠AMN = (180° − ∠A)/2.", "Vậy ∠AHK = ∠AMN, hai góc này ở vị trí đồng vị nên HK // MN, tức HK // BC."]]], "ext": "Lớp 9: gọi O là giao điểm của HB và KC. Vì ∠AHO = ∠AKO = 90° nên bốn điểm A, H, O, K cùng nằm trên đường tròn đường kính AO."}, {"id": "A5", "grp": "A", "lv": 2, "title": "Kéo dài trung tuyến gấp đôi", "de": ["Cho tam giác ABC vuông tại A, M là trung điểm của BC. Trên tia đối của tia MA lấy điểm D sao cho MD = MA.", "a) Chứng minh ΔAMB = ΔDMC.", "b) Chứng minh AB // CD và CD ⊥ AC.", "c) Chứng minh ΔABC = ΔCDA, từ đó suy ra AM = BC/2."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 198\" width=\"260\" height=\"198\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"22.0\" y1=\"176.3\" x2=\"22.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"238.0\" y2=\"176.3\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"176.3\" x2=\"22.0\" y2=\"176.3\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"176.3\" x2=\"238.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"176.3\" x2=\"238.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"238.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"22.0,169.3 29.0,169.3 29.0,176.3\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"231.0,176.3 231.0,169.3 238.0,169.3\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"78.3\" y1=\"57.3\" x2=\"73.7\" y2=\"63.8\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"186.3\" y1=\"134.5\" x2=\"181.7\" y2=\"141.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"72.3\" y1=\"135.5\" x2=\"76.9\" y2=\"142.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"75.1\" y1=\"133.4\" x2=\"79.7\" y2=\"140.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"180.3\" y1=\"58.3\" x2=\"184.9\" y2=\"64.8\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"183.1\" y1=\"56.3\" x2=\"187.7\" y2=\"62.8\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"22.0\" cy=\"176.3\" r=\"1.8\" fill=\"#222\"/><text x=\"13.0\" y=\"186.7\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"13.0\" y=\"19.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"238.0\" cy=\"176.3\" r=\"1.8\" fill=\"#222\"/><text x=\"247.0\" y=\"186.7\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"130.0\" cy=\"99.1\" r=\"1.8\" fill=\"#222\"/><text x=\"130.0\" y=\"103.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"238.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"247.0\" y=\"19.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text></svg>", "sol": [["a", ["Xét ΔAMB và ΔDMC có:", "MA = MD (giả thiết), ∠AMB = ∠DMC (đối đỉnh), MB = MC (M là trung điểm BC)", "Do đó ΔAMB = ΔDMC (c.g.c)."]], ["b", ["Từ câu a: ∠BAM = ∠CDM, hai góc này ở vị trí so le trong nên AB // CD.", "Mà AB ⊥ AC nên CD ⊥ AC."]], ["c", ["Xét ΔABC và ΔCDA có: AB = CD (từ câu a), ∠BAC = ∠DCA = 90°, AC chung.", "Do đó ΔABC = ΔCDA (c.g.c), suy ra BC = DA.", "Mà AM = AD/2 nên AM = BC/2."]]], "ext": "Lớp 8: tứ giác ABDC là hình chữ nhật. Kết quả “trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền” dùng rất nhiều ở lớp 9. Nếu AB = 6 cm, AC = 8 cm thì BC = 10 cm và AM = 5 cm."}, {"id": "A6", "grp": "A", "lv": 3, "title": "Đường cao và điểm đối xứng", "de": ["Cho tam giác ABC nhọn có AB < AC, đường cao AH. Trên tia đối của tia HA lấy điểm D sao cho HD = HA.", "a) Chứng minh BC là đường trung trực của AD và ΔABC = ΔDBC.", "b) Chứng minh HB < HC.", "c) So sánh ∠BAH và ∠CAH."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 141 210\" width=\"141\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"56.6\" y1=\"22.0\" x2=\"22.0\" y2=\"105.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"105.0\" x2=\"118.8\" y2=\"105.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"118.8\" y1=\"105.0\" x2=\"56.6\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"56.6\" y1=\"22.0\" x2=\"56.6\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"105.0\" x2=\"56.6\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"118.8\" y1=\"105.0\" x2=\"56.6\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"56.6,98.0 63.6,98.0 63.6,105.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"60.6\" y1=\"63.5\" x2=\"52.6\" y2=\"63.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"60.6\" y1=\"146.5\" x2=\"52.6\" y2=\"146.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"56.6\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"55.9\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"105.0\" r=\"1.8\" fill=\"#222\"/><text x=\"11.0\" y=\"109.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"118.8\" cy=\"105.0\" r=\"1.8\" fill=\"#222\"/><text x=\"129.8\" y=\"109.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"56.6\" cy=\"105.0\" r=\"1.8\" fill=\"#222\"/><text x=\"45.6\" y=\"109.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"56.6\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"55.9\" y=\"203.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text></svg>", "sol": [["a", ["BC ⊥ AD tại H và HA = HD nên BC là đường trung trực của AD.", "Suy ra BA = BD, CA = CD (điểm trên trung trực cách đều hai đầu đoạn thẳng).", "Xét ΔABC và ΔDBC có: BA = BD, CA = CD, BC chung, nên ΔABC = ΔDBC (c.c.c)."]], ["b", ["AB, AC là hai đường xiên kẻ từ A đến BC, HB, HC là hình chiếu tương ứng.", "AB < AC nên HB < HC (đường xiên nhỏ hơn thì hình chiếu nhỏ hơn)."]], ["c", ["AB < AC nên ∠C < ∠B (góc đối diện cạnh nhỏ hơn thì nhỏ hơn).", "Trong ΔABH vuông: ∠BAH = 90° − ∠B; trong ΔACH vuông: ∠CAH = 90° − ∠C.", "Vì ∠C < ∠B nên ∠BAH < ∠CAH."]]], "ext": "Lớp 8: nếu AB = 13 cm, AC = 15 cm, BC = 14 cm thì từ AB² − HB² = AC² − HC² tính được HB = 5 cm, AH = 12 cm; diện tích tứ giác ABDC = 2 · (14 · 12 : 2) = 168 cm²."}, {"id": "A7", "grp": "A", "lv": 3, "title": "Điểm trên tia phân giác của một góc", "de": ["Cho góc nhọn xOy, M là một điểm trên tia phân giác Ot của góc đó. Kẻ MA ⊥ Ox (A ∈ Ox), MB ⊥ Oy (B ∈ Oy).", "a) Chứng minh MA = MB và OA = OB.", "b) Chứng minh OM là đường trung trực của AB.", "c) Tia AM cắt Oy tại C, tia BM cắt Ox tại D. Chứng minh MC = MD và tam giác OCD cân."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 229 210\" width=\"229\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"22.0\" y1=\"188.0\" x2=\"206.7\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"103.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"93.7\" y2=\"143.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"93.7\" y1=\"188.0\" x2=\"93.7\" y2=\"41.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"53.4\" y1=\"123.6\" x2=\"185.6\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"93.7\" y1=\"188.0\" x2=\"53.4\" y2=\"123.6\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"86.7,188.0 86.7,181.0 93.7,181.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"50.4,129.8 56.7,132.9 59.7,126.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"22.0\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"12.7\" y=\"197.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">O</text><text x=\"216.4\" y=\"197.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">x</text><text x=\"102.6\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">y</text><circle cx=\"93.7\" cy=\"143.2\" r=\"1.8\" fill=\"#222\"/><text x=\"84.4\" y=\"153.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"93.7\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"91.1\" y=\"202.7\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"53.4\" cy=\"123.6\" r=\"1.8\" fill=\"#222\"/><text x=\"42.7\" y=\"125.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"93.7\" cy=\"41.0\" r=\"1.8\" fill=\"#222\"/><text x=\"92.2\" y=\"34.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"185.6\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"194.7\" y=\"198.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text></svg>", "sol": [["a", ["Xét ΔOAM vuông tại A và ΔOBM vuông tại B có:", "OM là cạnh huyền chung, ∠AOM = ∠BOM (Ot là tia phân giác)", "Do đó ΔOAM = ΔOBM (cạnh huyền – góc nhọn), suy ra MA = MB và OA = OB."]], ["b", ["OA = OB và MA = MB nên O và M cùng cách đều A và B.", "Vậy OM là đường trung trực của AB."]], ["c", ["Xét ΔAMD vuông tại A và ΔBMC vuông tại B có:", "MA = MB (câu a), ∠AMD = ∠BMC (đối đỉnh)", "Do đó ΔAMD = ΔBMC (g.c.g), suy ra MD = MC và AD = BC.", "Mà OA = OB nên OD = OA + AD = OB + BC = OC, tức ΔOCD cân tại O."]]], "ext": "Lớp 9: ∠OAM = ∠OBM = 90° nên bốn điểm O, A, M, B cùng nằm trên đường tròn đường kính OM."}, {"id": "A8", "grp": "A", "lv": 2, "title": "Tam giác vuông có một góc 60°", "de": ["Cho tam giác ABC vuông tại A có ∠B = 60°. Trên cạnh BC lấy điểm D sao cho BD = BA.", "a) Chứng minh tam giác ABD đều.", "b) Chứng minh DA = DC, từ đó suy ra BC = 2AB.", "c) Kẻ DE ⊥ AC (E ∈ AC). Chứng minh E là trung điểm của AC."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 169\" width=\"260\" height=\"169\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"22.0\" y1=\"146.7\" x2=\"22.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"238.0\" y2=\"146.7\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"146.7\" x2=\"22.0\" y2=\"146.7\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"146.7\" x2=\"130.0\" y2=\"84.4\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"84.4\" x2=\"130.0\" y2=\"146.7\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"22.0,139.7 29.0,139.7 29.0,146.7\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"130.0,139.7 137.0,139.7 137.0,146.7\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"26.0\" y1=\"84.4\" x2=\"18.0\" y2=\"84.4\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"78.0\" y1=\"49.7\" x2=\"74.0\" y2=\"56.6\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"22.0\" cy=\"146.7\" r=\"1.8\" fill=\"#222\"/><text x=\"11.9\" y=\"155.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"14.3\" y=\"18.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"238.0\" cy=\"146.7\" r=\"1.8\" fill=\"#222\"/><text x=\"248.6\" y=\"153.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"130.0\" cy=\"84.4\" r=\"1.8\" fill=\"#222\"/><text x=\"137.2\" y=\"80.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"130.0\" cy=\"146.7\" r=\"1.8\" fill=\"#222\"/><text x=\"135.5\" y=\"160.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text></svg>", "sol": [["a", ["ΔABD có BA = BD nên cân tại B, lại có ∠B = 60° nên ΔABD đều."]], ["b", ["ΔABD đều nên ∠BAD = 60°, suy ra ∠DAC = 90° − 60° = 30°.", "Trong ΔABC: ∠C = 90° − 60° = 30°.", "Vậy ∠DAC = ∠C nên ΔDAC cân tại D: DA = DC.", "Do đó BC = BD + DC = AB + AD = AB + AB = 2AB."]], ["c", ["ΔDAC cân tại D có DE là đường cao nên DE cũng là đường trung tuyến.", "Vậy E là trung điểm của AC.", "(Hoặc: ΔDEA = ΔDEC theo cạnh huyền – cạnh góc vuông.)"]]], "ext": "Lớp 8–9: nếu AB = 5 cm thì BC = 10 cm, AC² = 100 − 25 = 75 nên AC = 5√3 cm (lớp 9 viết AC = AB · tan 60°)."}, {"id": "A9", "grp": "A", "lv": 2, "title": "Hai đường cao của tam giác cân", "de": ["Cho tam giác ABC cân tại A, các đường cao BH (H ∈ AC) và CK (K ∈ AB) cắt nhau tại I.", "a) Chứng minh BH = CK.", "b) Chứng minh tam giác IBC cân và AI ⊥ BC.", "c) Chứng minh KH // BC."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 210 210\" width=\"210\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"105.0\" y1=\"22.0\" x2=\"22.0\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"188.0\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"188.0\" y1=\"188.0\" x2=\"105.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"154.8\" y2=\"121.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"188.0\" y1=\"188.0\" x2=\"55.2\" y2=\"121.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"105.0\" y1=\"22.0\" x2=\"105.0\" y2=\"146.5\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"55.2\" y1=\"121.6\" x2=\"154.8\" y2=\"121.6\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"148.5,124.7 151.7,131.0 157.9,127.9\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"61.5,124.7 58.3,131.0 52.1,127.9\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"67.1\" y1=\"106.8\" x2=\"59.9\" y2=\"103.2\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"150.1\" y1=\"103.2\" x2=\"142.9\" y2=\"106.8\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"105.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"105.0\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"12.9\" y=\"198.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"188.0\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"197.1\" y=\"198.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"154.8\" cy=\"121.6\" r=\"1.8\" fill=\"#222\"/><text x=\"165.6\" y=\"123.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"55.2\" cy=\"121.6\" r=\"1.8\" fill=\"#222\"/><text x=\"44.4\" y=\"123.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">K</text><circle cx=\"105.0\" cy=\"146.5\" r=\"1.8\" fill=\"#222\"/><text x=\"105.0\" y=\"161.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">I</text></svg>", "sol": [["a", ["Xét ΔBHC vuông tại H và ΔCKB vuông tại K có:", "BC là cạnh huyền chung, ∠HCB = ∠KBC (ΔABC cân)", "Do đó ΔBHC = ΔCKB (cạnh huyền – góc nhọn), suy ra BH = CK."]], ["b", ["Từ câu a: ∠HBC = ∠KCB, tức ∠IBC = ∠ICB, nên ΔIBC cân tại I: IB = IC.", "AB = AC và IB = IC nên AI là đường trung trực của BC, do đó AI ⊥ BC.", "(Hoặc: I là trực tâm nên AI là đường cao thứ ba.)"]], ["c", ["Từ câu a: CH = BK, mà AC = AB nên AH = AK, ΔAKH cân tại A.", "∠AKH = (180° − ∠A)/2 = ∠ABC, hai góc đồng vị nên KH // BC."]]], "ext": "Lớp 9: ∠BKC = ∠BHC = 90° nên bốn điểm B, K, H, C cùng nằm trên đường tròn đường kính BC."}, {"id": "A10", "grp": "A", "lv": 2, "title": "Hai đoạn thẳng cắt nhau tại trung điểm", "de": ["Cho hai đoạn thẳng AB và CD cắt nhau tại O, O là trung điểm của mỗi đoạn.", "a) Chứng minh ΔAOC = ΔBOD và AC // BD.", "b) Trên AC lấy M, trên BD lấy N sao cho AM = BN. Chứng minh ΔAOM = ΔBON.", "c) Chứng minh ba điểm M, O, N thẳng hàng và O là trung điểm của MN."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 252 210\" width=\"252\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"22.0\" y1=\"63.5\" x2=\"229.5\" y2=\"146.5\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"84.2\" y1=\"188.0\" x2=\"167.2\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"63.5\" x2=\"84.2\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"229.5\" y1=\"146.5\" x2=\"167.2\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50.0\" y1=\"119.5\" x2=\"201.5\" y2=\"90.5\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"75.4\" y1=\"80.5\" x2=\"72.4\" y2=\"88.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"179.1\" y1=\"122.0\" x2=\"176.1\" y2=\"129.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"100.6\" y1=\"146.3\" x2=\"107.8\" y2=\"149.9\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"102.2\" y1=\"143.1\" x2=\"109.4\" y2=\"146.7\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"142.1\" y1=\"63.3\" x2=\"149.3\" y2=\"66.9\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"143.7\" y1=\"60.1\" x2=\"150.9\" y2=\"63.7\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"38.0\" y1=\"86.6\" x2=\"30.9\" y2=\"90.2\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"39.6\" y1=\"89.7\" x2=\"32.4\" y2=\"93.3\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"41.1\" y1=\"92.9\" x2=\"34.0\" y2=\"96.4\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"213.5\" y1=\"123.4\" x2=\"220.6\" y2=\"119.8\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"211.9\" y1=\"120.3\" x2=\"219.1\" y2=\"116.7\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"210.4\" y1=\"117.1\" x2=\"217.5\" y2=\"113.6\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"22.0\" cy=\"63.5\" r=\"1.8\" fill=\"#222\"/><text x=\"11.8\" y=\"63.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"229.5\" cy=\"146.5\" r=\"1.8\" fill=\"#222\"/><text x=\"239.7\" y=\"154.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"84.2\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"79.3\" y=\"201.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"167.2\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"172.2\" y=\"16.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"125.8\" cy=\"105.0\" r=\"1.8\" fill=\"#222\"/><text x=\"125.8\" y=\"109.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">O</text><circle cx=\"50.0\" cy=\"119.5\" r=\"1.8\" fill=\"#222\"/><text x=\"39.2\" y=\"125.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"201.5\" cy=\"90.5\" r=\"1.8\" fill=\"#222\"/><text x=\"212.3\" y=\"92.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">N</text></svg>", "sol": [["a", ["Xét ΔAOC và ΔBOD có: OA = OB, ∠AOC = ∠BOD (đối đỉnh), OC = OD.", "Do đó ΔAOC = ΔBOD (c.g.c), suy ra ∠OAC = ∠OBD.", "Hai góc này so le trong nên AC // BD."]], ["b", ["Xét ΔAOM và ΔBON có: OA = OB, ∠OAM = ∠OBN (câu a), AM = BN.", "Do đó ΔAOM = ΔBON (c.g.c)."]], ["c", ["Từ câu b: OM = ON và ∠AOM = ∠BON.", "Mà ∠AOM + ∠MOB = 180° (kề bù, vì A, O, B thẳng hàng) nên ∠BON + ∠MOB = 180°.", "Vậy ba điểm M, O, N thẳng hàng; kết hợp OM = ON suy ra O là trung điểm MN."]]], "ext": "Lớp 8: tứ giác ACBD có hai đường chéo cắt nhau tại trung điểm mỗi đường nên là hình bình hành."}, {"id": "B1", "grp": "B", "lv": 2, "title": "Trọng tâm và điểm đối xứng qua trung điểm", "de": ["Cho tam giác ABC, hai đường trung tuyến BM và CN cắt nhau tại G. Tia AG cắt BC tại P.", "a) Chứng minh P là trung điểm của BC và AG = 2GP.", "b) Trên tia đối của tia MG lấy điểm E sao cho ME = MG. Chứng minh AE = CG và AE // CG.", "c) Chứng minh G là trung điểm của BE."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 195\" width=\"260\" height=\"195\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"130.0\" y1=\"22.0\" x2=\"22.0\" y2=\"173.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"173.2\" x2=\"238.0\" y2=\"173.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"173.2\" x2=\"130.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"173.2\" x2=\"238.0\" y2=\"72.4\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"173.2\" x2=\"76.0\" y2=\"97.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"22.0\" x2=\"130.0\" y2=\"173.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"22.0\" x2=\"238.0\" y2=\"72.4\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"173.2\" x2=\"238.0\" y2=\"72.4\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"160.3\" y1=\"57.5\" x2=\"153.7\" y2=\"62.1\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"214.3\" y1=\"133.1\" x2=\"207.7\" y2=\"137.7\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"153.7\" y1=\"107.3\" x2=\"157.1\" y2=\"114.6\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"156.9\" y1=\"105.8\" x2=\"160.3\" y2=\"113.1\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"207.7\" y1=\"82.1\" x2=\"211.1\" y2=\"89.4\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"210.9\" y1=\"80.6\" x2=\"214.3\" y2=\"87.9\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"130.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"128.4\" y=\"15.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"173.2\" r=\"1.8\" fill=\"#222\"/><text x=\"12.0\" y=\"181.9\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"238.0\" cy=\"173.2\" r=\"1.8\" fill=\"#222\"/><text x=\"247.4\" y=\"182.9\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"184.0\" cy=\"97.6\" r=\"1.8\" fill=\"#222\"/><text x=\"194.0\" y=\"96.9\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"76.0\" cy=\"97.6\" r=\"1.8\" fill=\"#222\"/><text x=\"65.4\" y=\"98.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">N</text><circle cx=\"130.0\" cy=\"122.8\" r=\"1.8\" fill=\"#222\"/><text x=\"120.0\" y=\"131.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">G</text><circle cx=\"130.0\" cy=\"173.2\" r=\"1.8\" fill=\"#222\"/><text x=\"127.5\" y=\"187.9\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">P</text><circle cx=\"238.0\" cy=\"72.4\" r=\"1.8\" fill=\"#222\"/><text x=\"248.0\" y=\"71.7\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text></svg>", "sol": [["a", ["G là giao điểm của hai trung tuyến nên G là trọng tâm ΔABC.", "Ba trung tuyến đồng quy tại G nên AP là trung tuyến, P là trung điểm BC.", "Theo tính chất trọng tâm: AG = 2/3 AP, GP = 1/3 AP, nên AG = 2GP."]], ["b", ["Xét ΔAME và ΔCMG có: MA = MC, ∠AME = ∠CMG (đối đỉnh), ME = MG.", "Do đó ΔAME = ΔCMG (c.g.c), suy ra AE = CG và ∠MAE = ∠MCG.", "Hai góc này so le trong nên AE // CG."]], ["c", ["G là trọng tâm nên BG = 2/3 BM và GM = 1/3 BM, suy ra BG = 2GM.", "Mà GE = GM + ME = 2GM nên BG = GE, G là trung điểm BE."]]], "ext": "Lớp 8: tứ giác AGCE có hai đường chéo cắt nhau tại trung điểm M nên là hình bình hành."}, {"id": "B2", "grp": "B", "lv": 2, "title": "Trung tuyến của tam giác cân", "de": ["Cho tam giác ABC cân tại A, hai đường trung tuyến BM và CN cắt nhau tại G.", "a) Chứng minh BM = CN.", "b) Chứng minh tam giác GBC cân.", "c) Chứng minh AG ⊥ BC."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 192 210\" width=\"192\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"95.8\" y1=\"22.0\" x2=\"22.0\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"169.6\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"169.6\" y1=\"188.0\" x2=\"95.8\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"132.7\" y2=\"105.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"169.6\" y1=\"188.0\" x2=\"58.9\" y2=\"105.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"95.8\" y1=\"22.0\" x2=\"95.8\" y2=\"132.7\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"132.7\" y1=\"105.0\" x2=\"58.9\" y2=\"105.0\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"81.0\" y1=\"65.1\" x2=\"73.7\" y2=\"61.9\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"44.1\" y1=\"148.1\" x2=\"36.8\" y2=\"144.9\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"117.9\" y1=\"61.9\" x2=\"110.6\" y2=\"65.1\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"154.8\" y1=\"144.9\" x2=\"147.5\" y2=\"148.1\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"95.8\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"95.8\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"13.7\" y=\"199.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"169.6\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"177.8\" y=\"199.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"132.7\" cy=\"105.0\" r=\"1.8\" fill=\"#222\"/><text x=\"142.5\" y=\"104.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"58.9\" cy=\"105.0\" r=\"1.8\" fill=\"#222\"/><text x=\"49.1\" y=\"104.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">N</text><circle cx=\"95.8\" cy=\"132.7\" r=\"1.8\" fill=\"#222\"/><text x=\"95.8\" y=\"147.7\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">G</text></svg>", "sol": [["a", ["AB = AC nên BN = AB/2 = AC/2 = CM.", "Xét ΔBNC và ΔCMB có: BN = CM, ∠NBC = ∠MCB (ΔABC cân), BC chung.", "Do đó ΔBNC = ΔCMB (c.g.c), suy ra CN = BM."]], ["b", ["G là trọng tâm nên GB = 2/3 BM, GC = 2/3 CN. Mà BM = CN nên GB = GC, ΔGBC cân tại G."]], ["c", ["AB = AC và GB = GC nên A và G cùng nằm trên đường trung trực của BC.", "Vậy AG là đường trung trực của BC, do đó AG ⊥ BC."]]], "ext": "Lớp 8 (đường trung bình): MN // BC và MN = BC/2. Nếu BC = 8 cm thì MN = 4 cm."}, {"id": "B3", "grp": "B", "lv": 3, "title": "Giao điểm hai đường phân giác", "de": ["Cho tam giác ABC, các tia phân giác BD và CE cắt nhau tại I.", "a) Chứng minh I cách đều ba cạnh của tam giác và AI là tia phân giác của góc A.", "b) Biết ∠A = 70°, tính ∠BIC.", "c) Kẻ IH ⊥ BC (H ∈ BC), IK ⊥ AB (K ∈ AB). Chứng minh BH = BK."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 181\" width=\"260\" height=\"181\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"108.1\" y1=\"22.0\" x2=\"22.0\" y2=\"159.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"159.2\" x2=\"238.0\" y2=\"159.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"159.2\" x2=\"108.1\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"159.2\" x2=\"163.8\" y2=\"80.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"159.2\" x2=\"67.9\" y2=\"86.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"116.5\" y1=\"107.0\" x2=\"116.5\" y2=\"159.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"116.5\" y1=\"107.0\" x2=\"72.2\" y2=\"79.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"108.1\" y1=\"22.0\" x2=\"116.5\" y2=\"107.0\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"116.5,152.2 123.5,152.2 123.5,159.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"78.1,82.9 81.9,77.0 75.9,73.3\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"108.1\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"107.4\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"159.2\" r=\"1.8\" fill=\"#222\"/><text x=\"12.5\" y=\"168.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"238.0\" cy=\"159.2\" r=\"1.8\" fill=\"#222\"/><text x=\"248.1\" y=\"167.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"116.5\" cy=\"107.0\" r=\"1.8\" fill=\"#222\"/><text x=\"127.4\" y=\"112.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">I</text><circle cx=\"116.5\" cy=\"159.2\" r=\"1.8\" fill=\"#222\"/><text x=\"117.2\" y=\"174.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"72.2\" cy=\"79.2\" r=\"1.8\" fill=\"#222\"/><text x=\"74.2\" y=\"71.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">K</text><circle cx=\"163.8\" cy=\"80.8\" r=\"1.8\" fill=\"#222\"/><text x=\"173.6\" y=\"79.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"67.9\" cy=\"86.0\" r=\"1.8\" fill=\"#222\"/><text x=\"55.9\" y=\"96.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text></svg>", "sol": [["a", ["I nằm trên tia phân giác của góc B nên I cách đều AB và BC.", "I nằm trên tia phân giác của góc C nên I cách đều CA và CB.", "Vậy I cách đều ba cạnh; I cách đều AB và AC nên I nằm trên tia phân giác góc A."]], ["b", ["∠B + ∠C = 180° − 70° = 110°, nên ∠IBC + ∠ICB = 110° : 2 = 55°.", "Trong ΔIBC: ∠BIC = 180° − 55° = 125°."]], ["c", ["Xét ΔBHI vuông tại H và ΔBKI vuông tại K có: BI là cạnh huyền chung, ∠HBI = ∠KBI.", "Do đó ΔBHI = ΔBKI (cạnh huyền – góc nhọn), suy ra BH = BK."]]], "ext": "Lớp 9 (đường tròn nội tiếp, tiếp tuyến): BH = (AB + BC − AC)/2. Với AB = 6, BC = 8, AC = 7 thì BH = 3,5. Công thức này chứng minh được ngay bằng lớp 7: kẻ thêm IL ⊥ AC rồi dùng các cặp đoạn bằng nhau như ý c."}, {"id": "B4", "grp": "B", "lv": 3, "title": "Giao điểm các đường trung trực", "de": ["Cho tam giác ABC nhọn. Các đường trung trực của AB và AC cắt nhau tại O. Gọi M là trung điểm của BC.", "a) Chứng minh OA = OB = OC và OM ⊥ BC.", "b) Chứng minh các tam giác OAB, OBC, OCA cân.", "c) Chứng minh ∠OBC = 90° − ∠BAC."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 234 210\" width=\"234\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"116.9\" y1=\"22.0\" x2=\"22.0\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"211.7\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"211.7\" y1=\"188.0\" x2=\"116.9\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"116.9\" y1=\"132.1\" x2=\"116.9\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"116.9\" y1=\"132.1\" x2=\"22.0\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"116.9\" y1=\"132.1\" x2=\"211.7\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"116.9\" y1=\"132.1\" x2=\"116.9\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"116.9,181.0 123.9,181.0 123.9,188.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"69.4\" y1=\"184.0\" x2=\"69.4\" y2=\"192.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"164.3\" y1=\"184.0\" x2=\"164.3\" y2=\"192.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"116.9\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"116.9\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"12.0\" y=\"196.7\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"211.7\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"221.7\" y=\"196.7\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"116.9\" cy=\"132.1\" r=\"1.8\" fill=\"#222\"/><text x=\"116.9\" y=\"125.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">O</text><circle cx=\"116.9\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"116.9\" y=\"203.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text></svg>", "sol": [["a", ["O nằm trên trung trực của AB nên OA = OB; O nằm trên trung trực của AC nên OA = OC.", "Vậy OA = OB = OC. Vì OB = OC nên O nằm trên trung trực của BC.", "Mà M là trung điểm BC nên OM là đường trung trực của BC, OM ⊥ BC."]], ["b", ["Từ OA = OB = OC suy ra các tam giác OAB, OBC, OCA cân tại O."]], ["c", ["Đặt ∠OAB = ∠OBA = x, ∠OBC = ∠OCB = y, ∠OCA = ∠OAC = z (các tam giác cân).", "Tổng ba góc ΔABC: 2x + 2y + 2z = 180°, nên x + y + z = 90°.", "Vậy ∠OBC = y = 90° − (x + z) = 90° − ∠BAC."]]], "ext": "Lớp 9 (góc ở tâm): ∠BOC = 180° − 2∠OBC = 2∠BAC. O là tâm đường tròn ngoại tiếp ΔABC; đây là kiến thức nền của bài hình trong đề tuyển sinh 10."}, {"id": "B5", "grp": "B", "lv": 2, "title": "Trực tâm của tam giác nhọn", "de": ["Cho tam giác ABC nhọn, các đường cao BD (D ∈ AC) và CE (E ∈ AB) cắt nhau tại H.", "a) Chứng minh AH ⊥ BC.", "b) Chứng minh ∠ABD = ∠ACE.", "c) Biết ∠BAC = 60°, tính ∠BHC."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 257 210\" width=\"257\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"116.9\" y1=\"22.0\" x2=\"22.0\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"235.4\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"235.4\" y1=\"188.0\" x2=\"116.9\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"163.3\" y2=\"87.1\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"235.4\" y1=\"188.0\" x2=\"74.5\" y2=\"96.1\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"116.9\" y1=\"22.0\" x2=\"116.9\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"157.6,91.1 161.7,96.8 167.4,92.8\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"80.6,99.5 77.1,105.6 71.1,102.1\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"116.9,181.0 123.9,181.0 123.9,188.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"116.9\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"116.4\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"12.6\" y=\"197.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"235.4\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"245.1\" y=\"197.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"163.3\" cy=\"87.1\" r=\"1.8\" fill=\"#222\"/><text x=\"171.3\" y=\"83.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"74.5\" cy=\"96.1\" r=\"1.8\" fill=\"#222\"/><text x=\"65.4\" y=\"93.9\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text><circle cx=\"116.9\" cy=\"120.2\" r=\"1.8\" fill=\"#222\"/><text x=\"111.3\" y=\"114.7\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"116.9\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"116.1\" y=\"203.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">F</text></svg>", "sol": [["a", ["BD và CE là hai đường cao cắt nhau tại H nên H là trực tâm ΔABC.", "Ba đường cao đồng quy nên AH là đường cao thứ ba: AH ⊥ BC."]], ["b", ["Trong ΔABD vuông tại D: ∠ABD = 90° − ∠A.", "Trong ΔACE vuông tại E: ∠ACE = 90° − ∠A.", "Vậy ∠ABD = ∠ACE (cùng phụ với góc A)."]], ["c", ["∠HBC + ∠HCB = (∠B − ∠ABD) + (∠C − ∠ACE) = ∠B + ∠C − 2(90° − ∠A) = 120° − 60° = 60°.", "Vậy ∠BHC = 180° − 60° = 120° (tổng quát: ∠BHC = 180° − ∠A)."]]], "ext": "Lớp 8: ΔADB ∽ ΔAEC nên AD · AC = AE · AB. Lớp 9: ∠BDC = ∠BEC = 90° nên B, E, D, C cùng nằm trên đường tròn đường kính BC (dạng “tứ giác nội tiếp” có trong ý a của đề TP.HCM)."}, {"id": "B6", "grp": "B", "lv": 2, "title": "Trung trực cắt cạnh huyền", "de": ["Cho tam giác ABC vuông tại A. Đường trung trực của AC cắt AC tại F và cắt BC tại M.", "a) Chứng minh MA = MC.", "b) Chứng minh ∠MAB = ∠MBA, từ đó suy ra M là trung điểm của BC.", "c) Chứng minh AM = BC/2."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 206\" width=\"260\" height=\"206\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"22.0\" y1=\"184.0\" x2=\"22.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"238.0\" y2=\"184.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"184.0\" x2=\"22.0\" y2=\"184.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130.0\" y1=\"184.0\" x2=\"130.0\" y2=\"103.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"184.0\" x2=\"130.0\" y2=\"103.0\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"22.0,177.0 29.0,177.0 29.0,184.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"130.0,177.0 137.0,177.0 137.0,184.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"76.0\" y1=\"180.0\" x2=\"76.0\" y2=\"188.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"184.0\" y1=\"180.0\" x2=\"184.0\" y2=\"188.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"22.0\" cy=\"184.0\" r=\"1.8\" fill=\"#222\"/><text x=\"12.4\" y=\"193.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"15.3\" y=\"17.3\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"238.0\" cy=\"184.0\" r=\"1.8\" fill=\"#222\"/><text x=\"248.3\" y=\"191.9\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"130.0\" cy=\"184.0\" r=\"1.8\" fill=\"#222\"/><text x=\"134.5\" y=\"198.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">F</text><circle cx=\"130.0\" cy=\"103.0\" r=\"1.8\" fill=\"#222\"/><text x=\"136.1\" y=\"97.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text></svg>", "sol": [["a", ["M nằm trên đường trung trực của AC nên MA = MC."]], ["b", ["ΔMAC cân tại M nên ∠MAC = ∠C.", "∠MAB = 90° − ∠MAC = 90° − ∠C, và ∠MBA = ∠B = 90° − ∠C.", "Vậy ∠MAB = ∠MBA, ΔMAB cân tại M: MA = MB.", "Từ MB = MA = MC suy ra M là trung điểm BC."]], ["c", ["MA = MB = MC = BC/2."]]], "ext": "Lớp 9: M cách đều A, B, C nên M là tâm đường tròn ngoại tiếp tam giác vuông ABC (tâm là trung điểm cạnh huyền). Nếu AB = 6, AC = 8 thì bán kính R = 5."}, {"id": "B7", "grp": "B", "lv": 3, "title": "Trung tuyến và bất đẳng thức", "de": ["Cho tam giác ABC có AB < AC, AM là đường trung tuyến. Trên tia đối của tia MA lấy điểm D sao cho MD = MA.", "a) Chứng minh CD = AB và ∠MAB > ∠MAC.", "b) Chứng minh AM < (AB + AC)/2.", "c) Chứng minh AM > (AB + AC − BC)/2."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 182 210\" width=\"182\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"63.5\" y1=\"22.0\" x2=\"22.0\" y2=\"105.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"105.0\" x2=\"160.3\" y2=\"105.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"160.3\" y1=\"105.0\" x2=\"63.5\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"63.5\" y1=\"22.0\" x2=\"118.8\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"160.3\" y1=\"105.0\" x2=\"118.8\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"56.6\" y1=\"101.0\" x2=\"56.6\" y2=\"109.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"125.8\" y1=\"101.0\" x2=\"125.8\" y2=\"109.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"80.6\" y1=\"60.6\" x2=\"73.0\" y2=\"63.1\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"81.7\" y1=\"63.9\" x2=\"74.1\" y2=\"66.4\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"108.2\" y1=\"143.6\" x2=\"100.7\" y2=\"146.1\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"109.3\" y1=\"146.9\" x2=\"101.8\" y2=\"149.4\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"63.5\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"60.0\" y=\"15.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"105.0\" r=\"1.8\" fill=\"#222\"/><text x=\"11.0\" y=\"109.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"160.3\" cy=\"105.0\" r=\"1.8\" fill=\"#222\"/><text x=\"171.3\" y=\"109.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"91.2\" cy=\"105.0\" r=\"1.8\" fill=\"#222\"/><text x=\"91.2\" y=\"109.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"118.8\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"122.3\" y=\"202.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text></svg>", "sol": [["a", ["ΔAMB = ΔDMC (c.g.c: MA = MD, góc đối đỉnh, MB = MC) nên CD = AB và ∠MAB = ∠MDC.", "Trong ΔACD: CD = AB < AC nên ∠CAD < ∠CDA (góc đối diện cạnh nhỏ hơn thì nhỏ hơn).", "Vậy ∠MAC < ∠MDC = ∠MAB."]], ["b", ["Trong ΔACD: AD < AC + CD = AC + AB (bất đẳng thức tam giác).", "Mà AD = 2AM nên AM < (AB + AC)/2."]], ["c", ["Trong ΔABM: AM > AB − BM. Trong ΔACM: AM > AC − CM.", "Cộng lại: 2AM > AB + AC − (BM + CM) = AB + AC − BC.", "Vậy AM > (AB + AC − BC)/2."]]], "ext": "Lớp 8: tứ giác ABDC là hình bình hành. Kĩ thuật “kéo dài trung tuyến gấp đôi” dùng rất nhiều trong đề học sinh giỏi và đề chuyên."}, {"id": "B8", "grp": "B", "lv": 3, "title": "Tam giác có góc tù và trực tâm", "de": ["Cho tam giác ABC có góc A tù. Kẻ BD vuông góc với đường thẳng AC (D thuộc tia đối của tia AC), CE vuông góc với đường thẳng AB (E thuộc tia đối của tia AB). Hai đường thẳng BD và CE cắt nhau tại H.", "a) Chứng minh A là trực tâm của tam giác HBC.", "b) Chứng minh HA ⊥ BC.", "c) Chứng minh ∠ABD = ∠ACE."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 177 210\" width=\"177\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"88.4\" y1=\"161.4\" x2=\"22.0\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"154.8\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"154.8\" y1=\"188.0\" x2=\"88.4\" y2=\"161.4\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"88.4\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"154.8\" y1=\"188.0\" x2=\"88.4\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"88.4\" y1=\"161.4\" x2=\"40.3\" y2=\"142.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"88.4\" y1=\"161.4\" x2=\"136.5\" y2=\"142.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"88.4\" y1=\"22.0\" x2=\"88.4\" y2=\"161.4\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"37.7,148.7 44.2,151.3 46.8,144.8\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"139.1,148.7 132.6,151.3 130.0,144.8\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"88.4\" cy=\"161.4\" r=\"1.8\" fill=\"#222\"/><text x=\"88.4\" y=\"176.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"13.0\" y=\"198.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"154.8\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"163.8\" y=\"198.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"40.3\" cy=\"142.2\" r=\"1.8\" fill=\"#222\"/><text x=\"29.3\" y=\"146.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"136.5\" cy=\"142.2\" r=\"1.8\" fill=\"#222\"/><text x=\"147.5\" y=\"146.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text><circle cx=\"88.4\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"88.4\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text></svg>", "sol": [["a", ["Trong ΔHBC: CA ⊥ HB (vì AC ⊥ BD tại D) nên CA là một đường cao.", "BA ⊥ HC (vì AB ⊥ CE tại E) nên BA là một đường cao.", "Hai đường cao cắt nhau tại A, nên A là trực tâm ΔHBC."]], ["b", ["A là trực tâm ΔHBC nên HA là đường cao thứ ba: HA ⊥ BC."]], ["c", ["∠BAD = ∠CAE (đối đỉnh).", "ΔABD vuông tại D: ∠ABD = 90° − ∠BAD; ΔACE vuông tại E: ∠ACE = 90° − ∠CAE.", "Vậy ∠ABD = ∠ACE."]]], "ext": "Lớp 9: ∠BDC = ∠BEC = 90° nên B, C, D, E cùng nằm trên đường tròn đường kính BC."}, {"id": "B9", "grp": "B", "lv": 3, "title": "Trọng tâm và bất đẳng thức", "de": ["Cho tam giác ABC, trung tuyến AM. Trên đoạn AM lấy điểm G sao cho AG = 2GM. Tia BG cắt AC tại N.", "a) Chứng minh G là trọng tâm tam giác ABC và N là trung điểm AC.", "b) Trên tia đối của tia MG lấy điểm K sao cho MK = MG. Chứng minh BK = CG và GK = AG.", "c) Chứng minh AG < BG + CG."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 222 210\" width=\"222\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"110.9\" y1=\"22.0\" x2=\"22.0\" y2=\"146.5\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"146.5\" x2=\"199.9\" y2=\"146.5\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"199.9\" y1=\"146.5\" x2=\"110.9\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"110.9\" y1=\"22.0\" x2=\"110.9\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"146.5\" x2=\"155.4\" y2=\"84.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"146.5\" x2=\"110.9\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"199.9\" y1=\"146.5\" x2=\"110.9\" y2=\"105.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"66.5\" y1=\"142.5\" x2=\"66.5\" y2=\"150.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"155.4\" y1=\"142.5\" x2=\"155.4\" y2=\"150.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"114.9\" y1=\"124.0\" x2=\"106.9\" y2=\"124.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"114.9\" y1=\"127.5\" x2=\"106.9\" y2=\"127.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"114.9\" y1=\"165.5\" x2=\"106.9\" y2=\"165.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"114.9\" y1=\"169.0\" x2=\"106.9\" y2=\"169.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"110.9\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"110.2\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"146.5\" r=\"1.8\" fill=\"#222\"/><text x=\"11.4\" y=\"153.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"199.9\" cy=\"146.5\" r=\"1.8\" fill=\"#222\"/><text x=\"210.3\" y=\"153.9\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"110.9\" cy=\"146.5\" r=\"1.8\" fill=\"#222\"/><text x=\"108.4\" y=\"161.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"110.9\" cy=\"105.0\" r=\"1.8\" fill=\"#222\"/><text x=\"106.6\" y=\"98.9\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">G</text><circle cx=\"155.4\" cy=\"84.2\" r=\"1.8\" fill=\"#222\"/><text x=\"163.4\" y=\"80.7\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">N</text><circle cx=\"110.9\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"109.9\" y=\"203.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">K</text></svg>", "sol": [["a", ["G nằm trên trung tuyến AM và AG = 2GM, tức AG = 2/3 AM, nên G là trọng tâm ΔABC.", "Do đó BG là trung tuyến, N là trung điểm AC."]], ["b", ["ΔBMK = ΔCMG (c.g.c: MB = MC, góc đối đỉnh, MK = MG) nên BK = CG.", "GK = GM + MK = 2GM = AG."]], ["c", ["Trong ΔBGK: GK < BG + BK.", "Thay GK = AG, BK = CG được AG < BG + CG."]]], "ext": "Lớp 8: tứ giác BGCK là hình bình hành. Bất đẳng thức này cho thấy ba đoạn GA, GB, GC luôn là độ dài ba cạnh của một tam giác."}, {"id": "B10", "grp": "B", "lv": 3, "title": "Tia phân giác trong tam giác vuông", "de": ["Cho tam giác ABC vuông tại A, tia phân giác của góc B cắt AC tại D. Kẻ DE ⊥ BC (E ∈ BC). Đường thẳng ED cắt đường thẳng BA tại F.", "a) Chứng minh ΔABD = ΔEBD và DA < DC.", "b) Chứng minh ΔADF = ΔEDC, từ đó suy ra BF = BC.", "c) Chứng minh BD ⊥ FC."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 177 210\" width=\"177\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"22.0\" y1=\"121.6\" x2=\"22.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"154.8\" y2=\"121.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"154.8\" y1=\"121.6\" x2=\"22.0\" y2=\"121.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"71.8\" y2=\"121.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"71.8\" y1=\"121.6\" x2=\"101.7\" y2=\"81.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"121.6\" x2=\"22.0\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"71.8\" y1=\"121.6\" x2=\"22.0\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"154.8\" y2=\"121.6\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"22.0,114.6 29.0,114.6 29.0,121.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"97.5,87.4 103.1,91.6 107.3,86.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"22.0\" cy=\"121.6\" r=\"1.8\" fill=\"#222\"/><text x=\"11.4\" y=\"128.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"17.1\" y=\"16.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"154.8\" cy=\"121.6\" r=\"1.8\" fill=\"#222\"/><text x=\"165.7\" y=\"127.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"71.8\" cy=\"121.6\" r=\"1.8\" fill=\"#222\"/><text x=\"76.7\" y=\"135.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"101.7\" cy=\"81.8\" r=\"1.8\" fill=\"#222\"/><text x=\"110.4\" y=\"79.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text><circle cx=\"22.0\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"16.7\" y=\"201.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">F</text></svg>", "sol": [["a", ["ΔABD vuông tại A và ΔEBD vuông tại E có: BD chung, ∠ABD = ∠EBD.", "Do đó ΔABD = ΔEBD (cạnh huyền – góc nhọn), suy ra DA = DE, BA = BE.", "ΔDEC vuông tại E nên DE < DC (cạnh huyền lớn nhất). Vậy DA < DC."]], ["b", ["ΔADF vuông tại A và ΔEDC vuông tại E có: DA = DE, ∠ADF = ∠EDC (đối đỉnh).", "Do đó ΔADF = ΔEDC (g.c.g), suy ra AF = EC.", "Vậy BF = BA + AF = BE + EC = BC."]], ["c", ["Trong ΔBFC: CA ⊥ BF và FE ⊥ BC là hai đường cao, cắt nhau tại D.", "Nên D là trực tâm ΔBFC, do đó BD ⊥ FC.", "(Hoặc: ΔBFC cân tại B, BD là phân giác nên cũng là đường cao.)"]]], "ext": "Lớp 9: ∠BAD = ∠BED = 90° nên A, E cùng nằm trên đường tròn đường kính BD."}, {"id": "C1", "grp": "C", "lv": 3, "title": "Đường cao, điểm đối xứng và trực tâm", "de": ["Cho tam giác ABC nhọn (AB < AC), đường cao AH. Trên đoạn HC lấy điểm D sao cho HD = HB. Kẻ CE vuông góc với đường thẳng AD (E thuộc đường thẳng AD).", "a) Chứng minh ΔAHB = ΔAHD và tam giác ABD cân.", "b) Chứng minh ∠ECD = ∠BAH.", "c) Gọi K là giao điểm của AH và CE. Chứng minh DK ⊥ AC."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 219 210\" width=\"219\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"74.4\" y1=\"22.0\" x2=\"22.0\" y2=\"126.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"126.8\" x2=\"196.7\" y2=\"126.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"196.7\" y1=\"126.8\" x2=\"74.4\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"74.4\" y1=\"22.0\" x2=\"74.4\" y2=\"126.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"74.4\" y1=\"22.0\" x2=\"140.8\" y2=\"154.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"196.7\" y1=\"126.8\" x2=\"140.8\" y2=\"154.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"74.4\" y1=\"126.8\" x2=\"74.4\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"74.4\" y1=\"188.0\" x2=\"140.8\" y2=\"154.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"126.8\" y1=\"126.8\" x2=\"74.4\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"74.4,119.8 81.4,119.8 81.4,126.8\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"147.1,151.7 144.0,145.4 137.7,148.5\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"48.2\" y1=\"122.8\" x2=\"48.2\" y2=\"130.8\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"100.6\" y1=\"122.8\" x2=\"100.6\" y2=\"130.8\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"74.4\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"71.6\" y=\"15.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"126.8\" r=\"1.8\" fill=\"#222\"/><text x=\"11.0\" y=\"131.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"196.7\" cy=\"126.8\" r=\"1.8\" fill=\"#222\"/><text x=\"207.7\" y=\"131.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"74.4\" cy=\"126.8\" r=\"1.8\" fill=\"#222\"/><text x=\"63.5\" y=\"131.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"126.8\" cy=\"126.8\" r=\"1.8\" fill=\"#222\"/><text x=\"137.8\" y=\"131.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"140.8\" cy=\"154.8\" r=\"1.8\" fill=\"#222\"/><text x=\"149.6\" y=\"165.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text><circle cx=\"74.4\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"70.1\" y=\"202.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">K</text></svg>", "sol": [["a", ["ΔAHB và ΔAHD vuông tại H có: AH chung, HB = HD.", "Do đó ΔAHB = ΔAHD (c.g.c), suy ra AB = AD: ΔABD cân tại A."]], ["b", ["Từ câu a: ∠BAH = ∠DAH.", "ΔAHD vuông: ∠DAH = 90° − ∠ADH. ΔCED vuông: ∠ECD = 90° − ∠EDC.", "∠ADH = ∠EDC (đối đỉnh) nên ∠ECD = ∠DAH = ∠BAH."]], ["c", ["Xét ΔADC: AH ⊥ DC và CE ⊥ AD là hai đường cao, cắt nhau tại K.", "Vậy K là trực tâm ΔADC, nên DK ⊥ AC."]]], "ext": "Lớp 9: ∠AHC = ∠AEC = 90° nên A, H, E, C cùng nằm trên đường tròn đường kính AC (tứ giác AHEC nội tiếp), giống ý a bài hình đề TP.HCM 2025."}, {"id": "C2", "grp": "C", "lv": 3, "title": "Tam giác vuông, đường cao và tia phân giác", "de": ["Cho tam giác ABC vuông tại A (AB < AC), đường cao AH. Trên cạnh BC lấy điểm D sao cho BD = BA.", "a) Chứng minh ∠BAD = ∠BDA.", "b) Chứng minh AD là tia phân giác của góc HAC.", "c) Kẻ DK ⊥ AC (K ∈ AC). Chứng minh AH = AK."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 206\" width=\"260\" height=\"206\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"22.0\" y1=\"184.0\" x2=\"22.0\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"22.0\" x2=\"238.0\" y2=\"184.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"184.0\" x2=\"22.0\" y2=\"184.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"184.0\" x2=\"99.8\" y2=\"80.3\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"184.0\" x2=\"151.6\" y2=\"119.2\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"151.6\" y1=\"119.2\" x2=\"151.6\" y2=\"184.0\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"22.0,177.0 29.0,177.0 29.0,184.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"95.6,85.9 101.2,90.1 105.4,84.5\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"151.6,177.0 158.6,177.0 158.6,184.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"26.0\" y1=\"103.0\" x2=\"18.0\" y2=\"103.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"89.2\" y1=\"67.4\" x2=\"84.4\" y2=\"73.8\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"22.0\" cy=\"184.0\" r=\"1.8\" fill=\"#222\"/><text x=\"12.6\" y=\"193.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"14.8\" y=\"17.7\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"238.0\" cy=\"184.0\" r=\"1.8\" fill=\"#222\"/><text x=\"248.1\" y=\"192.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"99.8\" cy=\"80.3\" r=\"1.8\" fill=\"#222\"/><text x=\"96.6\" y=\"73.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"151.6\" cy=\"119.2\" r=\"1.8\" fill=\"#222\"/><text x=\"162.2\" y=\"120.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"151.6\" cy=\"184.0\" r=\"1.8\" fill=\"#222\"/><text x=\"157.8\" y=\"197.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">K</text></svg>", "sol": [["a", ["BA = BD nên ΔBAD cân tại B, suy ra ∠BAD = ∠BDA."]], ["b", ["ΔAHD vuông tại H: ∠HAD = 90° − ∠BDA.", "∠DAC = 90° − ∠BAD (vì ∠BAC = 90°).", "Mà ∠BAD = ∠BDA nên ∠HAD = ∠DAC: AD là tia phân giác góc HAC."]], ["c", ["ΔAHD vuông tại H và ΔAKD vuông tại K có: AD chung, ∠HAD = ∠KAD.", "Do đó ΔAHD = ΔAKD (cạnh huyền – góc nhọn), suy ra AH = AK."]]], "ext": "Lớp 8–9: AB = 6, AC = 8 thì BC = 10, AH = AB · AC : BC = 4,8 (tính diện tích hai cách); lớp 9 có hệ thức AB² = BH · BC nên BH = 3,6."}, {"id": "C3", "grp": "C", "lv": 3, "title": "Tam giác cân và hai đường vuông góc tại B, C", "de": ["Cho tam giác ABC cân tại A, M là trung điểm của BC. Kẻ MD ⊥ AB (D ∈ AB), ME ⊥ AC (E ∈ AC).", "a) Chứng minh MD = ME và AD = AE.", "b) Chứng minh AM là đường trung trực của DE, từ đó suy ra DE // BC.", "c) Đường thẳng vuông góc với AB tại B và đường thẳng vuông góc với AC tại C cắt nhau tại O. Chứng minh ba điểm A, M, O thẳng hàng."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 193 210\" width=\"193\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"96.6\" y1=\"22.0\" x2=\"22.0\" y2=\"141.4\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"141.4\" x2=\"171.2\" y2=\"141.4\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"171.2\" y1=\"141.4\" x2=\"96.6\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"96.6\" y1=\"22.0\" x2=\"96.6\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"96.6\" y1=\"141.4\" x2=\"43.0\" y2=\"107.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"96.6\" y1=\"141.4\" x2=\"150.3\" y2=\"107.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"141.4\" x2=\"96.6\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"171.2\" y1=\"141.4\" x2=\"96.6\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"43.0\" y1=\"107.8\" x2=\"150.3\" y2=\"107.8\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"48.9,111.5 52.6,105.6 46.7,101.9\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"144.3,111.5 140.6,105.6 146.5,101.9\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"25.7,135.4 31.6,139.1 27.9,145.1\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"167.5,135.4 161.6,139.1 165.3,145.1\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"59.3\" y1=\"137.4\" x2=\"59.3\" y2=\"145.4\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"133.9\" y1=\"137.4\" x2=\"133.9\" y2=\"145.4\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"96.6\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"96.6\" y=\"15.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"141.4\" r=\"1.8\" fill=\"#222\"/><text x=\"11.4\" y=\"148.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"171.2\" cy=\"141.4\" r=\"1.8\" fill=\"#222\"/><text x=\"181.8\" y=\"148.2\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"96.6\" cy=\"141.4\" r=\"1.8\" fill=\"#222\"/><text x=\"96.6\" y=\"156.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"43.0\" cy=\"107.8\" r=\"1.8\" fill=\"#222\"/><text x=\"32.3\" y=\"109.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"150.3\" cy=\"107.8\" r=\"1.8\" fill=\"#222\"/><text x=\"160.9\" y=\"109.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text><circle cx=\"96.6\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"96.6\" y=\"203.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">O</text></svg>", "sol": [["a", ["ΔMDB vuông tại D và ΔMEC vuông tại E có: MB = MC, ∠B = ∠C.", "Do đó ΔMDB = ΔMEC (cạnh huyền – góc nhọn): MD = ME, BD = CE.", "AD = AB − BD = AC − CE = AE."]], ["b", ["AD = AE và MD = ME nên AM là đường trung trực của DE, AM ⊥ DE.", "ΔABC cân có AM là trung tuyến nên AM ⊥ BC.", "DE và BC cùng vuông góc với AM nên DE // BC."]], ["c", ["ΔABO vuông tại B và ΔACO vuông tại C có: AO chung, AB = AC.", "Do đó ΔABO = ΔACO (cạnh huyền – cạnh góc vuông), suy ra OB = OC.", "O, A, M đều cách đều B và C (AB = AC, MB = MC, OB = OC) nên cùng nằm trên trung trực của BC: A, M, O thẳng hàng."]]], "ext": "Lớp 9: OB ⊥ AB, OC ⊥ AC và OB = OC nên AB, AC là hai tiếp tuyến của đường tròn (O; OB) kẻ từ A — đúng dạng “hai tiếp tuyến cắt nhau” trong đề tuyển sinh, và OA ⊥ BC như bước chứng minh “OA là trung trực của BC” trong đề TP.HCM 2025."}, {"id": "C4", "grp": "C", "lv": 2, "title": "Hai đường vuông góc trong một góc", "de": ["Cho góc nhọn xOy. Trên Ox lấy điểm A, trên Oy lấy điểm B sao cho OA = OB. Kẻ AH ⊥ Oy (H ∈ Oy), BK ⊥ Ox (K ∈ Ox); AH cắt BK tại I.", "a) Chứng minh AH = BK và OH = OK.", "b) Chứng minh OI là tia phân giác của góc xOy.", "c) Chứng minh tam giác IAB cân và OI ⊥ AB."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 247 210\" width=\"247\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"22.0\" y1=\"188.0\" x2=\"224.6\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"138.2\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"179.6\" y1=\"188.0\" x2=\"73.9\" y2=\"113.9\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"112.4\" y1=\"58.9\" x2=\"112.4\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"112.4\" y2=\"140.9\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"179.6\" y1=\"188.0\" x2=\"112.4\" y2=\"58.9\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"79.6,118.0 75.6,123.7 69.8,119.7\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"112.4,181.0 105.4,181.0 105.4,188.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"100.8\" y1=\"184.0\" x2=\"100.8\" y2=\"192.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"63.9\" y1=\"121.2\" x2=\"70.5\" y2=\"125.7\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"22.0\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"12.2\" y=\"197.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">O</text><text x=\"234.5\" y=\"197.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">x</text><text x=\"139.8\" y=\"15.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">y</text><circle cx=\"179.6\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"187.8\" y=\"199.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"112.4\" cy=\"58.9\" r=\"1.8\" fill=\"#222\"/><text x=\"111.1\" y=\"52.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"73.9\" cy=\"113.9\" r=\"1.8\" fill=\"#222\"/><text x=\"63.9\" y=\"113.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"112.4\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"110.4\" y=\"202.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">K</text><circle cx=\"112.4\" cy=\"140.9\" r=\"1.8\" fill=\"#222\"/><text x=\"102.6\" y=\"150.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">I</text></svg>", "sol": [["a", ["ΔOHA vuông tại H và ΔOKB vuông tại K có: OA = OB, ∠O chung.", "Do đó ΔOHA = ΔOKB (cạnh huyền – góc nhọn): AH = BK, OH = OK."]], ["b", ["ΔOHI vuông tại H và ΔOKI vuông tại K có: OI chung, OH = OK.", "Do đó ΔOHI = ΔOKI (cạnh huyền – cạnh góc vuông), suy ra ∠HOI = ∠KOI: OI là tia phân giác góc xOy."]], ["c", ["Từ câu b: IH = IK; mà AH = BK nên IA = AH − IH = BK − IK = IB: ΔIAB cân tại I.", "OA = OB và IA = IB nên OI là trung trực của AB: OI ⊥ AB."]]], "ext": "Lớp 9: ∠AHB = ∠AKB = 90° nên A, B, H, K cùng nằm trên đường tròn đường kính AB."}, {"id": "C5", "grp": "C", "lv": 3, "title": "Tam giác có góc B gấp đôi góc C", "de": ["Cho tam giác ABC có ∠B = 2∠C, đường cao AH. Trên đoạn HC lấy điểm E sao cho HE = HB.", "a) Chứng minh AB = AE và ∠AEB = ∠B.", "b) Chứng minh tam giác AEC cân.", "c) Chứng minh HC = AB + BH."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 165\" width=\"260\" height=\"165\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"65.9\" y1=\"22.0\" x2=\"22.0\" y2=\"142.5\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"142.5\" x2=\"238.0\" y2=\"142.5\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"238.0\" y1=\"142.5\" x2=\"65.9\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"65.9\" y1=\"22.0\" x2=\"65.9\" y2=\"142.5\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"65.9\" y1=\"22.0\" x2=\"109.7\" y2=\"142.5\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"65.9,135.5 72.9,135.5 72.9,142.5\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"43.9\" y1=\"138.5\" x2=\"43.9\" y2=\"146.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"87.8\" y1=\"138.5\" x2=\"87.8\" y2=\"146.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"65.9\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"62.2\" y=\"15.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"142.5\" r=\"1.8\" fill=\"#222\"/><text x=\"11.5\" y=\"149.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"238.0\" cy=\"142.5\" r=\"1.8\" fill=\"#222\"/><text x=\"248.8\" y=\"148.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"65.9\" cy=\"142.5\" r=\"1.8\" fill=\"#222\"/><text x=\"56.9\" y=\"152.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"109.7\" cy=\"142.5\" r=\"1.8\" fill=\"#222\"/><text x=\"113.7\" y=\"156.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text></svg>", "sol": [["a", ["ΔAHB và ΔAHE vuông tại H có: AH chung, HB = HE, nên ΔAHB = ΔAHE (c.g.c).", "Suy ra AB = AE và ∠AEB = ∠B."]], ["b", ["∠AEB là góc ngoài của ΔAEC nên ∠AEB = ∠EAC + ∠C.", "Suy ra ∠EAC = ∠AEB − ∠C = 2∠C − ∠C = ∠C.", "Vậy ΔAEC cân tại E: EA = EC."]], ["c", ["HC = HE + EC = BH + AE = BH + AB."]]], "ext": "Lớp 8: nếu AB = 5 cm, BH = 3 cm thì HC = 8 cm, AH = 4 cm, AC² = 4² + 8² = 80. Dạng “góc gấp đôi” là bài quen thuộc của đề học sinh giỏi lớp 7."}, {"id": "C6", "grp": "C", "lv": 3, "title": "Đường thẳng qua trung điểm vuông góc với phân giác", "de": ["Cho tam giác ABC có AB < AC, M là trung điểm của BC. Đường thẳng qua M vuông góc với tia phân giác của góc A cắt đường thẳng AB tại D và cắt AC tại E. Qua B kẻ đường thẳng song song với AC, cắt DE tại F.", "a) Chứng minh tam giác ADE cân.", "b) Chứng minh BD = BF và BF = CE.", "c) Chứng minh AD = (AB + AC)/2 và BD = (AC − AB)/2."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 182\" width=\"260\" height=\"182\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"90.8\" y1=\"22.0\" x2=\"22.0\" y2=\"159.5\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"35.5\" y1=\"132.4\" x2=\"238.0\" y2=\"132.4\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"90.8\" y1=\"22.0\" x2=\"238.0\" y2=\"132.4\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"159.5\" x2=\"213.8\" y2=\"114.3\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"35.5\" y1=\"132.4\" x2=\"59.8\" y2=\"150.6\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"86.2\" y1=\"128.4\" x2=\"86.2\" y2=\"136.4\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"187.4\" y1=\"128.4\" x2=\"187.4\" y2=\"136.4\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"90.8\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"88.3\" y=\"15.3\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"35.5\" cy=\"132.4\" r=\"1.8\" fill=\"#222\"/><text x=\"24.7\" y=\"138.1\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"238.0\" cy=\"132.4\" r=\"1.8\" fill=\"#222\"/><text x=\"248.9\" y=\"137.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"136.8\" cy=\"132.4\" r=\"1.8\" fill=\"#222\"/><text x=\"146.5\" y=\"141.5\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"22.0\" cy=\"159.5\" r=\"1.8\" fill=\"#222\"/><text x=\"11.9\" y=\"167.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"213.8\" cy=\"114.3\" r=\"1.8\" fill=\"#222\"/><text x=\"224.7\" y=\"117.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">E</text><circle cx=\"59.8\" cy=\"150.6\" r=\"1.8\" fill=\"#222\"/><text x=\"50.2\" y=\"160.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">F</text></svg>", "sol": [["a", ["Gọi I là giao điểm của DE với tia phân giác góc A. ΔAID và ΔAIE vuông tại I có AI chung, ∠DAI = ∠EAI.", "Do đó ΔAID = ΔAIE (g.c.g), suy ra AD = AE: ΔADE cân tại A."]], ["b", ["BF // AE nên ∠BFD = ∠AED (đồng vị); mà ∠AED = ∠ADE nên ∠BFD = ∠BDF: ΔBDF cân, BD = BF.", "ΔBMF và ΔCME có: MB = MC, ∠BMF = ∠CME (đối đỉnh), ∠MBF = ∠MCE (so le trong).", "Do đó ΔBMF = ΔCME (g.c.g), suy ra BF = CE."]], ["c", ["Từ b: BD = CE. AD = AB + BD, AE = AC − CE.", "Cộng lại: AD + AE = AB + AC, mà AD = AE nên AD = (AB + AC)/2.", "BD = AD − AB = (AC − AB)/2."]]], "ext": "Đây là dạng nâng cao kiểu đề học sinh giỏi và đề chuyên: “vẽ thêm đường song song để tạo tam giác bằng nhau”. Lớp 8 giải lại nhanh hơn bằng đường trung bình."}, {"id": "C7", "grp": "C", "lv": 3, "title": "Trực tâm và điểm đối xứng qua trung điểm cạnh", "de": ["Cho tam giác ABC nhọn có trực tâm H. Gọi M là trung điểm BC. Trên tia đối của tia MH lấy điểm D sao cho MD = MH.", "a) Chứng minh ΔMHB = ΔMDC và CD // BH.", "b) Chứng minh AC ⊥ CD và AB ⊥ BD.", "c) Gọi O là trung điểm của AD. Chứng minh OA = OB = OC = OD."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 210\" width=\"200\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"68.9\" y1=\"22.0\" x2=\"22.0\" y2=\"147.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"147.0\" x2=\"178.2\" y2=\"147.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"178.2\" y1=\"147.0\" x2=\"68.9\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"147.0\" x2=\"68.9\" y2=\"106.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"178.2\" y1=\"147.0\" x2=\"68.9\" y2=\"106.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"68.9\" y1=\"106.0\" x2=\"131.4\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"178.2\" y1=\"147.0\" x2=\"131.4\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"147.0\" x2=\"131.4\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"68.9\" y1=\"22.0\" x2=\"131.4\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"68.9\" y1=\"22.0\" x2=\"68.9\" y2=\"106.0\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"173.6,141.7 168.4,146.3 173.0,151.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"24.5,140.4 31.0,142.9 28.6,149.4\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"61.1\" y1=\"143.0\" x2=\"61.1\" y2=\"151.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"139.2\" y1=\"143.0\" x2=\"139.2\" y2=\"151.0\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"86.6\" y1=\"122.7\" x2=\"80.3\" y2=\"127.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"88.7\" y1=\"125.5\" x2=\"82.4\" y2=\"130.3\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"117.9\" y1=\"163.7\" x2=\"111.5\" y2=\"168.5\" stroke=\"#c00\" stroke-width=\"1.2\"/><line x1=\"120.0\" y1=\"166.5\" x2=\"113.6\" y2=\"171.3\" stroke=\"#c00\" stroke-width=\"1.2\"/><circle cx=\"68.9\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"66.1\" y=\"15.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"22.0\" cy=\"147.0\" r=\"1.8\" fill=\"#222\"/><text x=\"11.5\" y=\"154.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"178.2\" cy=\"147.0\" r=\"1.8\" fill=\"#222\"/><text x=\"188.8\" y=\"154.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">C</text><circle cx=\"68.9\" cy=\"106.0\" r=\"1.8\" fill=\"#222\"/><text x=\"59.6\" y=\"104.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"100.1\" cy=\"147.0\" r=\"1.8\" fill=\"#222\"/><text x=\"102.1\" y=\"161.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"131.4\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"136.7\" y=\"201.6\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">D</text><circle cx=\"100.1\" cy=\"105.0\" r=\"1.8\" fill=\"#222\"/><text x=\"102.7\" y=\"98.3\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">O</text></svg>", "sol": [["a", ["Xét ΔMHB và ΔMDC có: MH = MD, ∠HMB = ∠DMC (đối đỉnh), MB = MC.", "Do đó ΔMHB = ΔMDC (c.g.c), suy ra ∠MBH = ∠MCD, so le trong nên CD // BH."]], ["b", ["H là trực tâm nên BH ⊥ AC; mà CD // BH nên AC ⊥ CD.", "Tương tự ΔMHC = ΔMDB nên BD // CH; CH ⊥ AB nên AB ⊥ BD."]], ["c", ["ΔACD vuông tại C có CO là trung tuyến ứng với cạnh huyền nên OC = AD/2 (kết quả bài A5).", "ΔABD vuông tại B tương tự: OB = AD/2. Vậy OA = OB = OC = OD = AD/2."]]], "ext": "Lớp 8–9: O là tâm đường tròn ngoại tiếp ΔABC, AD là đường kính; ΔHAD có OM là đường trung bình nên AH = 2OM — kết quả rất hay gặp trong đề chuyên và PTNK."}, {"id": "C8", "grp": "C", "lv": 2, "title": "Bài toán thực tế: đường đi ngắn nhất", "de": ["Hai ngôi nhà A và B ở cùng một phía bờ sông thẳng d. Cần đặt một trạm bơm M trên bờ sông để tổng độ dài đường ống MA + MB ngắn nhất. Gọi A′ là điểm sao cho d là đường trung trực của AA′.", "a) Chứng minh với mọi điểm N trên d thì NA = NA′.", "b) Gọi M là giao điểm của A′B với d. Chứng minh MA + MB ≤ NA + NB với mọi điểm N trên d.", "c) Giải thích vì sao vị trí M ở câu b là vị trí cần tìm."], "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 168 210\" width=\"168\" height=\"210\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\"><line x1=\"22.0\" y1=\"63.5\" x2=\"68.7\" y2=\"125.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"68.7\" y1=\"125.8\" x2=\"146.5\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"68.7\" y2=\"125.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"63.5\" x2=\"109.2\" y2=\"125.8\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"109.2\" y1=\"125.8\" x2=\"146.5\" y2=\"22.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"22.0\" y1=\"63.5\" x2=\"22.0\" y2=\"188.0\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"22.0\" y1=\"188.0\" x2=\"109.2\" y2=\"125.8\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"8.0\" y1=\"125.8\" x2=\"160.5\" y2=\"125.8\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"22.0,118.8 29.0,118.8 29.0,125.8\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"22.0\" cy=\"63.5\" r=\"1.8\" fill=\"#222\"/><text x=\"13.7\" y=\"60.3\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A</text><circle cx=\"146.5\" cy=\"22.0\" r=\"1.8\" fill=\"#222\"/><text x=\"153.3\" y=\"17.3\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">B</text><circle cx=\"22.0\" cy=\"188.0\" r=\"1.8\" fill=\"#222\"/><text x=\"15.6\" y=\"201.0\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">A′</text><circle cx=\"68.7\" cy=\"125.8\" r=\"1.8\" fill=\"#222\"/><text x=\"63.5\" y=\"139.4\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">M</text><circle cx=\"22.0\" cy=\"125.8\" r=\"1.8\" fill=\"#222\"/><text x=\"14.0\" y=\"141.8\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">H</text><circle cx=\"109.2\" cy=\"125.8\" r=\"1.8\" fill=\"#222\"/><text x=\"119.2\" y=\"134.3\" font-size=\"13\" text-anchor=\"middle\" font-style=\"italic\">N</text></svg>", "sol": [["a", ["d là đường trung trực của AA′ nên mọi điểm N trên d cách đều A và A′: NA = NA′."]], ["b", ["MA + MB = MA′ + MB = A′B (vì M nằm trên đoạn A′B).", "Với N bất kì trên d: NA + NB = NA′ + NB ≥ A′B (bất đẳng thức tam giác trong ΔNA′B, dấu bằng khi N trùng M).", "Vậy MA + MB ≤ NA + NB."]], ["c", ["Tổng độ dài đường ống tại M không lớn hơn tại bất kì vị trí nào khác trên bờ sông, nên M là vị trí đặt trạm bơm tốt nhất."]]], "ext": "Lớp 8 (Pythagore): nếu A cách bờ 3 km, B cách bờ 5 km, hình chiếu của A và B trên bờ cách nhau 6 km thì đường ống ngắn nhất dài A′B = √(6² + 8²) = 10 km."}];
const MATH_BQ={"t7a": [1, 20], "t7f": [2, 10], "t7g": [5, 8], "t7h": [2, 10], "t7i": [2, 10], "t7j": [2, 10], "t7k": [3, 10], "t7b": [1, 12], "t7l": [1, 12], "t7m": [2, 10], "t7n": [3, 10], "t7o": [2, 10], "t7c": [3, 11], "t7d": [3, 10], "t7p": [4, 10], "t7e": [1, 11], "t7q": [1, 11], "t7r": [1, 11]};
const MATH_GROUPS={"m7": [{"id": "tlt", "name": "Tỉ lệ thức", "chs": ["t7a", "t7f", "t7g", "t7h", "t7i"], "review": 1}, {"id": "dltl", "name": "Đại lượng tỉ lệ", "chs": ["t7j", "t7k"], "review": 1}, {"id": "dt", "name": "Đa thức", "chs": ["t7b", "t7l", "t7m", "t7n", "t7o"], "review": 1}, {"id": "xs", "name": "Xác suất", "chs": ["t7c"], "review": 0}, {"id": "tg", "name": "Tam giác", "chs": ["t7d", "t7p"], "xchs": ["h7a", "h7b", "h7c"], "review": 1, "seq": ["t7d", "cm:A:0", "t7p", "cm:B:0", "cm:C:0", "cm:C:1"]}, {"id": "hk", "name": "Hình khối", "chs": ["t7e", "t7q", "t7r"], "review": 0}]};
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
"t7r",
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
"t7q",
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
"t7q",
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
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (8bk + 9b)/(4bk − b) = (8k + 9)/(4k − 1). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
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
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (3bk − 6b)/(9bk − b) = (3k − 6)/(9k − 1). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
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
"Đặt a/b = c/d = k thì a = bk, c = dk. Vế trái = (3bk + b)/(4bk + 7b) = (3k + 1)/(4k + 7). Thay c = dk vào vế phải cũng được đúng biểu thức đó (rút gọn d). Các phương án khác đổi hệ số hoặc dấu nên không bằng nhau."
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
],
[
"t7j",
1,
"Cho y tỉ lệ thuận với x. Khi x = 8 thì y = 6. Tìm hệ số tỉ lệ k của y đối với x.",
[
"0,75",
"1,75",
"−0,25",
"2,75"
],
"y = kx nên k = y : x = 6 : 8 = 0,75.",
{
"n": [
0.75
],
"l": [
"k"
]
}
],
[
"t7j",
1,
"Cho y tỉ lệ thuận với x. Khi x = 4 thì y = 12. Tìm hệ số tỉ lệ k của y đối với x.",
[
"3",
"4",
"2",
"5"
],
"y = kx nên k = y : x = 12 : 4 = 3.",
{
"n": [
3
],
"l": [
"k"
]
}
],
[
"t7j",
1,
"Cho y tỉ lệ thuận với x. Khi x = 4 thì y = 20. Tìm hệ số tỉ lệ k của y đối với x.",
[
"5",
"6",
"4",
"7"
],
"y = kx nên k = y : x = 20 : 4 = 5.",
{
"n": [
5
],
"l": [
"k"
]
}
],
[
"t7j",
1,
"Cho y tỉ lệ thuận với x. Khi x = −1 thì y = −1,5. Tìm hệ số tỉ lệ k của y đối với x.",
[
"1,5",
"2,5",
"0,5",
"3,5"
],
"y = kx nên k = y : x = −1,5 : (−1) = 1,5.",
{
"n": [
1.5
],
"l": [
"k"
]
}
],
[
"t7j",
1,
"Cho y tỉ lệ thuận với x. Khi x = 6 thì y = 24. Tìm hệ số tỉ lệ k của y đối với x.",
[
"4",
"5",
"3",
"6"
],
"y = kx nên k = y : x = 24 : 6 = 4.",
{
"n": [
4
],
"l": [
"k"
]
}
],
[
"t7j",
1,
"Cho y tỉ lệ thuận với x. Khi x = 3 thì y = 6. Tìm hệ số tỉ lệ k của y đối với x.",
[
"2",
"3",
"1",
"4"
],
"y = kx nên k = y : x = 6 : 3 = 2.",
{
"n": [
2
],
"l": [
"k"
]
}
],
[
"t7j",
1,
"Cho y tỉ lệ thuận với x, khi x = 3 thì y = 7,5. Tính y khi x = −5.",
[
"−12,5",
"−11,5",
"−13,5",
"−10,5"
],
"Hệ số k = 7,5 : 3 = 2,5, nên y = 2,5 · (−5) = −12,5.",
{
"n": [
-12.5
],
"l": [
"y"
]
}
],
[
"t7j",
1,
"Cho y tỉ lệ thuận với x, khi x = 7 thì y = 28. Tính y khi x = −8.",
[
"−32",
"−31",
"−33",
"−30"
],
"Hệ số k = 28 : 7 = 4, nên y = 4 · (−8) = −32.",
{
"n": [
-32
],
"l": [
"y"
]
}
],
[
"t7j",
1,
"Cho y tỉ lệ thuận với x, khi x = 7 thì y = 3,5. Tính y khi x = −8.",
[
"−4",
"−3",
"−5",
"−2"
],
"Hệ số k = 3,5 : 7 = 0,5, nên y = 0,5 · (−8) = −4.",
{
"n": [
-4
],
"l": [
"y"
]
}
],
[
"t7j",
1,
"Cho y tỉ lệ thuận với x, khi x = 4 thì y = 1,6. Tính y khi x = 8.",
[
"3,2",
"4,2",
"2,2",
"5,2"
],
"Hệ số k = 1,6 : 4 = 0,4, nên y = 0,4 · 8 = 3,2.",
{
"n": [
3.2
],
"l": [
"y"
]
}
],
[
"t7j",
1,
"Cho y tỉ lệ thuận với x, khi x = −2 thì y = −4. Tính y khi x = 2.",
[
"4",
"5",
"3",
"6"
],
"Hệ số k = −4 : (−2) = 2, nên y = 2 · 2 = 4.",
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
"t7j",
1,
"Cho y tỉ lệ thuận với x, khi x = 8 thì y = −32. Tính y khi x = −9.",
[
"36",
"37",
"35",
"38"
],
"Hệ số k = −32 : 8 = −4, nên y = −4 · (−9) = 36.",
{
"n": [
36
],
"l": [
"y"
]
}
],
[
"t7j",
2,
"y tỉ lệ thuận với x theo hệ số tỉ lệ 3. Khi đó x tỉ lệ thuận với y theo hệ số tỉ lệ",
[
"1/3",
"3",
"−3",
"−1/3"
],
"y = 3x nên x = y : 3 = 1/3 · y. Hệ số mới là nghịch đảo của hệ số cũ."
],
[
"t7j",
2,
"y tỉ lệ thuận với x theo hệ số tỉ lệ −2. Khi đó x tỉ lệ thuận với y theo hệ số tỉ lệ",
[
"−0,5",
"−2",
"2",
"0,5"
],
"y = −2x nên x = y : (−2) = −0,5 · y. Hệ số mới là nghịch đảo của hệ số cũ."
],
[
"t7j",
2,
"y tỉ lệ thuận với x theo hệ số tỉ lệ 0,4. Khi đó x tỉ lệ thuận với y theo hệ số tỉ lệ",
[
"2,5",
"0,4",
"−0,4",
"−2,5"
],
"y = 0,4x nên x = y : 0,4 = 2,5 · y. Hệ số mới là nghịch đảo của hệ số cũ."
],
[
"t7j",
2,
"y tỉ lệ thuận với x theo hệ số tỉ lệ −5/3. Khi đó x tỉ lệ thuận với y theo hệ số tỉ lệ",
[
"−0,6",
"−5/3",
"5/3",
"0,6"
],
"y = −5/3x nên x = y : (−5/3) = −0,6 · y. Hệ số mới là nghịch đảo của hệ số cũ."
],
[
"t7j",
1,
"Với x lần lượt bằng 1 ; 2 ; 3 ; 4, dãy giá trị y nào cho thấy y tỉ lệ thuận với x?",
[
"4 ; 8 ; 12 ; 16",
"4 ; 8 ; 13 ; 16",
"12 ; 6 ; 4 ; 3",
"5 ; 9 ; 13 ; 17"
],
"y tỉ lệ thuận với x khi tỉ số y/x luôn bằng một hằng số. Ở dãy đúng, y/x luôn bằng 4. Dãy y = x + hằng số hay y = 12/x không thỏa mãn."
],
[
"t7j",
1,
"Với x lần lượt bằng 1 ; 2 ; 3 ; 4, dãy giá trị y nào cho thấy y tỉ lệ thuận với x?",
[
"3 ; 6 ; 9 ; 12",
"3 ; 6 ; 10 ; 12",
"12 ; 6 ; 4 ; 3",
"4 ; 7 ; 10 ; 13"
],
"y tỉ lệ thuận với x khi tỉ số y/x luôn bằng một hằng số. Ở dãy đúng, y/x luôn bằng 3. Dãy y = x + hằng số hay y = 12/x không thỏa mãn."
],
[
"t7j",
1,
"Với x lần lượt bằng 1 ; 2 ; 3 ; 4, dãy giá trị y nào cho thấy y tỉ lệ thuận với x?",
[
"−2 ; −4 ; −6 ; −8",
"−2 ; −4 ; −5 ; −8",
"12 ; 6 ; 4 ; 3",
"−1 ; −3 ; −5 ; −7"
],
"y tỉ lệ thuận với x khi tỉ số y/x luôn bằng một hằng số. Ở dãy đúng, y/x luôn bằng −2. Dãy y = x + hằng số hay y = 12/x không thỏa mãn."
],
[
"t7j",
1,
"Với x lần lượt bằng 1 ; 2 ; 3 ; 4, dãy giá trị y nào cho thấy y tỉ lệ thuận với x?",
[
"0,5 ; 1 ; 1,5 ; 2",
"0,5 ; 1 ; 2,5 ; 2",
"12 ; 6 ; 4 ; 3",
"1,5 ; 2 ; 2,5 ; 3"
],
"y tỉ lệ thuận với x khi tỉ số y/x luôn bằng một hằng số. Ở dãy đúng, y/x luôn bằng 0,5. Dãy y = x + hằng số hay y = 12/x không thỏa mãn."
],
[
"t7j",
2,
"Mua 4 quyển vở hết 48 nghìn đồng. Mua 9 quyển vở cùng loại hết bao nhiêu nghìn đồng?",
[
"108",
"109",
"107",
"110"
],
"Hai đại lượng tỉ lệ thuận nên tỉ số không đổi: mỗi đơn vị ứng với 48 : 4 = 12, vậy 9 đơn vị ứng với 9 · 12 = 108.",
{
"n": [
108
],
"l": [
"Số tiền (nghìn đồng)"
]
}
],
[
"t7j",
2,
"Một ô tô chạy đều đi 3 giờ được 180 km. Trong 5 giờ ô tô đi được bao nhiêu km?",
[
"300",
"301",
"299",
"302"
],
"Hai đại lượng tỉ lệ thuận nên tỉ số không đổi: mỗi đơn vị ứng với 180 : 3 = 60, vậy 5 đơn vị ứng với 5 · 60 = 300.",
{
"n": [
300
],
"l": [
"Quãng đường (km)"
]
}
],
[
"t7j",
2,
"Làm 8 cái bánh cần 600 gam bột. Làm 5 cái bánh cùng loại cần bao nhiêu gam bột?",
[
"375",
"376",
"374",
"377"
],
"Hai đại lượng tỉ lệ thuận nên tỉ số không đổi: mỗi đơn vị ứng với 600 : 8 = 75, vậy 5 đơn vị ứng với 5 · 75 = 375.",
{
"n": [
375
],
"l": [
"Khối lượng bột (g)"
]
}
],
[
"t7j",
2,
"Một thanh sắt dài 4 m nặng 32 kg. Thanh sắt cùng loại dài 8 m nặng bao nhiêu kg?",
[
"64",
"65",
"63",
"66"
],
"Hai đại lượng tỉ lệ thuận nên tỉ số không đổi: mỗi đơn vị ứng với 32 : 4 = 8, vậy 8 đơn vị ứng với 8 · 8 = 64.",
{
"n": [
64
],
"l": [
"Khối lượng (kg)"
]
}
],
[
"t7j",
2,
"Một máy bơm bơm được 5 m³ nước trong 60 phút. Bơm 2 m³ nước hết bao nhiêu phút?",
[
"24",
"25",
"23",
"26"
],
"Thời gian tỉ lệ thuận với lượng nước: 60 : 5 = 12 phút cho 1 m³, nên 2 m³ hết 2 · 12 = 24 phút.",
{
"n": [
24
],
"l": [
"Thời gian (phút)"
]
}
],
[
"t7j",
2,
"Mua 3 quyển vở hết 18 nghìn đồng. Mua 10 quyển vở cùng loại hết bao nhiêu nghìn đồng?",
[
"60",
"61",
"59",
"62"
],
"Hai đại lượng tỉ lệ thuận nên tỉ số không đổi: mỗi đơn vị ứng với 18 : 3 = 6, vậy 10 đơn vị ứng với 10 · 6 = 60.",
{
"n": [
60
],
"l": [
"Số tiền (nghìn đồng)"
]
}
],
[
"t7j",
2,
"Một ô tô chạy đều đi 3 giờ được 150 km. Trong 8 giờ ô tô đi được bao nhiêu km?",
[
"400",
"401",
"399",
"402"
],
"Hai đại lượng tỉ lệ thuận nên tỉ số không đổi: mỗi đơn vị ứng với 150 : 3 = 50, vậy 8 đơn vị ứng với 8 · 50 = 400.",
{
"n": [
400
],
"l": [
"Quãng đường (km)"
]
}
],
[
"t7k",
1,
"Cho y tỉ lệ nghịch với x. Khi x = 2 thì y = 8. Tìm hệ số tỉ lệ a.",
[
"16",
"17",
"15",
"18"
],
"y = a/x nên a = x · y = 2 · 8 = 16.",
{
"n": [
16
],
"l": [
"a"
]
}
],
[
"t7k",
1,
"Cho y tỉ lệ nghịch với x. Khi x = −4 thì y = −5. Tìm hệ số tỉ lệ a.",
[
"20",
"21",
"19",
"22"
],
"y = a/x nên a = x · y = −4 · (−5) = 20.",
{
"n": [
20
],
"l": [
"a"
]
}
],
[
"t7k",
1,
"Cho y tỉ lệ nghịch với x. Khi x = −6 thì y = 3. Tìm hệ số tỉ lệ a.",
[
"−18",
"−17",
"−19",
"−16"
],
"y = a/x nên a = x · y = −6 · 3 = −18.",
{
"n": [
-18
],
"l": [
"a"
]
}
],
[
"t7k",
1,
"Cho y tỉ lệ nghịch với x. Khi x = 1 thì y = −2. Tìm hệ số tỉ lệ a.",
[
"−2",
"−1",
"−3",
"0"
],
"y = a/x nên a = x · y = 1 · (−2) = −2.",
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
"t7k",
1,
"Cho y tỉ lệ nghịch với x. Khi x = 5 thì y = −7. Tìm hệ số tỉ lệ a.",
[
"−35",
"−34",
"−36",
"−33"
],
"y = a/x nên a = x · y = 5 · (−7) = −35.",
{
"n": [
-35
],
"l": [
"a"
]
}
],
[
"t7k",
1,
"Cho y tỉ lệ nghịch với x. Khi x = 8 thì y = −2. Tìm hệ số tỉ lệ a.",
[
"−16",
"−15",
"−17",
"−14"
],
"y = a/x nên a = x · y = 8 · (−2) = −16.",
{
"n": [
-16
],
"l": [
"a"
]
}
],
[
"t7k",
1,
"Cho y tỉ lệ nghịch với x, khi x = 3 thì y = −12. Tính y khi x = 18.",
[
"−2",
"−1",
"−3",
"0"
],
"Hệ số a = x · y = 3 · (−12) = −36, nên y = −36 : 18 = −2.",
{
"n": [
-2
],
"l": [
"y"
]
}
],
[
"t7k",
1,
"Cho y tỉ lệ nghịch với x, khi x = 9 thì y = 2. Tính y khi x = 18.",
[
"1",
"2",
"0",
"3"
],
"Hệ số a = x · y = 9 · 2 = 18, nên y = 18 : 18 = 1.",
{
"n": [
1
],
"l": [
"y"
]
}
],
[
"t7k",
1,
"Cho y tỉ lệ nghịch với x, khi x = 6 thì y = 10. Tính y khi x = 10.",
[
"6",
"7",
"5",
"8"
],
"Hệ số a = x · y = 6 · 10 = 60, nên y = 60 : 10 = 6.",
{
"n": [
6
],
"l": [
"y"
]
}
],
[
"t7k",
1,
"Cho y tỉ lệ nghịch với x, khi x = 4 thì y = 9. Tính y khi x = 3.",
[
"12",
"13",
"11",
"14"
],
"Hệ số a = x · y = 4 · 9 = 36, nên y = 36 : 3 = 12.",
{
"n": [
12
],
"l": [
"y"
]
}
],
[
"t7k",
1,
"Cho y tỉ lệ nghịch với x, khi x = 4 thì y = 3. Tính y khi x = 12.",
[
"1",
"2",
"0",
"3"
],
"Hệ số a = x · y = 4 · 3 = 12, nên y = 12 : 12 = 1.",
{
"n": [
1
],
"l": [
"y"
]
}
],
[
"t7k",
1,
"Cho y tỉ lệ nghịch với x, khi x = 12 thì y = 5. Tính y khi x = 3.",
[
"20",
"21",
"19",
"22"
],
"Hệ số a = x · y = 12 · 5 = 60, nên y = 60 : 3 = 20.",
{
"n": [
20
],
"l": [
"y"
]
}
],
[
"t7k",
1,
"Với x lần lượt bằng 1 ; 2 ; 3 ; 4, dãy giá trị y nào cho thấy y tỉ lệ nghịch với x?",
[
"24 ; 12 ; 8 ; 6",
"6 ; 12 ; 18 ; 24",
"24 ; 12 ; 8 ; 7",
"22 ; 20 ; 18 ; 16"
],
"y tỉ lệ nghịch với x khi tích x · y luôn bằng một hằng số. Ở dãy đúng, x · y luôn bằng 24."
],
[
"t7k",
1,
"Với x lần lượt bằng 1 ; 2 ; 3 ; 4, dãy giá trị y nào cho thấy y tỉ lệ nghịch với x?",
[
"60 ; 30 ; 20 ; 15",
"15 ; 30 ; 45 ; 60",
"60 ; 30 ; 20 ; 16",
"58 ; 56 ; 54 ; 52"
],
"y tỉ lệ nghịch với x khi tích x · y luôn bằng một hằng số. Ở dãy đúng, x · y luôn bằng 60."
],
[
"t7k",
1,
"Với x lần lượt bằng 1 ; 2 ; 3 ; 4, dãy giá trị y nào cho thấy y tỉ lệ nghịch với x?",
[
"36 ; 18 ; 12 ; 9",
"9 ; 18 ; 27 ; 36",
"36 ; 18 ; 12 ; 10",
"34 ; 32 ; 30 ; 28"
],
"y tỉ lệ nghịch với x khi tích x · y luôn bằng một hằng số. Ở dãy đúng, x · y luôn bằng 36."
],
[
"t7k",
1,
"Với x lần lượt bằng 1 ; 2 ; 3 ; 4, dãy giá trị y nào cho thấy y tỉ lệ nghịch với x?",
[
"12 ; 6 ; 4 ; 3",
"3 ; 6 ; 9 ; 12",
"12 ; 6 ; 4 ; 4",
"10 ; 8 ; 6 ; 4"
],
"y tỉ lệ nghịch với x khi tích x · y luôn bằng một hằng số. Ở dãy đúng, x · y luôn bằng 12."
],
[
"t7k",
2,
"50 công nhân làm xong một công việc trong 20 ngày. Hỏi 25 công nhân (năng suất như nhau) làm xong công việc đó trong bao nhiêu ngày?",
[
"40",
"41",
"39",
"42"
],
"Hai đại lượng tỉ lệ nghịch nên tích không đổi: 50 · 20 = 25 · x, suy ra x = 1000 : 25 = 40.",
{
"n": [
40
],
"l": [
"Số ngày"
]
}
],
[
"t7k",
2,
"Một ô tô đi từ A đến B với vận tốc 50 km/h hết 4 giờ. Nếu đi với vận tốc 40 km/h thì hết bao nhiêu giờ?",
[
"5",
"6",
"4",
"7"
],
"Hai đại lượng tỉ lệ nghịch nên tích không đổi: 50 · 4 = 40 · x, suy ra x = 200 : 40 = 5.",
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
"t7k",
2,
"Với số tiền đủ mua 24 kg gạo loại giá 18 nghìn đồng/kg thì mua được bao nhiêu kg gạo loại giá 48 nghìn đồng/kg?",
[
"9",
"10",
"8",
"11"
],
"Hai đại lượng tỉ lệ nghịch nên tích không đổi: 24 · 18 = 48 · x, suy ra x = 432 : 48 = 9.",
{
"n": [
9
],
"l": [
"Số kg"
]
}
],
[
"t7k",
2,
"Hai bánh răng ăn khớp: bánh thứ nhất có 30 răng quay 18 vòng thì bánh thứ hai có 36 răng quay bao nhiêu vòng?",
[
"15",
"16",
"14",
"17"
],
"Hai đại lượng tỉ lệ nghịch nên tích không đổi: 30 · 18 = 36 · x, suy ra x = 540 : 36 = 15.",
{
"n": [
15
],
"l": [
"Số vòng"
]
}
],
[
"t7k",
2,
"40 máy cày cày xong một cánh đồng trong 4 ngày. Hỏi 8 máy cày (cùng năng suất) cày xong cánh đồng đó trong bao nhiêu ngày?",
[
"20",
"21",
"19",
"22"
],
"Hai đại lượng tỉ lệ nghịch nên tích không đổi: 40 · 4 = 8 · x, suy ra x = 160 : 8 = 20.",
{
"n": [
20
],
"l": [
"Số ngày"
]
}
],
[
"t7k",
2,
"20 công nhân làm xong một công việc trong 25 ngày. Hỏi 5 công nhân (năng suất như nhau) làm xong công việc đó trong bao nhiêu ngày?",
[
"100",
"101",
"99",
"102"
],
"Hai đại lượng tỉ lệ nghịch nên tích không đổi: 20 · 25 = 5 · x, suy ra x = 500 : 5 = 100.",
{
"n": [
100
],
"l": [
"Số ngày"
]
}
],
[
"t7k",
2,
"Một ô tô đi từ A đến B với vận tốc 50 km/h hết 3 giờ. Nếu đi với vận tốc 6 km/h thì hết bao nhiêu giờ?",
[
"25",
"26",
"24",
"27"
],
"Hai đại lượng tỉ lệ nghịch nên tích không đổi: 50 · 3 = 6 · x, suy ra x = 150 : 6 = 25.",
{
"n": [
25
],
"l": [
"Số giờ"
]
}
],
[
"t7k",
2,
"Với số tiền đủ mua 10 kg gạo loại giá 16 nghìn đồng/kg thì mua được bao nhiêu kg gạo loại giá 2 nghìn đồng/kg?",
[
"80",
"81",
"79",
"82"
],
"Hai đại lượng tỉ lệ nghịch nên tích không đổi: 10 · 16 = 2 · x, suy ra x = 160 : 2 = 80.",
{
"n": [
80
],
"l": [
"Số kg"
]
}
],
[
"t7k",
2,
"Hai bánh răng ăn khớp: bánh thứ nhất có 40 răng quay 10 vòng thì bánh thứ hai có 80 răng quay bao nhiêu vòng?",
[
"5",
"6",
"4",
"7"
],
"Hai đại lượng tỉ lệ nghịch nên tích không đổi: 40 · 10 = 80 · x, suy ra x = 400 : 80 = 5.",
{
"n": [
5
],
"l": [
"Số vòng"
]
}
],
[
"t7k",
2,
"30 máy cày cày xong một cánh đồng trong 10 ngày. Hỏi 15 máy cày (cùng năng suất) cày xong cánh đồng đó trong bao nhiêu ngày?",
[
"20",
"21",
"19",
"22"
],
"Hai đại lượng tỉ lệ nghịch nên tích không đổi: 30 · 10 = 15 · x, suy ra x = 300 : 15 = 20.",
{
"n": [
20
],
"l": [
"Số ngày"
]
}
],
[
"t7k",
3,
"Ba đội máy san đất làm ba khối lượng công việc như nhau. Đội I xong trong 2 ngày, đội II trong 6 ngày, đội III trong 8 ngày. Ba đội có tất cả 38 máy (cùng năng suất). Mỗi đội có bao nhiêu máy?",
[
"24 ; 8 ; 6",
"25 ; 9 ; 7",
"23 ; 7 ; 5",
"26 ; 10 ; 8"
],
"Số máy tỉ lệ nghịch với số ngày: 2x = 6y = 8z, tức x/12 = y/4 = z/3 = 38/19 = 2. Vậy ba đội có 24, 8, 6 máy.",
{
"n": [
24,
8,
6
],
"l": [
"Đội I",
"Đội II",
"Đội III"
]
}
],
[
"t7k",
3,
"Ba đội máy san đất làm ba khối lượng công việc như nhau. Đội I xong trong 12 ngày, đội II trong 3 ngày, đội III trong 6 ngày. Ba đội có tất cả 21 máy (cùng năng suất). Mỗi đội có bao nhiêu máy?",
[
"3 ; 12 ; 6",
"4 ; 13 ; 7",
"2 ; 11 ; 5",
"5 ; 14 ; 8"
],
"Số máy tỉ lệ nghịch với số ngày: 12x = 3y = 6z, tức x/1 = y/4 = z/2 = 21/7 = 3. Vậy ba đội có 3, 12, 6 máy.",
{
"n": [
3,
12,
6
],
"l": [
"Đội I",
"Đội II",
"Đội III"
]
}
],
[
"t7k",
3,
"Ba đội máy san đất làm ba khối lượng công việc như nhau. Đội I xong trong 6 ngày, đội II trong 3 ngày, đội III trong 5 ngày. Ba đội có tất cả 42 máy (cùng năng suất). Mỗi đội có bao nhiêu máy?",
[
"10 ; 20 ; 12",
"11 ; 21 ; 13",
"9 ; 19 ; 11",
"12 ; 22 ; 14"
],
"Số máy tỉ lệ nghịch với số ngày: 6x = 3y = 5z, tức x/5 = y/10 = z/6 = 42/21 = 2. Vậy ba đội có 10, 20, 12 máy.",
{
"n": [
10,
20,
12
],
"l": [
"Đội I",
"Đội II",
"Đội III"
]
}
],
[
"t7k",
3,
"Ba đội máy san đất làm ba khối lượng công việc như nhau. Đội I xong trong 12 ngày, đội II trong 6 ngày, đội III trong 4 ngày. Ba đội có tất cả 12 máy (cùng năng suất). Mỗi đội có bao nhiêu máy?",
[
"2 ; 4 ; 6",
"3 ; 5 ; 7",
"1 ; 3 ; 5",
"4 ; 6 ; 8"
],
"Số máy tỉ lệ nghịch với số ngày: 12x = 6y = 4z, tức x/1 = y/2 = z/3 = 12/6 = 2. Vậy ba đội có 2, 4, 6 máy.",
{
"n": [
2,
4,
6
],
"l": [
"Đội I",
"Đội II",
"Đội III"
]
}
],
[
"t7k",
1,
"Cặp đại lượng nào sau đây tỉ lệ nghịch với nhau?",
[
"Số công nhân và số ngày hoàn thành cùng một công việc",
"Số quyển vở và số tiền mua vở",
"Quãng đường và thời gian khi vận tốc không đổi",
"Cạnh hình vuông và chu vi hình vuông"
],
"Nhiều công nhân hơn thì xong sớm hơn, tích (số người · số ngày) không đổi. Ba cặp còn lại tỉ lệ thuận."
],
[
"t7k",
2,
"Nếu y tỉ lệ nghịch với x theo hệ số a thì x tỉ lệ nghịch với y theo hệ số",
[
"a",
"1/a",
"−a",
"a²"
],
"y = a/x ⇔ x · y = a ⇔ x = a/y. Hệ số vẫn là a."
],
[
"t7k",
2,
"x và y tỉ lệ nghịch. Nếu x tăng lên 3 lần thì y",
[
"giảm đi 3 lần",
"tăng lên 3 lần",
"không đổi",
"giảm đi 9 lần"
],
"x · y không đổi, nên x gấp 3 thì y phải bằng 1/3 lúc đầu."
],
[
"t7k",
2,
"x và y tỉ lệ thuận. Nếu x giảm đi 2 lần thì y",
[
"giảm đi 2 lần",
"tăng lên 2 lần",
"không đổi",
"giảm đi 4 lần"
],
"y = kx nên y thay đổi cùng tỉ lệ với x."
],
[
"t7b",
1,
"Tính giá trị của biểu thức −x² − 2x + 9 tại x = 1.",
[
"6",
"7",
"5",
"8"
],
"Thay x = 1: −1 · 1² + (−2) · 1 + 9 = −1 + (−2) + 9 = 6.",
{
"n": [
6
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
1,
"Tính giá trị của biểu thức −4x² + 5x + 1 tại x = 2.",
[
"−5",
"−4",
"−6",
"−3"
],
"Thay x = 2: −4 · 2² + 5 · 2 + 1 = −16 + 10 + 1 = −5.",
{
"n": [
-5
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
1,
"Tính giá trị của biểu thức −3x² + 5x + 1 tại x = 1.",
[
"3",
"4",
"2",
"5"
],
"Thay x = 1: −3 · 1² + 5 · 1 + 1 = −3 + 5 + 1 = 3.",
{
"n": [
3
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
1,
"Tính giá trị của biểu thức 4x² + x − 1 tại x = 2.",
[
"17",
"18",
"16",
"19"
],
"Thay x = 2: 4 · 2² + 1 · 2 + (−1) = 16 + 2 + (−1) = 17.",
{
"n": [
17
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
1,
"Tính giá trị của biểu thức −4x² + 2x − 6 tại x = −4.",
[
"−78",
"−77",
"−79",
"−76"
],
"Thay x = −4: −4 · (−4)² + 2 · (−4) + (−6) = −64 + (−8) + (−6) = −78.",
{
"n": [
-78
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
1,
"Tính giá trị của biểu thức −2x² − 2x − 3 tại x = 3.",
[
"−27",
"−26",
"−28",
"−25"
],
"Thay x = 3: −2 · 3² + (−2) · 3 + (−3) = −18 + (−6) + (−3) = −27.",
{
"n": [
-27
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
1,
"Tính giá trị của biểu thức −2x² + 6x − 6 tại x = −3.",
[
"−42",
"−41",
"−43",
"−40"
],
"Thay x = −3: −2 · (−3)² + 6 · (−3) + (−6) = −18 + (−18) + (−6) = −42.",
{
"n": [
-42
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
2,
"Tính giá trị của biểu thức 2xy − y² + 3x tại x = 4, y = 4.",
[
"28",
"29",
"27",
"30"
],
"2 · 4 · 4 − 4² + 3 · 4 = 32 − 16 + 12 = 28.",
{
"n": [
28
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
2,
"Tính giá trị của biểu thức 2xy − y² + 3x tại x = −4, y = 1.",
[
"−21",
"−20",
"−22",
"−19"
],
"2 · (−4) · 1 − 1² + 3 · (−4) = −8 − 1 + (−12) = −21.",
{
"n": [
-21
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
2,
"Tính giá trị của biểu thức 2xy − y² + 3x tại x = 5, y = −3.",
[
"−24",
"−23",
"−25",
"−22"
],
"2 · 5 · (−3) − (−3)² + 3 · 5 = −30 − 9 + 15 = −24.",
{
"n": [
-24
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
2,
"Tính giá trị của biểu thức 2xy − y² + 3x tại x = 5, y = −4.",
[
"−41",
"−40",
"−42",
"−39"
],
"2 · 5 · (−4) − (−4)² + 3 · 5 = −40 − 16 + 15 = −41.",
{
"n": [
-41
],
"l": [
"Giá trị"
]
}
],
[
"t7b",
1,
"Biểu thức đại số biểu thị \"tổng của a và bình phương của b\" là",
[
"a + b²",
"(a + b)²",
"a² + b",
"2(a + b)"
],
"Bình phương của b là b², cộng thêm a."
],
[
"t7b",
1,
"Biểu thức đại số biểu thị \"bình phương của tổng a và b\" là",
[
"(a + b)²",
"a + b²",
"a² + b²",
"2a + 2b"
],
"Tính tổng trước rồi bình phương cả tổng."
],
[
"t7b",
1,
"Một hình chữ nhật có chiều dài x (m), chiều rộng kém chiều dài 3 m. Biểu thức biểu thị chu vi là",
[
"2(2x − 3)",
"2x − 3",
"x(x − 3)",
"4x − 3"
],
"Chiều rộng x − 3, chu vi = 2(x + x − 3) = 2(2x − 3)."
],
[
"t7b",
1,
"Giá một quyển vở là a nghìn đồng, một cây bút là b nghìn đồng. Mua 5 quyển vở và 3 cây bút hết",
[
"5a + 3b (nghìn đồng)",
"8ab (nghìn đồng)",
"5b + 3a (nghìn đồng)",
"15ab (nghìn đồng)"
],
"5 quyển vở giá 5a, 3 cây bút giá 3b, cộng lại."
],
[
"t7l",
1,
"Thu gọn và sắp xếp theo lũy thừa giảm của biến đa thức P(x) = −7 − 3x + 2x − 4x² − 2x² + 5.",
[
"−6x² − x − 2",
"6x² − x − 2",
"−6x² − x − 1",
"−6x³ − x − 2"
],
"Cộng các hạng tử đồng dạng (cùng lũy thừa của x) rồi sắp xếp: P(x) = −6x² − x − 2."
],
[
"t7l",
1,
"Tìm bậc của đa thức P(x) = −4x − x³ + 4x³ − 6x² + 4 + 5x² − 7 + 2x (sau khi thu gọn).",
[
"3",
"4",
"2",
"5"
],
"Thu gọn: P(x) = 3x³ − x² − 2x − 3. Lũy thừa cao nhất có hệ số khác 0 là x³, nên bậc là 3.",
{
"n": [
3
],
"l": [
"Bậc"
]
}
],
[
"t7l",
2,
"Tìm hệ số cao nhất của đa thức P(x) = −5x³ + x + 9x³ − 6 − 4x − 4x² (sau khi thu gọn).",
[
"4",
"5",
"3",
"6"
],
"Thu gọn: P(x) = 4x³ − 4x² − 3x − 6. Hệ số của hạng tử bậc cao nhất là 4.",
{
"n": [
4
],
"l": [
"Hệ số cao nhất"
]
}
],
[
"t7l",
2,
"Tìm hệ số tự do của đa thức P(x) = −4x² + 4x³ − 7 − 2x⁴ − 5x − 6x³ + 4x + 6x² + x⁴ + 5 (sau khi thu gọn).",
[
"−2",
"−1",
"−3",
"0"
],
"Thu gọn: P(x) = −x⁴ − 2x³ + 2x² − x − 2. Hệ số tự do (hạng tử không chứa x) là −2.",
{
"n": [
-2
],
"l": [
"Hệ số tự do"
]
}
],
[
"t7l",
1,
"Thu gọn và sắp xếp theo lũy thừa giảm của biến đa thức P(x) = 3x − 7x − 9x² − 5x³ − x³ + 3x² + 4.",
[
"−6x³ − 6x² − 4x + 4",
"6x³ − 6x² − 4x + 4",
"−6x³ − 6x² − 4x + 5",
"−6x⁴ − 6x² − 4x + 4"
],
"Cộng các hạng tử đồng dạng (cùng lũy thừa của x) rồi sắp xếp: P(x) = −6x³ − 6x² − 4x + 4."
],
[
"t7l",
1,
"Tìm bậc của đa thức P(x) = −3x³ + 4x³ − x + 3 − 2x⁴ + 8x⁴ + 3x² − 4 − 5x² (sau khi thu gọn).",
[
"4",
"5",
"3",
"6"
],
"Thu gọn: P(x) = 6x⁴ + x³ − 2x² − x − 1. Lũy thừa cao nhất có hệ số khác 0 là x⁴, nên bậc là 4.",
{
"n": [
4
],
"l": [
"Bậc"
]
}
],
[
"t7l",
2,
"Tìm hệ số cao nhất của đa thức P(x) = 6x + 3x² + 1 + 5 − 6x² − x (sau khi thu gọn).",
[
"−3",
"−2",
"−4",
"−1"
],
"Thu gọn: P(x) = −3x² + 5x + 6. Hệ số của hạng tử bậc cao nhất là −3.",
{
"n": [
-3
],
"l": [
"Hệ số cao nhất"
]
}
],
[
"t7l",
2,
"Tìm hệ số tự do của đa thức P(x) = −3 − x² − 2 + 2x³ − 3x + 6x² + 9x + x³ (sau khi thu gọn).",
[
"−5",
"−4",
"−6",
"−3"
],
"Thu gọn: P(x) = 3x³ + 5x² + 6x − 5. Hệ số tự do (hạng tử không chứa x) là −5.",
{
"n": [
-5
],
"l": [
"Hệ số tự do"
]
}
],
[
"t7l",
1,
"Thu gọn và sắp xếp theo lũy thừa giảm của biến đa thức P(x) = −5 + 2x³ + 2x³ − 4x² − x² − 1 − 2x.",
[
"4x³ − 5x² − 2x − 6",
"−4x³ − 5x² − 2x − 6",
"4x³ − 5x² − 2x − 5",
"4x⁴ − 5x² − 2x − 6"
],
"Cộng các hạng tử đồng dạng (cùng lũy thừa của x) rồi sắp xếp: P(x) = 4x³ − 5x² − 2x − 6."
],
[
"t7l",
1,
"Tìm bậc của đa thức P(x) = −5x³ − 6x − 4 − 4x² + x + 3x² − x³ + 6 (sau khi thu gọn).",
[
"3",
"4",
"2",
"5"
],
"Thu gọn: P(x) = −6x³ − x² − 5x + 2. Lũy thừa cao nhất có hệ số khác 0 là x³, nên bậc là 3.",
{
"n": [
3
],
"l": [
"Bậc"
]
}
],
[
"t7l",
2,
"Tìm hệ số cao nhất của đa thức P(x) = −3x + 4x² + 3 − 9x² + 2 − x (sau khi thu gọn).",
[
"−5",
"−4",
"−6",
"−3"
],
"Thu gọn: P(x) = −5x² − 4x + 5. Hệ số của hạng tử bậc cao nhất là −5.",
{
"n": [
-5
],
"l": [
"Hệ số cao nhất"
]
}
],
[
"t7l",
2,
"Tìm hệ số tự do của đa thức P(x) = 5x³ + 3x + 2 + 4 − 7x³ (sau khi thu gọn).",
[
"6",
"7",
"5",
"8"
],
"Thu gọn: P(x) = −2x³ + 3x + 6. Hệ số tự do (hạng tử không chứa x) là 6.",
{
"n": [
6
],
"l": [
"Hệ số tự do"
]
}
],
[
"t7l",
1,
"Thu gọn và sắp xếp theo lũy thừa giảm của biến đa thức P(x) = 4 + 2x − 7 + x³ + 2x³ − 4x − 3x² − x².",
[
"3x³ − 4x² − 2x − 3",
"−3x³ − 4x² − 2x − 3",
"3x³ − 4x² − 2x − 2",
"3x⁴ − 4x² − 2x − 3"
],
"Cộng các hạng tử đồng dạng (cùng lũy thừa của x) rồi sắp xếp: P(x) = 3x³ − 4x² − 2x − 3."
],
[
"t7l",
1,
"Tìm bậc của đa thức P(x) = 1 − 2x³ + 5x + 2x² + 3 + 5x⁴ − 2x³ + x (sau khi thu gọn).",
[
"4",
"5",
"3",
"6"
],
"Thu gọn: P(x) = 5x⁴ − 4x³ + 2x² + 6x + 4. Lũy thừa cao nhất có hệ số khác 0 là x⁴, nên bậc là 4.",
{
"n": [
4
],
"l": [
"Bậc"
]
}
],
[
"t7l",
2,
"Tìm hệ số cao nhất của đa thức P(x) = 5 − 5x² + 8x³ + 5x⁴ − 10x⁴ − 8 − 5x³ (sau khi thu gọn).",
[
"−5",
"−4",
"−6",
"−3"
],
"Thu gọn: P(x) = −5x⁴ + 3x³ − 5x² − 3. Hệ số của hạng tử bậc cao nhất là −5.",
{
"n": [
-5
],
"l": [
"Hệ số cao nhất"
]
}
],
[
"t7l",
2,
"Tìm hệ số tự do của đa thức P(x) = −2x − 9 − 2x² + 6x² + 6x + 4 (sau khi thu gọn).",
[
"−5",
"−4",
"−6",
"−3"
],
"Thu gọn: P(x) = 4x² + 4x − 5. Hệ số tự do (hạng tử không chứa x) là −5.",
{
"n": [
-5
],
"l": [
"Hệ số tự do"
]
}
],
[
"t7m",
1,
"Cho A(x) = 6x² − 5x − 6 và B(x) = −4x³ − 6x² − 5x − 1. Tính A(x) + B(x).",
[
"−4x³ − 10x − 7",
"4x³ + 12x² − 5",
"−4x³ − 10x − 6",
"−4x³ − 11x − 7"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc: A(x) + B(x) = −4x³ − 10x − 7."
],
[
"t7m",
2,
"Cho A(x) = −4x² − 4x + 4 và B(x) = −3x² + 1. Tính A(x) − B(x).",
[
"−x² − 4x + 3",
"−7x² − 4x + 5",
"−7x² − 4x + 3",
"−x² − 4x + 4"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc; khi trừ phải đổi dấu mọi hạng tử của B(x): A(x) − B(x) = −x² − 4x + 3."
],
[
"t7m",
2,
"Tìm đa thức Q(x) biết Q(x) + (5x³ + x² − 6x) = 5x³ − 5x² − 2x + 1.",
[
"−6x² + 4x + 1",
"10x³ − 4x² − 8x + 1",
"6x² − 4x − 1",
"−6x² + 4x + 2"
],
"Q(x) = (5x³ − 5x² − 2x + 1) − (5x³ + x² − 6x) = −6x² + 4x + 1."
],
[
"t7m",
2,
"Cho A(x) = −2x³ − x² + 4x + 6 và B(x) = x³ − 3x² − 2x + 2. Tính giá trị của A(x) − B(x) tại x = −3.",
[
"85",
"86",
"84",
"87"
],
"A(x) − B(x) = −3x³ + 2x² + 6x + 4. Thay x = −3 được 85. (Hoặc tính A(−3) = 39, B(−3) = −46 rồi trừ.)",
{
"n": [
85
],
"l": [
"Giá trị"
]
}
],
[
"t7m",
1,
"Cho A(x) = x² + 6x − 4 và B(x) = 3x³ + 3x² − 2x − 3. Tính A(x) + B(x).",
[
"3x³ + 4x² + 4x − 7",
"−3x³ − 2x² + 8x − 1",
"3x³ + 4x² + 4x − 4",
"3x³ + 4x² + 4x − 6"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc: A(x) + B(x) = 3x³ + 4x² + 4x − 7."
],
[
"t7m",
2,
"Cho A(x) = −5x² + 4x + 4 và B(x) = 2x² + 5x + 5. Tính A(x) − B(x).",
[
"−7x² − x − 1",
"−3x² + 9x + 9",
"−3x² + 9x − 1",
"−7x² − x"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc; khi trừ phải đổi dấu mọi hạng tử của B(x): A(x) − B(x) = −7x² − x − 1."
],
[
"t7m",
2,
"Tìm đa thức Q(x) biết Q(x) + (3x² + 4x + 1) = 3x³ − x² + x + 2.",
[
"3x³ − 4x² − 3x + 1",
"3x³ + 2x² + 5x + 3",
"−3x³ + 4x² + 3x − 1",
"3x³ − 4x² − 3x + 2"
],
"Q(x) = (3x³ − x² + x + 2) − (3x² + 4x + 1) = 3x³ − 4x² − 3x + 1."
],
[
"t7m",
2,
"Cho A(x) = −2x² + 6x − 4 và B(x) = 5x³ + x² − 2x + 2. Tính giá trị của A(x) − B(x) tại x = −2.",
[
"6",
"7",
"5",
"8"
],
"A(x) − B(x) = −5x³ − 3x² + 8x − 6. Thay x = −2 được 6. (Hoặc tính A(−2) = −24, B(−2) = −30 rồi trừ.)",
{
"n": [
6
],
"l": [
"Giá trị"
]
}
],
[
"t7m",
1,
"Cho A(x) = −6x² + x − 1 và B(x) = x² + 5x + 4. Tính A(x) + B(x).",
[
"−5x² + 6x + 3",
"−7x² − 4x − 5",
"−5x² + 6x − 1",
"−5x² + 6x + 4"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc: A(x) + B(x) = −5x² + 6x + 3."
],
[
"t7m",
2,
"Cho A(x) = −6x² − 3x + 5 và B(x) = −x³ + 6x² − x + 1. Tính A(x) − B(x).",
[
"x³ − 12x² − 2x + 4",
"−x³ − 4x + 6",
"−x³ − 4x + 4",
"x³ − 12x² − 2x + 5"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc; khi trừ phải đổi dấu mọi hạng tử của B(x): A(x) − B(x) = x³ − 12x² − 2x + 4."
],
[
"t7m",
2,
"Tìm đa thức Q(x) biết Q(x) + (−2x² + 4x − 4) = −7x² + 8x − 7.",
[
"−5x² + 4x − 3",
"−9x² + 12x − 11",
"5x² − 4x + 3",
"−5x² + 4x − 2"
],
"Q(x) = (−7x² + 8x − 7) − (−2x² + 4x − 4) = −5x² + 4x − 3."
],
[
"t7m",
2,
"Cho A(x) = −5x² − 2x − 4 và B(x) = −5x³ + 2x² − 4x + 5. Tính giá trị của A(x) − B(x) tại x = −1.",
[
"−23",
"−22",
"−24",
"−21"
],
"A(x) − B(x) = 5x³ − 7x² + 2x − 9. Thay x = −1 được −23. (Hoặc tính A(−1) = −7, B(−1) = 16 rồi trừ.)",
{
"n": [
-23
],
"l": [
"Giá trị"
]
}
],
[
"t7m",
1,
"Cho A(x) = −5x² + x − 2 và B(x) = 6x³ − 6x − 3. Tính A(x) + B(x).",
[
"6x³ − 5x² − 5x − 5",
"−6x³ − 5x² + 7x + 1",
"6x³ − 5x² − 5x − 2",
"6x³ − 5x² − 5x − 4"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc: A(x) + B(x) = 6x³ − 5x² − 5x − 5."
],
[
"t7m",
2,
"Cho A(x) = 5x² + 3x − 2 và B(x) = −5x² − 4x + 4. Tính A(x) − B(x).",
[
"10x² + 7x − 6",
"−x + 2",
"−x − 6",
"10x² + 7x − 5"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc; khi trừ phải đổi dấu mọi hạng tử của B(x): A(x) − B(x) = 10x² + 7x − 6."
],
[
"t7m",
2,
"Tìm đa thức Q(x) biết Q(x) + (3x³ + 2x² − 6x + 4) = 3x³ + 8x² − 5x + 8.",
[
"6x² + x + 4",
"6x³ + 10x² − 11x + 12",
"−6x² − x − 4",
"6x² + x + 5"
],
"Q(x) = (3x³ + 8x² − 5x + 8) − (3x³ + 2x² − 6x + 4) = 6x² + x + 4."
],
[
"t7m",
2,
"Cho A(x) = −4x² − 3x + 6 và B(x) = 5x² + 5. Tính giá trị của A(x) − B(x) tại x = 2.",
[
"−41",
"−40",
"−42",
"−39"
],
"A(x) − B(x) = −9x² − 3x + 1. Thay x = 2 được −41. (Hoặc tính A(2) = −16, B(2) = 25 rồi trừ.)",
{
"n": [
-41
],
"l": [
"Giá trị"
]
}
],
[
"t7m",
1,
"Cho A(x) = x³ − 2x² − 3x − 4 và B(x) = −4x² − 6x − 6. Tính A(x) + B(x).",
[
"x³ − 6x² − 9x − 10",
"x³ + 2x² + 3x + 2",
"x³ − 6x² − 9x − 4",
"x³ − 6x² − 9x − 9"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc: A(x) + B(x) = x³ − 6x² − 9x − 10."
],
[
"t7m",
2,
"Cho A(x) = −3x² + 4x − 1 và B(x) = −3x² + 3x − 4. Tính A(x) − B(x).",
[
"x + 3",
"−6x² + 7x − 5",
"−6x² + 7x + 3",
"x + 4"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc; khi trừ phải đổi dấu mọi hạng tử của B(x): A(x) − B(x) = x + 3."
],
[
"t7m",
2,
"Tìm đa thức Q(x) biết Q(x) + (3x² + 6x + 3) = −3x³ + 8x + 1.",
[
"−3x³ − 3x² + 2x − 2",
"−3x³ + 3x² + 14x + 4",
"3x³ + 3x² − 2x + 2",
"−3x³ − 3x² + 2x − 1"
],
"Q(x) = (−3x³ + 8x + 1) − (3x² + 6x + 3) = −3x³ − 3x² + 2x − 2."
],
[
"t7m",
2,
"Cho A(x) = −3x³ − 5x² − 6x + 6 và B(x) = x² + 3x + 6. Tính giá trị của A(x) − B(x) tại x = −2.",
[
"18",
"19",
"17",
"20"
],
"A(x) − B(x) = −3x³ − 6x² − 9x. Thay x = −2 được 18. (Hoặc tính A(−2) = 22, B(−2) = 4 rồi trừ.)",
{
"n": [
18
],
"l": [
"Giá trị"
]
}
],
[
"t7m",
1,
"Cho A(x) = −4x² − x − 4 và B(x) = 4x³ − x² + 6x. Tính A(x) + B(x).",
[
"4x³ − 5x² + 5x − 4",
"−4x³ − 3x² − 7x − 4",
"4x³ − 5x² + 5x − 3",
"4x³ − 5x² + 4x − 4"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc: A(x) + B(x) = 4x³ − 5x² + 5x − 4."
],
[
"t7m",
2,
"Cho A(x) = 5x³ + 4x − 3 và B(x) = x³ − 4x² + 2x + 3. Tính A(x) − B(x).",
[
"4x³ + 4x² + 2x − 6",
"6x³ − 4x² + 6x",
"6x³ − 4x² + 6x − 6",
"4x³ + 4x² + 2x − 5"
],
"Cộng (trừ) các hệ số của các hạng tử cùng bậc; khi trừ phải đổi dấu mọi hạng tử của B(x): A(x) − B(x) = 4x³ + 4x² + 2x − 6."
],
[
"t7m",
2,
"Tìm đa thức Q(x) biết Q(x) + (−6x² + 5x + 2) = −12x² + 3x − 2.",
[
"−6x² − 2x − 4",
"−18x² + 8x",
"6x² + 2x + 4",
"−6x² − 2x − 3"
],
"Q(x) = (−12x² + 3x − 2) − (−6x² + 5x + 2) = −6x² − 2x − 4."
],
[
"t7m",
2,
"Cho A(x) = −6x² − 3x + 5 và B(x) = −4x³ + 5x² − 3. Tính giá trị của A(x) − B(x) tại x = −1.",
[
"−4",
"−3",
"−5",
"−2"
],
"A(x) − B(x) = 4x³ − 11x² − 3x + 8. Thay x = −1 được −4. (Hoặc tính A(−1) = 2, B(−1) = 6 rồi trừ.)",
{
"n": [
-4
],
"l": [
"Giá trị"
]
}
],
[
"t7n",
1,
"Tính tích (−2x + 5)(−2x + 7).",
[
"4x² − 24x + 35",
"4x² + 35",
"4x² − 4x + 35",
"4x² − 24x − 35"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: 4x² + (−14 + (−10))x + 35 = 4x² − 24x + 35."
],
[
"t7n",
1,
"Tính tích (4x + 3)(2x + 6).",
[
"8x² + 30x + 18",
"8x² + 18",
"8x² + 18x + 18",
"8x² + 30x − 18"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: 8x² + (24 + 6)x + 18 = 8x² + 30x + 18."
],
[
"t7n",
1,
"Tính tích (3x + 2)(x + 4).",
[
"3x² + 14x + 8",
"3x² + 8",
"3x² + 10x + 8",
"3x² + 14x − 8"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: 3x² + (12 + 2)x + 8 = 3x² + 14x + 8."
],
[
"t7n",
1,
"Tính tích (4x + 7)(4x − 4).",
[
"16x² + 12x − 28",
"16x² − 28",
"16x² − 44x − 28",
"16x² + 12x + 28"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: 16x² + (−16 + 28)x + (−28) = 16x² + 12x − 28."
],
[
"t7n",
1,
"Tính tích (4x + 2)(−x + 6).",
[
"−4x² + 22x + 12",
"−4x² + 12",
"−4x² + 26x + 12",
"−4x² + 22x − 12"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: −4x² + (24 + (−2))x + 12 = −4x² + 22x + 12."
],
[
"t7n",
1,
"Tính tích (5x − 5)(−2x + 2).",
[
"−10x² + 20x − 10",
"−10x² − 10",
"−10x² + 20x + 10",
"−10x² + 20x − 9"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: −10x² + (10 + 10)x + (−10) = −10x² + 20x − 10."
],
[
"t7n",
2,
"Tính tích (−2x − 1)(−2x + 5).",
[
"4x² − 8x − 5",
"4x² − 5",
"4x² − 12x − 5",
"4x² − 8x + 5"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: 4x² + (−10 + 2)x + (−5) = 4x² − 8x − 5."
],
[
"t7n",
2,
"Tính tích (5x + 6)(5x + 2).",
[
"25x² + 40x + 12",
"25x² + 12",
"25x² − 20x + 12",
"25x² + 40x − 12"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: 25x² + (10 + 30)x + 12 = 25x² + 40x + 12."
],
[
"t7n",
2,
"Tính tích (4x + 6)(2x − 6).",
[
"8x² − 12x − 36",
"8x² − 36",
"8x² − 36x − 36",
"8x² − 12x + 36"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: 8x² + (−24 + 12)x + (−36) = 8x² − 12x − 36."
],
[
"t7n",
2,
"Tính tích (−2x + 5)(−3x + 2).",
[
"6x² − 19x + 10",
"6x² + 10",
"6x² + 11x + 10",
"6x² − 19x − 10"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: 6x² + (−4 + (−15))x + 10 = 6x² − 19x + 10."
],
[
"t7n",
2,
"Tính tích (−4x − 7)(x + 1).",
[
"−4x² − 11x − 7",
"−4x² − 7",
"−4x² + 3x − 7",
"−4x² − 11x + 7"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: −4x² + (−4 + (−7))x + (−7) = −4x² − 11x − 7."
],
[
"t7n",
2,
"Tính tích (x − 4)(x + 5).",
[
"x² + x − 20",
"x² − 20",
"x² + 9x − 20",
"x² + x + 20"
],
"Nhân từng hạng tử của nhân tử thứ nhất với từng hạng tử của nhân tử thứ hai: 1x² + (5 + (−4))x + (−20) = x² + x − 20."
],
[
"t7n",
1,
"Tính tích −3x² · (−6x² + x − 1).",
[
"18x⁴ − 3x³ + 3x²",
"−18x⁴ + 3x³ − 3x²",
"18x⁵ − 3x⁴ + 3x³",
"18x⁴ + x³ − x²"
],
"Nhân −3x² với từng hạng tử (cộng số mũ của x): kết quả 18x⁴ − 3x³ + 3x²."
],
[
"t7n",
1,
"Tính tích 4x² · (x² − 5x).",
[
"4x⁴ − 20x³",
"−4x⁴ + 20x³",
"4x⁵ − 20x⁴",
"4x⁴ − 5x³"
],
"Nhân 4x² với từng hạng tử (cộng số mũ của x): kết quả 4x⁴ − 20x³."
],
[
"t7n",
1,
"Tính tích −3x² · (−6x² + 4x − 5).",
[
"18x⁴ − 12x³ + 15x²",
"−18x⁴ + 12x³ − 15x²",
"18x⁵ − 12x⁴ + 15x³",
"18x⁴ + 4x³ − 5x²"
],
"Nhân −3x² với từng hạng tử (cộng số mũ của x): kết quả 18x⁴ − 12x³ + 15x²."
],
[
"t7n",
1,
"Tính tích 4x² · (−4x² − 6x − 6).",
[
"−16x⁴ − 24x³ − 24x²",
"16x⁴ + 24x³ + 24x²",
"−16x⁵ − 24x⁴ − 24x³",
"−16x⁴ − 6x³ − 6x²"
],
"Nhân 4x² với từng hạng tử (cộng số mũ của x): kết quả −16x⁴ − 24x³ − 24x²."
],
[
"t7n",
1,
"Tính tích −2x² · (−4x² − 4x + 1).",
[
"8x⁴ + 8x³ − 2x²",
"−8x⁴ − 8x³ + 2x²",
"8x⁵ + 8x⁴ − 2x³",
"8x⁴ − 4x³ + x²"
],
"Nhân −2x² với từng hạng tử (cộng số mũ của x): kết quả 8x⁴ + 8x³ − 2x²."
],
[
"t7n",
1,
"Tính tích −4x² · (4x² − 2x).",
[
"−16x⁴ + 8x³",
"16x⁴ − 8x³",
"−16x⁵ + 8x⁴",
"−16x⁴ − 2x³"
],
"Nhân −4x² với từng hạng tử (cộng số mũ của x): kết quả −16x⁴ + 8x³."
],
[
"t7n",
2,
"Tìm hệ số của x² trong tích (x + 5)(x² − 3x + 4).",
[
"2",
"3",
"1",
"4"
],
"Khai triển: (x + 5)(x² − 3x + 4) = x³ + 2x² − 11x + 20. Hệ số của x² là 2.",
{
"n": [
2
],
"l": [
"Hệ số"
]
}
],
[
"t7n",
2,
"Tìm hệ số của x trong tích (x − 5)(x² + 2x + 1).",
[
"−9",
"−8",
"−10",
"−7"
],
"Khai triển: (x − 5)(x² + 2x + 1) = x³ − 3x² − 9x − 5. Hệ số của x là −9.",
{
"n": [
-9
],
"l": [
"Hệ số"
]
}
],
[
"t7n",
2,
"Tìm hệ số của x trong tích (x − 1)(x² − 5x + 1).",
[
"6",
"7",
"5",
"8"
],
"Khai triển: (x − 1)(x² − 5x + 1) = x³ − 6x² + 6x − 1. Hệ số của x là 6.",
{
"n": [
6
],
"l": [
"Hệ số"
]
}
],
[
"t7n",
2,
"Tìm hệ số của x² trong tích (x − 4)(x² + x + 5).",
[
"−3",
"−2",
"−4",
"−1"
],
"Khai triển: (x − 4)(x² + x + 5) = x³ − 3x² + x − 20. Hệ số của x² là −3.",
{
"n": [
-3
],
"l": [
"Hệ số"
]
}
],
[
"t7n",
2,
"Tìm hệ số của x trong tích (x + 4)(x² + 4x + 3).",
[
"19",
"20",
"18",
"21"
],
"Khai triển: (x + 4)(x² + 4x + 3) = x³ + 8x² + 19x + 12. Hệ số của x là 19.",
{
"n": [
19
],
"l": [
"Hệ số"
]
}
],
[
"t7n",
2,
"Tìm hệ số của x trong tích (x + 5)(x² − 4x − 5).",
[
"−25",
"−24",
"−26",
"−23"
],
"Khai triển: (x + 5)(x² − 4x − 5) = x³ + x² − 25x − 25. Hệ số của x là −25.",
{
"n": [
-25
],
"l": [
"Hệ số"
]
}
],
[
"t7n",
2,
"Thực hiện phép chia (4x² + 5x + 1) : (x + 1). Thương là",
[
"4x + 1",
"4x + 2",
"4x − 1",
"4x² + x"
],
"Đặt phép chia: (x + 1)(4x + 1) = 4x² + 5x + 1, nên phép chia hết và thương là 4x + 1."
],
[
"t7n",
2,
"Thực hiện phép chia (2x³ − 9x² + 4x) : (x − 4). Thương là",
[
"2x² − x",
"2x² − x + 1",
"2x² − x + 2",
"2x³ − x²"
],
"Đặt phép chia: (x − 4)(2x² − x) = 2x³ − 9x² + 4x, nên phép chia hết và thương là 2x² − x."
],
[
"t7n",
2,
"Thực hiện phép chia (3x² − 16x + 16) : (x − 4). Thương là",
[
"3x − 4",
"3x − 3",
"3x + 4",
"3x² − 4x"
],
"Đặt phép chia: (x − 4)(3x − 4) = 3x² − 16x + 16, nên phép chia hết và thương là 3x − 4."
],
[
"t7n",
2,
"Thực hiện phép chia (4x² − 4x − 8) : (x − 2). Thương là",
[
"4x + 4",
"4x + 5",
"4x − 4",
"4x² + 4x"
],
"Đặt phép chia: (x − 2)(4x + 4) = 4x² − 4x − 8, nên phép chia hết và thương là 4x + 4."
],
[
"t7n",
2,
"Thực hiện phép chia (x² − 4x + 3) : (x − 3). Thương là",
[
"x − 1",
"x",
"x + 1",
"x² − x"
],
"Đặt phép chia: (x − 3)(x − 1) = x² − 4x + 3, nên phép chia hết và thương là x − 1."
],
[
"t7n",
2,
"Thực hiện phép chia (2x³ + 9x² + 2x − 8) : (x + 4). Thương là",
[
"2x² + x − 2",
"2x² + x − 1",
"2x² + x + 2",
"2x³ + x² − 2x"
],
"Đặt phép chia: (x + 4)(2x² + x − 2) = 2x³ + 9x² + 2x − 8, nên phép chia hết và thương là 2x² + x − 2."
],
[
"t7n",
3,
"Tìm số dư khi chia đa thức −x² − 2 cho x − 2.",
[
"−6",
"−5",
"−7",
"−4"
],
"Đặt tính chia, hoặc dùng nhận xét: số dư khi chia P(x) cho x − 2 bằng P(2) = −6.",
{
"n": [
-6
],
"l": [
"Số dư"
]
}
],
[
"t7n",
3,
"Tìm số dư khi chia đa thức −2x² + x + 5 cho x − 2.",
[
"−1",
"0",
"−2",
"1"
],
"Đặt tính chia, hoặc dùng nhận xét: số dư khi chia P(x) cho x − 2 bằng P(2) = −1.",
{
"n": [
-1
],
"l": [
"Số dư"
]
}
],
[
"t7n",
3,
"Tìm số dư khi chia đa thức −2x² + 3x + 1 cho x + 2.",
[
"−13",
"−12",
"−14",
"−11"
],
"Đặt tính chia, hoặc dùng nhận xét: số dư khi chia P(x) cho x − (−2) bằng P(−2) = −13.",
{
"n": [
-13
],
"l": [
"Số dư"
]
}
],
[
"t7n",
3,
"Tìm số dư khi chia đa thức 2x³ − 5x² − 3x + 5 cho x + 3.",
[
"−85",
"−84",
"−86",
"−83"
],
"Đặt tính chia, hoặc dùng nhận xét: số dư khi chia P(x) cho x − (−3) bằng P(−3) = −85.",
{
"n": [
-85
],
"l": [
"Số dư"
]
}
],
[
"t7o",
1,
"Tìm nghiệm của đa thức −5x − 20.",
[
"−4",
"−3",
"−5",
"−2"
],
"−5x − 20 = 0 ⇔ −5x = 20 ⇔ x = −4.",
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
"t7o",
1,
"Tìm nghiệm của đa thức −3x + 15.",
[
"5",
"6",
"4",
"7"
],
"−3x + 15 = 0 ⇔ −3x = −15 ⇔ x = 5.",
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
"t7o",
1,
"Tìm nghiệm của đa thức 5x − 35.",
[
"7",
"8",
"6",
"9"
],
"5x − 35 = 0 ⇔ 5x = 35 ⇔ x = 7.",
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
"t7o",
1,
"Tìm nghiệm của đa thức 3x − 24.",
[
"8",
"9",
"7",
"10"
],
"3x − 24 = 0 ⇔ 3x = 24 ⇔ x = 8.",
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
"t7o",
1,
"Tìm nghiệm của đa thức 2x − 6.",
[
"3",
"4",
"2",
"5"
],
"2x − 6 = 0 ⇔ 2x = 6 ⇔ x = 3.",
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
"t7o",
1,
"Tìm nghiệm của đa thức −2x − 4.",
[
"−2",
"−1",
"−3",
"0"
],
"−2x − 4 = 0 ⇔ −2x = 4 ⇔ x = −2.",
{
"n": [
-2
],
"l": [
"x"
]
}
],
[
"t7o",
1,
"Số nào sau đây là nghiệm của đa thức x² + 8x + 15?",
[
"x = −5",
"x = −4",
"x = 0",
"x = 5"
],
"Thay x = −5: giá trị bằng 0. Thực ra x² + 8x + 15 = (x + 5)(x + 3), có hai nghiệm −5 và −3."
],
[
"t7o",
1,
"Số nào sau đây là nghiệm của đa thức x² − 4?",
[
"x = 2",
"x = 0",
"x = −3",
"x = 3"
],
"Thay x = 2: giá trị bằng 0. Thực ra x² − 4 = (x − 2)(x + 2), có hai nghiệm 2 và −2."
],
[
"t7o",
1,
"Số nào sau đây là nghiệm của đa thức x² − 3x − 4?",
[
"x = −1",
"x = −3",
"x = 3",
"x = 5"
],
"Thay x = −1: giá trị bằng 0. Thực ra x² − 3x − 4 = (x + 1)(x − 4), có hai nghiệm −1 và 4."
],
[
"t7o",
1,
"Số nào sau đây là nghiệm của đa thức x² − 3x − 10?",
[
"x = −2",
"x = 0",
"x = −6",
"x = 4"
],
"Thay x = −2: giá trị bằng 0. Thực ra x² − 3x − 10 = (x − 5)(x + 2), có hai nghiệm 5 và −2."
],
[
"t7o",
1,
"Số nào sau đây là nghiệm của đa thức x² + 4x − 5?",
[
"x = −5",
"x = −3",
"x = 2",
"x = 5"
],
"Thay x = −5: giá trị bằng 0. Thực ra x² + 4x − 5 = (x + 5)(x − 1), có hai nghiệm −5 và 1."
],
[
"t7o",
1,
"Số nào sau đây là nghiệm của đa thức x² − 4x − 5?",
[
"x = −1",
"x = −3",
"x = 4",
"x = −6"
],
"Thay x = −1: giá trị bằng 0. Thực ra x² − 4x − 5 = (x − 5)(x + 1), có hai nghiệm 5 và −1."
],
[
"t7o",
2,
"Tìm các nghiệm của đa thức x² − 2x − 3, biết nó viết được thành tích (x − a)(x − b). Nhập nghiệm lớn hơn trước.",
[
"3 ; −1",
"4 ; 0",
"2 ; −2",
"5 ; 1"
],
"Tìm hai số có tổng 2 và tích −3: đó là 3 và −1. Vậy x² − 2x − 3 = (x − 3)(x + 1), nghiệm x = 3 và x = −1.",
{
"n": [
3,
-1
],
"l": [
"Nghiệm lớn",
"Nghiệm nhỏ"
]
}
],
[
"t7o",
2,
"Tìm các nghiệm của đa thức x² + 8x + 7, biết nó viết được thành tích (x − a)(x − b). Nhập nghiệm lớn hơn trước.",
[
"−1 ; −7",
"0 ; −6",
"−2 ; −8",
"1 ; −5"
],
"Tìm hai số có tổng −8 và tích 7: đó là −1 và −7. Vậy x² + 8x + 7 = (x + 1)(x + 7), nghiệm x = −1 và x = −7.",
{
"n": [
-1,
-7
],
"l": [
"Nghiệm lớn",
"Nghiệm nhỏ"
]
}
],
[
"t7o",
2,
"Tìm các nghiệm của đa thức x² − 8x + 12, biết nó viết được thành tích (x − a)(x − b). Nhập nghiệm lớn hơn trước.",
[
"6 ; 2",
"7 ; 3",
"5 ; 1",
"8 ; 4"
],
"Tìm hai số có tổng 8 và tích 12: đó là 6 và 2. Vậy x² − 8x + 12 = (x − 6)(x − 2), nghiệm x = 6 và x = 2.",
{
"n": [
6,
2
],
"l": [
"Nghiệm lớn",
"Nghiệm nhỏ"
]
}
],
[
"t7o",
2,
"Tìm các nghiệm của đa thức x² + 11x + 30, biết nó viết được thành tích (x − a)(x − b). Nhập nghiệm lớn hơn trước.",
[
"−5 ; −6",
"−4 ; −5",
"−6 ; −7",
"−3 ; −4"
],
"Tìm hai số có tổng −11 và tích 30: đó là −5 và −6. Vậy x² + 11x + 30 = (x + 5)(x + 6), nghiệm x = −5 và x = −6.",
{
"n": [
-5,
-6
],
"l": [
"Nghiệm lớn",
"Nghiệm nhỏ"
]
}
],
[
"t7o",
2,
"Tìm các nghiệm của đa thức x² − 25, biết nó viết được thành tích (x − a)(x − b). Nhập nghiệm lớn hơn trước.",
[
"5 ; −5",
"6 ; −4",
"4 ; −6",
"7 ; −3"
],
"Tìm hai số có tổng 0 và tích −25: đó là 5 và −5. Vậy x² − 25 = (x − 5)(x + 5), nghiệm x = 5 và x = −5.",
{
"n": [
5,
-5
],
"l": [
"Nghiệm lớn",
"Nghiệm nhỏ"
]
}
],
[
"t7o",
2,
"Tìm các nghiệm của đa thức x² + 5x + 6, biết nó viết được thành tích (x − a)(x − b). Nhập nghiệm lớn hơn trước.",
[
"−2 ; −3",
"−1 ; −2",
"−3 ; −4",
"0 ; −1"
],
"Tìm hai số có tổng −5 và tích 6: đó là −2 và −3. Vậy x² + 5x + 6 = (x + 2)(x + 3), nghiệm x = −2 và x = −3.",
{
"n": [
-2,
-3
],
"l": [
"Nghiệm lớn",
"Nghiệm nhỏ"
]
}
],
[
"t7o",
3,
"Tìm m để x = 1 là nghiệm của đa thức −2x² − 3x + m.",
[
"5",
"6",
"4",
"7"
],
"Thay x = 1: −2 · 1² + (−3) · 1 + m = 0 ⇔ −5 + m = 0 ⇔ m = 5.",
{
"n": [
5
],
"l": [
"m"
]
}
],
[
"t7o",
3,
"Tìm m để x = 1 là nghiệm của đa thức 3x² − x + m.",
[
"−2",
"−1",
"−3",
"0"
],
"Thay x = 1: 3 · 1² + (−1) · 1 + m = 0 ⇔ 2 + m = 0 ⇔ m = −2.",
{
"n": [
-2
],
"l": [
"m"
]
}
],
[
"t7o",
3,
"Tìm m để x = 1 là nghiệm của đa thức x² − 4x + m.",
[
"3",
"4",
"2",
"5"
],
"Thay x = 1: 1 · 1² + (−4) · 1 + m = 0 ⇔ −3 + m = 0 ⇔ m = 3.",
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
"t7o",
3,
"Tìm m để x = 3 là nghiệm của đa thức x² − 3x + m.",
[
"0",
"1",
"−1",
"2"
],
"Thay x = 3: 1 · 3² + (−3) · 3 + m = 0 ⇔ 0 + m = 0 ⇔ m = 0.",
{
"n": [
0
],
"l": [
"m"
]
}
],
[
"t7o",
2,
"Đa thức nào sau đây không có nghiệm?",
[
"x² + 1",
"x² − 1",
"x² − 2x",
"2x + 4"
],
"x² ≥ 0 nên x² + 1 ≥ 1 > 0 với mọi x, không bao giờ bằng 0."
],
[
"t7o",
3,
"Đa thức nào sau đây không có nghiệm?",
[
"x² + 2x + 3",
"x² + 2x − 3",
"x² − 4",
"x² + 2x"
],
"x² + 2x + 3 = (x + 1)² + 2 ≥ 2 > 0 với mọi x."
],
[
"t7c",
1,
"Gieo một con xúc xắc. Biến cố \"mặt xuất hiện có số chấm lớn hơn 0\" là",
[
"Biến cố chắc chắn",
"Biến cố không thể",
"Biến cố ngẫu nhiên",
"Không phải là biến cố"
],
"Biến cố luôn xảy ra."
],
[
"t7c",
1,
"Gieo một con xúc xắc. Biến cố \"mặt xuất hiện có số chấm là số chẵn\" là",
[
"Biến cố ngẫu nhiên",
"Biến cố chắc chắn",
"Biến cố không thể",
"Không phải là biến cố"
],
"Biến cố có thể xảy ra hoặc không."
],
[
"t7c",
1,
"Rút một thẻ từ hộp chỉ có thẻ ghi số lẻ. Biến cố \"rút được thẻ ghi số chẵn\" là",
[
"Biến cố không thể",
"Biến cố chắc chắn",
"Biến cố ngẫu nhiên",
"Không phải là biến cố"
],
"Biến cố không bao giờ xảy ra."
],
[
"t7c",
1,
"Hôm nay là thứ Hai. Biến cố \"ngày mai là thứ Ba\" là",
[
"Biến cố chắc chắn",
"Biến cố không thể",
"Biến cố ngẫu nhiên",
"Không phải là biến cố"
],
"Biến cố luôn xảy ra."
],
[
"t7c",
1,
"Gieo hai đồng xu. Biến cố \"có ít nhất một mặt ngửa\" là",
[
"Biến cố ngẫu nhiên",
"Biến cố chắc chắn",
"Biến cố không thể",
"Không phải là biến cố"
],
"Biến cố có thể xảy ra hoặc không."
],
[
"t7c",
1,
"Lấy một viên bi từ hộp chỉ có bi đỏ. Biến cố \"lấy được bi xanh\" là",
[
"Biến cố không thể",
"Biến cố chắc chắn",
"Biến cố ngẫu nhiên",
"Không phải là biến cố"
],
"Biến cố không bao giờ xảy ra."
],
[
"t7c",
2,
"Một hộp có 1 bi đỏ, 1 bi xanh, 3 bi vàng cùng kích thước. Lấy ngẫu nhiên một bi. Xác suất lấy được bi đỏ là",
[
"1/5",
"4/5",
"1/10",
"1/6"
],
"Có 5 bi, trong đó 1 bi đỏ. Xác suất = 1/5 = 1/5."
],
[
"t7c",
2,
"Một hộp có 6 bi đỏ, 9 bi xanh cùng kích thước. Lấy ngẫu nhiên một bi. Xác suất lấy được bi đỏ là",
[
"2/5",
"3/5",
"1/5",
"1/3"
],
"Có 15 bi, trong đó 6 bi đỏ. Xác suất = 6/15 = 2/5."
],
[
"t7c",
2,
"Một hộp có 1 bi đỏ, 9 bi xanh, 3 bi vàng cùng kích thước. Lấy ngẫu nhiên một bi. Xác suất lấy được bi vàng là",
[
"3/13",
"10/13",
"3/26",
"3/14"
],
"Có 13 bi, trong đó 3 bi vàng. Xác suất = 3/13 = 3/13."
],
[
"t7c",
2,
"Một hộp có 2 bi đỏ, 7 bi xanh, 5 bi vàng cùng kích thước. Lấy ngẫu nhiên một bi. Xác suất lấy được bi vàng là",
[
"5/14",
"9/14",
"5/28",
"1/3"
],
"Có 14 bi, trong đó 5 bi vàng. Xác suất = 5/14 = 5/14."
],
[
"t7c",
2,
"Một hộp có 1 bi đỏ, 8 bi xanh, 5 bi vàng cùng kích thước. Lấy ngẫu nhiên một bi. Xác suất lấy được bi xanh là",
[
"4/7",
"3/7",
"2/7",
"1/2"
],
"Có 14 bi, trong đó 8 bi xanh. Xác suất = 8/14 = 4/7."
],
[
"t7c",
2,
"Một hộp có 3 bi đỏ, 1 bi xanh, 2 bi vàng cùng kích thước. Lấy ngẫu nhiên một bi. Xác suất lấy được bi vàng là",
[
"1/3",
"2/3",
"1/6",
"1/4"
],
"Có 6 bi, trong đó 2 bi vàng. Xác suất = 2/6 = 1/3."
],
[
"t7c",
2,
"Một hộp có 9 bi đỏ, 2 bi xanh, 6 bi vàng cùng kích thước. Lấy ngẫu nhiên một bi. Xác suất lấy được bi xanh là",
[
"2/17",
"15/17",
"1/17",
"1/9"
],
"Có 17 bi, trong đó 2 bi xanh. Xác suất = 2/17 = 2/17."
],
[
"t7c",
2,
"Một hộp có 1 bi đỏ, 9 bi xanh, 2 bi vàng cùng kích thước. Lấy ngẫu nhiên một bi. Xác suất lấy được bi vàng là",
[
"1/6",
"5/6",
"1/12",
"1/7"
],
"Có 12 bi, trong đó 2 bi vàng. Xác suất = 2/12 = 1/6."
],
[
"t7c",
2,
"Chọn ngẫu nhiên một số từ 1 đến 10. Xác suất chọn được số chia hết cho 4 là",
[
"1/5",
"4/5",
"1/10",
"1/6"
],
"Trong 10 số có 2 số chia hết cho 4, nên xác suất là 2/10 = 1/5."
],
[
"t7c",
2,
"Chọn ngẫu nhiên một số từ 1 đến 15. Xác suất chọn được số có hai chữ số là",
[
"2/5",
"3/5",
"1/5",
"1/3"
],
"Trong 15 số có 6 số có hai chữ số, nên xác suất là 6/15 = 2/5."
],
[
"t7c",
2,
"Chọn ngẫu nhiên một số từ 1 đến 30. Xác suất chọn được số là số nguyên tố là",
[
"1/3",
"2/3",
"1/6",
"1/4"
],
"Trong 30 số có 10 số là số nguyên tố, nên xác suất là 10/30 = 1/3."
],
[
"t7c",
2,
"Chọn ngẫu nhiên một số từ 1 đến 12. Xác suất chọn được số là số chính phương là",
[
"1/4",
"3/4",
"1/8",
"1/5"
],
"Trong 12 số có 3 số là số chính phương, nên xác suất là 3/12 = 1/4."
],
[
"t7c",
2,
"Chọn ngẫu nhiên một số từ 1 đến 25. Xác suất chọn được số có hai chữ số là",
[
"16/25",
"9/25",
"8/25",
"8/13"
],
"Trong 25 số có 16 số có hai chữ số, nên xác suất là 16/25 = 16/25."
],
[
"t7c",
2,
"Chọn ngẫu nhiên một số từ 1 đến 25. Xác suất chọn được số là số chính phương là",
[
"1/5",
"4/5",
"1/10",
"1/6"
],
"Trong 25 số có 5 số là số chính phương, nên xác suất là 5/25 = 1/5."
],
[
"t7c",
2,
"Chọn ngẫu nhiên một số từ 1 đến 12. Xác suất chọn được số có hai chữ số là",
[
"1/4",
"3/4",
"1/8",
"1/5"
],
"Trong 12 số có 3 số có hai chữ số, nên xác suất là 3/12 = 1/4."
],
[
"t7c",
2,
"Chọn ngẫu nhiên một số từ 1 đến 25. Xác suất chọn được số là số nguyên tố là",
[
"9/25",
"16/25",
"9/50",
"9/26"
],
"Trong 25 số có 9 số là số nguyên tố, nên xác suất là 9/25 = 9/25."
],
[
"t7c",
1,
"Gieo một con xúc xắc cân đối. Xác suất mặt xuất hiện có số chấm là số lẻ là",
[
"1/2",
"1/4",
"1/3",
"1"
],
"Các mặt thỏa mãn: 1, 3, 5 (3 mặt trong 6 mặt). Xác suất 1/2."
],
[
"t7c",
1,
"Gieo một con xúc xắc cân đối. Xác suất mặt xuất hiện có số chấm lớn hơn 4 là",
[
"1/3",
"2/3",
"1/6",
"1/4"
],
"Các mặt thỏa mãn: 5, 6 (2 mặt trong 6 mặt). Xác suất 1/3."
],
[
"t7c",
1,
"Gieo một con xúc xắc cân đối. Xác suất mặt xuất hiện có số chấm là số nguyên tố là",
[
"1/2",
"1/4",
"1/3",
"1"
],
"Các mặt thỏa mãn: 2, 3, 5 (3 mặt trong 6 mặt). Xác suất 1/2."
],
[
"t7c",
1,
"Gieo một con xúc xắc cân đối. Xác suất mặt xuất hiện có số chấm chia hết cho 3 là",
[
"1/3",
"2/3",
"1/6",
"1/4"
],
"Các mặt thỏa mãn: 3, 6 (2 mặt trong 6 mặt). Xác suất 1/3."
],
[
"t7c",
1,
"Gieo một con xúc xắc cân đối. Xác suất mặt xuất hiện có số chấm nhỏ hơn 3 là",
[
"1/3",
"2/3",
"1/6",
"1/4"
],
"Các mặt thỏa mãn: 1, 2 (2 mặt trong 6 mặt). Xác suất 1/3."
],
[
"t7c",
3,
"Gieo hai con xúc xắc cân đối. Xác suất tổng số chấm bằng 5 là",
[
"1/9",
"8/9",
"1/18",
"1/10"
],
"Có 36 kết quả như nhau, trong đó 4 kết quả có tổng 5. Xác suất 4/36 = 1/9."
],
[
"t7c",
3,
"Gieo hai con xúc xắc cân đối. Xác suất tổng số chấm bằng 8 là",
[
"5/36",
"31/36",
"5/72",
"5/37"
],
"Có 36 kết quả như nhau, trong đó 5 kết quả có tổng 8. Xác suất 5/36 = 5/36."
],
[
"t7c",
3,
"Gieo hai con xúc xắc cân đối. Xác suất tổng số chấm bằng 9 là",
[
"1/9",
"8/9",
"1/18",
"1/10"
],
"Có 36 kết quả như nhau, trong đó 4 kết quả có tổng 9. Xác suất 4/36 = 1/9."
],
[
"t7c",
3,
"Gieo hai con xúc xắc cân đối. Xác suất tổng số chấm bằng 11 là",
[
"1/18",
"17/18",
"1/36",
"1/19"
],
"Có 36 kết quả như nhau, trong đó 2 kết quả có tổng 11. Xác suất 2/36 = 1/18."
],
[
"t7d",
1,
"Tam giác ABC có AB = 8 cm, BC = 7 cm, CA = 3 cm. Sắp xếp các góc theo thứ tự từ nhỏ đến lớn.",
[
"∠B < ∠A < ∠C",
"∠C < ∠A < ∠B",
"∠A < ∠B < ∠C",
"∠B < ∠C < ∠A"
],
"Góc đối diện cạnh lớn hơn thì lớn hơn: AB đối ∠C, BC đối ∠A, CA đối ∠B. Vì 3 < 7 < 8 nên ∠B < ∠A < ∠C."
],
[
"t7d",
1,
"Tam giác ABC có AB = 9 cm, BC = 10 cm, CA = 11 cm. Sắp xếp các góc theo thứ tự từ nhỏ đến lớn.",
[
"∠C < ∠A < ∠B",
"∠B < ∠A < ∠C",
"∠A < ∠C < ∠B",
"∠C < ∠B < ∠A"
],
"Góc đối diện cạnh lớn hơn thì lớn hơn: AB đối ∠C, BC đối ∠A, CA đối ∠B. Vì 9 < 10 < 11 nên ∠C < ∠A < ∠B."
],
[
"t7d",
1,
"Tam giác ABC có AB = 10 cm, BC = 4 cm, CA = 11 cm. Sắp xếp các góc theo thứ tự từ nhỏ đến lớn.",
[
"∠A < ∠C < ∠B",
"∠B < ∠C < ∠A",
"∠C < ∠A < ∠B",
"∠A < ∠B < ∠C"
],
"Góc đối diện cạnh lớn hơn thì lớn hơn: AB đối ∠C, BC đối ∠A, CA đối ∠B. Vì 4 < 10 < 11 nên ∠A < ∠C < ∠B."
],
[
"t7d",
1,
"Tam giác ABC có AB = 8 cm, BC = 7 cm, CA = 12 cm. Sắp xếp các góc theo thứ tự từ nhỏ đến lớn.",
[
"∠A < ∠C < ∠B",
"∠B < ∠C < ∠A",
"∠C < ∠A < ∠B",
"∠A < ∠B < ∠C"
],
"Góc đối diện cạnh lớn hơn thì lớn hơn: AB đối ∠C, BC đối ∠A, CA đối ∠B. Vì 7 < 8 < 12 nên ∠A < ∠C < ∠B."
],
[
"t7d",
1,
"Tam giác ABC có AB = 5 cm, BC = 10 cm, CA = 11 cm. Sắp xếp các góc theo thứ tự từ nhỏ đến lớn.",
[
"∠C < ∠A < ∠B",
"∠B < ∠A < ∠C",
"∠A < ∠C < ∠B",
"∠C < ∠B < ∠A"
],
"Góc đối diện cạnh lớn hơn thì lớn hơn: AB đối ∠C, BC đối ∠A, CA đối ∠B. Vì 5 < 10 < 11 nên ∠C < ∠A < ∠B."
],
[
"t7d",
1,
"Tam giác ABC có AB = 9 cm, BC = 10 cm, CA = 6 cm. Sắp xếp các góc theo thứ tự từ nhỏ đến lớn.",
[
"∠B < ∠C < ∠A",
"∠A < ∠C < ∠B",
"∠C < ∠B < ∠A",
"∠B < ∠A < ∠C"
],
"Góc đối diện cạnh lớn hơn thì lớn hơn: AB đối ∠C, BC đối ∠A, CA đối ∠B. Vì 6 < 9 < 10 nên ∠B < ∠C < ∠A."
],
[
"t7d",
2,
"Tam giác ABC có ∠A = 84°, ∠B = 31°. Sắp xếp các cạnh theo thứ tự từ nhỏ đến lớn.",
[
"CA < AB < BC",
"BC < AB < CA",
"AB < CA < BC",
"CA < BC < AB"
],
"∠C = 180° − 84° − 31° = 65°. Cạnh đối diện góc lớn hơn thì lớn hơn: BC đối ∠A, CA đối ∠B, AB đối ∠C, nên CA < AB < BC."
],
[
"t7d",
2,
"Tam giác ABC có ∠A = 46°, ∠B = 101°. Sắp xếp các cạnh theo thứ tự từ nhỏ đến lớn.",
[
"AB < BC < CA",
"CA < BC < AB",
"BC < AB < CA",
"AB < CA < BC"
],
"∠C = 180° − 46° − 101° = 33°. Cạnh đối diện góc lớn hơn thì lớn hơn: BC đối ∠A, CA đối ∠B, AB đối ∠C, nên AB < BC < CA."
],
[
"t7d",
2,
"Tam giác ABC có ∠A = 63°, ∠B = 48°. Sắp xếp các cạnh theo thứ tự từ nhỏ đến lớn.",
[
"CA < BC < AB",
"AB < BC < CA",
"BC < CA < AB",
"CA < AB < BC"
],
"∠C = 180° − 63° − 48° = 69°. Cạnh đối diện góc lớn hơn thì lớn hơn: BC đối ∠A, CA đối ∠B, AB đối ∠C, nên CA < BC < AB."
],
[
"t7d",
2,
"Tam giác ABC có ∠A = 65°, ∠B = 79°. Sắp xếp các cạnh theo thứ tự từ nhỏ đến lớn.",
[
"AB < BC < CA",
"CA < BC < AB",
"BC < AB < CA",
"AB < CA < BC"
],
"∠C = 180° − 65° − 79° = 36°. Cạnh đối diện góc lớn hơn thì lớn hơn: BC đối ∠A, CA đối ∠B, AB đối ∠C, nên AB < BC < CA."
],
[
"t7d",
1,
"Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
[
"7 cm, 9 cm, 10 cm",
"7 cm, 9 cm, 16 cm",
"7 cm, 9 cm, 19 cm",
"21 cm, 7 cm, 9 cm"
],
"Bất đẳng thức tam giác: mỗi cạnh nhỏ hơn tổng hai cạnh kia. 7 + 9 > 10, 7 + 10 > 9, 9 + 10 > 7 đều đúng."
],
[
"t7d",
1,
"Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
[
"2 cm, 6 cm, 6 cm",
"2 cm, 6 cm, 8 cm",
"2 cm, 6 cm, 10 cm",
"13 cm, 2 cm, 6 cm"
],
"Bất đẳng thức tam giác: mỗi cạnh nhỏ hơn tổng hai cạnh kia. 2 + 6 > 6, 2 + 6 > 6, 6 + 6 > 2 đều đúng."
],
[
"t7d",
1,
"Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
[
"5 cm, 2 cm, 5 cm",
"5 cm, 2 cm, 7 cm",
"5 cm, 2 cm, 8 cm",
"12 cm, 5 cm, 2 cm"
],
"Bất đẳng thức tam giác: mỗi cạnh nhỏ hơn tổng hai cạnh kia. 5 + 2 > 5, 5 + 5 > 2, 2 + 5 > 5 đều đúng."
],
[
"t7d",
1,
"Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
[
"8 cm, 4 cm, 5 cm",
"8 cm, 4 cm, 12 cm",
"8 cm, 4 cm, 14 cm",
"17 cm, 8 cm, 4 cm"
],
"Bất đẳng thức tam giác: mỗi cạnh nhỏ hơn tổng hai cạnh kia. 8 + 4 > 5, 8 + 5 > 4, 4 + 5 > 8 đều đúng."
],
[
"t7d",
1,
"Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
[
"9 cm, 3 cm, 8 cm",
"9 cm, 3 cm, 12 cm",
"9 cm, 3 cm, 14 cm",
"17 cm, 9 cm, 3 cm"
],
"Bất đẳng thức tam giác: mỗi cạnh nhỏ hơn tổng hai cạnh kia. 9 + 3 > 8, 9 + 8 > 3, 3 + 8 > 9 đều đúng."
],
[
"t7d",
1,
"Bộ ba độ dài nào sau đây là độ dài ba cạnh của một tam giác?",
[
"3 cm, 4 cm, 4 cm",
"3 cm, 4 cm, 7 cm",
"3 cm, 4 cm, 9 cm",
"12 cm, 3 cm, 4 cm"
],
"Bất đẳng thức tam giác: mỗi cạnh nhỏ hơn tổng hai cạnh kia. 3 + 4 > 4, 3 + 4 > 4, 4 + 4 > 3 đều đúng."
],
[
"t7d",
2,
"Tam giác có hai cạnh dài 4 cm và 5 cm. Cạnh thứ ba có độ dài là số nguyên (cm). Có bao nhiêu giá trị có thể của cạnh thứ ba?",
[
"7",
"8",
"6",
"9"
],
"1 < cạnh thứ ba < 9, nên cạnh thứ ba nhận các giá trị nguyên từ 2 đến 8: có 7 giá trị.",
{
"n": [
7
],
"l": [
"Số giá trị"
]
}
],
[
"t7d",
2,
"Tam giác có hai cạnh dài 6 cm và 4 cm. Cạnh thứ ba có độ dài là số nguyên (cm). Có bao nhiêu giá trị có thể của cạnh thứ ba?",
[
"7",
"8",
"6",
"9"
],
"2 < cạnh thứ ba < 10, nên cạnh thứ ba nhận các giá trị nguyên từ 3 đến 9: có 7 giá trị.",
{
"n": [
7
],
"l": [
"Số giá trị"
]
}
],
[
"t7d",
2,
"Tam giác có hai cạnh dài 4 cm và 9 cm. Cạnh thứ ba có độ dài là số nguyên (cm). Có bao nhiêu giá trị có thể của cạnh thứ ba?",
[
"7",
"8",
"6",
"9"
],
"5 < cạnh thứ ba < 13, nên cạnh thứ ba nhận các giá trị nguyên từ 6 đến 12: có 7 giá trị.",
{
"n": [
7
],
"l": [
"Số giá trị"
]
}
],
[
"t7d",
2,
"Tam giác có hai cạnh dài 11 cm và 4 cm. Cạnh thứ ba có độ dài là số nguyên (cm). Có bao nhiêu giá trị có thể của cạnh thứ ba?",
[
"7",
"8",
"6",
"9"
],
"7 < cạnh thứ ba < 15, nên cạnh thứ ba nhận các giá trị nguyên từ 8 đến 14: có 7 giá trị.",
{
"n": [
7
],
"l": [
"Số giá trị"
]
}
],
[
"t7d",
3,
"Một tam giác cân có hai cạnh dài 4 cm và 9 cm. Tính chu vi tam giác (cm).",
[
"22",
"23",
"21",
"24"
],
"Nếu cạnh bên là 4 thì 4 + 4 = 8 ≤ 9, không lập được tam giác. Vậy cạnh bên là 9, chu vi = 9 + 9 + 4 = 22 cm.",
{
"n": [
22
],
"l": [
"Chu vi (cm)"
]
}
],
[
"t7d",
3,
"Một tam giác cân có hai cạnh dài 2 cm và 5 cm. Tính chu vi tam giác (cm).",
[
"12",
"13",
"11",
"14"
],
"Nếu cạnh bên là 2 thì 2 + 2 = 4 ≤ 5, không lập được tam giác. Vậy cạnh bên là 5, chu vi = 5 + 5 + 2 = 12 cm.",
{
"n": [
12
],
"l": [
"Chu vi (cm)"
]
}
],
[
"t7d",
3,
"Một tam giác cân có hai cạnh dài 4 cm và 8 cm. Tính chu vi tam giác (cm).",
[
"20",
"21",
"19",
"22"
],
"Nếu cạnh bên là 4 thì 4 + 4 = 8 ≤ 8, không lập được tam giác. Vậy cạnh bên là 8, chu vi = 8 + 8 + 4 = 20 cm.",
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
"t7d",
3,
"Một tam giác cân có hai cạnh dài 2 cm và 6 cm. Tính chu vi tam giác (cm).",
[
"14",
"15",
"13",
"16"
],
"Nếu cạnh bên là 2 thì 2 + 2 = 4 ≤ 6, không lập được tam giác. Vậy cạnh bên là 6, chu vi = 6 + 6 + 2 = 14 cm.",
{
"n": [
14
],
"l": [
"Chu vi (cm)"
]
}
],
[
"t7d",
2,
"Từ điểm A nằm ngoài đường thẳng d, kẻ AH ⊥ d (H thuộc d) và hai đường xiên AB, AC (B, C thuộc d) với HB = 3 cm, HC = 5 cm. So sánh AB và AC.",
[
"AB < AC",
"AB > AC",
"AB = AC",
"Không so sánh được"
],
"Đường xiên nào có hình chiếu lớn hơn thì lớn hơn. HB = 3, HC = 5 nên AB < AC."
],
[
"t7d",
2,
"Từ điểm A nằm ngoài đường thẳng d, kẻ AH ⊥ d (H thuộc d) và hai đường xiên AB, AC (B, C thuộc d) với HB = 4 cm, HC = 2 cm. So sánh AB và AC.",
[
"AB > AC",
"AB < AC",
"AB = AC",
"Không so sánh được"
],
"Đường xiên nào có hình chiếu lớn hơn thì lớn hơn. HB = 4, HC = 2 nên AB > AC."
],
[
"t7d",
2,
"Từ điểm A nằm ngoài đường thẳng d, kẻ AH ⊥ d (H thuộc d) và hai đường xiên AB, AC (B, C thuộc d) với HB = 6 cm, HC = 7 cm. So sánh AB và AC.",
[
"AB < AC",
"AB > AC",
"AB = AC",
"Không so sánh được"
],
"Đường xiên nào có hình chiếu lớn hơn thì lớn hơn. HB = 6, HC = 7 nên AB < AC."
],
[
"t7p",
1,
"Tam giác ABC có đường trung tuyến AM = 21 cm, G là trọng tâm. Tính AG (cm).",
[
"14",
"15",
"13",
"16"
],
"AG = 2/3 · AM = 2/3 · 21 = 14 cm.",
{
"n": [
14
],
"l": [
"AG (cm)"
]
}
],
[
"t7p",
1,
"Tam giác ABC có đường trung tuyến AM = 30 cm, G là trọng tâm. Tính GM (cm).",
[
"10",
"11",
"9",
"12"
],
"GM = 1/3 · AM = 10 cm.",
{
"n": [
10
],
"l": [
"GM (cm)"
]
}
],
[
"t7p",
2,
"G là trọng tâm tam giác ABC, AM là trung tuyến, AG = 18 cm. Tính AM (cm).",
[
"27",
"28",
"26",
"29"
],
"AG = 2/3 AM nên AM = AG : 2/3 = 18 · 3/2 = 27 cm.",
{
"n": [
27
],
"l": [
"AM (cm)"
]
}
],
[
"t7p",
2,
"G là trọng tâm tam giác ABC, trung tuyến AM, GM = 2 cm. Tính AG (cm).",
[
"4",
"5",
"3",
"6"
],
"AG = 2 · GM = 4 cm (vì AG = 2/3 AM và GM = 1/3 AM).",
{
"n": [
4
],
"l": [
"AG (cm)"
]
}
],
[
"t7p",
1,
"Tam giác ABC có đường trung tuyến AM = 6 cm, G là trọng tâm. Tính AG (cm).",
[
"4",
"5",
"3",
"6"
],
"AG = 2/3 · AM = 2/3 · 6 = 4 cm.",
{
"n": [
4
],
"l": [
"AG (cm)"
]
}
],
[
"t7p",
1,
"Tam giác ABC có đường trung tuyến AM = 9 cm, G là trọng tâm. Tính GM (cm).",
[
"3",
"4",
"2",
"5"
],
"GM = 1/3 · AM = 3 cm.",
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
"t7p",
2,
"G là trọng tâm tam giác ABC, AM là trung tuyến, AG = 16 cm. Tính AM (cm).",
[
"24",
"25",
"23",
"26"
],
"AG = 2/3 AM nên AM = AG : 2/3 = 16 · 3/2 = 24 cm.",
{
"n": [
24
],
"l": [
"AM (cm)"
]
}
],
[
"t7p",
2,
"G là trọng tâm tam giác ABC, trung tuyến AM, GM = 10 cm. Tính AG (cm).",
[
"20",
"21",
"19",
"22"
],
"AG = 2 · GM = 20 cm (vì AG = 2/3 AM và GM = 1/3 AM).",
{
"n": [
20
],
"l": [
"AG (cm)"
]
}
],
[
"t7p",
2,
"Tam giác ABC có ∠A = 86°. Hai đường phân giác của góc B và góc C cắt nhau tại I. Tính ∠BIC (độ).",
[
"133",
"134",
"132",
"135"
],
"∠IBC + ∠ICB = (∠B + ∠C)/2 = (180° − 86°)/2 = 47°, nên ∠BIC = 180° − 47° = 133°.",
{
"n": [
133
],
"l": [
"∠BIC (độ)"
]
}
],
[
"t7p",
2,
"Tam giác ABC có ∠B = 36°, ∠C = 32°. Tia phân giác của góc A cắt BC tại D. Tính ∠ADC (độ).",
[
"92",
"93",
"91",
"94"
],
"∠A = 180° − 36° − 32° = 112°, ∠DAC = 56°. Trong tam giác ADC: ∠ADC = 180° − 56° − 32° = 92°.",
{
"n": [
92
],
"l": [
"∠ADC (độ)"
]
}
],
[
"t7p",
2,
"Tam giác ABC có ∠A = 52°. Hai đường phân giác của góc B và góc C cắt nhau tại I. Tính ∠BIC (độ).",
[
"116",
"117",
"115",
"118"
],
"∠IBC + ∠ICB = (∠B + ∠C)/2 = (180° − 52°)/2 = 64°, nên ∠BIC = 180° − 64° = 116°.",
{
"n": [
116
],
"l": [
"∠BIC (độ)"
]
}
],
[
"t7p",
2,
"Tam giác ABC có ∠B = 22°, ∠C = 40°. Tia phân giác của góc A cắt BC tại D. Tính ∠ADC (độ).",
[
"81",
"82",
"80",
"83"
],
"∠A = 180° − 22° − 40° = 118°, ∠DAC = 59°. Trong tam giác ADC: ∠ADC = 180° − 59° − 40° = 81°.",
{
"n": [
81
],
"l": [
"∠ADC (độ)"
]
}
],
[
"t7p",
2,
"Tam giác ABC có ∠A = 66°. Hai đường phân giác của góc B và góc C cắt nhau tại I. Tính ∠BIC (độ).",
[
"123",
"124",
"122",
"125"
],
"∠IBC + ∠ICB = (∠B + ∠C)/2 = (180° − 66°)/2 = 57°, nên ∠BIC = 180° − 57° = 123°.",
{
"n": [
123
],
"l": [
"∠BIC (độ)"
]
}
],
[
"t7p",
2,
"Tam giác ABC có ∠B = 20°, ∠C = 68°. Tia phân giác của góc A cắt BC tại D. Tính ∠ADC (độ).",
[
"66",
"67",
"65",
"68"
],
"∠A = 180° − 20° − 68° = 92°, ∠DAC = 46°. Trong tam giác ADC: ∠ADC = 180° − 46° − 68° = 66°.",
{
"n": [
66
],
"l": [
"∠ADC (độ)"
]
}
],
[
"t7p",
2,
"Tam giác ABC có ∠A = 54°. Hai đường phân giác của góc B và góc C cắt nhau tại I. Tính ∠BIC (độ).",
[
"117",
"118",
"116",
"119"
],
"∠IBC + ∠ICB = (∠B + ∠C)/2 = (180° − 54°)/2 = 63°, nên ∠BIC = 180° − 63° = 117°.",
{
"n": [
117
],
"l": [
"∠BIC (độ)"
]
}
],
[
"t7p",
2,
"Tam giác ABC có ∠B = 60°, ∠C = 68°. Tia phân giác của góc A cắt BC tại D. Tính ∠ADC (độ).",
[
"86",
"87",
"85",
"88"
],
"∠A = 180° − 60° − 68° = 52°, ∠DAC = 26°. Trong tam giác ADC: ∠ADC = 180° − 26° − 68° = 86°.",
{
"n": [
86
],
"l": [
"∠ADC (độ)"
]
}
],
[
"t7p",
3,
"H là trực tâm của tam giác nhọn ABC có ∠A = 60°. Tính ∠BHC (độ).",
[
"120",
"121",
"119",
"122"
],
"Gọi BE, CF là hai đường cao. Tứ giác AEHF có hai góc vuông tại E, F nên ∠EHF = 360° − 90° − 90° − 60° = 120°, và ∠BHC = ∠EHF (đối đỉnh) = 120°.",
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
"t7p",
3,
"H là trực tâm của tam giác nhọn ABC có ∠A = 66°. Tính ∠BHC (độ).",
[
"114",
"115",
"113",
"116"
],
"Gọi BE, CF là hai đường cao. Tứ giác AEHF có hai góc vuông tại E, F nên ∠EHF = 360° − 90° − 90° − 66° = 114°, và ∠BHC = ∠EHF (đối đỉnh) = 114°.",
{
"n": [
114
],
"l": [
"∠BHC (độ)"
]
}
],
[
"t7p",
3,
"H là trực tâm của tam giác nhọn ABC có ∠A = 74°. Tính ∠BHC (độ).",
[
"106",
"107",
"105",
"108"
],
"Gọi BE, CF là hai đường cao. Tứ giác AEHF có hai góc vuông tại E, F nên ∠EHF = 360° − 90° − 90° − 74° = 106°, và ∠BHC = ∠EHF (đối đỉnh) = 106°.",
{
"n": [
106
],
"l": [
"∠BHC (độ)"
]
}
],
[
"t7p",
3,
"H là trực tâm của tam giác nhọn ABC có ∠A = 34°. Tính ∠BHC (độ).",
[
"146",
"147",
"145",
"148"
],
"Gọi BE, CF là hai đường cao. Tứ giác AEHF có hai góc vuông tại E, F nên ∠EHF = 360° − 90° − 90° − 34° = 146°, và ∠BHC = ∠EHF (đối đỉnh) = 146°.",
{
"n": [
146
],
"l": [
"∠BHC (độ)"
]
}
],
[
"t7p",
3,
"H là trực tâm của tam giác nhọn ABC có ∠A = 64°. Tính ∠BHC (độ).",
[
"116",
"117",
"115",
"118"
],
"Gọi BE, CF là hai đường cao. Tứ giác AEHF có hai góc vuông tại E, F nên ∠EHF = 360° − 90° − 90° − 64° = 116°, và ∠BHC = ∠EHF (đối đỉnh) = 116°.",
{
"n": [
116
],
"l": [
"∠BHC (độ)"
]
}
],
[
"t7p",
3,
"H là trực tâm của tam giác nhọn ABC có ∠A = 84°. Tính ∠BHC (độ).",
[
"96",
"97",
"95",
"98"
],
"Gọi BE, CF là hai đường cao. Tứ giác AEHF có hai góc vuông tại E, F nên ∠EHF = 360° − 90° − 90° − 84° = 96°, và ∠BHC = ∠EHF (đối đỉnh) = 96°.",
{
"n": [
96
],
"l": [
"∠BHC (độ)"
]
}
],
[
"t7p",
3,
"Tam giác ABC cân tại A có AB = AC = 17 cm, BC = 16 cm. AM là đường trung tuyến. Biết AM ⊥ BC, tính AM (cm).",
[
"15",
"16",
"14",
"17"
],
"Trong tam giác cân, trung tuyến AM cũng là đường cao nên tam giác ABM vuông tại M, BM = 8. AM² = 17² − 8² = 225, AM = 15 cm (định lí Pythagore, học kĩ ở lớp 8).",
{
"n": [
15
],
"l": [
"AM (cm)"
]
}
],
[
"t7p",
3,
"Tam giác ABC cân tại A có AB = AC = 10 cm, BC = 12 cm. AM là đường trung tuyến. Biết AM ⊥ BC, tính AM (cm).",
[
"8",
"9",
"7",
"10"
],
"Trong tam giác cân, trung tuyến AM cũng là đường cao nên tam giác ABM vuông tại M, BM = 6. AM² = 10² − 6² = 64, AM = 8 cm (định lí Pythagore, học kĩ ở lớp 8).",
{
"n": [
8
],
"l": [
"AM (cm)"
]
}
],
[
"t7p",
3,
"Tam giác ABC cân tại A có AB = AC = 15 cm, BC = 18 cm. AM là đường trung tuyến. Biết AM ⊥ BC, tính AM (cm).",
[
"12",
"13",
"11",
"14"
],
"Trong tam giác cân, trung tuyến AM cũng là đường cao nên tam giác ABM vuông tại M, BM = 9. AM² = 15² − 9² = 144, AM = 12 cm (định lí Pythagore, học kĩ ở lớp 8).",
{
"n": [
12
],
"l": [
"AM (cm)"
]
}
],
[
"t7p",
3,
"Tam giác ABC cân tại A có AB = AC = 13 cm, BC = 10 cm. AM là đường trung tuyến. Biết AM ⊥ BC, tính AM (cm).",
[
"12",
"13",
"11",
"14"
],
"Trong tam giác cân, trung tuyến AM cũng là đường cao nên tam giác ABM vuông tại M, BM = 5. AM² = 13² − 5² = 144, AM = 12 cm (định lí Pythagore, học kĩ ở lớp 8).",
{
"n": [
12
],
"l": [
"AM (cm)"
]
}
],
[
"t7p",
1,
"Giao điểm ba đường trung tuyến của tam giác gọi là",
[
"trọng tâm",
"trực tâm",
"tâm đường tròn nội tiếp",
"tâm đường tròn ngoại tiếp"
],
"Ba trung tuyến đồng quy tại trọng tâm G, cách mỗi đỉnh 2/3 trung tuyến đi qua đỉnh đó."
],
[
"t7p",
1,
"Giao điểm ba đường cao của tam giác gọi là",
[
"trực tâm",
"trọng tâm",
"tâm đường tròn nội tiếp",
"tâm đường tròn ngoại tiếp"
],
"Ba đường cao đồng quy tại trực tâm H."
],
[
"t7p",
1,
"Điểm nằm trong tam giác và cách đều ba cạnh của tam giác là giao điểm của ba đường",
[
"phân giác",
"trung tuyến",
"trung trực",
"cao"
],
"Mỗi điểm trên phân giác của một góc cách đều hai cạnh của góc đó."
],
[
"t7p",
1,
"Điểm cách đều ba đỉnh của tam giác là giao điểm của ba đường",
[
"trung trực",
"trung tuyến",
"phân giác",
"cao"
],
"Mỗi điểm trên trung trực của một đoạn cách đều hai đầu đoạn thẳng."
],
[
"t7p",
1,
"Trong tam giác cân, đường trung tuyến ứng với cạnh đáy đồng thời là",
[
"đường cao, đường phân giác và đường trung trực",
"chỉ là đường cao",
"chỉ là đường phân giác",
"đường song song với cạnh đáy"
],
"Tam giác cân đối xứng qua đường trung tuyến ứng với cạnh đáy, nên đường này đóng cả ba vai trò."
],
[
"t7p",
1,
"Trong tam giác vuông, trực tâm là",
[
"đỉnh góc vuông",
"trung điểm cạnh huyền",
"trọng tâm",
"một điểm nằm ngoài tam giác"
],
"Hai cạnh góc vuông chính là hai đường cao, chúng cắt nhau tại đỉnh góc vuông."
],
[
"t7p",
1,
"Trong tam giác tù, trực tâm nằm",
[
"ngoài tam giác",
"trong tam giác",
"trên một cạnh",
"tại một đỉnh"
],
"Hai đường cao kẻ từ hai đỉnh góc nhọn nằm ngoài tam giác nên trực tâm ở ngoài."
],
[
"t7p",
1,
"Trọng tâm G của tam giác ABC với trung tuyến BN. Tỉ số GN : BN bằng",
[
"1/3",
"2/3",
"1/2",
"3/2"
],
"BG = 2/3 BN nên GN = BN − BG = 1/3 BN."
],
[
"t7p",
1,
"Trong tam giác đều, trọng tâm, trực tâm, điểm cách đều ba cạnh và điểm cách đều ba đỉnh",
[
"trùng nhau",
"tạo thành một tam giác",
"thẳng hàng nhưng khác nhau",
"chỉ hai điểm trùng nhau"
],
"Trong tam giác đều mỗi đường trung tuyến đồng thời là đường cao, phân giác, trung trực, nên bốn điểm trùng nhau."
],
[
"t7p",
1,
"Nếu tam giác có một đường trung tuyến đồng thời là đường cao thì tam giác đó là",
[
"tam giác cân",
"tam giác vuông",
"tam giác đều",
"tam giác tù"
],
"Đường trung tuyến vuông góc với cạnh nên là trung trực, hai cạnh còn lại bằng nhau."
],
[
"t7p",
1,
"Điểm O là giao điểm ba đường trung trực của tam giác ABC và OA = 4 cm. Tính OB + OC (cm).",
[
"8",
"9",
"7",
"10"
],
"O cách đều ba đỉnh: OB = OC = OA = 4 cm, nên OB + OC = 8 cm.",
{
"n": [
8
],
"l": [
"OB + OC (cm)"
]
}
],
[
"t7p",
3,
"Tam giác ABC vuông tại A có BC = 5 cm. O là giao điểm ba đường trung trực. Tính OA (cm).",
[
"2,5",
"3,5",
"1,5",
"4,5"
],
"Trong tam giác vuông, giao điểm ba đường trung trực là trung điểm cạnh huyền, nên OA = OB = OC = BC/2 = 2,5 cm.",
{
"n": [
2.5
],
"l": [
"OA (cm)"
]
}
],
[
"t7p",
1,
"Điểm O là giao điểm ba đường trung trực của tam giác ABC và OA = 11 cm. Tính OB + OC (cm).",
[
"22",
"23",
"21",
"24"
],
"O cách đều ba đỉnh: OB = OC = OA = 11 cm, nên OB + OC = 22 cm.",
{
"n": [
22
],
"l": [
"OB + OC (cm)"
]
}
],
[
"t7p",
3,
"Tam giác ABC vuông tại A có BC = 10 cm. O là giao điểm ba đường trung trực. Tính OA (cm).",
[
"5",
"6",
"4",
"7"
],
"Trong tam giác vuông, giao điểm ba đường trung trực là trung điểm cạnh huyền, nên OA = OB = OC = BC/2 = 5 cm.",
{
"n": [
5
],
"l": [
"OA (cm)"
]
}
],
[
"t7p",
1,
"Điểm O là giao điểm ba đường trung trực của tam giác ABC và OA = 12 cm. Tính OB + OC (cm).",
[
"24",
"25",
"23",
"26"
],
"O cách đều ba đỉnh: OB = OC = OA = 12 cm, nên OB + OC = 24 cm.",
{
"n": [
24
],
"l": [
"OB + OC (cm)"
]
}
],
[
"t7p",
3,
"Tam giác ABC vuông tại A có BC = 17 cm. O là giao điểm ba đường trung trực. Tính OA (cm).",
[
"8,5",
"9,5",
"7,5",
"10,5"
],
"Trong tam giác vuông, giao điểm ba đường trung trực là trung điểm cạnh huyền, nên OA = OB = OC = BC/2 = 8,5 cm.",
{
"n": [
8.5
],
"l": [
"OA (cm)"
]
}
],
[
"t7p",
1,
"Điểm O là giao điểm ba đường trung trực của tam giác ABC và OA = 6 cm. Tính OB + OC (cm).",
[
"12",
"13",
"11",
"14"
],
"O cách đều ba đỉnh: OB = OC = OA = 6 cm, nên OB + OC = 12 cm.",
{
"n": [
12
],
"l": [
"OB + OC (cm)"
]
}
],
[
"t7p",
3,
"Tam giác ABC vuông tại A có BC = 13 cm. O là giao điểm ba đường trung trực. Tính OA (cm).",
[
"6,5",
"7,5",
"5,5",
"8,5"
],
"Trong tam giác vuông, giao điểm ba đường trung trực là trung điểm cạnh huyền, nên OA = OB = OC = BC/2 = 6,5 cm.",
{
"n": [
6.5
],
"l": [
"OA (cm)"
]
}
],
[
"h7a",
2,
"Bài A1, ý a: ΔABM = ΔACM theo trường hợp nào?",
[
"c.c.c",
"c.g.c",
"g.c.g",
"cạnh huyền – góc nhọn"
],
"Ba cặp cạnh bằng nhau: AB = AC, MB = MC, AM chung.",
null,
"A1"
],
[
"h7a",
2,
"Bài A1, ý b: vì sao ∠AMB = 90°?",
[
"Hai góc AMB, AMC bằng nhau và kề bù",
"Vì M là trung điểm BC",
"Vì AB = AC",
"Vì tam giác ABM cân"
],
"Hai góc bằng nhau có tổng 180° thì mỗi góc bằng 90°.",
null,
"A1"
],
[
"h7a",
2,
"Bài A1, ý c: ΔMHB = ΔMKC theo trường hợp nào?",
[
"cạnh huyền – góc nhọn",
"c.c.c",
"c.g.c",
"g.c.g"
],
"Hai tam giác vuông có cạnh huyền MB = MC và góc nhọn ∠B = ∠C.",
null,
"A1"
],
[
"h7a",
2,
"Bài A2, ý a: ΔABD = ΔAED theo trường hợp nào?",
[
"c.g.c",
"c.c.c",
"g.c.g",
"cạnh huyền – góc nhọn"
],
"Hai cạnh AB = AE, AD chung và góc xen giữa ∠BAD = ∠EAD.",
null,
"A2"
],
[
"h7a",
2,
"Bài A2: vì sao AD là đường trung trực của BE?",
[
"A và D đều cách đều B và E",
"AD là tia phân giác góc A",
"AB < AC",
"D nằm giữa B và C"
],
"AB = AE và DB = DE, nên A và D cùng nằm trên trung trực của BE.",
null,
"A2"
],
[
"h7a",
2,
"Bài A2, ý c: từ ΔABI = ΔAEI suy ra điều gì?",
[
"IB = IE và ∠AIB = ∠AIE",
"AB = AC",
"ΔABE đều",
"DB = DC"
],
"Các cạnh và góc tương ứng của hai tam giác bằng nhau thì bằng nhau.",
null,
"A2"
],
[
"h7a",
2,
"Bài A3, ý a: ΔABE = ΔDBE theo trường hợp nào?",
[
"cạnh huyền – cạnh góc vuông",
"c.c.c",
"c.g.c",
"g.c.g"
],
"Hai tam giác vuông có cạnh huyền BE chung và cạnh góc vuông BA = BD.",
null,
"A3"
],
[
"h7a",
2,
"Bài A3, ý c: vì sao DE < EC?",
[
"EC là cạnh huyền của tam giác vuông EDC",
"Vì D nằm giữa B và C",
"Vì BE là tia phân giác",
"Vì AB < AC"
],
"Trong tam giác vuông, cạnh huyền là cạnh lớn nhất.",
null,
"A3"
],
[
"h7a",
2,
"Bài A3, ý b: BE là trung trực của AD vì",
[
"BA = BD và EA = ED",
"BE ⊥ AC",
"BE là tia phân giác góc B",
"E nằm trên AC"
],
"Hai điểm B, E cùng cách đều hai đầu đoạn AD.",
null,
"A3"
],
[
"h7a",
3,
"Bài A4, ý a: ΔABM = ΔACN theo trường hợp nào?",
[
"c.g.c",
"c.c.c",
"g.c.g",
"cạnh huyền – góc nhọn"
],
"AB = AC, ∠ABM = ∠ACN (kề bù với hai góc bằng nhau), BM = CN.",
null,
"A4"
],
[
"h7a",
3,
"Bài A4, ý a: vì sao ∠ABM = ∠ACN?",
[
"Chúng kề bù với hai góc đáy bằng nhau của ΔABC",
"Chúng đối đỉnh",
"Chúng so le trong",
"Vì BM = CN"
],
"∠ABM = 180° − ∠ABC, ∠ACN = 180° − ∠ACB và ∠ABC = ∠ACB.",
null,
"A4"
],
[
"h7a",
3,
"Bài A4, ý c: HK // BC vì",
[
"∠AHK = ∠AMN ở vị trí đồng vị",
"∠AHK = ∠AKH",
"AH = AK",
"BH = CK"
],
"Hai góc đồng vị bằng nhau thì hai đường thẳng song song.",
null,
"A4"
],
[
"h7a",
2,
"Bài A5, ý a: ΔAMB = ΔDMC theo trường hợp nào?",
[
"c.g.c",
"c.c.c",
"g.c.g",
"cạnh huyền – góc nhọn"
],
"MA = MD, góc đối đỉnh ∠AMB = ∠DMC, MB = MC.",
null,
"A5"
],
[
"h7a",
2,
"Bài A5, ý b: AB // CD vì",
[
"∠BAM = ∠CDM ở vị trí so le trong",
"AB = CD",
"M là trung điểm BC",
"AB ⊥ AC"
],
"Hai góc so le trong bằng nhau thì hai đường thẳng song song.",
null,
"A5"
],
[
"h7a",
2,
"Bài A5: kết luận quan trọng rút ra ở ý c là",
[
"Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền",
"Trung tuyến bằng cạnh góc vuông",
"Ba trung tuyến bằng nhau",
"AM ⊥ BC"
],
"AM = BC/2 trong tam giác vuông tại A.",
null,
"A5"
],
[
"h7a",
3,
"Bài A6, ý a: ΔABC = ΔDBC theo trường hợp nào?",
[
"c.c.c",
"c.g.c",
"g.c.g",
"cạnh huyền – góc nhọn"
],
"BA = BD, CA = CD (tính chất trung trực) và BC chung.",
null,
"A6"
],
[
"h7a",
3,
"Bài A6, ý b: vì sao HB < HC?",
[
"Đường xiên AB nhỏ hơn đường xiên AC",
"Vì H là trung điểm AD",
"Vì ∠B < ∠C",
"Vì AH ⊥ BC"
],
"Đường xiên nhỏ hơn thì có hình chiếu nhỏ hơn.",
null,
"A6"
],
[
"h7a",
3,
"Bài A6, ý c: kết quả so sánh đúng là",
[
"∠BAH < ∠CAH",
"∠BAH > ∠CAH",
"∠BAH = ∠CAH",
"Không so sánh được"
],
"∠BAH = 90° − ∠B, ∠CAH = 90° − ∠C và ∠C < ∠B.",
null,
"A6"
],
[
"h7a",
3,
"Bài A7, ý a: ΔOAM = ΔOBM theo trường hợp nào?",
[
"cạnh huyền – góc nhọn",
"c.c.c",
"c.g.c",
"g.c.g"
],
"Cạnh huyền OM chung và góc nhọn ∠AOM = ∠BOM.",
null,
"A7"
],
[
"h7a",
3,
"Bài A7, ý c: ΔAMD = ΔBMC theo trường hợp nào?",
[
"g.c.g",
"c.c.c",
"c.g.c",
"cạnh huyền – góc nhọn"
],
"Góc vuông tại A và B, cạnh MA = MB, góc đối đỉnh ∠AMD = ∠BMC.",
null,
"A7"
],
[
"h7a",
3,
"Bài A7: điều nào sau đây đúng với mọi điểm M trên tia phân giác của góc xOy?",
[
"M cách đều hai cạnh Ox và Oy",
"M cách đều O và A",
"OM ⊥ Ox",
"M là trung điểm AB"
],
"Đây là tính chất điểm nằm trên tia phân giác của một góc.",
null,
"A7"
],
[
"h7a",
2,
"Bài A8, ý a: ΔABD đều vì",
[
"ΔABD cân tại B và có một góc 60°",
"ΔABD có ba góc nhọn",
"AD là trung tuyến",
"BD = DC"
],
"Tam giác cân có một góc 60° là tam giác đều.",
null,
"A8"
],
[
"h7a",
2,
"Bài A8, ý b: số đo ∠DAC là",
[
"30°",
"60°",
"45°",
"90°"
],
"∠DAC = ∠BAC − ∠BAD = 90° − 60° = 30°.",
null,
"A8"
],
[
"h7a",
2,
"Bài A8: kết luận quan trọng của bài là",
[
"Trong tam giác vuông có góc 30°, cạnh đối diện góc 30° bằng nửa cạnh huyền",
"Cạnh huyền bằng tổng hai cạnh góc vuông",
"Hai cạnh góc vuông bằng nhau",
"Trung tuyến bằng cạnh góc vuông"
],
"AB đối diện góc C = 30° và AB = BC/2.",
null,
"A8"
],
[
"h7a",
2,
"Bài A9, ý a: ΔBHC = ΔCKB theo trường hợp nào?",
[
"cạnh huyền – góc nhọn",
"c.c.c",
"c.g.c",
"g.c.g"
],
"Cạnh huyền BC chung, góc nhọn ∠HCB = ∠KBC.",
null,
"A9"
],
[
"h7a",
2,
"Bài A9: điểm I là",
[
"trực tâm của ΔABC",
"trọng tâm của ΔABC",
"tâm đường tròn nội tiếp",
"trung điểm của BH"
],
"I là giao điểm của hai đường cao.",
null,
"A9"
],
[
"h7a",
2,
"Bài A9, ý b: vì sao AI ⊥ BC?",
[
"A và I cùng cách đều B và C",
"Vì BH = CK",
"Vì KH // BC",
"Vì ∠A nhọn"
],
"AB = AC và IB = IC nên AI là trung trực của BC.",
null,
"A9"
],
[
"h7a",
2,
"Bài A10, ý a: ΔAOC = ΔBOD theo trường hợp nào?",
[
"c.g.c",
"c.c.c",
"g.c.g",
"cạnh huyền – góc nhọn"
],
"OA = OB, góc đối đỉnh, OC = OD.",
null,
"A10"
],
[
"h7a",
2,
"Bài A10, ý c: để chứng minh M, O, N thẳng hàng ta chứng minh",
[
"∠MOB + ∠BON = 180°",
"OM = ON",
"AM = BN",
"AC // BD"
],
"Hai tia OM, ON tạo thành góc bẹt thì M, O, N thẳng hàng.",
null,
"A10"
],
[
"h7a",
2,
"Bài A10: tứ giác ACBD (học ở lớp 8) là",
[
"hình bình hành",
"hình thang cân",
"hình chữ nhật",
"hình thoi"
],
"Hai đường chéo cắt nhau tại trung điểm mỗi đường.",
null,
"A10"
],
[
"h7b",
2,
"Bài B1: G là giao điểm của hai trung tuyến nên G là",
[
"trọng tâm của tam giác",
"trực tâm của tam giác",
"tâm đường tròn nội tiếp",
"trung điểm của BM"
],
"Giao điểm của các đường trung tuyến là trọng tâm.",
null,
"B1"
],
[
"h7b",
2,
"Bài B1, ý c: tỉ số BG : GM bằng",
[
"2 : 1",
"1 : 2",
"3 : 1",
"1 : 1"
],
"BG = 2/3 BM, GM = 1/3 BM.",
null,
"B1"
],
[
"h7b",
2,
"Bài B1, ý b: ΔAME = ΔCMG theo trường hợp nào?",
[
"c.g.c",
"c.c.c",
"g.c.g",
"cạnh huyền – góc nhọn"
],
"MA = MC, góc đối đỉnh, ME = MG.",
null,
"B1"
],
[
"h7b",
2,
"Bài B2, ý a: ΔBNC = ΔCMB theo trường hợp nào?",
[
"c.g.c",
"c.c.c",
"g.c.g",
"cạnh huyền – góc nhọn"
],
"BN = CM, ∠NBC = ∠MCB, BC chung.",
null,
"B2"
],
[
"h7b",
2,
"Bài B2, ý b: vì sao GB = GC?",
[
"GB = 2/3 BM, GC = 2/3 CN và BM = CN",
"Vì G là trực tâm",
"Vì AB = AC",
"Vì MN // BC"
],
"Dùng tính chất trọng tâm.",
null,
"B2"
],
[
"h7b",
2,
"Bài B2, ý c: AG ⊥ BC vì",
[
"AG là đường trung trực của BC",
"AG là trung tuyến của ΔABM",
"G nằm giữa B và M",
"MN = BC/2"
],
"A và G cùng cách đều B và C.",
null,
"B2"
],
[
"h7b",
3,
"Bài B3, ý b: công thức tính nhanh ∠BIC là",
[
"∠BIC = 90° + ∠A/2",
"∠BIC = 180° − ∠A",
"∠BIC = 2∠A",
"∠BIC = 90° − ∠A/2"
],
"∠BIC = 180° − (180° − ∠A)/2 = 90° + ∠A/2.",
null,
"B3"
],
[
"h7b",
3,
"Bài B3, ý c: ΔBHI = ΔBKI theo trường hợp nào?",
[
"cạnh huyền – góc nhọn",
"c.c.c",
"c.g.c",
"g.c.g"
],
"Cạnh huyền BI chung, ∠HBI = ∠KBI.",
null,
"B3"
],
[
"h7b",
3,
"Bài B3: điểm I cách đều",
[
"ba cạnh của tam giác",
"ba đỉnh của tam giác",
"hai đỉnh B và C",
"trung điểm ba cạnh"
],
"Giao điểm ba đường phân giác cách đều ba cạnh.",
null,
"B3"
],
[
"h7b",
3,
"Bài B4: O cách đều",
[
"ba đỉnh của tam giác",
"ba cạnh của tam giác",
"A và M",
"trung điểm ba cạnh"
],
"Giao điểm các đường trung trực cách đều ba đỉnh.",
null,
"B4"
],
[
"h7b",
3,
"Bài B4, ý c: nếu ∠BAC = 50° thì ∠OBC bằng",
[
"40°",
"50°",
"25°",
"80°"
],
"∠OBC = 90° − 50° = 40°.",
null,
"B4"
],
[
"h7b",
3,
"Bài B4, ý a: vì sao O nằm trên trung trực của BC?",
[
"Vì OB = OC",
"Vì OA = OB",
"Vì M là trung điểm BC",
"Vì ΔABC nhọn"
],
"Điểm cách đều hai đầu đoạn thẳng thì nằm trên trung trực của đoạn đó.",
null,
"B4"
],
[
"h7b",
2,
"Bài B5: H là",
[
"trực tâm của ΔABC",
"trọng tâm của ΔABC",
"tâm đường tròn ngoại tiếp",
"trung điểm BD"
],
"Giao của hai đường cao là trực tâm.",
null,
"B5"
],
[
"h7b",
2,
"Bài B5, ý b: ∠ABD = ∠ACE vì",
[
"cùng phụ với góc A",
"đối đỉnh",
"so le trong",
"ΔABC cân"
],
"Mỗi góc bằng 90° − ∠A.",
null,
"B5"
],
[
"h7b",
2,
"Bài B5, ý c: với ∠A = 60°, ∠BHC bằng",
[
"120°",
"60°",
"150°",
"90°"
],
"∠BHC = 180° − ∠A = 120°.",
null,
"B5"
],
[
"h7b",
2,
"Bài B6, ý a: MA = MC vì",
[
"M nằm trên trung trực của AC",
"M là trung điểm BC",
"AM ⊥ BC",
"ΔABC vuông"
],
"Điểm trên trung trực cách đều hai đầu đoạn thẳng.",
null,
"B6"
],
[
"h7b",
2,
"Bài B6, ý b: ∠MBA bằng",
[
"90° − ∠C",
"∠C",
"90°",
"2∠C"
],
"Trong tam giác vuông ABC hai góc nhọn phụ nhau.",
null,
"B6"
],
[
"h7b",
2,
"Bài B6: tâm đường tròn đi qua ba đỉnh của tam giác vuông là",
[
"trung điểm cạnh huyền",
"đỉnh góc vuông",
"trọng tâm",
"giao ba đường phân giác"
],
"MA = MB = MC.",
null,
"B6"
],
[
"h7b",
3,
"Bài B7, ý b: bất đẳng thức tam giác dùng trong ΔACD là",
[
"AD < AC + CD",
"AD > AC + CD",
"AC < AD − CD",
"CD > AC + AD"
],
"Mỗi cạnh nhỏ hơn tổng hai cạnh kia.",
null,
"B7"
],
[
"h7b",
3,
"Bài B7, ý a: trong ΔACD, vì CD < AC nên",
[
"∠CAD < ∠CDA",
"∠CAD > ∠CDA",
"∠ACD < ∠CAD",
"∠CDA = ∠CAD"
],
"Góc đối diện cạnh nhỏ hơn thì nhỏ hơn: CD đối diện ∠CAD, AC đối diện ∠CDA.",
null,
"B7"
],
[
"h7b",
3,
"Bài B7: với AB = 5, AC = 9, BC = 8, độ dài AM nằm trong khoảng",
[
"từ 3 đến 7",
"từ 1 đến 3",
"từ 7 đến 11",
"từ 8 đến 14"
],
"(5 + 9 − 8)/2 = 3 < AM < (5 + 9)/2 = 7.",
null,
"B7"
],
[
"h7b",
3,
"Bài B8: trong tam giác có góc tù, trực tâm nằm",
[
"ngoài tam giác",
"trong tam giác",
"trên cạnh lớn nhất",
"tại đỉnh góc tù"
],
"Hai đường cao kẻ từ hai đỉnh góc nhọn nằm ngoài tam giác.",
null,
"B8"
],
[
"h7b",
3,
"Bài B8, ý a: trong ΔHBC, A là",
[
"trực tâm",
"trọng tâm",
"giao điểm ba đường phân giác",
"giao điểm ba đường trung trực"
],
"CA và BA là hai đường cao của ΔHBC.",
null,
"B8"
],
[
"h7b",
3,
"Bài B8, ý c: ∠BAD = ∠CAE vì",
[
"hai góc đối đỉnh",
"hai góc kề bù",
"hai góc so le trong",
"ΔABC cân"
],
"Tia AD đối tia AC, tia AE đối tia AB.",
null,
"B8"
],
[
"h7b",
3,
"Bài B9, ý a: G là trọng tâm vì",
[
"G nằm trên trung tuyến AM và AG = 2/3 AM",
"G nằm giữa A và M",
"GB = GC",
"BG ⊥ AC"
],
"Đây là cách nhận biết trọng tâm.",
null,
"B9"
],
[
"h7b",
3,
"Bài B9, ý b: ΔBMK = ΔCMG theo trường hợp nào?",
[
"c.g.c",
"c.c.c",
"g.c.g",
"cạnh huyền – góc nhọn"
],
"MB = MC, góc đối đỉnh, MK = MG.",
null,
"B9"
],
[
"h7b",
3,
"Bài B9, ý c: bất đẳng thức tam giác áp dụng cho tam giác nào?",
[
"ΔBGK",
"ΔABC",
"ΔAGN",
"ΔBMG"
],
"GK < BG + BK, rồi thay GK = AG, BK = CG.",
null,
"B9"
],
[
"h7b",
3,
"Bài B10, ý b: ΔADF = ΔEDC theo trường hợp nào?",
[
"g.c.g",
"c.c.c",
"c.g.c",
"cạnh huyền – góc nhọn"
],
"Góc vuông, cạnh DA = DE, góc đối đỉnh ∠ADF = ∠EDC.",
null,
"B10"
],
[
"h7b",
3,
"Bài B10, ý c: D là",
[
"trực tâm của ΔBFC",
"trọng tâm của ΔBFC",
"trung điểm FC",
"tâm đường tròn nội tiếp ΔBFC"
],
"D là giao của hai đường cao CA và FE.",
null,
"B10"
],
[
"h7b",
3,
"Bài B10, ý a: vì sao DE < DC?",
[
"DC là cạnh huyền của ΔDEC vuông tại E",
"Vì BD là phân giác",
"Vì AB < BC",
"Vì DA = DE"
],
"Cạnh huyền là cạnh lớn nhất trong tam giác vuông.",
null,
"B10"
],
[
"h7c",
3,
"Bài C1, ý a: tam giác ABD cân tại",
[
"A",
"B",
"D",
"H"
],
"AB = AD (hai cạnh tương ứng).",
null,
"C1"
],
[
"h7c",
3,
"Bài C1, ý b: ∠ADH = ∠EDC vì",
[
"hai góc đối đỉnh",
"hai góc kề bù",
"ΔABD cân",
"AH ⊥ BC"
],
"Tia DA đối tia DE, tia DH đối tia DC.",
null,
"C1"
],
[
"h7c",
3,
"Bài C1, ý c: K là trực tâm của tam giác nào?",
[
"ΔADC",
"ΔABC",
"ΔABD",
"ΔAHC"
],
"AH và CE là hai đường cao của ΔADC.",
null,
"C1"
],
[
"h7c",
3,
"Bài C2, ý a: ΔBAD cân tại",
[
"B",
"A",
"D",
"H"
],
"BA = BD.",
null,
"C2"
],
[
"h7c",
3,
"Bài C2, ý b: ∠HAD và ∠DAC cùng bằng",
[
"90° trừ đi hai góc bằng nhau ∠BDA và ∠BAD",
"góc B",
"góc C",
"nửa góc BAC"
],
"∠HAD = 90° − ∠BDA, ∠DAC = 90° − ∠BAD.",
null,
"C2"
],
[
"h7c",
3,
"Bài C2, ý c: ΔAHD = ΔAKD theo trường hợp nào?",
[
"cạnh huyền – góc nhọn",
"c.c.c",
"c.g.c",
"g.c.g"
],
"Cạnh huyền AD chung, ∠HAD = ∠KAD.",
null,
"C2"
],
[
"h7c",
3,
"Bài C3, ý c: ΔABO = ΔACO theo trường hợp nào?",
[
"cạnh huyền – cạnh góc vuông",
"c.c.c",
"c.g.c",
"g.c.g"
],
"Cạnh huyền AO chung, cạnh góc vuông AB = AC.",
null,
"C3"
],
[
"h7c",
3,
"Bài C3, ý b: DE // BC vì",
[
"DE và BC cùng vuông góc với AM",
"DE = BC",
"AD = AE",
"MD = ME"
],
"Hai đường thẳng cùng vuông góc với một đường thẳng thì song song.",
null,
"C3"
],
[
"h7c",
3,
"Bài C3, ý c: A, M, O thẳng hàng vì",
[
"cả ba điểm cùng nằm trên trung trực của BC",
"AO là phân giác",
"MD = ME",
"BO ⊥ AB"
],
"Mỗi điểm đều cách đều B và C.",
null,
"C3"
],
[
"h7c",
2,
"Bài C4, ý a: ΔOHA = ΔOKB theo trường hợp nào?",
[
"cạnh huyền – góc nhọn",
"c.c.c",
"c.g.c",
"g.c.g"
],
"Cạnh huyền OA = OB, góc nhọn O chung.",
null,
"C4"
],
[
"h7c",
2,
"Bài C4, ý b: ΔOHI = ΔOKI theo trường hợp nào?",
[
"cạnh huyền – cạnh góc vuông",
"c.c.c",
"c.g.c",
"g.c.g"
],
"Cạnh huyền OI chung, cạnh góc vuông OH = OK.",
null,
"C4"
],
[
"h7c",
2,
"Bài C4, ý c: OI ⊥ AB vì",
[
"O và I cùng cách đều A và B",
"OI là phân giác góc O",
"AH = BK",
"I là trực tâm ΔOAB"
],
"OI là đường trung trực của AB.",
null,
"C4"
],
[
"h7c",
3,
"Bài C5, ý b: ∠AEB là góc ngoài của tam giác nào?",
[
"ΔAEC",
"ΔAHB",
"ΔABC",
"ΔAHE"
],
"E nằm giữa H và C, ∠AEB kề bù với ∠AEC.",
null,
"C5"
],
[
"h7c",
3,
"Bài C5, ý b: số đo ∠EAC bằng",
[
"∠C",
"∠B",
"2∠C",
"90° − ∠C"
],
"∠EAC = ∠AEB − ∠C = 2∠C − ∠C.",
null,
"C5"
],
[
"h7c",
3,
"Bài C5: nếu AB = 5 cm, BH = 2 cm thì HC bằng",
[
"7 cm",
"3 cm",
"10 cm",
"5 cm"
],
"HC = AB + BH = 7 cm.",
null,
"C5"
],
[
"h7c",
3,
"Bài C6, ý a: ΔADE cân vì",
[
"tia phân giác góc A đồng thời là đường cao",
"DE đi qua trung điểm BC",
"AB < AC",
"BF // AC"
],
"Tam giác có đường phân giác đồng thời là đường cao thì cân.",
null,
"C6"
],
[
"h7c",
3,
"Bài C6, ý b: ΔBMF = ΔCME theo trường hợp nào?",
[
"g.c.g",
"c.c.c",
"c.g.c",
"cạnh huyền – góc nhọn"
],
"Hai góc (đối đỉnh, so le trong) và cạnh xen giữa MB = MC.",
null,
"C6"
],
[
"h7c",
3,
"Bài C6: nếu AB = 6 cm, AC = 10 cm thì AD bằng",
[
"8 cm",
"4 cm",
"2 cm",
"16 cm"
],
"AD = (6 + 10)/2 = 8 cm.",
null,
"C6"
],
[
"h7c",
3,
"Bài C7, ý a: ΔMHB = ΔMDC theo trường hợp nào?",
[
"c.g.c",
"c.c.c",
"g.c.g",
"cạnh huyền – góc nhọn"
],
"MH = MD, góc đối đỉnh, MB = MC.",
null,
"C7"
],
[
"h7c",
3,
"Bài C7, ý b: AC ⊥ CD vì",
[
"CD // BH và BH ⊥ AC",
"AC = CD",
"M là trung điểm BC",
"H là trọng tâm"
],
"Đường thẳng vuông góc với một trong hai đường song song thì vuông góc với đường còn lại.",
null,
"C7"
],
[
"h7c",
3,
"Bài C7, ý c: dùng kết quả nào?",
[
"Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền",
"Ba đường cao đồng quy",
"Tính chất tia phân giác",
"Bất đẳng thức tam giác"
],
"OC là trung tuyến của tam giác vuông ACD.",
null,
"C7"
],
[
"h7c",
2,
"Bài C8, ý a: NA = NA′ vì",
[
"N nằm trên đường trung trực của AA′",
"N nằm giữa A và B",
"AA′ // d",
"NA ⊥ d"
],
"Tính chất đường trung trực.",
null,
"C8"
],
[
"h7c",
2,
"Bài C8, ý b: bất đẳng thức NA′ + NB ≥ A′B là",
[
"bất đẳng thức tam giác",
"tính chất trọng tâm",
"quan hệ đường vuông góc – đường xiên",
"tính chất tia phân giác"
],
"Áp dụng trong ΔNA′B, dấu bằng khi N nằm trên đoạn A′B.",
null,
"C8"
],
[
"h7c",
2,
"Bài C8: vị trí đặt trạm bơm là",
[
"giao điểm của A′B với bờ sông",
"trung điểm của hình chiếu A, B trên bờ",
"hình chiếu của A trên bờ",
"hình chiếu của B trên bờ"
],
"Đường gấp khúc A′MB thẳng thì ngắn nhất.",
null,
"C8"
],
[
"t7e",
1,
"Hình hộp chữ nhật có bao nhiêu đỉnh, bao nhiêu cạnh, bao nhiêu mặt?",
[
"8 đỉnh, 12 cạnh, 6 mặt",
"6 đỉnh, 12 cạnh, 8 mặt",
"8 đỉnh, 6 cạnh, 12 mặt",
"12 đỉnh, 8 cạnh, 6 mặt"
],
"Hình hộp chữ nhật có 8 đỉnh, 12 cạnh, 6 mặt đều là hình chữ nhật.",
null,
null,
null
],
[
"t7e",
1,
"Hình hộp chữ nhật có bao nhiêu đường chéo?",
[
"4",
"2",
"6",
"8"
],
"Mỗi đường chéo nối một đỉnh với đỉnh đối diện không cùng mặt; 8 đỉnh tạo 4 đường chéo.",
null,
null,
null
],
[
"t7e",
1,
"Các mặt của hình lập phương là",
[
"các hình vuông bằng nhau",
"các hình chữ nhật",
"các hình thoi",
"các tam giác đều"
],
"Hình lập phương có 6 mặt là hình vuông bằng nhau, 12 cạnh bằng nhau.",
null,
null,
null
],
[
"t7e",
1,
"Trong hình hộp chữ nhật, mỗi cạnh song song và bằng với bao nhiêu cạnh khác?",
[
"3",
"1",
"2",
"4"
],
"12 cạnh chia thành 3 nhóm (dài, rộng, cao), mỗi nhóm 4 cạnh song song và bằng nhau.",
null,
null,
null
],
[
"t7e",
1,
"Diện tích xung quanh của hình hộp chữ nhật bằng",
[
"chu vi đáy nhân chiều cao",
"diện tích đáy nhân chiều cao",
"tổng diện tích 6 mặt",
"chu vi đáy nhân 2"
],
"Sxq = 2(a + b) · c, là tổng diện tích 4 mặt bên.",
null,
null,
null
],
[
"t7e",
1,
"Hình hộp chữ nhật có các kích thước như hình. Tính thể tích (cm³).",
[
"468",
"469",
"467",
"470"
],
"V = dài · rộng · cao = 13 · 3 · 12 = 468 cm³.",
{
"n": [
468
],
"l": [
"V (cm³)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">13 cm</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">3 cm</text><text x=\"216\" y=\"64\">12 cm</text></svg>"
],
[
"t7e",
1,
"Hình hộp chữ nhật có các kích thước như hình. Tính diện tích xung quanh (cm²).",
[
"264",
"265",
"263",
"266"
],
"Sxq = 2 · (12 + 10) · 6 = 264 cm².",
{
"n": [
264
],
"l": [
"Sxq (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">12 cm</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">10 cm</text><text x=\"216\" y=\"64\">6 cm</text></svg>"
],
[
"t7e",
2,
"Hình hộp chữ nhật có các kích thước như hình. Tính diện tích toàn phần (cm²).",
[
"376",
"377",
"375",
"378"
],
"Stp = Sxq + 2 · S đáy = 256 + 2 · 60 = 376 cm².",
{
"n": [
376
],
"l": [
"Stp (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">10 cm</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">6 cm</text><text x=\"216\" y=\"64\">8 cm</text></svg>"
],
[
"t7e",
2,
"Hình hộp chữ nhật có thể tích 336 cm³, chiều dài 4 cm, chiều rộng 7 cm. Tính chiều cao (cm).",
[
"12",
"13",
"11",
"14"
],
"Chiều cao = V : (dài · rộng) = 336 : 28 = 12 cm.",
{
"n": [
12
],
"l": [
"Chiều cao (cm)"
]
},
null,
null
],
[
"t7e",
2,
"Hình hộp chữ nhật có diện tích xung quanh 528 cm², chiều dài 13 cm, chiều rộng 9 cm. Tính chiều cao (cm).",
[
"12",
"13",
"11",
"14"
],
"Chu vi đáy = 2 · (13 + 9) = 44 cm. Chiều cao = Sxq : chu vi đáy = 528 : 44 = 12 cm.",
{
"n": [
12
],
"l": [
"Chiều cao (cm)"
]
},
null,
null
],
[
"t7e",
1,
"Hình hộp chữ nhật có các kích thước như hình. Tính thể tích (cm³).",
[
"40",
"41",
"39",
"42"
],
"V = dài · rộng · cao = 5 · 2 · 4 = 40 cm³.",
{
"n": [
40
],
"l": [
"V (cm³)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">5 cm</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">2 cm</text><text x=\"216\" y=\"64\">4 cm</text></svg>"
],
[
"t7e",
1,
"Hình hộp chữ nhật có các kích thước như hình. Tính diện tích xung quanh (cm²).",
[
"110",
"111",
"109",
"112"
],
"Sxq = 2 · (7 + 4) · 5 = 110 cm².",
{
"n": [
110
],
"l": [
"Sxq (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">7 cm</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">4 cm</text><text x=\"216\" y=\"64\">5 cm</text></svg>"
],
[
"t7e",
2,
"Hình hộp chữ nhật có các kích thước như hình. Tính diện tích toàn phần (cm²).",
[
"344",
"345",
"343",
"346"
],
"Stp = Sxq + 2 · S đáy = 92 + 2 · 126 = 344 cm².",
{
"n": [
344
],
"l": [
"Stp (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">14 cm</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">9 cm</text><text x=\"216\" y=\"64\">2 cm</text></svg>"
],
[
"t7e",
2,
"Hình hộp chữ nhật có thể tích 189 cm³, chiều dài 7 cm, chiều rộng 3 cm. Tính chiều cao (cm).",
[
"9",
"10",
"8",
"11"
],
"Chiều cao = V : (dài · rộng) = 189 : 21 = 9 cm.",
{
"n": [
9
],
"l": [
"Chiều cao (cm)"
]
},
null,
null
],
[
"t7e",
2,
"Hình hộp chữ nhật có diện tích xung quanh 130 cm², chiều dài 11 cm, chiều rộng 2 cm. Tính chiều cao (cm).",
[
"5",
"6",
"4",
"7"
],
"Chu vi đáy = 2 · (11 + 2) = 26 cm. Chiều cao = Sxq : chu vi đáy = 130 : 26 = 5 cm.",
{
"n": [
5
],
"l": [
"Chiều cao (cm)"
]
},
null,
null
],
[
"t7e",
1,
"Hình hộp chữ nhật có các kích thước như hình. Tính thể tích (cm³).",
[
"750",
"751",
"749",
"752"
],
"V = dài · rộng · cao = 15 · 5 · 10 = 750 cm³.",
{
"n": [
750
],
"l": [
"V (cm³)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">15 cm</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">5 cm</text><text x=\"216\" y=\"64\">10 cm</text></svg>"
],
[
"t7e",
1,
"Hình hộp chữ nhật có các kích thước như hình. Tính diện tích xung quanh (cm²).",
[
"196",
"197",
"195",
"198"
],
"Sxq = 2 · (8 + 6) · 7 = 196 cm².",
{
"n": [
196
],
"l": [
"Sxq (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">8 cm</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">6 cm</text><text x=\"216\" y=\"64\">7 cm</text></svg>"
],
[
"t7e",
2,
"Hình hộp chữ nhật có các kích thước như hình. Tính diện tích toàn phần (cm²).",
[
"234",
"235",
"233",
"236"
],
"Stp = Sxq + 2 · S đáy = 168 + 2 · 33 = 234 cm².",
{
"n": [
234
],
"l": [
"Stp (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">11 cm</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">3 cm</text><text x=\"216\" y=\"64\">6 cm</text></svg>"
],
[
"t7e",
2,
"Hình hộp chữ nhật có thể tích 162 cm³, chiều dài 9 cm, chiều rộng 3 cm. Tính chiều cao (cm).",
[
"6",
"7",
"5",
"8"
],
"Chiều cao = V : (dài · rộng) = 162 : 27 = 6 cm.",
{
"n": [
6
],
"l": [
"Chiều cao (cm)"
]
},
null,
null
],
[
"t7e",
1,
"Hình lập phương có cạnh như hình. Tính thể tích (cm³).",
[
"216",
"217",
"215",
"218"
],
"V = 6³ = 216 cm³.",
{
"n": [
216
],
"l": [
"V (cm³)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 206 181\" width=\"206\" height=\"181\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"157\" x2=\"130\" y2=\"157\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"157\" x2=\"130\" y2=\"47\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"47\" x2=\"20\" y2=\"47\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"47\" x2=\"20\" y2=\"157\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"157\" x2=\"166\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"47\" x2=\"166\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"47\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"166\" y1=\"130\" x2=\"166\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"166\" y1=\"20\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"157\" x2=\"56\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"56\" y1=\"130\" x2=\"166\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"56\" y1=\"130\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"75\" y=\"173\" text-anchor=\"middle\">6 cm</text><text x=\"162\" y=\"156\" text-anchor=\"middle\"></text><text x=\"172\" y=\"79\"></text></svg>"
],
[
"t7e",
1,
"Hình lập phương có cạnh như hình. Tính diện tích toàn phần (cm²).",
[
"150",
"151",
"149",
"152"
],
"Stp = 6 · 5² = 150 cm².",
{
"n": [
150
],
"l": [
"Stp (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 206 181\" width=\"206\" height=\"181\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"157\" x2=\"130\" y2=\"157\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"157\" x2=\"130\" y2=\"47\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"47\" x2=\"20\" y2=\"47\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"47\" x2=\"20\" y2=\"157\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"157\" x2=\"166\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"47\" x2=\"166\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"47\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"166\" y1=\"130\" x2=\"166\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"166\" y1=\"20\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"157\" x2=\"56\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"56\" y1=\"130\" x2=\"166\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"56\" y1=\"130\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"75\" y=\"173\" text-anchor=\"middle\">5 cm</text><text x=\"162\" y=\"156\" text-anchor=\"middle\"></text><text x=\"172\" y=\"79\"></text></svg>"
],
[
"t7e",
2,
"Hình lập phương có thể tích 64 cm³. Tính độ dài cạnh (cm).",
[
"4",
"5",
"3",
"6"
],
"Tìm số a mà a · a · a = 64: a = 4 cm.",
{
"n": [
4
],
"l": [
"Cạnh (cm)"
]
},
null,
null
],
[
"t7e",
2,
"Hình lập phương có diện tích xung quanh 16 cm². Tính thể tích (cm³).",
[
"8",
"9",
"7",
"10"
],
"Mỗi mặt có diện tích 16 : 4 = 4 cm² nên cạnh 2 cm, V = 8 cm³.",
{
"n": [
8
],
"l": [
"V (cm³)"
]
},
null,
null
],
[
"t7e",
1,
"Hình lập phương có cạnh như hình. Tính thể tích (cm³).",
[
"729",
"730",
"728",
"731"
],
"V = 9³ = 729 cm³.",
{
"n": [
729
],
"l": [
"V (cm³)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 206 181\" width=\"206\" height=\"181\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"157\" x2=\"130\" y2=\"157\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"157\" x2=\"130\" y2=\"47\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"47\" x2=\"20\" y2=\"47\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"47\" x2=\"20\" y2=\"157\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"157\" x2=\"166\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"47\" x2=\"166\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"47\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"166\" y1=\"130\" x2=\"166\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"166\" y1=\"20\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"157\" x2=\"56\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"56\" y1=\"130\" x2=\"166\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"56\" y1=\"130\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"75\" y=\"173\" text-anchor=\"middle\">9 cm</text><text x=\"162\" y=\"156\" text-anchor=\"middle\"></text><text x=\"172\" y=\"79\"></text></svg>"
],
[
"t7e",
1,
"Hình lập phương có cạnh như hình. Tính diện tích toàn phần (cm²).",
[
"384",
"385",
"383",
"386"
],
"Stp = 6 · 8² = 384 cm².",
{
"n": [
384
],
"l": [
"Stp (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 206 181\" width=\"206\" height=\"181\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"157\" x2=\"130\" y2=\"157\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"157\" x2=\"130\" y2=\"47\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"47\" x2=\"20\" y2=\"47\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"47\" x2=\"20\" y2=\"157\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"157\" x2=\"166\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"47\" x2=\"166\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"47\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"166\" y1=\"130\" x2=\"166\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"166\" y1=\"20\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"157\" x2=\"56\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"56\" y1=\"130\" x2=\"166\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"56\" y1=\"130\" x2=\"56\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"75\" y=\"173\" text-anchor=\"middle\">8 cm</text><text x=\"162\" y=\"156\" text-anchor=\"middle\"></text><text x=\"172\" y=\"79\"></text></svg>"
],
[
"t7e",
2,
"Hình lập phương có thể tích 8 cm³. Tính độ dài cạnh (cm).",
[
"2",
"3",
"1",
"4"
],
"Tìm số a mà a · a · a = 8: a = 2 cm.",
{
"n": [
2
],
"l": [
"Cạnh (cm)"
]
},
null,
null
],
[
"t7e",
2,
"Hình lập phương có diện tích xung quanh 64 cm². Tính thể tích (cm³).",
[
"64",
"65",
"63",
"66"
],
"Mỗi mặt có diện tích 64 : 4 = 16 cm² nên cạnh 4 cm, V = 64 cm³.",
{
"n": [
64
],
"l": [
"V (cm³)"
]
},
null,
null
],
[
"t7e",
2,
"Nếu tăng cạnh của hình lập phương lên 2 lần thì thể tích tăng lên bao nhiêu lần?",
[
"8 lần",
"2 lần",
"4 lần",
"12 lần"
],
"V = a³; cạnh gấp 2 thì V gấp 2³ = 8 lần.",
null,
null,
null
],
[
"t7e",
2,
"Nếu tăng cạnh của hình lập phương lên 2 lần thì diện tích toàn phần tăng lên bao nhiêu lần?",
[
"4 lần",
"2 lần",
"8 lần",
"12 lần"
],
"Stp = 6a²; cạnh gấp 2 thì Stp gấp 2² = 4 lần.",
null,
null,
null
],
[
"t7e",
2,
"Nếu tăng cạnh của hình lập phương lên 3 lần thì thể tích tăng lên bao nhiêu lần?",
[
"27 lần",
"3 lần",
"9 lần",
"18 lần"
],
"V = a³; cạnh gấp 3 thì V gấp 3³ = 27 lần.",
null,
null,
null
],
[
"t7e",
2,
"Nếu tăng cạnh của hình lập phương lên 3 lần thì diện tích toàn phần tăng lên bao nhiêu lần?",
[
"9 lần",
"3 lần",
"27 lần",
"18 lần"
],
"Stp = 6a²; cạnh gấp 3 thì Stp gấp 3² = 9 lần.",
null,
null,
null
],
[
"t7e",
2,
"Gấp hình khai triển bên thành hình lập phương. Mặt đối diện với mặt số 2 là mặt số mấy?",
[
"Mặt 4",
"Mặt 5",
"Mặt 1",
"Mặt 6"
],
"Mẹo: hai ô cách nhau đúng một ô trên cùng một hàng (hoặc cột) thì đối diện nhau; nếu khó, hãy vẽ và cắt giấy gấp thử.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 156 122\" width=\"156\" height=\"122\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"44\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">2</text><rect x=\"10\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">5</text><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">1</text><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">6</text><rect x=\"112\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">3</text><rect x=\"44\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">4</text></svg>"
],
[
"t7e",
2,
"Gấp hình khai triển bên thành hình lập phương. Mặt đối diện với mặt số 3 là mặt số mấy?",
[
"Mặt 5",
"Mặt 4",
"Mặt 2",
"Mặt 1"
],
"Mẹo: hai ô cách nhau đúng một ô trên cùng một hàng (hoặc cột) thì đối diện nhau; nếu khó, hãy vẽ và cắt giấy gấp thử.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 156 122\" width=\"156\" height=\"122\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"10\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">4</text><rect x=\"10\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">3</text><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">2</text><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">5</text><rect x=\"112\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">1</text><rect x=\"112\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">6</text></svg>"
],
[
"t7e",
2,
"Gấp hình khai triển bên thành hình lập phương. Mặt đối diện với mặt số 2 là mặt số mấy?",
[
"Mặt 4",
"Mặt 1",
"Mặt 3",
"Mặt 6"
],
"Mẹo: hai ô cách nhau đúng một ô trên cùng một hàng (hoặc cột) thì đối diện nhau; nếu khó, hãy vẽ và cắt giấy gấp thử.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 156 122\" width=\"156\" height=\"122\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"10\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">1</text><rect x=\"10\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">3</text><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">2</text><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">6</text><rect x=\"112\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">4</text><rect x=\"78\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">5</text></svg>"
],
[
"t7e",
2,
"Gấp hình khai triển bên thành hình lập phương. Mặt đối diện với mặt số 1 là mặt số mấy?",
[
"Mặt 5",
"Mặt 6",
"Mặt 3",
"Mặt 2"
],
"Mẹo: hai ô cách nhau đúng một ô trên cùng một hàng (hoặc cột) thì đối diện nhau; nếu khó, hãy vẽ và cắt giấy gấp thử.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 156 122\" width=\"156\" height=\"122\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"10\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">6</text><rect x=\"10\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">5</text><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">3</text><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">1</text><rect x=\"112\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">2</text><rect x=\"44\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">4</text></svg>"
],
[
"t7e",
3,
"Gấp hình khai triển bên thành hình lập phương. Mặt đối diện với mặt số 3 là mặt số mấy?",
[
"Mặt 4",
"Mặt 5",
"Mặt 6",
"Mặt 2"
],
"Mẹo: hai ô cách nhau đúng một ô trên cùng một hàng (hoặc cột) thì đối diện nhau; nếu khó, hãy vẽ và cắt giấy gấp thử.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 156 122\" width=\"156\" height=\"122\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"10\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">5</text><rect x=\"44\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">6</text><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">4</text><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">2</text><rect x=\"112\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">3</text><rect x=\"112\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">1</text></svg>"
],
[
"t7e",
3,
"Gấp hình khai triển bên thành hình lập phương. Mặt đối diện với mặt số 5 là mặt số mấy?",
[
"Mặt 3",
"Mặt 6",
"Mặt 4",
"Mặt 1"
],
"Mẹo: hai ô cách nhau đúng một ô trên cùng một hàng (hoặc cột) thì đối diện nhau; nếu khó, hãy vẽ và cắt giấy gấp thử.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 156 122\" width=\"156\" height=\"122\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"10\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">6</text><rect x=\"44\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">4</text><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">3</text><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">1</text><rect x=\"78\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">2</text><rect x=\"112\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">5</text></svg>"
],
[
"t7e",
3,
"Gấp hình khai triển bên thành hình lập phương. Mặt đối diện với mặt số 6 là mặt số mấy?",
[
"Mặt 1",
"Mặt 2",
"Mặt 4",
"Mặt 5"
],
"Mẹo: hai ô cách nhau đúng một ô trên cùng một hàng (hoặc cột) thì đối diện nhau; nếu khó, hãy vẽ và cắt giấy gấp thử.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 88\" width=\"190\" height=\"88\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"10\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">6</text><rect x=\"44\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">2</text><rect x=\"78\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">1</text><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">4</text><rect x=\"112\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">5</text><rect x=\"146\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"163.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">3</text></svg>"
],
[
"t7e",
3,
"Gấp hình khai triển bên thành hình lập phương. Mặt đối diện với mặt số 3 là mặt số mấy?",
[
"Mặt 1",
"Mặt 5",
"Mặt 4",
"Mặt 2"
],
"Mẹo: hai ô cách nhau đúng một ô trên cùng một hàng (hoặc cột) thì đối diện nhau; nếu khó, hãy vẽ và cắt giấy gấp thử.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 156 122\" width=\"156\" height=\"122\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"44\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"32.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">5</text><rect x=\"10\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">3</text><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"61.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">4</text><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"66.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">1</text><rect x=\"78\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"95.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">2</text><rect x=\"112\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"129.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">6</text></svg>"
],
[
"t7e",
2,
"Hình bên gồm 6 hình vuông bằng nhau. Có gấp được thành một hình lập phương không?",
[
"Gấp được",
"Không gấp được"
],
"Gấp quanh một mặt làm đáy, sáu ô phủ đủ sáu mặt, không ô nào chồng nhau.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 156 122\" width=\"156\" height=\"122\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"44\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"10\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"112\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"44\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/></svg>"
],
[
"t7e",
2,
"Hình bên gồm 6 hình vuông bằng nhau. Có gấp được thành một hình lập phương không?",
[
"Gấp được",
"Không gấp được"
],
"Gấp quanh một mặt làm đáy, sáu ô phủ đủ sáu mặt, không ô nào chồng nhau.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 156 122\" width=\"156\" height=\"122\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"10\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"10\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"112\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"112\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/></svg>"
],
[
"t7e",
2,
"Hình bên gồm 6 hình vuông bằng nhau. Có gấp được thành một hình lập phương không?",
[
"Gấp được",
"Không gấp được"
],
"Gấp quanh một mặt làm đáy, sáu ô phủ đủ sáu mặt, không ô nào chồng nhau.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 156 122\" width=\"156\" height=\"122\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"10\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"10\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"112\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/></svg>"
],
[
"t7e",
2,
"Hình bên gồm 6 hình vuông bằng nhau. Có gấp được thành một hình lập phương không?",
[
"Không gấp được",
"Gấp được"
],
"Gấp thử từng mặt quanh một mặt đáy: nếu hai ô chồng lên cùng một mặt (hoặc có ô nằm thành khối 2 × 2) thì không gấp được.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 88\" width=\"190\" height=\"88\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"10\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"44\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"112\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"146\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/></svg>"
],
[
"t7e",
2,
"Hình bên gồm 6 hình vuông bằng nhau. Có gấp được thành một hình lập phương không?",
[
"Không gấp được",
"Gấp được"
],
"Gấp thử từng mặt quanh một mặt đáy: nếu hai ô chồng lên cùng một mặt (hoặc có ô nằm thành khối 2 × 2) thì không gấp được.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 156 88\" width=\"156\" height=\"88\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"10\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"44\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"10\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"112\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/></svg>"
],
[
"t7e",
2,
"Hình bên gồm 6 hình vuông bằng nhau. Có gấp được thành một hình lập phương không?",
[
"Không gấp được",
"Gấp được"
],
"Gấp thử từng mặt quanh một mặt đáy: nếu hai ô chồng lên cùng một mặt (hoặc có ô nằm thành khối 2 × 2) thì không gấp được.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 122 88\" width=\"122\" height=\"88\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"10\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"44\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"10\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/></svg>"
],
[
"t7e",
2,
"Hình bên gồm 6 hình vuông bằng nhau. Có gấp được thành một hình lập phương không?",
[
"Không gấp được",
"Gấp được"
],
"Gấp thử từng mặt quanh một mặt đáy: nếu hai ô chồng lên cùng một mặt (hoặc có ô nằm thành khối 2 × 2) thì không gấp được.",
null,
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 122 122\" width=\"122\" height=\"122\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><rect x=\"44\" y=\"10\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"10\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"44\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"44\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"44\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/><rect x=\"78\" y=\"78\" width=\"34\" height=\"34\" fill=\"#f4f8ff\" stroke=\"#222\" stroke-width=\"1.4\"/></svg>"
],
[
"t7q",
1,
"Hình lăng trụ đứng tam giác có bao nhiêu đỉnh, cạnh, mặt?",
[
"6 đỉnh, 9 cạnh, 5 mặt",
"6 đỉnh, 12 cạnh, 5 mặt",
"8 đỉnh, 9 cạnh, 6 mặt",
"5 đỉnh, 9 cạnh, 6 mặt"
],
"Hai đáy tam giác (6 đỉnh), 3 mặt bên; cạnh: 3 + 3 cạnh đáy + 3 cạnh bên = 9.",
null,
null,
null
],
[
"t7q",
1,
"Hình lăng trụ đứng tứ giác có bao nhiêu đỉnh, cạnh, mặt?",
[
"8 đỉnh, 12 cạnh, 6 mặt",
"8 đỉnh, 8 cạnh, 6 mặt",
"6 đỉnh, 12 cạnh, 8 mặt",
"8 đỉnh, 12 cạnh, 4 mặt"
],
"Hai đáy tứ giác (8 đỉnh), 4 mặt bên; cạnh: 4 + 4 + 4 = 12.",
null,
null,
null
],
[
"t7q",
1,
"Các mặt bên của hình lăng trụ đứng là",
[
"các hình chữ nhật",
"các tam giác",
"các hình vuông bằng nhau",
"các hình thang"
],
"Cạnh bên vuông góc với đáy nên mỗi mặt bên là hình chữ nhật.",
null,
null,
null
],
[
"t7q",
1,
"Thể tích hình lăng trụ đứng bằng",
[
"diện tích đáy nhân chiều cao",
"chu vi đáy nhân chiều cao",
"nửa diện tích đáy nhân chiều cao",
"tổng diện tích các mặt"
],
"V = S đáy · h.",
null,
null,
null
],
[
"t7q",
1,
"Hình hộp chữ nhật có phải là hình lăng trụ đứng không?",
[
"Có, là lăng trụ đứng tứ giác có đáy là hình chữ nhật",
"Không, vì có 6 mặt",
"Không, vì đáy không phải tam giác",
"Chỉ khi nó là hình lập phương"
],
"Lăng trụ đứng tứ giác có đáy là hình chữ nhật chính là hình hộp chữ nhật.",
null,
null,
null
],
[
"t7q",
1,
"Hình lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông 8 cm, 15 cm, chiều cao 15 cm (như hình). Tính thể tích (cm³).",
[
"900",
"901",
"899",
"902"
],
"S đáy = 8 · 15 : 2 = 60 cm²; V = S đáy · h = 900 cm³.",
{
"n": [
900
],
"l": [
"V (cm³)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"110\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"120\" x2=\"50\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"260\" y1=\"85\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"110\" y1=\"120\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"58,120 58,112 50,112\" fill=\"none\" stroke=\"#222\"/><text x=\"80\" y=\"136\" text-anchor=\"middle\">15 cm</text><text x=\"46\" y=\"89\" text-anchor=\"end\">8 cm</text><text x=\"191\" y=\"118\" text-anchor=\"middle\">15 cm</text></svg>"
],
[
"t7q",
2,
"Hình lăng trụ đứng có đáy là tam giác với ba cạnh 8 cm, 15 cm, 17 cm, chiều cao 15 cm. Tính diện tích xung quanh (cm²).",
[
"600",
"601",
"599",
"602"
],
"Sxq = chu vi đáy · h = (8 + 15 + 17) · 15 = 600 cm².",
{
"n": [
600
],
"l": [
"Sxq (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"110\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"120\" x2=\"50\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"260\" y1=\"85\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"110\" y1=\"120\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"58,120 58,112 50,112\" fill=\"none\" stroke=\"#222\"/><text x=\"80\" y=\"136\" text-anchor=\"middle\">15 cm</text><text x=\"46\" y=\"89\" text-anchor=\"end\">8 cm</text><text x=\"191\" y=\"118\" text-anchor=\"middle\">15 cm</text></svg>"
],
[
"t7q",
2,
"Hình lăng trụ đứng có đáy là tam giác vuông với ba cạnh 5 cm, 12 cm, 13 cm (cạnh huyền 13 cm), chiều cao 18 cm. Tính diện tích toàn phần (cm²).",
[
"600",
"601",
"599",
"602"
],
"Sxq = (5 + 12 + 13) · 18 = 540; 2 · S đáy = 2 · 30 = 60. Stp = 600 cm².",
{
"n": [
600
],
"l": [
"Stp (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"110\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"120\" x2=\"50\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"260\" y1=\"85\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"110\" y1=\"120\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"58,120 58,112 50,112\" fill=\"none\" stroke=\"#222\"/><text x=\"80\" y=\"136\" text-anchor=\"middle\">12 cm</text><text x=\"46\" y=\"89\" text-anchor=\"end\">5 cm</text><text x=\"191\" y=\"118\" text-anchor=\"middle\">18 cm</text></svg>"
],
[
"t7q",
2,
"Hình lăng trụ đứng đáy tam giác vuông có hai cạnh góc vuông 8 cm và 15 cm, thể tích 660 cm³. Tính chiều cao lăng trụ (cm).",
[
"11",
"12",
"10",
"13"
],
"S đáy = 60 cm²; h = V : S đáy = 660 : 60 = 11 cm.",
{
"n": [
11
],
"l": [
"Chiều cao (cm)"
]
},
null,
null
],
[
"t7q",
1,
"Hình lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông 3 cm, 4 cm, chiều cao 19 cm (như hình). Tính thể tích (cm³).",
[
"114",
"115",
"113",
"116"
],
"S đáy = 3 · 4 : 2 = 6 cm²; V = S đáy · h = 114 cm³.",
{
"n": [
114
],
"l": [
"V (cm³)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"110\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"120\" x2=\"50\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"260\" y1=\"85\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"110\" y1=\"120\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"58,120 58,112 50,112\" fill=\"none\" stroke=\"#222\"/><text x=\"80\" y=\"136\" text-anchor=\"middle\">4 cm</text><text x=\"46\" y=\"89\" text-anchor=\"end\">3 cm</text><text x=\"191\" y=\"118\" text-anchor=\"middle\">19 cm</text></svg>"
],
[
"t7q",
2,
"Hình lăng trụ đứng có đáy là tam giác với ba cạnh 9 cm, 12 cm, 15 cm, chiều cao 11 cm. Tính diện tích xung quanh (cm²).",
[
"396",
"397",
"395",
"398"
],
"Sxq = chu vi đáy · h = (9 + 12 + 15) · 11 = 396 cm².",
{
"n": [
396
],
"l": [
"Sxq (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"110\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"120\" x2=\"50\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"260\" y1=\"85\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"110\" y1=\"120\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"58,120 58,112 50,112\" fill=\"none\" stroke=\"#222\"/><text x=\"80\" y=\"136\" text-anchor=\"middle\">12 cm</text><text x=\"46\" y=\"89\" text-anchor=\"end\">9 cm</text><text x=\"191\" y=\"118\" text-anchor=\"middle\">11 cm</text></svg>"
],
[
"t7q",
2,
"Hình lăng trụ đứng có đáy là tam giác vuông với ba cạnh 6 cm, 8 cm, 10 cm (cạnh huyền 10 cm), chiều cao 6 cm. Tính diện tích toàn phần (cm²).",
[
"192",
"193",
"191",
"194"
],
"Sxq = (6 + 8 + 10) · 6 = 144; 2 · S đáy = 2 · 24 = 48. Stp = 192 cm².",
{
"n": [
192
],
"l": [
"Stp (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"110\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"120\" x2=\"50\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"260\" y1=\"85\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"110\" y1=\"120\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"58,120 58,112 50,112\" fill=\"none\" stroke=\"#222\"/><text x=\"80\" y=\"136\" text-anchor=\"middle\">8 cm</text><text x=\"46\" y=\"89\" text-anchor=\"end\">6 cm</text><text x=\"191\" y=\"118\" text-anchor=\"middle\">6 cm</text></svg>"
],
[
"t7q",
2,
"Hình lăng trụ đứng đáy tam giác vuông có hai cạnh góc vuông 9 cm và 12 cm, thể tích 864 cm³. Tính chiều cao lăng trụ (cm).",
[
"16",
"17",
"15",
"18"
],
"S đáy = 54 cm²; h = V : S đáy = 864 : 54 = 16 cm.",
{
"n": [
16
],
"l": [
"Chiều cao (cm)"
]
},
null,
null
],
[
"t7q",
1,
"Hình lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông 5 cm, 12 cm, chiều cao 19 cm (như hình). Tính thể tích (cm³).",
[
"570",
"571",
"569",
"572"
],
"S đáy = 5 · 12 : 2 = 30 cm²; V = S đáy · h = 570 cm³.",
{
"n": [
570
],
"l": [
"V (cm³)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"110\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"120\" x2=\"50\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"260\" y1=\"85\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"110\" y1=\"120\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"58,120 58,112 50,112\" fill=\"none\" stroke=\"#222\"/><text x=\"80\" y=\"136\" text-anchor=\"middle\">12 cm</text><text x=\"46\" y=\"89\" text-anchor=\"end\">5 cm</text><text x=\"191\" y=\"118\" text-anchor=\"middle\">19 cm</text></svg>"
],
[
"t7q",
2,
"Hình lăng trụ đứng có đáy là tam giác với ba cạnh 8 cm, 15 cm, 17 cm, chiều cao 6 cm. Tính diện tích xung quanh (cm²).",
[
"240",
"241",
"239",
"242"
],
"Sxq = chu vi đáy · h = (8 + 15 + 17) · 6 = 240 cm².",
{
"n": [
240
],
"l": [
"Sxq (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"110\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"120\" x2=\"50\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"260\" y1=\"85\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"110\" y1=\"120\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"58,120 58,112 50,112\" fill=\"none\" stroke=\"#222\"/><text x=\"80\" y=\"136\" text-anchor=\"middle\">15 cm</text><text x=\"46\" y=\"89\" text-anchor=\"end\">8 cm</text><text x=\"191\" y=\"118\" text-anchor=\"middle\">6 cm</text></svg>"
],
[
"t7q",
2,
"Hình lăng trụ đứng có đáy là tam giác vuông với ba cạnh 8 cm, 15 cm, 17 cm (cạnh huyền 17 cm), chiều cao 17 cm. Tính diện tích toàn phần (cm²).",
[
"800",
"801",
"799",
"802"
],
"Sxq = (8 + 15 + 17) · 17 = 680; 2 · S đáy = 2 · 60 = 120. Stp = 800 cm².",
{
"n": [
800
],
"l": [
"Stp (cm²)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"110\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"120\" x2=\"50\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"260\" y1=\"85\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"110\" y1=\"120\" x2=\"260\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"50\" y1=\"50\" x2=\"200\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.4\"/><polyline points=\"58,120 58,112 50,112\" fill=\"none\" stroke=\"#222\"/><text x=\"80\" y=\"136\" text-anchor=\"middle\">15 cm</text><text x=\"46\" y=\"89\" text-anchor=\"end\">8 cm</text><text x=\"191\" y=\"118\" text-anchor=\"middle\">17 cm</text></svg>"
],
[
"t7q",
2,
"Hình lăng trụ đứng đáy tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm, thể tích 216 cm³. Tính chiều cao lăng trụ (cm).",
[
"9",
"10",
"8",
"11"
],
"S đáy = 24 cm²; h = V : S đáy = 216 : 24 = 9 cm.",
{
"n": [
9
],
"l": [
"Chiều cao (cm)"
]
},
null,
null
],
[
"t7q",
2,
"Hình lăng trụ đứng có đáy là hình thang với hai đáy 9 cm, 5 cm, chiều cao hình thang 4 cm; chiều cao lăng trụ 7 cm. Tính thể tích (cm³).",
[
"196",
"197",
"195",
"198"
],
"S đáy = (9 + 5) · 4 : 2 = 28 cm²; V = 28 · 7 = 196 cm³.",
{
"n": [
196
],
"l": [
"V (cm³)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"120\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"120\" y1=\"120\" x2=\"100\" y2=\"65\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"100\" y1=\"65\" x2=\"65\" y2=\"65\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"65\" y1=\"65\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"270\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"270\" y1=\"85\" x2=\"250\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"250\" y1=\"30\" x2=\"215\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"215\" y1=\"30\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"120\" y1=\"120\" x2=\"270\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"100\" y1=\"65\" x2=\"250\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"65\" y1=\"65\" x2=\"215\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"85\" y=\"136\" text-anchor=\"middle\">9 cm</text><text x=\"46\" y=\"96\" text-anchor=\"end\">4 cm</text><text x=\"201\" y=\"118\" text-anchor=\"middle\">7 cm</text></svg>"
],
[
"t7q",
3,
"Hình lăng trụ đứng có đáy là hình thoi với hai đường chéo 10 cm, 24 cm, cạnh hình thoi 13 cm, chiều cao lăng trụ 10 cm. Tính thể tích (cm³) và diện tích xung quanh (cm²).",
[
"1200 ; 520",
"1201 ; 521",
"1199 ; 519",
"1202 ; 522"
],
"S đáy = 10 · 24 : 2 = 120 cm², V = 1200 cm³; Sxq = 4 · 13 · 10 = 520 cm².",
{
"n": [
1200,
520
],
"l": [
"V (cm³)",
"Sxq (cm²)"
]
},
null,
null
],
[
"t7q",
2,
"Hình lăng trụ đứng có đáy là hình thang với hai đáy 7 cm, 5 cm, chiều cao hình thang 6 cm; chiều cao lăng trụ 8 cm. Tính thể tích (cm³).",
[
"288",
"289",
"287",
"290"
],
"S đáy = (7 + 5) · 6 : 2 = 36 cm²; V = 36 · 8 = 288 cm³.",
{
"n": [
288
],
"l": [
"V (cm³)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"120\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"120\" y1=\"120\" x2=\"100\" y2=\"65\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"100\" y1=\"65\" x2=\"65\" y2=\"65\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"65\" y1=\"65\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"270\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"270\" y1=\"85\" x2=\"250\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"250\" y1=\"30\" x2=\"215\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"215\" y1=\"30\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"120\" y1=\"120\" x2=\"270\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"100\" y1=\"65\" x2=\"250\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"65\" y1=\"65\" x2=\"215\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"85\" y=\"136\" text-anchor=\"middle\">7 cm</text><text x=\"46\" y=\"96\" text-anchor=\"end\">6 cm</text><text x=\"201\" y=\"118\" text-anchor=\"middle\">8 cm</text></svg>"
],
[
"t7q",
3,
"Hình lăng trụ đứng có đáy là hình thoi với hai đường chéo 10 cm, 24 cm, cạnh hình thoi 13 cm, chiều cao lăng trụ 9 cm. Tính thể tích (cm³) và diện tích xung quanh (cm²).",
[
"1080 ; 468",
"1081 ; 469",
"1079 ; 467",
"1082 ; 470"
],
"S đáy = 10 · 24 : 2 = 120 cm², V = 1080 cm³; Sxq = 4 · 13 · 9 = 468 cm².",
{
"n": [
1080,
468
],
"l": [
"V (cm³)",
"Sxq (cm²)"
]
},
null,
null
],
[
"t7q",
2,
"Hình lăng trụ đứng có đáy là hình thang với hai đáy 8 cm, 6 cm, chiều cao hình thang 2 cm; chiều cao lăng trụ 8 cm. Tính thể tích (cm³).",
[
"112",
"113",
"111",
"114"
],
"S đáy = (8 + 6) · 2 : 2 = 14 cm²; V = 14 · 8 = 112 cm³.",
{
"n": [
112
],
"l": [
"V (cm³)"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"50\" y1=\"120\" x2=\"120\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"120\" y1=\"120\" x2=\"100\" y2=\"65\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"100\" y1=\"65\" x2=\"65\" y2=\"65\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"65\" y1=\"65\" x2=\"50\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"85\" x2=\"270\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"270\" y1=\"85\" x2=\"250\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"250\" y1=\"30\" x2=\"215\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"215\" y1=\"30\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"120\" x2=\"200\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"120\" y1=\"120\" x2=\"270\" y2=\"85\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"100\" y1=\"65\" x2=\"250\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"65\" y1=\"65\" x2=\"215\" y2=\"30\" stroke=\"#222\" stroke-width=\"1.4\"/><text x=\"85\" y=\"136\" text-anchor=\"middle\">8 cm</text><text x=\"46\" y=\"96\" text-anchor=\"end\">2 cm</text><text x=\"201\" y=\"118\" text-anchor=\"middle\">8 cm</text></svg>"
],
[
"t7q",
3,
"Hình lăng trụ đứng có đáy là hình thoi với hai đường chéo 12 cm, 16 cm, cạnh hình thoi 10 cm, chiều cao lăng trụ 10 cm. Tính thể tích (cm³) và diện tích xung quanh (cm²).",
[
"960 ; 400",
"961 ; 401",
"959 ; 399",
"962 ; 402"
],
"S đáy = 12 · 16 : 2 = 96 cm², V = 960 cm³; Sxq = 4 · 10 · 10 = 400 cm².",
{
"n": [
960,
400
],
"l": [
"V (cm³)",
"Sxq (cm²)"
]
},
null,
null
],
[
"t7q",
3,
"Một chiếc lều có dạng lăng trụ đứng, hai đầu là tam giác cân có đáy 8 dm, chiều cao 3 dm, hai cạnh bên mỗi cạnh 5 dm; chiều dài lều 50 dm. Tính diện tích vải làm hai mái lều (dm²) và thể tích khoảng không bên trong (dm³).",
[
"500 ; 600",
"501 ; 601",
"499 ; 599",
"502 ; 602"
],
"Hai mái là hai hình chữ nhật 5 × 50: 2 · 5 · 50 = 500 dm². S đáy = 8 · 3 : 2 = 12 dm², V = 600 dm³.",
{
"n": [
500,
600
],
"l": [
"Vải (dm²)",
"V (dm³)"
]
},
null,
null
],
[
"t7q",
3,
"Một con mương dài 50 m, mặt cắt ngang là hình thang có miệng rộng 2 m, đáy rộng 1 m, sâu 2 m. Tính khối lượng đất phải đào (m³).",
[
"150",
"151",
"149",
"152"
],
"Mương là lăng trụ đứng đáy hình thang: S = (2 + 1) · 2 : 2 = 3 m²; V = 3 · 50 = 150 m³.",
{
"n": [
150
],
"l": [
"V (m³)"
]
},
null,
null
],
[
"t7q",
2,
"Một khối bê tông chèn bánh xe có dạng lăng trụ đứng, đáy là tam giác vuông có hai cạnh góc vuông 5 dm và 12 dm, chiều dài 20 dm. Tính thể tích khối bê tông (dm³).",
[
"600",
"601",
"599",
"602"
],
"V = (5 · 12 : 2) · 20 = 600 dm³.",
{
"n": [
600
],
"l": [
"V (dm³)"
]
},
null,
null
],
[
"t7q",
3,
"Một nhà kho gồm phần thân là hình hộp chữ nhật dài 8 m, rộng 5 m, cao 3 m và phần mái là lăng trụ đứng có đáy là tam giác cân với cạnh đáy 5 m, chiều cao 1 m (mái dài 8 m). Tính thể tích nhà kho (m³).",
[
"140",
"141",
"139",
"142"
],
"Thân: 8 · 5 · 3 = 120 m³. Mái: (5 · 1 : 2) · 8 = 20 m³. Tổng 140 m³.",
{
"n": [
140
],
"l": [
"V (m³)"
]
},
null,
null
],
[
"t7q",
3,
"Một chiếc lều có dạng lăng trụ đứng, hai đầu là tam giác cân có đáy 16 dm, chiều cao 6 dm, hai cạnh bên mỗi cạnh 10 dm; chiều dài lều 30 dm. Tính diện tích vải làm hai mái lều (dm²) và thể tích khoảng không bên trong (dm³).",
[
"600 ; 1440",
"601 ; 1441",
"599 ; 1439",
"602 ; 1442"
],
"Hai mái là hai hình chữ nhật 10 × 30: 2 · 10 · 30 = 600 dm². S đáy = 16 · 6 : 2 = 48 dm², V = 1440 dm³.",
{
"n": [
600,
1440
],
"l": [
"Vải (dm²)",
"V (dm³)"
]
},
null,
null
],
[
"t7q",
3,
"Một con mương dài 200 m, mặt cắt ngang là hình thang có miệng rộng 4 m, đáy rộng 1 m, sâu 1 m. Tính khối lượng đất phải đào (m³).",
[
"500",
"501",
"499",
"502"
],
"Mương là lăng trụ đứng đáy hình thang: S = (4 + 1) · 1 : 2 = 2,5 m²; V = 2,5 · 200 = 500 m³.",
{
"n": [
500
],
"l": [
"V (m³)"
]
},
null,
null
],
[
"t7q",
2,
"Một khối bê tông chèn bánh xe có dạng lăng trụ đứng, đáy là tam giác vuông có hai cạnh góc vuông 6 dm và 8 dm, chiều dài 20 dm. Tính thể tích khối bê tông (dm³).",
[
"480",
"481",
"479",
"482"
],
"V = (6 · 8 : 2) · 20 = 480 dm³.",
{
"n": [
480
],
"l": [
"V (dm³)"
]
},
null,
null
],
[
"t7q",
3,
"Một nhà kho gồm phần thân là hình hộp chữ nhật dài 8 m, rộng 5 m, cao 4 m và phần mái là lăng trụ đứng có đáy là tam giác cân với cạnh đáy 5 m, chiều cao 1 m (mái dài 8 m). Tính thể tích nhà kho (m³).",
[
"180",
"181",
"179",
"182"
],
"Thân: 8 · 5 · 4 = 160 m³. Mái: (5 · 1 : 2) · 8 = 20 m³. Tổng 180 m³.",
{
"n": [
180
],
"l": [
"V (m³)"
]
},
null,
null
],
[
"t7r",
2,
"Một bể nước hình hộp chữ nhật có kích thước trong lòng 2,5 m × 2 m × 1,5 m. Một vòi chảy vào bể mỗi phút 60 lít. Bể đang cạn, sau bao nhiêu phút thì đầy?",
[
"125",
"126",
"124",
"127"
],
"V = 2,5 · 2 · 1,5 = 7,5 m³ = 7500 lít. Thời gian = 7500 : 60 = 125 phút.",
{
"n": [
125
],
"l": [
"Số phút"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">2,5 m</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">2 m</text><text x=\"216\" y=\"64\">1,5 m</text></svg>"
],
[
"t7r",
2,
"Một bể cá hình hộp chữ nhật có đáy dài 10 cm, rộng 10 cm. Đổ vào bể 15 lít nước. Hỏi mực nước cao bao nhiêu cm?",
[
"150",
"151",
"149",
"152"
],
"15 lít = 15000 cm³. Chiều cao mực nước = 15000 : (10 · 10) = 150 cm.",
{
"n": [
150
],
"l": [
"Chiều cao (cm)"
]
},
null,
null
],
[
"t7r",
3,
"Một bể kính hình hộp chữ nhật có đáy 20 cm × 10 cm đang chứa nước. Thả chìm hẳn một khối đá hình lập phương cạnh 6 cm vào bể (nước không tràn). Mực nước dâng thêm bao nhiêu cm?",
[
"1,08",
"2,08",
"0,08",
"3,08"
],
"Thể tích nước dâng bằng thể tích khối đá: 6³ = 216 cm³. Mực dâng = 216 : (20 · 10) = 1,08 cm.",
{
"n": [
1.08
],
"l": [
"Dâng thêm (cm)"
]
},
null,
null
],
[
"t7r",
3,
"Một căn phòng hình hộp chữ nhật dài 5 m, rộng 3 m, cao 3 m. Cần sơn 4 bức tường và trần nhà, trừ cửa có tổng diện tích 2 m². Mỗi lít sơn phủ được 4 m², sơn bán theo hộp 2 lít. Cần mua ít nhất bao nhiêu hộp sơn?",
[
"8",
"9",
"7",
"10"
],
"Diện tích sơn = Sxq + trần − cửa = 2 · (5 + 3) · 3 + 5 · 3 − 2 = 61 m². Mỗi hộp phủ 2 · 4 = 8 m². Số hộp = 61 : 8 = hơn 7, phải mua đủ nên làm tròn lên: 8 hộp.",
{
"n": [
8
],
"l": [
"Số hộp"
]
},
null,
null
],
[
"t7r",
3,
"Một bể chứa hình hộp chữ nhật (không nắp) dài 2 m, rộng 2 m, sâu 1 m. Người ta lát đáy và bốn thành bên trong bằng gạch men hình vuông cạnh 25 cm. Cần bao nhiêu viên gạch (mạch vữa không đáng kể)?",
[
"192",
"193",
"191",
"194"
],
"Diện tích cần lát = đáy + 4 thành = 2 · 2 + 2 · (2 + 2) · 1 = 12 m². Một viên = 0,25 · 0,25 = 0,0625 m². Số viên = 12 : 0,0625 = 192.",
{
"n": [
192
],
"l": [
"Số viên"
]
},
null,
null
],
[
"t7r",
2,
"Một thùng hình hộp chữ nhật có kích thước trong lòng 4 cm × 4 cm × 4 cm. Có thể xếp vừa khít bao nhiêu hộp hình lập phương cạnh 2 cm?",
[
"8",
"9",
"7",
"10"
],
"Mỗi chiều xếp được 2, 2, 2 hộp; tổng 2 · 2 · 2 = 8 hộp. (Cũng bằng V thùng : V hộp = 64 : 8.)",
{
"n": [
8
],
"l": [
"Số hộp"
]
},
null,
null
],
[
"t7r",
2,
"Một bể nước hình hộp chữ nhật có kích thước trong lòng 2 m × 2 m × 1,2 m. Một vòi chảy vào bể mỗi phút 100 lít. Bể đang cạn, sau bao nhiêu phút thì đầy?",
[
"48",
"49",
"47",
"50"
],
"V = 2 · 2 · 1,2 = 4,8 m³ = 4800 lít. Thời gian = 4800 : 100 = 48 phút.",
{
"n": [
48
],
"l": [
"Số phút"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">2 m</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">2 m</text><text x=\"216\" y=\"64\">1,2 m</text></svg>"
],
[
"t7r",
2,
"Một bể cá hình hộp chữ nhật có đáy dài 50 cm, rộng 30 cm. Đổ vào bể 12 lít nước. Hỏi mực nước cao bao nhiêu cm?",
[
"8",
"9",
"7",
"10"
],
"12 lít = 12000 cm³. Chiều cao mực nước = 12000 : (50 · 30) = 8 cm.",
{
"n": [
8
],
"l": [
"Chiều cao (cm)"
]
},
null,
null
],
[
"t7r",
3,
"Một bể kính hình hộp chữ nhật có đáy 40 cm × 10 cm đang chứa nước. Thả chìm hẳn một khối đá hình lập phương cạnh 8 cm vào bể (nước không tràn). Mực nước dâng thêm bao nhiêu cm?",
[
"1,28",
"2,28",
"0,28",
"3,28"
],
"Thể tích nước dâng bằng thể tích khối đá: 8³ = 512 cm³. Mực dâng = 512 : (40 · 10) = 1,28 cm.",
{
"n": [
1.28
],
"l": [
"Dâng thêm (cm)"
]
},
null,
null
],
[
"t7r",
3,
"Một căn phòng hình hộp chữ nhật dài 8 m, rộng 5 m, cao 4 m. Cần sơn 4 bức tường và trần nhà, trừ cửa có tổng diện tích 3 m². Mỗi lít sơn phủ được 5 m², sơn bán theo hộp 2 lít. Cần mua ít nhất bao nhiêu hộp sơn?",
[
"15",
"16",
"14",
"17"
],
"Diện tích sơn = Sxq + trần − cửa = 2 · (8 + 5) · 4 + 8 · 5 − 3 = 141 m². Mỗi hộp phủ 2 · 5 = 10 m². Số hộp = 141 : 10 = 14,1, phải mua đủ nên làm tròn lên: 15 hộp.",
{
"n": [
15
],
"l": [
"Số hộp"
]
},
null,
null
],
[
"t7r",
3,
"Một bể chứa hình hộp chữ nhật (không nắp) dài 2 m, rộng 1 m, sâu 1 m. Người ta lát đáy và bốn thành bên trong bằng gạch men hình vuông cạnh 20 cm. Cần bao nhiêu viên gạch (mạch vữa không đáng kể)?",
[
"200",
"201",
"199",
"202"
],
"Diện tích cần lát = đáy + 4 thành = 2 · 1 + 2 · (2 + 1) · 1 = 8 m². Một viên = 0,2 · 0,2 = 0,04 m². Số viên = 8 : 0,04 = 200.",
{
"n": [
200
],
"l": [
"Số viên"
]
},
null,
null
],
[
"t7r",
2,
"Một thùng hình hộp chữ nhật có kích thước trong lòng 6 cm × 6 cm × 6 cm. Có thể xếp vừa khít bao nhiêu hộp hình lập phương cạnh 3 cm?",
[
"8",
"9",
"7",
"10"
],
"Mỗi chiều xếp được 2, 2, 2 hộp; tổng 2 · 2 · 2 = 8 hộp. (Cũng bằng V thùng : V hộp = 216 : 27.)",
{
"n": [
8
],
"l": [
"Số hộp"
]
},
null,
null
],
[
"t7r",
2,
"Một bể nước hình hộp chữ nhật có kích thước trong lòng 3 m × 2 m × 1 m. Một vòi chảy vào bể mỗi phút 75 lít. Bể đang cạn, sau bao nhiêu phút thì đầy?",
[
"80",
"81",
"79",
"82"
],
"V = 3 · 2 · 1 = 6 m³ = 6000 lít. Thời gian = 6000 : 75 = 80 phút.",
{
"n": [
80
],
"l": [
"Số phút"
]
},
null,
"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 154\" width=\"250\" height=\"154\" style=\"max-width:100%;height:auto\" font-family=\"Times New Roman,serif\" font-size=\"13\"><line x1=\"20\" y1=\"130\" x2=\"170\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"20\" y2=\"50\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"20\" y2=\"130\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"130\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"50\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"50\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"20\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"130\" x2=\"60\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"100\" x2=\"60\" y2=\"20\" stroke=\"#222\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"95\" y=\"146\" text-anchor=\"middle\">3 m</text><text x=\"204\" y=\"127\" text-anchor=\"middle\">2 m</text><text x=\"216\" y=\"64\">1 m</text></svg>"
],
[
"t7r",
2,
"Một bể cá hình hộp chữ nhật có đáy dài 20 cm, rộng 30 cm. Đổ vào bể 6 lít nước. Hỏi mực nước cao bao nhiêu cm?",
[
"10",
"11",
"9",
"12"
],
"6 lít = 6000 cm³. Chiều cao mực nước = 6000 : (20 · 30) = 10 cm.",
{
"n": [
10
],
"l": [
"Chiều cao (cm)"
]
},
null,
null
],
[
"t7r",
3,
"Một bể kính hình hộp chữ nhật có đáy 20 cm × 20 cm đang chứa nước. Thả chìm hẳn một khối đá hình lập phương cạnh 6 cm vào bể (nước không tràn). Mực nước dâng thêm bao nhiêu cm?",
[
"0,54",
"1,54",
"−0,46",
"2,54"
],
"Thể tích nước dâng bằng thể tích khối đá: 6³ = 216 cm³. Mực dâng = 216 : (20 · 20) = 0,54 cm.",
{
"n": [
0.54
],
"l": [
"Dâng thêm (cm)"
]
},
null,
null
],
[
"t7r",
3,
"Một căn phòng hình hộp chữ nhật dài 5 m, rộng 5 m, cao 3 m. Cần sơn 4 bức tường và trần nhà, trừ cửa có tổng diện tích 5 m². Mỗi lít sơn phủ được 5 m², sơn bán theo hộp 2 lít. Cần mua ít nhất bao nhiêu hộp sơn?",
[
"8",
"9",
"7",
"10"
],
"Diện tích sơn = Sxq + trần − cửa = 2 · (5 + 5) · 3 + 5 · 5 − 5 = 80 m². Mỗi hộp phủ 2 · 5 = 10 m². Số hộp = 80 : 10 = 8, phải mua đủ nên làm tròn lên: 8 hộp.",
{
"n": [
8
],
"l": [
"Số hộp"
]
},
null,
null
],
[
"t7r",
3,
"Một bể chứa hình hộp chữ nhật (không nắp) dài 3 m, rộng 1 m, sâu 1 m. Người ta lát đáy và bốn thành bên trong bằng gạch men hình vuông cạnh 20 cm. Cần bao nhiêu viên gạch (mạch vữa không đáng kể)?",
[
"275",
"276",
"274",
"277"
],
"Diện tích cần lát = đáy + 4 thành = 3 · 1 + 2 · (3 + 1) · 1 = 11 m². Một viên = 0,2 · 0,2 = 0,04 m². Số viên = 11 : 0,04 = 275.",
{
"n": [
275
],
"l": [
"Số viên"
]
},
null,
null
],
[
"t7r",
2,
"Một thùng hình hộp chữ nhật có kích thước trong lòng 12 cm × 8 cm × 12 cm. Có thể xếp vừa khít bao nhiêu hộp hình lập phương cạnh 4 cm?",
[
"18",
"19",
"17",
"20"
],
"Mỗi chiều xếp được 3, 2, 3 hộp; tổng 3 · 2 · 3 = 18 hộp. (Cũng bằng V thùng : V hộp = 1152 : 64.)",
{
"n": [
18
],
"l": [
"Số hộp"
]
},
null,
null
],
[
"t7r",
3,
"Một khối gỗ hình lập phương cạnh 3 cm được sơn kín 6 mặt, rồi cắt thành các khối lập phương nhỏ cạnh 1 cm. Có bao nhiêu khối nhỏ có đúng 2 mặt được sơn, và bao nhiêu khối không có mặt nào được sơn?",
[
"12 ; 1",
"13 ; 2",
"11 ; 0",
"14 ; 3"
],
"Khối có 2 mặt sơn nằm trên 12 cạnh, trừ 2 đỉnh mỗi cạnh: 12 · (3 − 2) = 12. Khối không sơn nằm bên trong, tạo khối lập phương cạnh 3 − 2: (1)³ = 1. (Kiểm tra: 8 khối 3 mặt, 6 · (1)² = 6 khối 1 mặt; tổng 27 = 3³.)",
{
"n": [
12,
1
],
"l": [
"2 mặt sơn",
"Không sơn"
]
},
null,
null
],
[
"t7r",
3,
"Một khối gỗ hình lập phương cạnh 4 cm được sơn kín 6 mặt, rồi cắt thành các khối lập phương nhỏ cạnh 1 cm. Có bao nhiêu khối nhỏ có đúng 2 mặt được sơn, và bao nhiêu khối không có mặt nào được sơn?",
[
"24 ; 8",
"25 ; 9",
"23 ; 7",
"26 ; 10"
],
"Khối có 2 mặt sơn nằm trên 12 cạnh, trừ 2 đỉnh mỗi cạnh: 12 · (4 − 2) = 24. Khối không sơn nằm bên trong, tạo khối lập phương cạnh 4 − 2: (2)³ = 8. (Kiểm tra: 8 khối 3 mặt, 6 · (2)² = 24 khối 1 mặt; tổng 64 = 4³.)",
{
"n": [
24,
8
],
"l": [
"2 mặt sơn",
"Không sơn"
]
},
null,
null
],
[
"t7r",
3,
"Một khối gỗ hình lập phương cạnh 5 cm được sơn kín 6 mặt, rồi cắt thành các khối lập phương nhỏ cạnh 1 cm. Có bao nhiêu khối nhỏ có đúng 2 mặt được sơn, và bao nhiêu khối không có mặt nào được sơn?",
[
"36 ; 27",
"37 ; 28",
"35 ; 26",
"38 ; 29"
],
"Khối có 2 mặt sơn nằm trên 12 cạnh, trừ 2 đỉnh mỗi cạnh: 12 · (5 − 2) = 36. Khối không sơn nằm bên trong, tạo khối lập phương cạnh 5 − 2: (3)³ = 27. (Kiểm tra: 8 khối 3 mặt, 6 · (3)² = 54 khối 1 mặt; tổng 125 = 5³.)",
{
"n": [
36,
27
],
"l": [
"2 mặt sơn",
"Không sơn"
]
},
null,
null
],
[
"t7r",
3,
"Một khối gỗ hình lập phương cạnh 6 cm được sơn kín 6 mặt, rồi cắt thành các khối lập phương nhỏ cạnh 1 cm. Có bao nhiêu khối nhỏ có đúng 2 mặt được sơn, và bao nhiêu khối không có mặt nào được sơn?",
[
"48 ; 64",
"49 ; 65",
"47 ; 63",
"50 ; 66"
],
"Khối có 2 mặt sơn nằm trên 12 cạnh, trừ 2 đỉnh mỗi cạnh: 12 · (6 − 2) = 48. Khối không sơn nằm bên trong, tạo khối lập phương cạnh 6 − 2: (4)³ = 64. (Kiểm tra: 8 khối 3 mặt, 6 · (4)² = 96 khối 1 mặt; tổng 216 = 6³.)",
{
"n": [
48,
64
],
"l": [
"2 mặt sơn",
"Không sơn"
]
},
null,
null
],
[
"t7r",
2,
"Tăng chiều dài, chiều rộng, chiều cao của một hình hộp chữ nhật đều lên 2 lần thì thể tích tăng bao nhiêu lần?",
[
"8 lần",
"2 lần",
"12 lần",
"4 lần"
],
"V mới = (2a)(2b)(2c) = 8abc.",
null,
null,
null
],
[
"t7r",
2,
"Tăng chiều dài, chiều rộng, chiều cao của một hình hộp chữ nhật đều lên 3 lần thì thể tích tăng bao nhiêu lần?",
[
"27 lần",
"3 lần",
"18 lần",
"9 lần"
],
"V mới = (3a)(3b)(3c) = 27abc.",
null,
null,
null
],
[
"t7r",
3,
"Giữ nguyên chiều cao, tăng chiều dài lên 2 lần và giảm chiều rộng đi 2 lần thì thể tích hình hộp chữ nhật",
[
"không đổi",
"tăng 2 lần",
"giảm 2 lần",
"tăng 4 lần"
],
"(2a) · (b/2) · c = abc.",
null,
null,
null
],
[
"t7r",
3,
"(Nối lớp 8) Hình chóp tứ giác đều có cạnh đáy 4 cm, chiều cao 6 cm. Biết thể tích hình chóp bằng 1/3 thể tích hình lăng trụ đứng có cùng đáy và chiều cao. Tính thể tích hình chóp (cm³).",
[
"32",
"33",
"31",
"34"
],
"Lăng trụ cùng đáy, cùng chiều cao: 4² · 6 = 96 cm³. Hình chóp: 96 : 3 = 32 cm³.",
{
"n": [
32
],
"l": [
"V (cm³)"
]
},
null,
null
],
[
"t7r",
3,
"(Nối lớp 8) Hình chóp tứ giác đều có cạnh đáy 6 cm, chiều cao 9 cm. Biết thể tích hình chóp bằng 1/3 thể tích hình lăng trụ đứng có cùng đáy và chiều cao. Tính thể tích hình chóp (cm³).",
[
"108",
"109",
"107",
"110"
],
"Lăng trụ cùng đáy, cùng chiều cao: 6² · 9 = 324 cm³. Hình chóp: 324 : 3 = 108 cm³.",
{
"n": [
108
],
"l": [
"V (cm³)"
]
},
null,
null
],
[
"t7r",
3,
"(Nối lớp 8) Hình chóp tứ giác đều có cạnh đáy 5 cm, chiều cao 12 cm. Biết thể tích hình chóp bằng 1/3 thể tích hình lăng trụ đứng có cùng đáy và chiều cao. Tính thể tích hình chóp (cm³).",
[
"100",
"101",
"99",
"102"
],
"Lăng trụ cùng đáy, cùng chiều cao: 5² · 12 = 300 cm³. Hình chóp: 300 : 3 = 100 cm³.",
{
"n": [
100
],
"l": [
"V (cm³)"
]
},
null,
null
],
[
"t7r",
3,
"(Nối lớp 9) Một hộp sữa hình trụ có bán kính đáy 2 cm, chiều cao 10 cm. Thể tích hình trụ tính bằng diện tích đáy nhân chiều cao như lăng trụ, với diện tích đáy = 3,14 · r². Tính thể tích hộp (cm³), làm tròn đến hàng đơn vị.",
[
"126",
"127",
"125",
"128"
],
"S đáy = 3,14 · 2² = 12,56 cm²; V = 12,56 · 10 = 125,6 ≈ 126 cm³.",
{
"n": [
126
],
"l": [
"V (cm³)"
]
},
null,
null
],
[
"t7r",
3,
"(Nối lớp 9) Một hộp sữa hình trụ có bán kính đáy 3 cm, chiều cao 5 cm. Thể tích hình trụ tính bằng diện tích đáy nhân chiều cao như lăng trụ, với diện tích đáy = 3,14 · r². Tính thể tích hộp (cm³), làm tròn đến hàng đơn vị.",
[
"141",
"142",
"140",
"143"
],
"S đáy = 3,14 · 3² = 28,26 cm²; V = 28,26 · 5 = 141,3 ≈ 141 cm³.",
{
"n": [
141
],
"l": [
"V (cm³)"
]
},
null,
null
],
[
"t7r",
3,
"(Nối lớp 9) Một hộp sữa hình trụ có bán kính đáy 5 cm, chiều cao 4 cm. Thể tích hình trụ tính bằng diện tích đáy nhân chiều cao như lăng trụ, với diện tích đáy = 3,14 · r². Tính thể tích hộp (cm³), làm tròn đến hàng đơn vị.",
[
"314",
"315",
"313",
"316"
],
"S đáy = 3,14 · 5² = 78,5 cm²; V = 78,5 · 4 = 314 ≈ 314 cm³.",
{
"n": [
314
],
"l": [
"V (cm³)"
]
},
null,
null
],
[
"t7r",
3,
"(Nối lớp 9, kiểu đề TP.HCM) Một hộp hình hộp chữ nhật đựng vừa khít 3 quả bóng xếp thẳng hàng, mỗi quả bán kính 3 cm. Tính kích thước hộp và thể tích phần không gian trống trong hộp (cm³), làm tròn đến hàng đơn vị; biết thể tích một quả bóng là 4/3 · 3,14 · r³.",
[
"309",
"310",
"308",
"311"
],
"Hộp vừa khít nên đáy là hình vuông cạnh 6 cm, chiều cao 3 · 6 = 18 cm; V hộp = 648 cm³. V 3 quả bóng = 3 · 4/3 · 3,14 · 3³ = 339,12 cm³. Phần trống ≈ 648 − 339,12 ≈ 309 cm³.",
{
"n": [
309
],
"l": [
"V trống (cm³)"
]
},
null,
null
],
[
"t7r",
3,
"(Nối lớp 9, kiểu đề TP.HCM) Một hộp hình hộp chữ nhật đựng vừa khít 4 quả bóng xếp thẳng hàng, mỗi quả bán kính 2 cm. Tính kích thước hộp và thể tích phần không gian trống trong hộp (cm³), làm tròn đến hàng đơn vị; biết thể tích một quả bóng là 4/3 · 3,14 · r³.",
[
"122",
"123",
"121",
"124"
],
"Hộp vừa khít nên đáy là hình vuông cạnh 4 cm, chiều cao 4 · 4 = 16 cm; V hộp = 256 cm³. V 4 quả bóng = 4 · 4/3 · 3,14 · 2³ = 133,973333 cm³. Phần trống ≈ 256 − 133,973333 ≈ 122 cm³.",
{
"n": [
122
],
"l": [
"V trống (cm³)"
]
},
null,
null
]
];
const MATH=MATH_RAW.map((r,i)=>({id:'m'+i,ch:r[0],lv:r[1],q:r[2],opts:r[3],ex:r[4],src:'toan',num:r[5],pr:r[6],fig:r[7]}));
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
   ${tr.chs.map(c=>{ const m=MATH_CH[c]; return `<div class="row between" style="padding:10px 0;border-top:1px solid var(--line,#e5e5e5)"><div><b>${m.ic} ${m.name}</b><div class="small muted">${cnt(c)} câu · ${pct(c)}</div>${m.tip?`<details class="small" style="margin-top:4px"><summary class="muted" style="cursor:pointer">📘 Phương pháp giải</summary><div style="margin-top:4px">${fracHTML(m.tip)}</div></details>`:''}</div><button class="btn sm" data-ch="${c}">Luyện 10 câu</button></div>`; }).join('')}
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

// ===== Hiển thị phân số dạng chồng (tử trên, mẫu dưới) thay cho dấu "/" =====
const FR_UNIT=/^(km|cm|mm|dm|m|kg|g|ml|l|h|s|giờ|phút|ngày|cm³|m³|dm³|m²|cm²)$/;
const FR_RE=/(?<![0-9A-Za-zÀ-ỹđĐ,²³⁴√)])([−-]?(?:\((?:[^()]|\((?:[^()]|\([^()]*\))*\))+\)[²³⁴]?|[0-9A-Za-z²³⁴√]+(?:,[0-9]+)*)+)\s?\/\s?([−-]?(?:\((?:[^()]|\((?:[^()]|\([^()]*\))*\))+\)[²³⁴]?|[0-9A-Za-z²³⁴√]+(?:,[0-9]+)*)+)(?![0-9A-Za-zÀ-ỹđĐ²³⁴(√])/g;
function frStrip(t){ if(!/^\(.*\)$/.test(t)) return t; let d=0; for(let i=0;i<t.length;i++){ if(t[i]==='(') d++; else if(t[i]===')'){ d--; if(d===0&&i<t.length-1) return t; } } return t.slice(1,-1); }
function fracHTML(s,word){ let t=esc(s); let prev;
  do{ prev=t; t=t.replace(FR_RE,(all,a,b)=>{ const num=x=>/^[−-]?[0-9,]+$/.test(x); if((FR_UNIT.test(a)&&!num(b))||(FR_UNIT.test(b)&&!num(a))) return all; a=frStrip(a); b=frStrip(b);
      if(word){ const r=x=>`<m:r><m:t>${x}</m:t></m:r>`; return `<!--[if gte msEquation 12]><m:oMath><m:f><m:num>${r(a)}</m:num><m:den>${r(b)}</m:den></m:f></m:oMath><![endif]--><![if !msEquation]>${a}/${b}<![endif]>`; }
      return `<span class="fr"><span>${a}</span><span>${b}</span></span>`; }); } while(t!==prev&&!word);
  return t; }
function qx(q,s){ return q&&q.src==='toan'?fracHTML(s):esc(s); }
const FR_CSS='.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 2px}.fr>span{padding:0 3px;white-space:nowrap}.fr>span:first-child{border-bottom:1.2px solid currentColor}';
(function(){ try{ const st=document.createElement('style'); st.textContent=FR_CSS; document.head.appendChild(st); }catch(e){} })();

// ===== Bài chứng minh hình (đề + hình vẽ + lời giải) =====
function proofById(id){ return (typeof MATH_PROOF!=='undefined'?MATH_PROOF:[]).find(p=>p.id===id); }
function proofDeHTML(p,word){ return `<div class="proof" style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start"><div style="flex:1 1 260px"><b>Bài ${p.id}. ${esc(p.title)}</b>${p.de.map((l,i)=>`<div style="margin:3px 0${i?';padding-left:6px':''}">${fracHTML(l,word)}</div>`).join('')}</div><div style="flex:0 0 auto">${p.fig}</div></div>`; }
function proofSolHTML(p,word){ return p.sol.map(([k,ls])=>`<div style="margin:4px 0"><b>${k})</b> ${ls.map(l=>fracHTML(l,word)).join('<br>')}</div>`).join('')+(p.ext?`<div style="margin:6px 0;padding:6px 8px;border-left:3px solid #1b6b4a;background:#f1f8f4">🔭 <b>Nối lớp trên.</b> ${fracHTML(p.ext,word)}</div>`:''); }
function qq(q){ const p=q&&q.pr&&proofById(q.pr); return (q&&q.fig?`<div style="margin:4px 0 8px">${q.fig}</div>`:'')+(p?`<div style="font-weight:normal;font-size:.92em;border:1px solid var(--line,#ddd);border-radius:10px;padding:8px;margin-bottom:8px;background:var(--soft,#fafafa)">${proofDeHTML(p)}</div>`:'')+qx(q,q.q); }
