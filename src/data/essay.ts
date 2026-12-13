import type { Essay } from "./types";
const r = String.raw;

export const essays: Essay[] = [
  {
    id: 1,
    title: "Bài 1/ – Trộn acid mạnh với base mạnh",
    q: r`Trộn **200 ml** dung dịch {{H2SO4}} **0,05M** với **300 ml** dung dịch {{NaOH}} **0,06M**. Tính pH của dung dịch thu được. (Xem {{H2SO4}} điện li mạnh cả 2 nấc)`,
    answer: 2.4,
    tolerance: 0.06,
    unit: "pH",
    steps: [
      r`**Bước 1 – Tính số mol {{H+}} và {{OH-}}:**
$n_{H_2SO_4}=0{,}2\times0{,}05=0{,}01$ mol → $n_{H^+}=2\times0{,}01=\mathbf{0{,}02}$ mol
$n_{NaOH}=0{,}3\times0{,}06=0{,}018$ mol → $n_{OH^-}=\mathbf{0{,}018}$ mol`,
      r`**Bước 2 – Viết phương trình ion:** {{H+ + OH- -> H2O}}
So sánh: $0{,}02>0{,}018$ ⇒ {{H+}} **dư**, {{OH-}} hết.
$n_{H^+}(dư)=0{,}02-0{,}018=0{,}002$ mol`,
      r`**Bước 3 – Tính nồng độ {{H+}} dư:**
$V_{sau}=200+300=500\ ml=0{,}5\ L$
$$[H^+]=\dfrac{0{,}002}{0{,}5}=0{,}004\ M=4\times10^{-3}\ M$$`,
      r`**Bước 4 – Tính pH:**
$$pH=-\lg[H^+]=-\lg(4\times10^{-3})\approx 2{,}40$$
**Đáp số: pH ≈ 2,4** (môi trường acid).`,
    ],
  },
  {
    id: 2,
    title: "Bài 2/ – Acid một nấc với base hai nấc",
    q: r`Trộn **100 ml** dung dịch {{HCl}} **0,5M** với **300 ml** dung dịch {{Ba(OH)2}} **0,3M**. Tính pH dung dịch thu được.`,
    answer: 13.5,
    tolerance: 0.06,
    unit: "pH",
    steps: [
      r`**Bước 1 – Số mol:**
$n_{H^+}=n_{HCl}=0{,}1\times0{,}5=\mathbf{0{,}05}$ mol
$n_{Ba(OH)_2}=0{,}3\times0{,}3=0{,}09$ mol → $n_{OH^-}=2\times0{,}09=\mathbf{0{,}18}$ mol`,
      r`**Bước 2 – Phản ứng trung hòa:** {{H+ + OH- -> H2O}}
$0{,}05<0{,}18$ ⇒ {{OH-}} **dư**: $n_{OH^-}(dư)=0{,}18-0{,}05=0{,}13$ mol`,
      r`**Bước 3 – Nồng độ {{OH-}}:**
$V_{sau}=0{,}1+0{,}3=0{,}4\ L$
$$[OH^-]=\dfrac{0{,}13}{0{,}4}=0{,}325\ M$$`,
      r`**Bước 4 – Tính pOH rồi pH:**
$pOH=-\lg(0{,}325)\approx0{,}49$
$$pH=14-pOH=14-0{,}49\approx13{,}51$$
**Đáp số: pH ≈ 13,5** (môi trường base mạnh).`,
    ],
  },
  {
    id: 3,
    title: "Bài 3/ – Trộn KOH và H₂SO₄ (đề bị cắt trong ảnh)",
    q: r`Trộn **200 ml** dung dịch {{KOH}} **1M** và **200 ml** dung dịch {{H2SO4}} **1M**. Tính pH dung dịch thu được. (Xem {{H2SO4}} điện li mạnh cả 2 nấc)`,
    answer: 0.3,
    tolerance: 0.06,
    unit: "pH",
    note: "Đề bài thứ 3 trong ảnh bị cắt mất nửa sau nên đây là dạng bài tương tự được suy luận từ phần còn thấy (200 ml KOH 1M và 200 ml H₂SO₄ 1M) – bạn đối chiếu lại với đề gốc nhé.",
    steps: [
      r`**Bước 1 – Số mol:**
$n_{OH^-}=n_{KOH}=0{,}2\times1=\mathbf{0{,}2}$ mol
$n_{H^+}=2\,n_{H_2SO_4}=2\times0{,}2\times1=\mathbf{0{,}4}$ mol`,
      r`**Bước 2 – Trung hòa:** {{H+ + OH- -> H2O}}
{{H+}} dư: $0{,}4-0{,}2=0{,}2$ mol`,
      r`**Bước 3 – Nồng độ:** $V_{sau}=0{,}4\ L$ → $[H^+]=\dfrac{0{,}2}{0{,}4}=0{,}5\ M$`,
      r`**Bước 4 – pH:** $pH=-\lg0{,}5\approx0{,}30$.
**Đáp số: pH ≈ 0,3**.`,
    ],
  },
];
