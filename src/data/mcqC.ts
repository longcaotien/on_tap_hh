import type { Mcq } from "./types";
const r = String.raw;

export const mcqC: Mcq[] = [
  {
    id: 55,
    q: r`Thạch cao nung có khả năng hút nước và nhanh chóng chuyển lại thành thạch cao. Vì vậy, khi nhào trộn thạch cao nung với nước, nó có khả năng đông cứng rất nhanh. Nhờ tính chất này, thạch cao nung được sử dụng làm vật liệu xây dựng, nặn đúc tượng và khuôn đúc, bó chỉnh hình trong y học. Công thức của thạch cao nung là`,
    opts: [r`{{CaSO4}}.`, r`{{CaSO4.2H2O}}.`, r`{{CaSO4.0,5H2O}}.`, r`{{CaSO4.7H2O}}.`],
    ans: 2,
    exp: r`• Thạch cao sống: {{CaSO4.2H2O}}.
• Thạch cao nung (đun ở ~150 °C): {{CaSO4.2H2O ->[150°C] CaSO4.0,5H2O + 1,5H2O}}
• Thạch cao khan: {{CaSO4}}.
Khi trộn với nước, thạch cao nung tái tạo thành thạch cao sống nên đông cứng: {{CaSO4.0,5H2O + 1,5H2O -> CaSO4.2H2O}}.`,
  },
  {
    id: 56,
    q: r`Trong các hợp chất sau, chất nào là hợp chất hữu cơ?`,
    opts: [r`{{CO2}}.`, r`{{CH3COONa}}.`, r`{{Na2CO3}}.`, r`{{Al4C3}}.`],
    ans: 1,
    exp: r`Hợp chất hữu cơ là hợp chất của carbon (trừ {{CO}}, {{CO2}}, muối carbonate, carbide, cyanide…).
• {{CH3COONa}} (sodium acetate) là muối của acid hữu cơ ✔.
• {{CO2}}, {{Na2CO3}}, {{Al4C3}} thuộc nhóm hợp chất vô cơ của carbon.`,
  },
  {
    id: 57,
    q: r`Trong các hợp chất sau, chất nào **không** phải là hợp chất hữu cơ?`,
    opts: [r`{{(NH4)2CO3}}.`, r`{{CH3COONa}}.`, r`{{CH3Cl}}.`, r`{{C6H5NH2}}.`],
    ans: 0,
    exp: r`{{(NH4)2CO3}} là muối carbonate → hợp chất **vô cơ** ✔.
{{CH3COONa}}, {{CH3Cl}} (methyl chloride), {{C6H5NH2}} (aniline) đều là hợp chất hữu cơ.`,
  },
  {
    id: 58,
    q: r`Trong các hợp chất sau, chất nào là hydrocarbon?`,
    opts: [r`{{HCHO}}.`, r`{{CH3Cl}}.`, r`{{CH3-NH-CH3}}.`, r`{{CH4}}.`],
    ans: 3,
    exp: r`**Hydrocarbon** chỉ gồm 2 nguyên tố **C và H**.
• {{CH4}} (methane) ✔.
• {{HCHO}} có thêm O; {{CH3Cl}} có thêm Cl; {{CH3NHCH3}} có thêm N → là dẫn xuất của hydrocarbon.`,
  },
  {
    id: 59,
    q: r`Trong các hợp chất sau, chất nào là dẫn xuất của hydrocarbon?`,
    opts: [r`{{CH4}}.`, r`{{CH3OH}}.`, r`{{C2H4}}.`, r`{{C3H8}}.`],
    ans: 1,
    exp: r`**Dẫn xuất của hydrocarbon**: phân tử ngoài C, H còn có các nguyên tố khác (O, N, halogen…).
{{CH3OH}} (methanol) có thêm O ✔. {{CH4}}, {{C2H4}}, {{C3H8}} chỉ gồm C và H → là hydrocarbon.`,
  },
  {
    id: 60,
    q: r`Trong thành phần của hợp chất hữu cơ`,
    opts: [
      "luôn có C và H.",
      "luôn có C, thường có H và O.",
      "luôn có C, H và O.",
      "luôn có C và O, thường có H.",
    ],
    ans: 1,
    exp: r`Mọi hợp chất hữu cơ đều **bắt buộc có carbon**. Ngoài C thường có H, O, N, halogen, S, P…
• Có hợp chất hữu cơ không chứa H (ví dụ {{CCl4}}) → loại A, D.
• Có hợp chất không chứa O (như {{CH4}}) → loại C.`,
  },
  {
    id: 61,
    q: r`Liên kết hóa học trong phân tử hợp chất hữu cơ chủ yếu là`,
    opts: ["liên kết ion.", "liên kết cộng hóa trị.", "liên kết cho - nhận.", "liên kết hydrogen."],
    ans: 1,
    exp: r`Các nguyên tử C, H, O, N, halogen… đều là phi kim nên góp chung electron → **liên kết cộng hóa trị** (thường phân cực yếu hoặc không phân cực). Vì vậy hợp chất hữu cơ thường dễ bay hơi, nhiệt độ nóng chảy – sôi thấp, ít tan trong nước.`,
  },
  {
    id: 62,
    q: r`Phản ứng hóa học của các hợp chất hữu cơ có đặc điểm là:`,
    opts: [
      "thường xảy ra rất nhanh và cho một sản phẩm duy nhất.",
      "thường xảy ra chậm, không hoàn toàn, không theo một hướng nhất định.",
      "thường xảy ra rất nhanh, không hoàn toàn, không theo một hướng nhất định.",
      "thường xảy ra rất chậm, nhưng hoàn toàn, không theo một hướng xác định.",
    ],
    ans: 1,
    exp: r`Do liên kết cộng hóa trị bền nên phản ứng hữu cơ **thường chậm**, cần đun nóng/xúc tác, **không hoàn toàn** (thuận nghịch) và **tạo hỗn hợp nhiều sản phẩm** (không theo một hướng nhất định).
Ngược với phản ứng ion trong vô cơ thường xảy ra nhanh.`,
  },
  {
    id: 63,
    q: r`Làm đường từ mía thuộc loại phản ứng tách biệt và tinh chế nào?`,
    opts: ["Phương pháp chưng cất.", "Phương pháp chiết", "Phương pháp kết tinh.", "Sắc kí cột."],
    ans: 2,
    exp: r`Quy trình: ép mía lấy nước → lọc, làm sạch → **cô đặc** dung dịch đường → để nguội, đường **kết tinh** tách ra khỏi dung dịch → ly tâm.
Cơ sở: độ tan của đường giảm khi nhiệt độ giảm/dung môi bay hơi → **phương pháp kết tinh** ✔.`,
  },
  {
    id: 64,
    q: r`Giã lá cây chàm, cho vào nước, lọc lấy dung dịch màu để nhuộm sợi, vải thuộc loại phản ứng tách biệt và tinh chế nào?`,
    opts: ["Phương pháp chưng cất.", "Phương pháp chiết", "Phương pháp kết tinh.", "Sắc kí cột."],
    ans: 1,
    exp: r`Dùng **dung môi (nước)** hòa tan chất màu có trong lá cây (chất rắn) rồi lọc bỏ bã → **chiết lỏng – rắn** ✔.
Chưng cất dựa vào nhiệt độ sôi; kết tinh dựa vào độ tan theo nhiệt độ; sắc kí cột dựa vào khả năng hấp phụ khác nhau.`,
  },
  {
    id: 65,
    q: r`Để tách các chất lỏng ra khỏi hỗn hợp các chất có nhiệt độ sôi khác nhau, nhằm thu được chất lỏng tinh khiết hơn là phương pháp nào sau đây?`,
    opts: ["Phương pháp chưng cất.", "Phương pháp chiết", "Phương pháp kết tinh.", "Sắc kí cột."],
    ans: 0,
    exp: r`**Chưng cất** dựa vào sự khác nhau về **nhiệt độ sôi**: chất sôi thấp bay hơi trước, ngưng tụ lại thu được chất lỏng tinh khiết (ví dụ chưng cất rượu, dầu mỏ).`,
  },
  {
    id: 66,
    q: r`Dùng phương pháp nào sau đây để tách và tinh chế chất rắn?`,
    opts: ["Phương pháp chưng cất.", "Phương pháp chiết", "Phương pháp kết tinh.", "Sắc kí cột."],
    ans: 2,
    exp: r`**Kết tinh** dựa vào sự khác nhau về **độ tan** theo nhiệt độ: hòa tan chất rắn trong dung môi nóng, lọc bỏ tạp chất không tan, làm lạnh để chất cần tinh chế kết tinh trở lại. Đây là phương pháp điển hình để tách và tinh chế chất rắn.`,
  },
  {
    id: 67,
    q: r`Phương pháp dùng dung môi lỏng hòa tan chất hữu cơ để tách chúng ra khỏi hỗn hợp rắn là phương pháp nào sau đây?`,
    opts: ["Chiết lỏng – lỏng.", "Chiết lỏng – rắn", "Phương pháp kết tinh.", "Sắc kí cột."],
    ans: 1,
    exp: r`Dung môi **lỏng** hòa tan chất hữu cơ nằm trong hỗn hợp **rắn** → **chiết lỏng – rắn** (ví dụ: ngâm hoa quả làm siro, ngâm dược liệu trong rượu, pha trà/cà phê).
Chiết lỏng – lỏng dùng khi tách chất trong hỗn hợp hai chất lỏng không tan vào nhau.`,
  },
  {
    id: 68,
    q: r`Phương pháp dùng để tách các chất hữu cơ có hàm lượng nhỏ và khó tách ra khỏi nhau là phương pháp nào sau đây?`,
    opts: ["Phương pháp chưng cất.", "Phương pháp chiết", "Phương pháp kết tinh.", "Sắc kí cột."],
    ans: 3,
    exp: r`**Sắc kí cột** tách các chất dựa vào khả năng **hấp phụ khác nhau** trên chất hấp phụ rắn (như silica gel, alumina) và khả năng hòa tan trong pha động. Cho phép tách hỗn hợp có hàm lượng thấp, tính chất gần giống nhau mà các phương pháp khác khó thực hiện.`,
  },
  {
    id: 69,
    q: r`Công thức tổng quát cho ta biết`,
    opts: [
      "cách thức liên kết giữa các nguyên tử trong phân tử hợp chất hữu cơ.",
      "tỉ lệ số nguyên tử của các nguyên tố trong hợp chất hữu cơ",
      "thành phần nguyên tố trong phân tử hợp chất hữu cơ.",
      "thành phần nguyên tố và số lượng nguyên tử mỗi nguyên tố trong hợp chất hữu cơ",
    ],
    ans: 2,
    exp: r`So sánh các loại công thức:
• **Công thức tổng quát** (vd $C_xH_yO_z$): chỉ cho biết **thành phần nguyên tố** ✔.
• **Công thức đơn giản nhất**: cho biết **tỉ lệ** số nguyên tử các nguyên tố (B).
• **Công thức phân tử**: cho biết thành phần nguyên tố và **số lượng** nguyên tử mỗi nguyên tố (D).
• **Công thức cấu tạo**: cho biết **cách liên kết** (A).`,
  },
  {
    id: 70,
    q: r`Phương pháp phổ khối lượng dùng để`,
    opts: [
      "xác định công thức phân tử hợp chất hữu cơ.",
      "xác định thành phần nguyên tố của hợp chất hữu cơ.",
      "xác định khối lượng phân tử của hợp chất hữu cơ.",
      "xác định tỉ lệ số nguyên tử trong phân tử hợp chất hữu cơ.",
    ],
    ans: 2,
    exp: r`Trên phổ khối lượng (MS), **peak ion phân tử** $[M^+]$ có giá trị $m/z$ lớn nhất cho biết **phân tử khối** M của hợp chất. Muốn lập công thức phân tử cần kết hợp thêm dữ liệu % nguyên tố (từ phân tích nguyên tố).`,
  },
  {
    id: 71,
    q: r`Công thức đơn giản nhất của hợp chất hữu cơ ethane-1,2-diol ({{C2H6O2}}) là`,
    opts: [r`{{C2H6O2}}.`, r`{{CH3O}}.`, r`{{CH3}}.`, r`{{CH4O}}.`],
    expFig: "diol",
    ans: 1,
    exp: r`Tỉ lệ nguyên tử: $C:H:O=2:6:2=1:3:1$ (chia cho ước chung lớn nhất là 2).
→ Công thức đơn giản nhất: {{CH3O}}.
Cấu tạo: {{HO-CH2-CH2-OH}} (hai nhóm –OH gắn vào C số 1 và số 2).`,
  },
  {
    id: 72,
    q: r`Công thức đơn giản nhất CH là của hợp chất hữu cơ nào sau đây?`,
    opts: [r`{{C6H6}}.`, r`{{C4H8}}.`, r`{{C4H6}}.`, r`{{C5H10}}.`],
    ans: 0,
    expFig: "benzene",
    exp: r`Rút gọn tỉ lệ C : H:
• {{C6H6}} → 6 : 6 = 1 : 1 → **CH** ✔ (benzene).
• {{C4H8}} → 1 : 2 → {{CH2}}.
• {{C4H6}} → 2 : 3 → {{C2H3}}.
• {{C5H10}} → 1 : 2 → {{CH2}}.`,
  },
  {
    id: 73,
    q: r`Tỉ lệ tối giản về số nguyên tử C, H, O trong phân tử {{C2H4O2}} lần lượt là`,
    opts: ["2 : 4 : 2.", "1 : 2 : 1.", "2 : 4 : 1.", "1 : 2 : 2."],
    ans: 1,
    exp: r`C : H : O = 2 : 4 : 2. Chia cho 2 → **1 : 2 : 1** (công thức đơn giản nhất {{CH2O}}).
A chưa tối giản; C, D sai tỉ lệ O.`,
  },
  {
    id: 74,
    q: r`Chất nào sau đây có cùng công thức đơn giản với {{C2H2}}?`,
    opts: [r`{{CH4}}.`, r`{{C6H6}}.`, r`{{C2H4}}.`, r`{{C3H6}}.`],
    ans: 1,
    expFig: "benzene",
    exp: r`{{C2H2}} có tỉ lệ C : H = 1 : 1 → công thức đơn giản nhất **CH**.
• {{C6H6}}: 6 : 6 = 1 : 1 → CH ✔ (benzene).
• {{CH4}}: CH4. • {{C2H4}}, {{C3H6}}: {{CH2}}.`,
  },
  {
    id: 75,
    q: r`Để biết rõ số lượng nguyên tử, thứ tự liên kết và kiểu liên kết của các nguyên tử trong phân tử hợp chất hữu cơ người ta dùng công thức nào sau đây?`,
    opts: ["Công thức phân tử.", "Công thức tổng quát.", "Công thức cấu tạo.", "Công thức đơn giản nhất."],
    ans: 2,
    exp: r`**Công thức cấu tạo** biểu diễn đầy đủ: số lượng nguyên tử, thứ tự và kiểu liên kết (đơn, đôi, ba) giữa các nguyên tử.
Công thức phân tử chỉ cho số lượng nguyên tử; công thức tổng quát chỉ cho thành phần nguyên tố; CTĐGN chỉ cho tỉ lệ.`,
  },
  {
    id: 76,
    q: r`Xác định công thức cấu tạo thu gọn của hợp chất sau:`,
    fig: "q76",
    opts: [r`{{NH2CH2CH2CHO}}.`, r`{{NH2CH2CHO}}.`, r`{{NH2CH2CH2COOH}}.`, r`{{NH2C2H4CHO}}.`],
    ans: 0,
    exp: r`Đọc từ trái sang phải:
• N có 2 nguyên tử H → nhóm **–NH₂**.
• Hai carbon tiếp theo mỗi C có 2 H → **–CH₂–CH₂–**.
• C cuối cùng gắn 1 H và liên kết đôi với O → nhóm **–CHO** (aldehyde).
→ {{H2N-CH2-CH2-CHO}} hay {{NH2CH2CH2CHO}} (công thức phân tử {{C3H7NO}}).
• B thiếu 1 nhóm CH₂; C có nhóm –COOH (2 O); D là cách viết gộp {{C2H4}} nên không thể hiện thứ tự liên kết của từng C.`,
  },
  {
    id: 77,
    q: r`Đồng phân là`,
    opts: [
      "những hợp chất có cùng phân tử khối nhưng có cấu tạo hóa học khác nhau.",
      "những chất khác nhau nhưng có cùng công thức phân tử.",
      "những hợp chất có cùng công thức phân tử nhưng có tính chất hóa học khác nhau.",
      "những hợp chất có cùng công thức phân tử nhưng có cấu tạo hóa học khác nhau.",
    ],
    ans: 1,
    exp: r`Đồng phân là **những chất khác nhau nhưng có cùng công thức phân tử** → nội dung **đáp án B**.
Ví dụ: {{C2H6O}} có {{CH3CH2OH}} (ethanol) và {{CH3OCH3}} (dimethyl ether) là hai chất khác nhau nhưng cùng công thức phân tử, nên là hai đồng phân của nhau.
• A sai: cùng phân tử khối chưa chắc cùng công thức phân tử (vd {{C3H8}} và {{CO2}} đều M = 44).
• C sai: đồng phân khác nhau về **cấu tạo** nên tính chất khác nhau; không thể lấy "khác tính chất hóa học" làm định nghĩa.
• D sai: phương án này thêm điều kiện **cấu tạo hóa học khác nhau**, không phải nội dung định nghĩa được chọn.`,
  },
  {
    id: 78,
    q: r`Chất nào sau đây là đồng đẳng của {{CH#CH}}?`,
    opts: [r`{{CH2=C=CH2}}.`, r`{{CH2=CH-CH=CH2}}.`, r`{{CH#C-CH3}}.`, r`{{CH2=CH2}}.`],
    ans: 2,
    exp: r`**Đồng đẳng**: cấu tạo và tính chất tương tự, hơn kém nhau một hay nhiều nhóm {{CH2}}.
{{CH#CH}} ($C_2H_2$) là alkyne (1 liên kết ba). {{CH#C-CH3}} ($C_3H_4$) cũng là alkyne, hơn 1 nhóm {{CH2}} → đồng đẳng ✔.
• {{CH2=C=CH2}} ($C_3H_4$) là đồng phân của propyne.
• {{CH2=CH-CH=CH2}} ($C_4H_6$): diene; {{CH2=CH2}}: alkene → khác dãy.`,
  },
  {
    id: 79,
    q: r`Công thức thu gọn nào sau đây tương ứng với công thức phân tử {{C3H4O2}}?`,
    opts: [r`{{CH3COOCH3}}.`, r`{{CH2=CH-COOH}}.`, r`{{HCOOCH2CH3}}.`, r`{{CH#C-COOH}}.`],
    ans: 1,
    exp: r`Đếm nguyên tử:
• {{CH2=CH-COOH}}: C = 3, H = 2 + 1 + 1 = 4, O = 2 → {{C3H4O2}} ✔ (acrylic acid).
• {{CH3COOCH3}}: {{C3H6O2}}. • {{HCOOCH2CH3}}: {{C3H6O2}}. • {{CH#C-COOH}}: {{C3H2O2}}.`,
  },
  {
    id: 80,
    q: r`Công thức cấu tạo nào dưới đây là đồng phân của {{CH3CH2COOH}}?`,
    opts: [r`{{CH2=CH-COOCH3}}.`, r`{{HOCH2CH2CHO}}.`, r`{{CH3COOCH=CH2}}.`, r`{{CH3CH2COCH3}}.`],
    ans: 1,
    exp: r`{{CH3CH2COOH}} (propionic acid) có công thức phân tử {{C3H6O2}}. Ta tìm chất có cùng {{C3H6O2}}:
• {{HOCH2CH2CHO}}: C = 3, H = 2+2+1+1 = 6, O = 2 → {{C3H6O2}} ✔ (đồng phân).
• {{CH2=CH-COOCH3}}: {{C4H6O2}}.
• {{CH3COOCH=CH2}}: {{C4H6O2}}.
• {{CH3CH2COCH3}}: {{C4H8O}}.`,
  },
];
