import type { Mcq } from "./types";
const r = String.raw;

export const mcqB: Mcq[] = [
  {
    id: 28,
    q: r`Quá trình đốt cháy hỗn hợp hơi nhiên liệu và không khí trong động cơ khi đánh tia lửa điện sinh ra khí NO, một tác nhân gây ô nhiễm không khí. Tên gọi của NO là`,
    opts: ["ammonia.", "nitrogen dioxide.", "nitrogen monoxide.", "nitrogen."],
    ans: 2,
    exp: r`Tên gọi hợp chất oxide: tiền tố chỉ số nguyên tử + tên nguyên tố + "oxide".
• {{NO}}: **n**itrogen **mono**xide (1 O).
• {{NO2}}: nitrogen **di**oxide (2 O).
• {{NH3}}: ammonia; {{N2}}: nitrogen.
Phản ứng sinh ra: {{N2 + O2 <=>[tia lửa điện] 2NO}}.`,
  },
  {
    id: 29,
    q: r`Cho các nhận định về tính chất hóa học của nitric acid: (1) có tính acid mạnh; (2) có tính acid yếu; (3) có tính oxi hoá mạnh; (4) có tính khử mạnh. Số nhận định đúng là`,
    opts: ["1.", "2.", "3.", "4."],
    ans: 1,
    exp: r`• (1) **Đúng**: {{HNO3}} là acid mạnh, điện li hoàn toàn.
• (2) Sai.
• (3) **Đúng**: N có số oxi hóa +5 (cao nhất) nên {{HNO3}} oxi hóa mạnh (tác dụng với Cu, Ag, C, S…).
• (4) Sai: N(+5) không thể nhường thêm electron nên không có tính khử.
→ Có **2** nhận định đúng.`,
  },
  {
    id: 30,
    q: r`Phân tử nitric acid chứa nguyên tử nitrogen có số oxi hóa cao nhất, nên nitric acid có khả năng nhận electron, thể hiện tính … mạnh. Điền từ thích hợp vào chỗ ….`,
    opts: ["acid.", "base.", "khử.", "oxi hóa."],
    ans: 3,
    exp: r`**Nhận electron** = bị khử = là **chất oxi hóa** → thể hiện tính **oxi hóa** mạnh.
Ví dụ: {{Cu + 4HNO3(đặc) -> Cu(NO3)2 + 2NO2 ^ + 2H2O}}.`,
  },
  {
    id: 31,
    q: r`Acid nào sau đây thể hiện tính oxi hoá mạnh khi tác dụng với chất khử?`,
    opts: [r`{{HCl}}.`, r`{{HNO3}}.`, r`{{HBr}}.`, r`{{H3PO4}}.`],
    ans: 1,
    exp: r`Tính oxi hóa "mạnh" của acid do **gốc acid** có nguyên tố ở số oxi hóa cao nhất ({{NO3-}} với N⁺⁵) → {{HNO3}} (và {{H2SO4}} đặc) ✔.
• {{HCl}}, {{HBr}}: acid không có tính oxi hóa mạnh (chỉ {{H+}} oxi hóa kim loại đứng trước H); các ion {{Cl-}}, {{Br-}} lại có tính khử.
• {{H3PO4}}: P⁺⁵ rất bền, không oxi hóa mạnh.`,
  },
  {
    id: 32,
    q: r`Kim loại nào sau đây **không** tác dụng với nitric acid?`,
    opts: [r`{{Zn}}.`, r`{{Cu}}.`, r`{{Ag}}.`, r`{{Au}}.`],
    ans: 3,
    exp: r`{{HNO3}} oxi hóa được hầu hết kim loại (trừ **Au, Pt**):
• {{Zn}}, {{Cu}}, {{Ag}} đều bị hòa tan, ví dụ {{3Ag + 4HNO3(loãng) -> 3AgNO3 + NO ^ + 2H2O}}.
• {{Au}} chỉ tan trong nước cường toan (hỗn hợp {{HNO3}} + {{HCl}}, tỉ lệ 1 : 3).
Ngoài ra {{Al}}, {{Fe}}, {{Cr}} bị **thụ động hóa** trong {{HNO3}} đặc nguội.`,
  },
  {
    id: 33,
    q: r`Để điều chế được silver nitrate từ một mẫu silver tinh khiết, cần hoà tan mẫu silver vào dung dịch nào sau đây?`,
    opts: [r`{{Cu(NO3)2}}.`, r`{{HNO3}}.`, r`{{NaNO3}}.`, r`{{KNO3}}.`],
    ans: 1,
    exp: r`{{Ag}} đứng sau {{H}} trong dãy hoạt động nên không tan trong {{HCl}}, {{H2SO4}} loãng nhưng tan trong acid có tính oxi hóa mạnh:
{{3Ag + 4HNO3(loãng) -> 3AgNO3 + NO ^ + 2H2O}}
{{Ag + 2HNO3(đặc) -> AgNO3 + NO2 ^ + H2O}}
• {{Cu(NO3)2}}: {{Ag}} đứng sau {{Cu}} → không đẩy được {{Cu}}.
• {{NaNO3}}, {{KNO3}}: muối của kim loại mạnh, không phản ứng với {{Ag}}.`,
  },
  {
    id: 34,
    q: r`Trong công nghiệp, quá trình sản xuất {{Ca(NO3)2}} dùng làm phân bón được thực hiện bằng phản ứng giữa dung dịch {{HNO3}} với hợp chất phổ biến, giá rẻ nào sau đây?`,
    opts: [r`{{CaO}}.`, r`{{Ca(OH)2}}.`, r`{{CaCO3}}.`, r`{{CaSO4}}.`],
    ans: 2,
    exp: r`{{2HNO3 + CaCO3 -> Ca(NO3)2 + CO2 ^ + H2O}}
{{CaCO3}} (đá vôi) có sẵn trong tự nhiên với trữ lượng rất lớn, giá rẻ nhất nên được dùng trong sản xuất.
• {{CaSO4}} không phản ứng với {{HNO3}} (acid mạnh không đẩy được acid mạnh khỏi muối).
• {{CaO}}, {{Ca(OH)2}} cũng phản ứng nhưng phải điều chế từ đá vôi, tốn kém hơn.`,
  },
  {
    id: 35,
    q: r`Hiện tượng phú dưỡng là một biểu hiện của môi trường ao, hồ bị ô nhiễm do dư thừa các chất dinh dưỡng. Sự dư thừa dinh dưỡng chủ yếu do hàm lượng các ion nào sau đây vượt quá mức cho phép?`,
    opts: ["Sodium, potassium.", "Calcium, magnesium.", "Nitrate, phosphate.", "Chloride, sulfate."],
    ans: 2,
    exp: r`**Phú dưỡng** là hiện tượng nguồn nước dư thừa chất dinh dưỡng, chủ yếu là **nitrate** ({{NO3-}}) và **phosphate** ({{PO4^3-}}) – có nguồn gốc từ phân bón, nước thải sinh hoạt, chăn nuôi, công nghiệp. Chúng kích thích tảo và thực vật thủy sinh phát triển quá mức.`,
  },
  {
    id: 36,
    q: r`Biện pháp nào sau đây giúp giảm hiện tượng phú dưỡng?`,
    opts: [
      "Tăng cường sử dụng phân bón hóa học.",
      "Tăng cường xử lý nước thải trước khi xả ra môi trường.",
      "Thả thêm cá vào trong nước.",
      "Sử dụng thêm hóa chất để diệt tảo.",
    ],
    ans: 1,
    exp: r`Phải **giảm nguồn thải {{NO3-}}, {{PO4^3-}}** vào nước → xử lý nước thải trước khi xả ✔.
• A: bón nhiều phân hóa học → rửa trôi nhiều N, P → làm nặng thêm.
• C: thả thêm cá làm tăng chất thải hữu cơ, không giải quyết nguyên nhân.
• D: diệt tảo bằng hóa chất gây ô nhiễm thứ cấp, tảo chết còn làm tiêu hao thêm {{O2}}.`,
  },
  {
    id: 37,
    q: r`Điều gì xảy ra khi hiện tượng phú dưỡng kéo dài?`,
    opts: [
      "Tăng cường sự sống của các loài thủy sản.",
      "Giảm đáng kể đa dạng sinh học trong hệ sinh thái nước.",
      "Tăng cường khả năng tự làm sạch của nước.",
      "Giảm lượng nitrate và phosphate trong nước.",
    ],
    ans: 1,
    exp: r`Chuỗi hậu quả: dư N, P → tảo nở hoa → che ánh sáng → tảo chết, vi khuẩn phân hủy tiêu tốn {{O2}} → nước thiếu oxygen, sinh khí độc ({{H2S}}, {{NH3}}) → cá, tôm chết hàng loạt → **suy giảm đa dạng sinh học**, nước ô nhiễm, mất khả năng tự làm sạch.`,
  },
  {
    id: 38,
    q: r`Biện pháp nào sau đây **không** dùng để hạn chế hiện tượng phú dưỡng?`,
    opts: [
      "Tạo điều kiện để nước trong kênh rạch, ao, hồ được lưu thông.",
      "Xử lí nước thải trước khi cho vào kênh rạch, ao, hồ.",
      "Sử dụng phân bón đúng liều lượng, đúng cách, đúng thời điểm trong năm để hạn chế sự rửa trôi của ion nitrate và phosphate từ nguồn phân bón dư thừa vào kênh rạch, ao, hồ.",
      "Cho nước thải (nông nghiệp, công nghiệp và sinh hoạt) được đưa đến ao, hồ thông qua các cống dẫn nước cố định.",
    ],
    ans: 3,
    exp: r`D đưa nước thải (chưa qua xử lý) trực tiếp vào ao, hồ → **tăng** nồng độ N, P → làm phú dưỡng nặng hơn nên **không** phải biện pháp hạn chế ✔.
A, B, C đều là biện pháp đúng: lưu thông nước (tăng hòa tan {{O2}}, pha loãng), xử lý nước thải, bón phân hợp lý.`,
  },
  {
    id: 39,
    q: r`Hiện tượng phú dưỡng có thể quan sát được thông qua sự xuất hiện dày đặc của tảo xanh trong nước. Khi đó, lượng oxygen trong nước sẽ nhanh chóng giảm đi. Điều này là do:
(a) Sự hoạt động của lượng lớn vi khuẩn đã hấp thụ đáng kể oxygen hòa tan trong nước.
(b) Sự phát triển của tảo xanh đã ngăn cản ánh sáng và không khí chứa oxygen khuếch tán vào nước.
(c) Quá trình phân hủy tảo chết bởi vi khuẩn đã tiêu tốn lượng lớn oxygen trong nước.
Số nhận định đúng là`,
    fig: "eutro",
    opts: ["0.", "1.", "2.", "3."],
    ans: 3,
    exp: r`Cả 3 nhận định đều đúng:
• (a) Vi khuẩn hiếu khí phát triển mạnh, hô hấp và hấp thụ nhiều {{O2}} hòa tan.
• (b) Lớp tảo dày che mặt nước: ngăn ánh sáng (thực vật dưới đáy không quang hợp được) và cản {{O2}} từ không khí khuếch tán vào nước.
• (c) Tảo chết bị vi khuẩn phân hủy → tiêu tốn rất nhiều {{O2}}.
→ **3** nhận định đúng.`,
  },
  {
    id: 40,
    q: r`Nước mưa thông thường có pH khoảng 5,6 chủ yếu do có carbon dioxide hòa tan tạo môi trường acid yếu. Khi nước mưa có pH nhỏ hơn 5,6 thì gọi là hiện tượng mưa acid. Tác nhân chính gây mưa acid là`,
    opts: [r`{{CO2}} và {{H2O}}.`, r`{{SO2}} và {{CO2}}.`, r`{{SO2}} và {{NOx}}.`, r`{{CO2}} và {{CH4}}.`],
    ans: 2,
    exp: r`Mưa acid do các oxide acid của sulfur và nitrogen từ đốt nhiên liệu hóa thạch, luyện kim, giao thông:
{{SO2 ->[+O, +H2O] H2SO4}}   ;   {{NO2 ->[+O2, +H2O] HNO3}}
{{CO2}} chỉ tạo {{H2CO3}} (acid yếu) làm pH ≈ 5,6 – mức bình thường; {{CH4}} không tan trong nước.`,
  },
  {
    id: 41,
    q: r`Với xúc tác của các ion kim loại trong khói bụi, các oxide của sulfur và nitrogen bị oxi hóa bởi oxygen, ozone, hydrogen peroxide, gốc tự do,… rồi hòa tan vào nước tạo thành các acid tương ứng. Hai acid tạo thành từ quá trình trên là`,
    opts: [r`{{H2CO3}} và {{HNO3}}.`, r`{{H2S}} và {{HNO3}}.`, r`{{H2S}} và {{H2SO4}}.`, r`{{H2SO4}} và {{HNO3}}.`],
    ans: 3,
    exp: r`{{SO2 ->[O2, O3, H2O2] SO3 ->[H2O] H2SO4}}
{{NO ->[O2] NO2 ->[O2, H2O] HNO3}}
Hai acid mạnh gây mưa acid là {{H2SO4}} và {{HNO3}}. {{H2S}} là chất khử, không được tạo ra bằng phản ứng oxi hóa.`,
  },
  {
    id: 42,
    q: r`Mưa acid là một thảm hoạ thiên nhiên toàn cầu, ảnh hưởng đến sự sống của các sinh vật. Mưa acid là hiện tượng nước mưa có pH`,
    opts: ["< 5,6.", "= 7.", "6 – 7.", "> 8."],
    ans: 0,
    exp: r`Nước mưa bình thường có pH ≈ 5,6 (do {{CO2}} hòa tan). Mưa acid là nước mưa có **pH < 5,6** (nặng khi pH < 4,5).`,
  },
  {
    id: 43,
    q: r`Mưa acid gây tác động xấu đối với môi trường, con người và sinh vật, rõ rệt nhất khi nước mưa có giá trị pH dưới 4,5. Tác động nào sau đây **không** phải của mưa acid?`,
    opts: [
      "Ăn mòn các công trình xây dựng.",
      "Ăn mòn vật liệu kim loại của các công trình ngoài trời.",
      "Giảm pH của đất và nước, từ đó ảnh hưởng tiêu cực đến cây trồng, thủy sản,…",
      "Gây hiệu ứng nhà kính.",
    ],
    ans: 3,
    exp: r`Hiệu ứng nhà kính do các khí như {{CO2}}, {{CH4}}, {{N2O}}… giữ nhiệt trong khí quyển, **không phải** hậu quả của mưa acid.
Mưa acid: ăn mòn đá vôi, bê tông ({{CaCO3 + H2SO4 -> CaSO4 + CO2 + H2O}}), ăn mòn kim loại, làm đất chua, hại cây trồng và thủy sinh.`,
  },
  {
    id: 44,
    q: r`Trong tự nhiên, đơn chất sulfur được phân bố ở vùng lân cận núi lửa và suối nước nóng. Khi núi lửa hoạt động, sulfur được giải phóng ra khỏi lõi Trái Đất chủ yếu ở dạng`,
    opts: [r`{{SO2}}.`, r`{{S}}.`, r`{{H2S}}.`, r`{{SO2}} và {{H2S}}.`],
    ans: 3,
    exp: r`Khí núi lửa chứa chủ yếu {{SO2}} và {{H2S}}. Hai khí này phản ứng với nhau tạo sulfur lắng đọng quanh miệng núi lửa:
{{SO2 + 2H2S -> 3S v + 2H2O}}`,
  },
  {
    id: 45,
    q: r`Sulfur được dân gian sử dụng để pha chế vào thuốc trị các bệnh ngoài da. Tên gọi dân gian của sulfur là`,
    opts: ["diêm sinh.", "đá vôi.", "phèn chua.", "giấm ăn."],
    ans: 0,
    exp: r`Sulfur (lưu huỳnh) còn gọi là **diêm sinh**. Các tên dân gian khác: đá vôi = {{CaCO3}}; phèn chua = {{K2SO4.Al2(SO4)3.24H2O}}; giấm ăn = dung dịch {{CH3COOH}} ~ 2–5 %.`,
  },
  {
    id: 46,
    q: r`Khi nhiệt kế thuỷ ngân vỡ, rắc chất bột nào sau đây lên thuỷ ngân rơi vãi sẽ chuyển hoá chúng thành hợp chất bền, ít độc hại?`,
    opts: ["Than đá.", "Đá vôi.", "Muối ăn.", "Sulfur."],
    ans: 3,
    exp: r`Thủy ngân bay hơi rất độc. Sulfur phản ứng ngay ở nhiệt độ thường:
{{Hg + S -> HgS}} (mercury(II) sulfide, rắn, bền, ít độc)
Sau đó gom lại và xử lý đúng quy định. Than, đá vôi, muối ăn không phản ứng với {{Hg}}.`,
  },
  {
    id: 47,
    q: r`Sau khi điều chế, khí {{SO2}} có lẫn hơi nước được dẫn qua bình làm khô chứa các hạt chất rắn T rồi thu vào bình chứa theo hình vẽ sau. Chất T có thể là`,
    fig: "dry",
    opts: [r`{{KOH}}.`, r`{{NaOH}}.`, r`{{CaO}}.`, r`{{P2O5}}.`],
    ans: 3,
    exp: r`Chất làm khô phải **hút nước** nhưng **không phản ứng** với khí cần làm khô.
{{SO2}} là **oxide acid** nên phản ứng với base/oxide base:
• {{SO2 + 2KOH -> K2SO3 + H2O}}; {{SO2 + 2NaOH -> Na2SO3 + H2O}}; {{SO2 + CaO -> CaSO3}} → loại A, B, C.
• {{P2O5}} là oxide acid, hút nước rất mạnh ({{P2O5 + 3H2O -> 2H3PO4}}), không phản ứng với {{SO2}} → chọn **D** ✔.
Hình vẽ: {{SO2}} nặng hơn không khí (M = 64 > 29) nên thu bằng cách đẩy không khí, ống dẫn vào dài gần sát đáy bình.`,
  },
  {
    id: 48,
    q: r`Ở điều kiện thích hợp, sulfur dioxide đóng vai trò là chất oxi hoá khi tham gia phản ứng với chất nào sau đây?`,
    opts: [r`{{NO2}}.`, r`{{H2S}}.`, r`{{NaOH}}.`, r`{{Ca(OH)2}}.`],
    ans: 1,
    exp: r`{{SO2}} (S⁺⁴) có số oxi hóa trung gian nên vừa oxi hóa vừa khử. Nó là **chất oxi hóa** khi gặp chất khử mạnh:
$$\overset{+4}{S}O_2+2\overset{-2}{H_2S}\to 3\overset{0}{S}\downarrow+2H_2O$$
S(+4) → S(0): nhận electron ⇒ chất oxi hóa ✔.
• {{NaOH}}, {{Ca(OH)2}}: phản ứng acid – base, không đổi số oxi hóa.
• {{NO2}}: không oxi hóa được {{SO2}}; thực tế {{NO2}} lại oxi hóa {{SO2}}.`,
  },
  {
    id: 49,
    q: r`Oxide X là chất khí, mùi hắc, độc (gây ho, viêm đường hô hấp). Trong công nghiệp, X được dùng làm chất tẩy trắng bột gỗ, sản xuất sulfuric acid. Công thức của X là`,
    opts: [r`{{CO2}}.`, r`{{H2S}}.`, r`{{SO2}}.`, r`{{P2O5}}.`],
    ans: 2,
    exp: r`{{SO2}}: khí không màu, **mùi hắc**, độc, có tính tẩy màu; dùng tẩy trắng bột giấy, sản xuất {{H2SO4}}: {{2SO2 + O2 <=>[V2O5, 450°C] 2SO3}}.
{{CO2}} không mùi; {{H2S}} là hydride (không phải oxide) mùi trứng thối; {{P2O5}} là chất rắn.`,
  },
  {
    id: 50,
    q: r`Bước sơ cứu đầu tiên cần làm ngay khi một người bị bỏng sulfuric acid là`,
    opts: [
      "rửa với nước lạnh nhiều lần.",
      "trung hoà acid bằng {{NaHCO3}}.",
      "băng bó tạm thời vết bỏng.",
      "đưa đến cơ sở y tế gần nhất.",
    ],
    ans: 0,
    exp: r`Việc đầu tiên: **rửa ngay bằng nhiều nước lạnh** (nhiều lần, ≥ 15–20 phút) để pha loãng và rửa trôi acid, đồng thời làm mát vết bỏng.
Sau đó mới có thể dùng dung dịch {{NaHCO3}} loãng, băng nhẹ và đưa đi cơ sở y tế. Không trung hòa ngay bằng base mạnh vì phản ứng tỏa nhiệt gây bỏng thêm.`,
  },
  {
    id: 51,
    q: r`Trong công nghiệp sản xuất sulfuric acid, sulfur trioxide được hấp thụ vào dung dịch sulfuric acid đặc tạo thành những hợp chất có công thức chung là`,
    opts: [r`{{H2S2O7}}.`, r`{{H2SO4}}.`, r`{{H2SO4.nSO3}}.`, r`{{(SO3)n}}.`],
    ans: 2,
    exp: r`Không hấp thụ {{SO3}} bằng nước vì tạo sương mù acid khó thu. Người ta hấp thụ {{SO3}} vào {{H2SO4}} 98 % tạo **oleum**:
{{H2SO4 + nSO3 -> H2SO4.nSO3}}
Sau đó pha loãng oleum bằng nước: {{H2SO4.nSO3 + nH2O -> (n+1)H2SO4}}.
{{H2S2O7}} chỉ là trường hợp riêng khi n = 1.`,
  },
  {
    id: 52,
    q: r`Trong công nghiệp sản xuất sulfuric acid, hai nguồn nguyên liệu được khai thác từ mỏ để cung cấp nguyên tố sulfur (s) là`,
    opts: [r`{{ZnS}}, {{PbS}}.`, r`{{H2S}}, {{SO2}}.`, r`{{CaSO4}}, {{BaSO4}}.`, r`{{S}}, {{FeS2}}.`],
    ans: 3,
    exp: r`Hai nguyên liệu chính: **sulfur tự nhiên** ({{S}}) và **quặng pyrite** ({{FeS2}}).
{{S + O2 ->[t°C] SO2}} ;  {{4FeS2 + 11O2 ->[t°C] 2Fe2O3 + 8SO2}}
Sau đó {{SO2 -> SO3 -> H2SO4}} (phương pháp tiếp xúc).`,
  },
  {
    id: 53,
    q: r`Phân biệt được dung dịch {{Na2SO4}} và {{NaCl}} bằng dung dịch nào sau đây?`,
    opts: [r`{{MgCl2}}.`, r`{{CsCl}}.`, r`{{HCl}}.`, r`{{BaCl2}}.`],
    ans: 3,
    exp: r`Nhận ra ion {{SO4^2-}} bằng ion {{Ba^2+}}: tạo kết tủa **trắng** {{BaSO4}} không tan trong acid.
{{Na2SO4 + BaCl2 -> BaSO4 v + 2NaCl}}
{{NaCl}} không phản ứng với {{BaCl2}}. Các thuốc thử còn lại không tạo hiện tượng khác nhau.`,
  },
  {
    id: 54,
    q: r`Cho vài giọt dung dịch {{BaCl2}} vào dung dịch nào sau đây sẽ tạo kết tủa trắng?`,
    opts: [r`{{NaCl}}.`, r`{{Na2SO4}}.`, r`{{NaNO3}}.`, r`{{NaOH}}.`],
    ans: 1,
    exp: r`{{Na2SO4 + BaCl2 -> BaSO4 v(trắng) + 2NaCl}}
{{NaCl}}, {{NaNO3}}: không phản ứng. {{NaOH}}: {{Ba(OH)2}} tan nên không có kết tủa.`,
  },
];
