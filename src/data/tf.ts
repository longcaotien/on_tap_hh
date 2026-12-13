import type { Tf } from "./types";
const r = String.raw;

export const tfList: Tf[] = [
  {
    id: 1,
    q: "Các nhận xét sau đúng hay sai?",
    items: [
      {
        t: "Ở trạng thái cân bằng, tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch.",
        ans: true,
        exp: r`**Đúng.** Đây là định nghĩa của trạng thái cân bằng: $v_{thuận}=v_{nghịch}$ (≠ 0) nên nồng độ các chất không đổi theo thời gian.`,
      },
      {
        t: "Phản ứng một chiều là phản ứng luôn xảy ra không hoàn toàn.",
        ans: false,
        exp: r`**Sai.** Phản ứng một chiều chỉ xảy ra theo **một chiều** và thường xảy ra **hoàn toàn** (chất phản ứng hết). Phản ứng thuận nghịch mới là phản ứng xảy ra không hoàn toàn.`,
      },
      {
        t: "Hằng số cân bằng $K_C$ của một phản ứng thuận nghịch phụ thuộc vào nồng độ, nhiệt độ, áp suất.",
        ans: false,
        exp: r`**Sai.** $K_C$ chỉ phụ thuộc vào **bản chất phản ứng** và **nhiệt độ**. Nồng độ, áp suất chỉ làm chuyển dịch cân bằng, không làm đổi $K_C$.`,
      },
      {
        t: "Trong phản ứng thuận nghịch, các chất sản phẩm có thể phản ứng với nhau để tạo thành chất đầu.",
        ans: true,
        exp: r`**Đúng.** Phản ứng thuận nghịch xảy ra theo cả hai chiều: {{A + B <=> C + D}}, sản phẩm C, D có thể phản ứng ngược lại tạo A, B.`,
      },
    ],
  },
  {
    id: 2,
    q: "Các phát biểu sau đây đúng hay sai?",
    items: [
      {
        t: "Dung dịch muối trung hoà luôn có pH = 7.",
        ans: false,
        exp: r`**Sai.** "Muối trung hòa" là muối không còn H có thể phân li ra {{H+}}; pH vẫn phụ thuộc sự thủy phân. Ví dụ {{Na2CO3}} (pH > 7), {{NH4Cl}} (pH < 7).`,
      },
      {
        t: "Dung dịch muối ăn, đường, giấm ăn đều có khả năng dẫn điện.",
        ans: false,
        exp: r`**Sai.** Muối ăn ({{NaCl}}) và giấm ăn ({{CH3COOH}}) dẫn điện vì điện li ra ion; **đường** ({{C12H22O11}}) là chất không điện li nên dung dịch **không dẫn điện**.`,
      },
      {
        t: "Theo thuyết Bronsted-Lowry các ion {{HCO3-}}, {{HS-}}, {{HSO4-}}, {{HSO3-}} lưỡng tính vì vừa có khả năng cho vừa có khả năng nhận proton {{H+}}.",
        ans: false,
        exp: r`**Sai.** {{HSO4-}} là ion có tính acid mạnh (chỉ cho {{H+}}: {{HSO4- -> H+ + SO4^2-}}), {{SO4^2-}} là base cực yếu không nhận {{H+}} → {{HSO4-}} **không lưỡng tính**. Còn {{HCO3-}}, {{HS-}}, {{HSO3-}} thì lưỡng tính.`,
      },
      {
        t: "Trong số các dung dịch: {{Na2CO3}}, {{KCl}}, {{CH3COONa}}, {{NH4Cl}}, {{KHSO4}}, {{C6H5ONa}}, có 3 dung dịch có pH > 7.",
        ans: true,
        exp: r`**Đúng.** Xét môi trường:
• pH > 7 (gốc acid yếu thủy phân tạo {{OH-}}): {{Na2CO3}}, {{CH3COONa}}, {{C6H5ONa}} → **3 chất**.
• {{KCl}}: trung tính.
• {{NH4Cl}}: acid yếu (do {{NH4+}}), {{KHSO4}}: acid mạnh (cho {{H+}}).`,
      },
    ],
  },
  {
    id: 3,
    q: "Các mệnh đề sau đúng hay sai?",
    items: [
      {
        t: "Cân bằng hoá học là cân bằng động.",
        ans: true,
        exp: r`**Đúng.** Ở trạng thái cân bằng phản ứng thuận và nghịch **vẫn diễn ra** với tốc độ bằng nhau, nên gọi là cân bằng động.`,
      },
      {
        t: "Dung dịch có pH càng lớn thì tính acid càng mạnh.",
        ans: false,
        exp: r`**Sai.** pH càng **nhỏ** thì tính acid càng mạnh ($pH=-\lg[H^+]$). pH càng lớn thì tính base càng mạnh.`,
      },
      {
        t: "Khi cho phenolphthalein vào nước cốt chanh thì dung dịch sẽ chuyển sang màu hồng.",
        ans: false,
        exp: r`**Sai.** Nước cốt chanh có acid citric (pH ≈ 2–3), môi trường acid nên phenolphthalein **không màu**. Chỉ hóa hồng trong môi trường base.`,
      },
      {
        t: "Đất chua là các loại đất có chứa nhiều ion {{Al^3+}}, {{Fe^3+}} có giá trị pH rất cao.",
        ans: false,
        exp: r`**Sai.** {{Al^3+}}, {{Fe^3+}} thủy phân tạo {{H+}}: {{Al^3+ + H2O <=> Al(OH)^2+ + H+}} → đất có tính acid, **pH thấp** (thường < 6,5). Người ta bón vôi ({{CaO}}, {{Ca(OH)2}}) để khử chua.`,
      },
    ],
  },
  {
    id: 4,
    q: "Các phát biểu dưới đây là đúng hay sai?",
    labels: ["a", "b", "d", "e"],
    items: [
      {
        t: "Hầu hết các muối ammonium đều là chất điện li yếu.",
        ans: false,
        exp: r`**Sai.** Hầu hết muối ammonium **tan tốt** và là chất điện li **mạnh**: {{NH4Cl -> NH4+ + Cl-}}.`,
      },
      {
        t: "Các muối ammonium đều kém bền nhiệt.",
        ans: true,
        exp: r`**Đúng.** Muối ammonium dễ bị nhiệt phân. Ví dụ: {{NH4Cl ->[t°C] NH3 ^ + HCl ^}}; {{(NH4)2CO3 ->[t°C] 2NH3 ^ + CO2 ^ + H2O ^}}.`,
      },
      {
        t: "Nhiệt phân muối ammonium luôn tạo ra khí ammonia.",
        ans: false,
        exp: r`**Sai.** Muối của acid có tính oxi hóa (gốc {{NO2-}}, {{NO3-}}) không tạo {{NH3}}:
{{NH4NO2 ->[t°C] N2 ^ + 2H2O}} ;  {{NH4NO3 ->[t°C] N2O ^ + 2H2O}}`,
      },
      {
        t: "Dung dịch ammonia thể hiện tính base yếu.",
        ans: true,
        exp: r`**Đúng.** {{NH3 + H2O <=> NH4+ + OH-}} ($K_b\approx1{,}8\times10^{-5}$) – chỉ điện li một phần → base yếu.`,
      },
    ],
  },
  {
    id: 5,
    q: "Cho các phát biểu về nitrogen, phát biểu nào đúng, phát biểu nào sai?",
    items: [
      {
        t: "Trong hợp chất, các số oxi hóa thường gặp của nguyên tố nitrogen là −3, 0, +4, +5.",
        ans: false,
        exp: r`**Sai.** Số oxi hóa **0** là của đơn chất {{N2}}, không phải "trong hợp chất". Trong hợp chất N thường có −3, +1, +2, +3, +4, +5 (vd {{NH3}}, {{N2O}}, {{NO}}, {{HNO2}}, {{NO2}}, {{HNO3}}).`,
      },
      {
        t: "Khí nitrogen kém hoạt động hóa học ở nhiệt độ thường.",
        ans: true,
        exp: r`**Đúng.** Do liên kết ba N≡N rất bền (945 kJ/mol).`,
      },
      {
        t: "Nitrogen là phi kim tương đối hoạt động ở nhiệt độ cao.",
        ans: true,
        exp: r`**Đúng.** Ở nhiệt độ cao nitrogen phản ứng với {{H2}}, {{O2}}, kim loại (Mg, Ca, Li…).`,
      },
      {
        t: "Trong tự nhiên, nitrogen chỉ tồn tại ở dạng đơn chất.",
        ans: false,
        exp: r`**Sai.** Nitrogen tồn tại cả dạng đơn chất ({{N2}} chiếm ~78 % không khí) và hợp chất (protein, nitrate trong đất, diêm tiêu Chile {{NaNO3}}…).`,
      },
      {
        t: "Nitrogen là chất khí, không màu, tan ít trong nước.",
        ans: true,
        exp: r`**Đúng.** {{N2}} không màu, không mùi, hầu như không tan trong nước, nhẹ hơn không khí một chút (M = 28).`,
      },
    ],
  },
  {
    id: 6,
    q: "Cho các phát biểu sau về sulfuric acid, phát biểu nào đúng, phát biểu nào sai?",
    items: [
      {
        t: "Sulfuric acid là chất lỏng, sánh như dầu, không màu, không bay hơi.",
        ans: true,
        exp: r`**Đúng.** {{H2SO4}} đặc có khối lượng riêng lớn (≈ 1,84 g/mL), nhiệt độ sôi cao (≈ 338 °C) nên không bay hơi ở điều kiện thường.`,
      },
      {
        t: "Sulfuric acid tan vô hạn trong nước và tỏa rất nhiều nhiệt.",
        ans: true,
        exp: r`**Đúng.** Quá trình hòa tan {{H2SO4}} đặc vào nước tỏa nhiệt rất mạnh.`,
      },
      {
        t: "Khi pha loãng sulfuric acid đặc, ta cho nhanh nước vào acid và khuấy nhẹ.",
        ans: false,
        exp: r`**Sai.** Phải rót **từ từ acid vào nước** và khuấy nhẹ ("**acid vào nước, không ngược lại**"). Nước nhẹ hơn nổi lên trên acid, nếu cho nước vào acid đặc sẽ sôi bắn tung tóe gây bỏng nặng.`,
      },
      {
        t: "Sulfuric acid đặc có tính háo nước, da thịt tiếp xúc với nó sẽ gây bỏng nặng.",
        ans: true,
        exp: r`**Đúng.** {{H2SO4}} đặc hút nước mạnh, làm than hóa các hợp chất hữu cơ (da, vải, đường) → bỏng nặng.`,
      },
    ],
  },
  {
    id: 7,
    q: "Các phát biểu dưới đây là đúng hay sai?",
    items: [
      {
        t: "(1) Ngâm hoa quả làm siro thuộc phương pháp chiết.",
        ans: true,
        exp: r`**Đúng.** Đường (dung môi) rút chất hòa tan từ hoa quả rắn → chiết lỏng – rắn.`,
      },
      {
        t: "(2) Làm đường từ mía thuộc phương pháp chưng cất.",
        ans: false,
        exp: r`**Sai.** Làm đường từ mía thuộc phương pháp **kết tinh** (cô đặc nước mía rồi để đường kết tinh).`,
      },
      {
        t: "(3) Nấu rượu uống thuộc phương pháp kết tinh.",
        ans: false,
        exp: r`**Sai.** Nấu rượu là **chưng cất**: ethanol sôi (78 °C) thấp hơn nước (100 °C), bay hơi trước rồi ngưng tụ.`,
      },
      {
        t: "(4) Quá trình làm muối ăn từ nước biển là phương pháp kết tinh.",
        ans: true,
        exp: r`**Đúng.** Nước biển được phơi nắng, nước bay hơi, muối {{NaCl}} kết tinh.`,
      },
    ],
  },
  {
    id: 8,
    q: "Các phát biểu dưới đây là đúng hay sai?",
    items: [
      {
        t: "(1) Ethanol ({{C2H5OH}}) và dimethyl ether ({{CH3OCH3}}) có cùng công thức đơn giản nhất.",
        ans: true,
        exp: r`**Đúng.** Cả hai đều có công thức phân tử {{C2H6O}} (đồng phân) nên cùng công thức đơn giản nhất {{C2H6O}} (tỉ lệ 2 : 6 : 1 đã tối giản).`,
      },
      {
        t: "(2) Công thức tổng quát cho biết tỉ lệ số nguyên tử của các nguyên tố có trong phân tử.",
        ans: false,
        exp: r`**Sai.** Công thức tổng quát (vd $C_xH_yO_z$) chỉ cho biết **thành phần nguyên tố**. Tỉ lệ số nguyên tử là của công thức đơn giản nhất.`,
      },
      {
        t: "(3) {{C2H5OH}} có công thức phân tử trùng với công thức đơn giản nhất.",
        ans: true,
        exp: r`**Đúng.** {{C2H6O}}: tỉ lệ C : H : O = 2 : 6 : 1 không rút gọn được nữa.`,
      },
      {
        t: "(4) Công thức phân tử cho biết số lượng và thứ tự liên kết giữa các nguyên tử trong phân tử.",
        ans: false,
        exp: r`**Sai.** Công thức phân tử chỉ cho biết **số lượng** nguyên tử. **Thứ tự liên kết** thể hiện ở **công thức cấu tạo**.`,
      },
    ],
  },
  {
    id: 9,
    q: "Các phát biểu sau đúng hay sai?",
    items: [
      {
        t: "Khí {{SO2}} có thể được hấp thụ bởi nước để tạo thành sulfuric acid ({{H2SO4}}).",
        ans: false,
        exp: r`**Sai.** {{SO2}} + nước chỉ tạo **sulfurous acid** (acid yếu, không bền): {{SO2 + H2O <=> H2SO3}}. Muốn tạo {{H2SO4}} phải oxi hóa {{SO2}} → {{SO3}} rồi hấp thụ.`,
      },
      {
        t: "Sulfur là một kim loại màu vàng không tan trong nước.",
        ans: false,
        exp: r`**Sai.** Sulfur là **phi kim**, chất rắn màu vàng, không tan trong nước.`,
      },
      {
        t: "Al, Fe bị thụ động hoá với acid {{H2SO4}} đặc nguội.",
        ans: true,
        exp: r`**Đúng.** Al, Fe, Cr bị phủ lớp oxide bền, mỏng → không phản ứng với {{H2SO4}} đặc nguội (và {{HNO3}} đặc nguội). Vì vậy có thể chuyên chở {{H2SO4}} đặc bằng thùng sắt, nhôm.`,
      },
      {
        t: "Để nhận ra sự có mặt của ion sulfate trong dung dịch, người ta thường dùng dung dịch {{Ba^2+}}.",
        ans: true,
        exp: r`**Đúng.** {{Ba^2+ + SO4^2- -> BaSO4 v}} (kết tủa trắng, không tan trong acid).`,
      },
    ],
  },
  {
    id: 10,
    q: "Các phát biểu sau đúng hay sai?",
    items: [
      {
        t: "Những hợp chất hữu cơ khác nhau có cùng phân tử khối là đồng phân của nhau.",
        ans: false,
        exp: r`**Sai.** Đồng phân phải cùng **công thức phân tử**, không chỉ cùng phân tử khối (vd {{C2H6O}} và {{CH2O2}} cùng M = 46 nhưng không phải đồng phân).`,
      },
      {
        t: "Trong thành phần hợp chất hữu cơ nhất thiết phải có carbon và hydrogen.",
        ans: false,
        exp: r`**Sai.** Nhất thiết phải có **C**, còn H thì không bắt buộc, ví dụ {{CCl4}}, {{C2Cl6}}.`,
      },
      {
        t: "Phản ứng hữu cơ thường xảy ra nhanh và không theo một hướng nhất định.",
        ans: false,
        exp: r`**Sai.** Phản ứng hữu cơ thường xảy ra **chậm** (và không hoàn toàn, không theo một hướng nhất định).`,
      },
      {
        t: "Cho các chất sau: {{CH4}}, {{HCN}}, {{CO}}, {{CH3-CH=CH2}}, {{CH3CHO}}, {{HCOONa}}, {{CCl4}} và {{Al4C3}}. Số hợp chất hữu cơ là 5.",
        ans: true,
        exp: r`**Đúng.** Hợp chất hữu cơ: {{CH4}}, {{CH3-CH=CH2}}, {{CH3CHO}}, {{HCOONa}}, {{CCl4}} → **5 chất**.
Vô cơ: {{HCN}} (cyanide), {{CO}} (oxide), {{Al4C3}} (carbide).`,
      },
    ],
  },
];
