# Câu nối cho 7 mạch kiến thức (dùng kiến thức nhiều lớp trong một bài). Tự soạn; đáp số kiểm bằng máy (expect).
from data import M, N, Q
pi = 3.14
# ① Đại số, biến đổi
N('x1',2,'Giải phương trình x² − 5x + 6 = 0 bằng cách phân tích vế trái thành nhân tử (lớp 8) rồi giải phương trình tích (lớp 9). Nhập nghiệm lớn hơn trước.',[3,2],'x² − 5x + 6 = (x − 2)(x − 3) = 0, nên x = 2 hoặc x = 3.',['Nghiệm lớn hơn','Nghiệm nhỏ hơn'],[3,2])
N('x1',2,'Rút gọn A = (x² − 9)/(x − 3) với x ≠ 3 (lớp 8), rồi tính A tại x = √16 (lớp 9).',7,'A = (x − 3)(x + 3)/(x − 3) = x + 3. Với x = √16 = 4 thì A = 7.',['A'],4+3)
N('x1',3,'Tính giá trị của đa thức P(x) = x² − 2x − 1 (lớp 7) tại x = 1 + √2 (lớp 9).',0,'P(x) = (x − 1)² − 2 (hằng đẳng thức lớp 8). Với x = 1 + √2: (√2)² − 2 = 0.',['P'],0)
N('x1',2,'Phương trình x² − 6x + m = 0 có một nghiệm x = 2. Tìm m và nghiệm còn lại.',[8,4],'Thay x = 2: 4 − 12 + m = 0 nên m = 8. Theo Viète, tổng hai nghiệm bằng 6 nên nghiệm còn lại là 4.',['m','Nghiệm còn lại'],[8,4])
N('x1',3,'Gọi x₁, x₂ là hai nghiệm của x² − 4x + 1 = 0. Dùng hằng đẳng thức (lớp 8) và Viète (lớp 9), tính x₁³ + x₂³.',52,'S = 4, P = 1. x₁³ + x₂³ = (x₁ + x₂)³ − 3x₁x₂(x₁ + x₂) = 64 − 12 = 52.',['x₁³ + x₂³'],64-12)
M('x1',2,'Đa thức x² − 4 (lớp 7) có nghiệm ±2; ở lớp 8 ta viết x² − 4 = (x − 2)(x + 2). Ở lớp 9, phương trình x² = 4 được giải đúng là',['x = 2 hoặc x = −2 (lấy căn bậc hai hai phía)','Chỉ có x = 2','x = 4 : 2 = 2','Vô nghiệm'],'x² = 4 ⇔ x = ±√4 = ±2. Không được bỏ nghiệm âm.')
# ② Tỉ số, tỉ lệ
N('x2',2,'Tam giác ABC có DE ∥ BC (D thuộc AB, E thuộc AC), AD/AB = 2/5 và BC = 15 cm. Tính DE (cm).',6,'Hệ quả Thales (lớp 8): DE/BC = AD/AB = 2/5, nên DE = 15 · 2/5 = 6 cm. Đây chính là tỉ lệ thức của lớp 7.',['DE (cm)'],6)
N('x2',2,'Hai tam giác đồng dạng có tỉ số chu vi là 3/4. Cạnh nhỏ nhất của tam giác lớn là 8 cm. Tính cạnh nhỏ nhất của tam giác nhỏ (cm).',6,'Tỉ số đồng dạng bằng tỉ số chu vi: x/8 = 3/4, nên x = 6 cm.',['Cạnh (cm)'],6)
N('x2',2,'Tam giác ABC vuông tại A có AB = 8 cm, AC = 6 cm. Tính tan B (lớp 9).',0.75,'tan B = cạnh đối/cạnh kề = AC/AB = 6/8 = 0,75. Tỉ số lượng giác cũng là một tỉ số.',['tan B'],0.75)
N('x2',3,'Ba cạnh của một tam giác tỉ lệ với 3; 4; 5 và chu vi là 36 cm (lớp 7). Tam giác này vuông (Pythagore, lớp 8). Tính diện tích tam giác (cm²).',54,'Dãy tỉ số: a/3 = b/4 = c/5 = 36/12 = 3, nên ba cạnh 9; 12; 15. Vì 9² + 12² = 15² nên tam giác vuông, diện tích = 9 · 12 : 2 = 54 cm².',['Diện tích (cm²)'],54)
N('x2',3,'Một cây có bóng dài 12 m trên mặt đất; tia nắng tạo với mặt đất góc α có tan α = 0,75. Tính chiều cao cây (m).',9,'tan α = chiều cao/bóng, nên chiều cao = 12 · 0,75 = 9 m.',['Chiều cao (m)'],9)
M('x2',2,'Nếu △ABC đồng dạng △A′B′C′ theo tỉ số k (các cạnh tương ứng tỉ lệ như một dãy tỉ số bằng nhau) thì tỉ số diện tích hai tam giác là',['k²','k','2k','√k'],'Diện tích tỉ lệ với tích hai kích thước (đáy × chiều cao), mỗi kích thước nhân k, nên tỉ số diện tích là k².')
# ③ Hàm số
N('x3',1,'y tỉ lệ thuận với x theo hệ số k = 3 (lớp 7); đồ thị y = 3x là đường thẳng qua gốc tọa độ (lớp 8). Tính y khi x = −4.',-12,'y = 3 · (−4) = −12.',['y'],-12)
N('x3',2,'Đường thẳng y = ax + 2 đi qua điểm A(1; 5). Tìm a.',3,'Thay x = 1, y = 5: 5 = a + 2, nên a = 3.',['a'],3)
N('x3',2,'Tìm hoành độ giao điểm của (P): y = x² và (d): y = 2x + 3. Nhập hoành độ lớn hơn trước.',[3,-1],'Phương trình hoành độ giao điểm: x² = 2x + 3 ⇔ x² − 2x − 3 = 0 ⇔ x = 3 hoặc x = −1.',['Hoành độ lớn','Hoành độ nhỏ'],[3,-1])
N('x3',3,'Tìm m để (P): y = x²/2 và (d): y = x + m tiếp xúc nhau (phương trình hoành độ có nghiệm kép).',-0.5,"x²/2 = x + m ⇔ x² − 2x − 2m = 0. Nghiệm kép khi Δ' = 1 + 2m = 0, tức m = −0,5.",['m'],-0.5)
M('x3',2,'Cặp đại lượng nào tỉ lệ nghịch với nhau?',['Vận tốc và thời gian đi hết một quãng đường cố định','Số ki-lô-gam táo và số tiền phải trả','Cạnh hình vuông và chu vi hình vuông','Thời gian và quãng đường khi vận tốc không đổi'],'v · t = s không đổi nên v và t tỉ lệ nghịch (y = a/x). Các cặp còn lại tỉ lệ thuận (y = kx).')
N('x3',2,'Tiền taxi được tính theo hàm số y = 10x + 12 (nghìn đồng, x là số km). Đi bao nhiêu km thì hết 152 nghìn đồng?',14,'10x + 12 = 152 nên 10x = 140, x = 14 km.',['Số km'],14)
# ④ Phương trình, toán thực tế
N('x4',2,'Chia 180 kg gạo cho hai thôn theo tỉ lệ 4 : 5. Thôn thứ hai nhận bao nhiêu kg?',100,'x/4 = y/5 = 180/9 = 20, nên thôn thứ hai nhận 5 · 20 = 100 kg.',['Số kg'],100)
N('x4',2,'Tổng hai số là 40, hiệu là 8. Tìm hai số (nhập số lớn trước).',[24,16],'Hệ x + y = 40, x − y = 8. Cộng lại: 2x = 48, x = 24, y = 16.',['Số lớn','Số bé'],[24,16])
N('x4',2,'Vé xem phim trẻ em giá 50 nghìn, người lớn giá 80 nghìn. Một nhóm mua 6 vé hết 390 nghìn đồng. Hỏi nhóm mua bao nhiêu vé người lớn?',3,'Gọi số vé người lớn là x: 80x + 50(6 − x) = 390, nên 30x = 90, x = 3.',['Vé người lớn'],3)
N('x4',3,'Một mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng 3 m và diện tích 70 m². Tính chiều rộng (m).',7,'x(x + 3) = 70 ⇔ x² + 3x − 70 = 0 ⇔ x = 7 (loại x = −10).',['Chiều rộng (m)'],7)
N('x4',2,'Giá một chiếc điện thoại sau khi giảm 15% là 6120 nghìn đồng. Tính giá ban đầu (nghìn đồng).',7200,'Giá sau giảm bằng 85% giá ban đầu: x = 6120 : 0,85 = 7200 nghìn đồng.',['Giá ban đầu (nghìn đồng)'],6120/0.85)
N('x4',3,'Một ô tô đi quãng đường 120 km. Nếu tăng vận tốc thêm 10 km/h thì đến sớm hơn 1 giờ. Tính vận tốc ban đầu (km/h).',30,'120/x − 120/(x + 10) = 1 ⇔ x² + 10x − 1200 = 0 ⇔ x = 30 (loại x = −40).',['Vận tốc (km/h)'],30)
# ⑤ Hình phẳng
N('x5',2,'Từ M ở ngoài đường tròn (O; 5 cm), kẻ tiếp tuyến MA (A là tiếp điểm), OM = 13 cm. Tính MA (cm).',12,'OA ⊥ MA (lớp 9) nên theo Pythagore (lớp 8): MA² = 169 − 25 = 144, MA = 12 cm.',['MA (cm)'],12)
N('x5',2,'Tam giác ABC cân tại A có ∠B = 65°. Tính ∠A (độ).',50,'Tam giác cân có ∠C = ∠B = 65°, nên ∠A = 180° − 130° = 50°.',['∠A (độ)'],50)
N('x5',2,'Tam giác ABC nội tiếp đường tròn (O) có ∠BAC = 50°. Tính số đo cung BC không chứa A (độ).',100,'Góc nội tiếp bằng nửa số đo cung bị chắn, nên cung BC = 2 · 50° = 100°.',['Số đo cung (độ)'],100)
M('x5',2,'Để chứng minh một tứ giác nội tiếp đường tròn, cách nào sau đây đúng?',['Chứng minh tổng hai góc đối bằng 180°','Chứng minh hai cạnh đối bằng nhau','Chứng minh hai đường chéo bằng nhau','Chứng minh tứ giác có một góc vuông'],'Tứ giác có tổng hai góc đối bằng 180° thì nội tiếp. Các điều kiện còn lại không đủ.')
N('x5',3,'Tam giác ABC vuông tại A có AB = 9 cm, AC = 12 cm. Tính bán kính đường tròn ngoại tiếp tam giác (cm).',7.5,'BC = √(81 + 144) = 15. Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm cạnh huyền, nên R = 7,5 cm.',['R (cm)'],7.5)
M('x5',2,'Giao điểm ba đường trung trực của tam giác (lớp 7) chính là',['tâm đường tròn ngoại tiếp tam giác (lớp 9)','tâm đường tròn nội tiếp tam giác','trọng tâm của tam giác','trực tâm của tam giác'],'Điểm đó cách đều ba đỉnh nên là tâm đường tròn đi qua ba đỉnh, tức đường tròn ngoại tiếp.')
# ⑥ Hình khối
N('x6',2,'Hình lập phương cạnh 6 cm và hình trụ bán kính đáy 3 cm, cao 6 cm. Thể tích hình lập phương lớn hơn thể tích hình trụ bao nhiêu cm³ (π ≈ 3,14, làm tròn đến hàng phần mười)?',46.4,'V lập phương = 216; V trụ = 3,14 · 9 · 6 = 169,56. Hiệu ≈ 46,44 ≈ 46,4 cm³.',['Hiệu (cm³)'],216-pi*9*6)
N('x6',2,'Một hộp sữa hình hộp chữ nhật có đáy 6 cm × 4 cm, chứa được 240 ml sữa. Tính chiều cao hộp (cm).',10,'240 ml = 240 cm³. h = 240 : (6 · 4) = 10 cm.',['Chiều cao (cm)'],10)
N('x6',2,'Hình chóp tứ giác đều có cạnh đáy 6 cm, chiều cao 5 cm. Tính thể tích (cm³).',60,'V = 1/3 · S đáy · h = 1/3 · 36 · 5 = 60 cm³.',['V (cm³)'],60)
N('x6',3,'Hình nón và hình trụ có cùng bán kính đáy và cùng chiều cao. Thể tích hình trụ là 90 cm³. Tính thể tích hình nón (cm³).',30,'V nón = 1/3 V trụ = 30 cm³ (giống quan hệ hình chóp và lăng trụ ở lớp 8).',['V nón (cm³)'],30)
M('x6',2,'Công thức nào đúng cho cả hình hộp chữ nhật, hình lăng trụ đứng và hình trụ?',['V = S đáy × h','V = 1/3 S đáy × h','V = 4/3 πR³','V = S xung quanh × h'],'Các hình "thẳng đứng" có đáy không đổi theo chiều cao đều có V = S đáy × h. Chóp và nón thì nhân thêm 1/3.')
# ⑦ Thống kê, xác suất
M('x7',1,'Gieo một con xúc xắc. Xác suất của biến cố "ra mặt 7 chấm" là',['0','1/6','1/7','1'],'Đây là biến cố không thể nên xác suất bằng 0.')
N('x7',2,'Gieo một đồng xu 200 lần, có 112 lần ra mặt ngửa. Tính xác suất thực nghiệm của mặt ngửa.',0.56,'112/200 = 0,56.',['Xác suất'],0.56)
M('x7',2,'Gieo hai đồng xu. Không gian mẫu gồm bao nhiêu kết quả?',['4','3','2','6'],'Các kết quả: NN, NS, SN, SS, tổng cộng 4 kết quả (NS và SN khác nhau).')
M('x7',2,'Rút ngẫu nhiên 1 thẻ từ 10 thẻ ghi số 1 đến 10. Xác suất rút được số chia hết cho 3 là',['3/10','1/3','3/7','1/10'],'Có 3 số chia hết cho 3 (3, 6, 9) trong 10 số.')
N('x7',2,'Lớp có 40 học sinh, tần số tương đối của nhóm thích môn Toán là 35%. Có bao nhiêu học sinh thích môn Toán?',14,'40 · 35% = 14 học sinh.',['Số học sinh'],14)
M('x7',3,'Gieo hai con xúc xắc cân đối. Xác suất tổng số chấm bằng 10 là',['1/12','1/6','1/10','5/36'],'Có 36 kết quả. Tổng bằng 10: (4;6), (5;5), (6;4), tức 3 kết quả. Xác suất 3/36 = 1/12.')
