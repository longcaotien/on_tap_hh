import type { Mcq } from "./types";
const r = String.raw;

export const mcqA: Mcq[] = [
  {
    id: 1,
    q: r`Phosphorus (V) chloride bị phân huỷ ở nhiệt độ cao thành phosphorus (III) chloride theo phương trình: {{PCl5(g) <=> PCl3(g) + Cl2(g)}}. Đồ thị nào biểu diễn đúng nhất sự biến đổi sản lượng chlorine khi tăng áp suất ở trạng thái cân bằng?`,
    opts: ["@graph:A", "@graph:B", "@graph:C", "@graph:D"],
    ans: 2,
    exp: r`**Bước 1 – Đếm số mol khí:** vế trái có 1 mol khí ({{PCl5}}), vế phải có 2 mol khí ({{PCl3 + Cl2}}).
**Bước 2 – Le Chatelier:** tăng áp suất thì cân bằng chuyển dịch theo chiều **giảm số mol khí** → chiều **nghịch**.
**Bước 3 – Kết luận:** {{Cl2}} bị tiêu thụ nên sản lượng {{Cl2}} **giảm dần** khi áp suất tăng → đồ thị **C** (đường đi xuống).
• A (đi lên) sai – ứng với trường hợp giảm áp suất.
• B (nằm ngang) chỉ đúng khi số mol khí hai vế bằng nhau.
• D (có cực đại) không phù hợp với cân bằng này.`,
    expFig: "graph:C",
  },
  {
    id: 2,
    q: r`Cho phản ứng hoá học sau: {{Br2(g) + H2(g) <=> 2HBr(g)}}. Biểu thức hằng số cân bằng ($K_C$) của phản ứng trên là`,
    opts: [
      r`$K_C=\dfrac{2[HBr]}{[Br_2][H_2]}$`,
      r`$K_C=\dfrac{[HBr]^2}{[H_2][Br_2]}$`,
      r`$K_C=\dfrac{[H_2][Br_2]}{[HBr]^2}$`,
      r`$K_C=\dfrac{[H_2][Br_2]}{2[HBr]}$`,
    ],
    ans: 1,
    exp: r`Với phản ứng tổng quát $aA+bB \rightleftharpoons cC+dD$:
$$K_C=\dfrac{[C]^c\,[D]^d}{[A]^a\,[B]^b}$$
Sản phẩm ở **tử số**, chất đầu ở **mẫu số**, **hệ số cân bằng là số mũ** (không phải hệ số nhân).
Ở đây hệ số của HBr là 2 → $[HBr]^2$. Vậy đáp án **B**. A, D sai vì đưa hệ số 2 thành số nhân; C bị đảo tử – mẫu.`,
  },
  {
    id: 3,
    q: r`Cho phản ứng hoá học sau: {{3Fe(s) + 4H2O(g) <=> Fe3O4(s) + 4H2(g)}}. Biểu thức hằng số cân bằng của phản ứng trên là`,
    opts: [
      r`$K_C=\dfrac{[H_2]^4[Fe_3O_4]}{[H_2O]^4[Fe]^3}$`,
      r`$K_C=\dfrac{[H_2]^4}{[H_2O]^4}$`,
      r`$K_C=\dfrac{4[H_2]}{4[H_2O]}$`,
      r`$K_C=\dfrac{4[H_2][Fe_3O_4]}{4[H_2O]3[Fe]}$`,
    ],
    ans: 1,
    exp: r`Đây là cân bằng **dị thể** (có chất rắn). Nồng độ chất rắn coi như không đổi nên **không viết** trong biểu thức $K_C$.
Chỉ còn các chất khí: {{H2}} (sản phẩm) và {{H2O}} (chất đầu), mỗi chất có hệ số 4 → số mũ 4:
$$K_C=\dfrac{[H_2]^4}{[H_2O]^4}$$
→ đáp án **B**. A, D sai vì có {{Fe}}, {{Fe3O4}} (rắn); C sai vì hệ số phải là số mũ.`,
  },
  {
    id: 4,
    q: r`Cho cân bằng hóa học: {{H2(g) + I2(g) <=> 2HI(g)}}; $\Delta H>0$. Cân bằng không bị chuyển dịch khi`,
    opts: ["tăng nhiệt độ của hệ.", "giảm nồng độ HI.", "tăng nồng độ H₂.", "giảm áp suất chung của hệ."],
    ans: 3,
    exp: r`Tổng số mol khí hai vế bằng nhau (2 = 2) nên **áp suất không ảnh hưởng** đến cân bằng.
• A: phản ứng thu nhiệt ($\Delta H>0$) → tăng nhiệt độ làm cân bằng chuyển sang **thuận**.
• B: giảm nồng độ HI → chuyển sang **thuận**.
• C: tăng nồng độ {{H2}} → chuyển sang **thuận**.
• D: giảm áp suất → **không chuyển dịch**. ✔`,
  },
  {
    id: 5,
    q: r`Phản ứng: {{2SO2 + O2 <=> 2SO3}}; $\Delta H<0$. Khi giảm nhiệt độ và khi giảm áp suất thì cân bằng của phản ứng trên chuyển dịch tương ứng là:`,
    opts: ["Thuận và thuận.", "Thuận và nghịch.", "Nghịch và nghịch.", "Nghịch và thuận."],
    ans: 1,
    exp: r`• **Giảm nhiệt độ:** cân bằng chuyển theo chiều **tỏa nhiệt**. Phản ứng thuận có $\Delta H<0$ (tỏa nhiệt) → chuyển sang **thuận**.
• **Giảm áp suất:** cân bằng chuyển theo chiều **tăng số mol khí**. Vế trái có $2+1=3$ mol khí, vế phải có 2 mol khí → chuyển sang **nghịch**.
→ Thuận và nghịch → **B**.`,
  },
  {
    id: 6,
    q: r`Chất nào sau đây thuộc loại chất điện li mạnh?`,
    opts: [r`{{Fe(OH)3}}`, r`{{CH3OH}}`, r`{{H2O}}`, r`{{NaNO3}}`],
    ans: 3,
    exp: r`Chất điện li mạnh: acid mạnh, base mạnh, **hầu hết các muối tan**.
• {{NaNO3}} là muối tan → điện li hoàn toàn ✔.
• {{Fe(OH)3}} là base **không tan**, điện li rất yếu.
• {{CH3OH}} (alcohol) **không điện li**.
• {{H2O}} điện li rất yếu.`,
  },
  {
    id: 7,
    q: r`Phương trình điện li nào sau đây biểu diễn đúng?`,
    opts: [
      r`{{NaOH <=> Na+ + OH-}}`,
      r`{{HClO -> H+ + ClO-}}`,
      r`{{Al2(SO4)3 -> 2Al^3+ + 3SO4^2-}}`,
      r`{{NH4Cl <=> NH4+ + Cl-}}`,
    ],
    ans: 2,
    exp: r`• Chất điện li **mạnh** dùng mũi tên một chiều $\to$; chất điện li **yếu** dùng $\rightleftharpoons$.
• A sai: {{NaOH}} là base mạnh → phải dùng $\to$.
• B sai: {{HClO}} là acid yếu → phải dùng $\rightleftharpoons$.
• D sai: {{NH4Cl}} là muối tan → dùng $\to$.
• C đúng: {{Al2(SO4)3}} điện li hoàn toàn, cân bằng số nguyên tử: 2 Al, 3 {{SO4}}. ✔`,
  },
  {
    id: 8,
    q: r`Theo thuyết Bronsted, chất nào sau đây chỉ là acid?`,
    opts: [r`{{HCl}}`, r`{{HS-}}`, r`{{HCO3-}}`, r`{{NH3}}`],
    ans: 0,
    exp: r`Theo Bronsted: **acid** là chất cho proton ($H^+$), **base** là chất nhận proton.
• {{HCl}} chỉ cho $H^+$ ({{HCl + H2O -> H3O+ + Cl-}}); {{Cl-}} là base cực yếu, không nhận $H^+$ → **chỉ là acid** ✔.
• {{HS-}}, {{HCO3-}}: vừa cho vừa nhận $H^+$ → **lưỡng tính**.
• {{NH3}}: nhận $H^+$ tạo {{NH4+}} → **base**.`,
  },
  {
    id: 9,
    q: r`Trong dung dịch nước, cation kim loại mạnh, gốc acid mạnh không bị thuỷ phân, còn cation kim loại trung bình và yếu bị thuỷ phân tạo môi trường acid, gốc acid yếu bị thuỷ phân tạo môi trường base. Dung dịch muối nào sau đây có pH < 7?`,
    opts: [r`{{FeCl3}}`, r`{{KCl}}`, r`{{Na2CO3}}`, r`{{Na2SO4}}`],
    ans: 0,
    exp: r`• {{FeCl3}}: cation {{Fe^3+}} (kim loại yếu) thủy phân: {{Fe^3+ + H2O <=> Fe(OH)^2+ + H+}} → môi trường **acid**, pH < 7 ✔.
• {{KCl}}, {{Na2SO4}}: tạo từ base mạnh + acid mạnh → trung tính (pH = 7).
• {{Na2CO3}}: gốc {{CO3^2-}} thủy phân tạo {{OH-}} → môi trường **base** (pH > 7).`,
  },
  {
    id: 10,
    q: r`Các dung dịch {{NaCl}}, {{NaOH}}, {{NH3}}, {{Ba(OH)2}} có cùng nồng độ mol, dung dịch có pH lớn nhất là`,
    opts: [r`{{NaOH}}.`, r`{{Ba(OH)2}}.`, r`{{NH3}}.`, r`{{NaCl}}.`],
    ans: 1,
    exp: r`Giả sử nồng độ mỗi chất là $C$:
• {{NaCl}}: trung tính, pH = 7.
• {{NH3}}: base yếu → $[OH^-]\ll C$.
• {{NaOH}}: $[OH^-]=C$.
• {{Ba(OH)2}}: $[OH^-]=2C$ (cho 2 nhóm OH) → **lớn nhất** → pH lớn nhất ✔.`,
  },
  {
    id: 11,
    q: r`Công thức hóa học của diêm tiêu Chile là`,
    opts: [r`{{Ca(NO3)2}}.`, r`{{NH4NO3}}.`, r`{{NH4Cl}}.`, r`{{NaNO3}}.`],
    ans: 3,
    exp: r`Diêm tiêu Chile (nitratine) là **sodium nitrate** {{NaNO3}}, mỏ lớn ở Chile.
• {{Ca(NO3)2}}: calcium nitrate; {{NH4NO3}}: ammonium nitrate (đạm 2 lá); {{NH4Cl}}: ammonium chloride.`,
  },
  {
    id: 12,
    q: r`Số oxi hoá thấp nhất và cao nhất của nguyên tử nitrogen lần lượt là`,
    opts: ["0 và +5.", "−3 và 0.", "−3 và +5.", "−2 và +4."],
    ans: 2,
    exp: r`Nitrogen có 5 electron lớp ngoài cùng ($2s^22p^3$):
• Nhận thêm 3 electron → số oxi hóa thấp nhất **−3** (trong {{NH3}}).
• Nhường tối đa 5 electron → số oxi hóa cao nhất **+5** (trong {{HNO3}}).`,
  },
  {
    id: 13,
    q: r`Phân tử nitrogen có cấu tạo là`,
    opts: [r`N=N.`, r`N≡N.`, r`N–N.`, r`N→N.`],
    ans: 1,
    expFig: "n2",
    exp: r`Mỗi nguyên tử N có 5 electron hóa trị, cần thêm 3 electron để bền → hai nguyên tử góp chung **3 cặp electron** tạo **liên kết ba** N≡N (1 liên kết σ + 2 liên kết π).
Liên kết ba rất bền (năng lượng liên kết ≈ 945 kJ/mol) → nitrogen **trơ** ở nhiệt độ thường.`,
  },
  {
    id: 14,
    q: r`Trong những cơn mưa dông kèm sấm sét, nitrogen kết hợp trực tiếp với oxygen tạo thành sản phẩm là`,
    opts: [r`{{NO}}.`, r`{{N2O}}.`, r`{{NH3}}.`, r`{{NO2}}.`],
    ans: 0,
    exp: r`Tia lửa điện (sét) cung cấp năng lượng (~3000 °C) cho phản ứng:
{{N2 + O2 <=>[tia lửa điện] 2NO}}
{{NO}} tiếp tục bị oxi hóa thành {{NO2}} rồi tạo {{HNO3}}, theo mưa rơi xuống đất thành đạm tự nhiên. Sản phẩm trực tiếp là **NO**.`,
  },
  {
    id: 15,
    q: r`Nitrogen thể hiện tính khử trong phản ứng nào sau đây?`,
    opts: [
      r`{{N2 + O2 <=>[t°C] 2NO}}.`,
      r`{{N2 + 3H2 <=>[t°C, p, xt] 2NH3}}.`,
      r`{{3Ca + N2 ->[t°C] Ca3N2}}.`,
      r`{{3Mg + N2 ->[t°C] Mg3N2}}.`,
    ],
    ans: 0,
    exp: r`Tính khử = **nhường electron** = số oxi hóa **tăng**.
• A: $\overset{0}{N_2}+O_2\rightleftharpoons 2\overset{+2}{N}O$ → N tăng 0 → +2 ⇒ **khử** ✔.
• B: $\overset{0}{N_2}\to \overset{-3}{N}H_3$ → giảm ⇒ tính oxi hóa.
• C, D: $\overset{0}{N_2}\to \overset{-3}{N}$ trong nitride → giảm ⇒ tính oxi hóa.
Nitrogen chỉ thể hiện tính khử khi tác dụng với nguyên tố **độ âm điện lớn hơn** (O, F).`,
  },
  {
    id: 16,
    q: r`Cho sơ đồ chuyển hoá nitrogen trong khí quyển thành phân đạm:
{{N2 ->[+O2] NO ->[+O2] NO2 ->[+O2, +H2O] HNO3 -> NO3-}}
Số phản ứng thuộc loại oxi hoá – khử trong sơ đồ là`,
    opts: ["3.", "1.", "4.", "2."],
    ans: 0,
    exp: r`Xét số oxi hóa của N: $\overset{0}{N_2}\to\overset{+2}{N}O\to\overset{+4}{N}O_2\to H\overset{+5}{N}O_3\to\overset{+5}{N}O_3^-$
• {{N2 -> NO}}: 0 → +2 ✔ oxi hóa – khử.
• {{NO -> NO2}}: +2 → +4 ✔.
• {{NO2 -> HNO3}}: +4 → +5 ✔ ({{4NO2 + O2 + 2H2O -> 4HNO3}}).
• {{HNO3 -> NO3-}}: +5 → +5, chỉ là **điện li**, không phải oxi hóa – khử ✘.
→ Có **3** phản ứng oxi hóa – khử.`,
  },
  {
    id: 17,
    q: r`Hình vẽ dưới đây mô phỏng thí nghiệm chứng minh tính chất vật lí của nitrogen. Thí nghiệm này chứng minh nitrogen`,
    fig: "candle",
    opts: ["là một chất khí.", "duy trì sự sống và sự cháy.", "không duy trì sự cháy.", "chiếm 78,1% thể tích không khí."],
    ans: 2,
    exp: r`Nến đang cháy trong không khí được đưa vào bình chứa đầy {{N2}} (đậy kín): ngọn lửa **tắt dần** vì thiếu {{O2}}.
→ Thí nghiệm chứng minh nitrogen **không duy trì sự cháy** (và sự sống).
Các ý A, D đúng về kiến thức nhưng **không được thể hiện** qua thí nghiệm này.`,
  },
  {
    id: 18,
    q: r`Khi rút xăng, dầu ra khỏi các bồn chứa, người ta thường bơm khí nitrogen để thay thế hoàn toàn hoặc một phần không khí làm giảm nồng độ oxygen để giảm nguy cơ cháy nổ. Tính chất nào sau đây của nitrogen được sử dụng trong trường hợp trên?`,
    opts: [
      "Nitrogen chiếm 78% thể tích không khí.",
      "Nitrogen trơ về mặt hóa học ở nhiệt độ thường.",
      "Nitrogen tác dụng được với oxygen ở nhiệt độ thường.",
      "Nitrogen có tính oxi hóa mạnh ở điều kiện thường.",
    ],
    ans: 1,
    exp: r`Nitrogen có liên kết ba N≡N rất bền nên **trơ về mặt hóa học ở nhiệt độ thường**: không cháy, không tác dụng với xăng dầu hay {{O2}}. Vì vậy dùng {{N2}} làm "khí bảo vệ" đuổi {{O2}} ra khỏi bồn chứa → chống cháy nổ.
• C sai: {{N2}} chỉ phản ứng với {{O2}} ở ~3000 °C hoặc tia lửa điện.
• D sai: ở điều kiện thường {{N2}} không thể hiện tính oxi hóa mạnh.`,
  },
  {
    id: 19,
    q: r`Xét cân bằng hóa học: {{NH3 + H2O <=> NH4+ + OH-}}. Cân bằng sẽ chuyển dịch theo chiều thuận khi cho thêm vài giọt dung dịch nào sau đây?`,
    opts: [r`{{NH4Cl}}.`, r`{{NaOH}}.`, r`{{HCl}}.`, r`{{NaCl}}.`],
    ans: 2,
    exp: r`Muốn cân bằng chuyển sang **thuận** cần **giảm nồng độ sản phẩm** ({{NH4+}} hoặc {{OH-}}).
• {{HCl}} → {{H+}} trung hòa {{OH-}} ({{H+ + OH- -> H2O}}) làm $[OH^-]$ giảm → **thuận** ✔.
• {{NH4Cl}} cung cấp {{NH4+}} → nghịch.
• {{NaOH}} cung cấp {{OH-}} → nghịch.
• {{NaCl}}: không ảnh hưởng.`,
  },
  {
    id: 20,
    q: r`Phân tử ammonia có dạng hình học nào sau đây?`,
    opts: ["Chóp tam giác.", "Chữ T.", "Chóp tứ giác.", "Tam giác đều."],
    ans: 0,
    expFig: "nh3",
    exp: r`Nguyên tử N trong {{NH3}} có 3 cặp electron liên kết và **1 cặp electron chưa liên kết** (tổng 4 vùng electron, lai hóa $sp^3$). Cặp electron riêng đẩy các liên kết N–H nên phân tử có dạng **chóp tam giác** (tháp tam giác), góc HNH ≈ 107°, N ở đỉnh.
Nếu không có cặp electron riêng thì mới có dạng tam giác đều (phẳng) như {{BF3}}.`,
  },
  {
    id: 21,
    q: r`Ở trạng thái lỏng nguyên chất, phân tử chất nào sau đây tạo được liên kết hydrogen với nhau?`,
    opts: ["Nitrogen.", "Ammonia.", "Oxygen.", "Hydrogen."],
    ans: 1,
    expFig: "hbond",
    exp: r`Liên kết hydrogen hình thành giữa nguyên tử H **đã liên kết với nguyên tử có độ âm điện lớn** (N, O, F) và nguyên tử N, O, F **còn cặp electron riêng** của phân tử khác.
• {{NH3}}: H–N···:N ✔ (do đó {{NH3}} dễ hóa lỏng, tan tốt trong nước).
• {{N2}}, {{O2}}, {{H2}}: phân tử không phân cực, không có H liên kết với N/O/F → không có liên kết hydrogen.`,
  },
  {
    id: 22,
    q: r`Cho vài giọt dung dịch phenolphthalein vào dung dịch {{NH3}}, phenolphthalein chuyển sang màu nào sau đây?`,
    opts: ["Hồng.", "Xanh.", "Không màu.", "Vàng."],
    ans: 0,
    exp: r`Dung dịch {{NH3}} có tính base yếu: {{NH3 + H2O <=> NH4+ + OH-}} → pH > 7.
Phenolphthalein **không màu** trong môi trường acid/trung tính và **hóa hồng** trong môi trường base (pH ≳ 8,2).`,
  },
  {
    id: 23,
    q: r`Xét cân bằng hóa học: {{NH3 + H2O <=> NH4+ + OH-}}. Hằng số cân bằng ($K_C$) của phản ứng được biểu diễn bằng biểu thức nào sau đây?`,
    opts: [
      r`$K_C=\dfrac{[NH_4^+]\cdot[OH^-]}{[NH_3]}$`,
      r`$K_C=\dfrac{[NH_4^+]\cdot[OH^-]}{[NH_3]\cdot[H_2O]}$`,
      r`$K_C=\dfrac{[NH_4^+]\cdot[OH^-]}{[H_2O]}$`,
      r`$K_C=\dfrac{[NH_4^+]}{[NH_3]}$`,
    ],
    ans: 0,
    exp: r`Trong dung dịch loãng, {{H2O}} là **dung môi**, nồng độ coi như hằng số nên **không đưa vào** biểu thức $K_C$ (gộp vào hằng số). Do đó:
$$K_C=\dfrac{[NH_4^+][OH^-]}{[NH_3]}$$
(đây cũng chính là hằng số phân li base $K_b$ của {{NH3}}).`,
  },
  {
    id: 24,
    q: r`Khi tác dụng với nước và hydrochloric acid, ammonia đóng vai trò là`,
    opts: ["acid.", "base.", "chất oxi hoá.", "chất khử."],
    ans: 1,
    exp: r`• Với nước: {{NH3 + H2O <=> NH4+ + OH-}} ({{NH3}} **nhận** {{H+}} từ {{H2O}}).
• Với {{HCl}}: {{NH3 + HCl -> NH4Cl}} ({{NH3}} nhận {{H+}} từ {{HCl}}).
Cả hai phản ứng số oxi hóa của N giữ nguyên (−3) → không phải oxi hóa – khử. {{NH3}} chỉ **nhận proton** nên đóng vai trò **base**.`,
  },
  {
    id: 25,
    q: r`Phân biệt được dung dịch {{NH4Cl}} và {{NaCl}} bằng thuốc thử là dung dịch`,
    opts: [r`{{KCl}}.`, r`{{KNO3}}.`, r`{{KOH}}.`, r`{{K2SO4}}.`],
    ans: 2,
    exp: r`Dùng kiềm {{KOH}} (đun nhẹ):
• {{NH4Cl + KOH -> KCl + NH3 ^ + H2O}} → có khí **mùi khai** thoát ra (làm xanh quỳ tím ẩm).
• {{NaCl + KOH}}: không phản ứng, không hiện tượng.
Các dung dịch {{KCl}}, {{KNO3}}, {{K2SO4}} không phản ứng với cả hai muối nên không phân biệt được.`,
  },
  {
    id: 26,
    q: r`Nhiệt phân hoàn toàn muối nào sau đây thu được sản phẩm chỉ gồm khí và hơi?`,
    opts: [r`{{NaCl}}.`, r`{{CaCO3}}.`, r`{{KClO3}}.`, r`{{(NH4)2CO3}}.`],
    ans: 3,
    exp: r`{{(NH4)2CO3 ->[t°C] 2NH3 ^ + CO2 ^ + H2O ^}} → toàn bộ là khí và hơi ✔.
• {{NaCl}}: bền nhiệt.
• {{CaCO3 -> CaO + CO2}}: còn lại {{CaO}} rắn.
• {{2KClO3 -> 2KCl + 3O2}}: còn lại {{KCl}} rắn.`,
  },
  {
    id: 27,
    q: r`Cho các tính chất sau của ammonia:
(1) Ammonia tan tốt trong nước.
(2) Ammonia nhẹ hơn không khí.
(3) Dung dịch ammonia có tính base.
Thí nghiệm như hình dưới đây chứng tỏ tính chất nào của ammonia?`,
    fig: "fountain",
    opts: ["(1).", "(3).", "(1), (3).", "(1), (2), (3)."],
    ans: 2,
    exp: r`• **Nước phun lên thành "đài phun"**: {{NH3}} tan rất mạnh trong nước → áp suất trong bình giảm mạnh → nước bị hút lên → chứng tỏ **(1)** ✔.
• **Nước chuyển màu hồng** (có phenolphthalein): dung dịch tạo thành có {{OH-}} → **tính base (3)** ✔.
• Tính chất **(2)** (nhẹ hơn không khí) không thể hiện trong thí nghiệm này.`,
  },
];
