# ĐẶC TẢ LÂM SÀNG: SỬ DỤNG KHÁNG SINH & ĐIỀU TRỊ NHIỄM KHUẨN (CLINICAL APP SPEC)

> **Mục đích:** Tài liệu nguồn chuẩn hóa để xây dựng ứng dụng web tra cứu nhanh & tính toán phác đồ kháng sinh theo từng bệnh nhân trên lâm sàng (Nội khoa & Ung thư).
> **Nguồn chuẩn hóa:** Hướng dẫn sử dụng kháng sinh — Bộ Y tế (QĐ 708/QĐ-BYT ngày 02/03/2015), Phụ lục 4: Hướng dẫn tiêm/truyền một số loại kháng sinh, kết hợp chuẩn dược lý lâm sàng quốc tế về hiệu chỉnh liều gan–thận, ADR và tương tác thuốc.
> **Phạm vi khóa cứng:** Đúng **15 chủ đề nhiễm khuẩn** và **24 kháng sinh tiêm/truyền** đã chọn lọc.

---

## 1. LUỒNG VẬN HÀNH & DỮ LIỆU ĐẦU VÀO TỐI THIỂU (MINIMAL INPUTS)

Người dùng chỉ cần chọn **Chẩn đoán** (và/hoặc chọn **Kháng sinh** cụ thể) kèm các thông số nền của bệnh nhân; ứng dụng sẽ tự động tính toán **CrCl**, **thang điểm phân tầng**, **phác đồ gợi ý**, **liều đã hiệu chỉnh gan–thận**, **cách pha & tốc độ truyền (`mL/giờ`)**, và **cảnh báo ADR / tương tác**.

| Nhóm đầu vào | Thông số người dùng nhập | Đơn vị / Giá trị | Mục đích tính toán của App |
| :--- | :--- | :--- | :--- |
| **1. Chẩn đoán & Thuốc** | Chẩn đoán nhiễm khuẩn | Chọn 1 / 15 chẩn đoán | Gợi ý phác đồ kinh nghiệm, liều chuẩn, thời gian dùng |
| | Kháng sinh dự kiến dùng | Chọn 1 hoặc nhiều / 24 thuốc | Tính liều hiệu chỉnh, cách pha, tốc độ truyền, kiểm tra tương tác cặp |
| **2. Nhân trắc & Thận** | Tuổi, Giới tính | Năm; Nam / Nữ | Tính `CrCl` (Cockcroft–Gault) & `IBW` |
| | Cân nặng thực (`ABW`), Chiều cao (`H`) | `kg`, `cm` | Tính liều theo `mg/kg`, `IBW`, `AdjBW` (khi béo phì) |
| | Creatinin huyết thanh (`SCr`) | `µmol/L` hoặc `mg/dL` | Tự động tính `CrCl` và áp dụng bảng hiệu chỉnh liều thận |
| | Lọc máu ngắt quãng (`HD`) | Không / Có | Kích hoạt chế độ liều bổ sung sau lọc máu |
| **3. Gan & Đặc biệt** | Chức năng gan | Bình thường / Child-Pugh A–B / Child-Pugh C / Tắc mật nặng | Hiệu chỉnh liều Cefoperazone, Metronidazole, Erythromycin, Tigecyclin/FQ |
| | Tiền sử dị ứng Beta-lactam | Không / Phát ban nhẹ / Sốc phản vệ-SJS | Cảnh báo chống chỉ định & gợi ý nhóm thay thế an toàn |
| | Phụ nữ có thai / cho con bú | Không / Có | Cảnh báo tránh Fluoroquinolon, Aminoglycosid, Co-trimoxazole |
| **4. Cờ lâm sàng** | Mức độ nặng / Nguy cơ | Nhẹ – TB – Nặng/ICU; MDR; MRSA; Kỵ khí | Tự động lọc đúng nhánh phác đồ (VD: CURB-65 cho CAP, MASCC & ANC cho Sốt giảm BCH) |

---

## 2. BỘ CÔNG THỨC & THANG ĐIỂM TỰ ĐỘNG CHO APP

### 2.1. Tính độ thanh thải Creatinin (`CrCl` — Cockcroft–Gault)
* **Quy đổi Creatinin (nếu nhập `µmol/L`):**
  $$SCr_{\text{mg/dL}} = \frac{SCr_{\text{µmol/L}}}{88.4}$$
* **Công thức Cockcroft–Gault:**
  $$CrCl\ (\text{mL/phút}) = \frac{(140 - \text{Tuổi}) \times \text{Cân nặng tính toán (kg)}}{72 \times SCr_{\text{mg/dL}}} \times (\text{0.85 nếu Nữ})$$
* **Quy tắc chọn cân nặng tính toán trong App:**
  * **Cân nặng lý tưởng (`IBW`):**
    * Nam: $IBW = 50 + 0.9 \times (H_{\text{cm}} - 152.4)$
    * Nữ: $IBW = 45.5 + 0.9 \times (H_{\text{cm}} - 152.4)$
  * **Cân nặng hiệu chỉnh (`AdjBW`):** $AdjBW = IBW + 0.4 \times (ABW - IBW)$
  * *Logic App:* Nếu $ABW < IBW \rightarrow$ dùng `ABW`; nếu $IBW \le ABW \le 1.25 \times IBW \rightarrow$ dùng `IBW`; nếu $ABW > 1.25 \times IBW$ (béo phì) $\rightarrow$ dùng `AdjBW` để tính `CrCl` và liều **Aminoglycosid** (Amikacin, Gentamicin). Riêng **Vancomycin** tính liều nạp/duy trì theo `ABW` (tối đa $3\text{ g}$ liều nạp, $2\text{ g/liều}$ duy trì, theo dõi TDM).

### 2.2. Thang điểm phân tầng tự động
* **CURB-65 (cho CAP — Viêm phổi cộng đồng):** Mỗi tiêu chí = 1 điểm: **C**onfusion (lú lẫn), **U**rea $> 7\text{ mmol/L}$, **R**espiratory rate $\ge 30\text{/phút}$, **B**lood pressure (HATT $< 90$ hoặc HATTr $\le 60\text{ mmHg}$), Tuổi $\ge \mathbf{65}$.
  * `0–1 điểm`: Ngoại trú | `2 điểm`: Nội trú khoa nội | `3–5 điểm`: Nặng / ICU.
* **MASCC Risk Index (cho Sốt giảm bạch cầu hạt — ANC $< 500\text{/µL}$):**
  * Triệu chứng: Không/nhẹ (+5), Trung bình (+3); Không tụt HA (+5); Không COPD (+4); U đặc hoặc U huyết học chưa từng nhiễm nấm (+4); Không mất nước cần truyền dịch (+3); Khởi phát ngoại trú (+3); Tuổi $< 60$ (+2).
  * **Phân tầng:** $\ge 21$ điểm = Nguy cơ thấp; **$< 21$ điểm** (hoặc ANC $< 500$ dự kiến $> 7$ ngày, suy gan/thận, huyết động không ổn định) = **Nguy cơ cao** $\rightarrow$ bắt buộc kháng sinh IV trong vòng **60 phút**.

### 2.3. Công thức tính tốc độ truyền bơm tiêm điện / máy truyền dịch
$$\text{Tốc độ truyền (mL/giờ)} = \frac{\text{Thể tích dịch pha (mL)}}{\text{Thời gian truyền (phút)} / 60}$$
$$\text{Nồng độ sau pha (mg/mL)} = \frac{\text{Tổng liều thuốc (mg)}}{\text{Thể tích dịch pha (mL)}}$$
*App tự kiểm tra nồng độ sau pha không vượt ngưỡng tối đa (VD: Vancomycin $\le 5\text{ mg/mL}$ đường ngoại vi, tốc độ truyền $\le 10\text{ mg/phút}$ để ngừa hội chứng Red-man; Ciprofloxacin $\le 2\text{ mg/mL}$; Levofloxacin $\le 5\text{ mg/mL}$).*

---

## 3. PHÁC ĐỒ KHÁNG SINH KHUYẾN CÁO CHO 15 CHỦ ĐỀ NHIỄM KHUẨN (QĐ 708/QĐ-BYT)

> *Ghi chú thiết kế App:* Mọi phác đồ ưu tiên bên dưới đều ánh xạ trực tiếp vào **24 kháng sinh đã chọn**. Nếu phác đồ BYT có thuốc ngoài danh mục 24 thuốc nhưng quan trọng lâm sàng (VD: Ampicillin phủ *Listeria* trong viêm màng não người cao tuổi), app hiển thị nhãn `[Ngoài danh mục 24 KS]`.

### 3.1. Chương I — Nhiễm khuẩn hô hấp (4 chẩn đoán)

| Chẩn đoán | Phân tầng / Tình huống | Phác đồ khuyến cáo (trong 24 KS) | Liều chuẩn người lớn & Đường dùng | Thời gian & Lưu ý lâm sàng |
| :--- | :--- | :--- | :--- | :--- |
| **1. Đợt cấp COPD** | **Nhẹ** (Anthonisen Type I–II, ngoại trú/nhập viện nhẹ) | **Amoxicillin-clavulanate** hoặc **Ampicillin-sulbactam**; hoặc **Moxifloxacin**; hoặc **Levofloxacin** | Amox-clav / Ampi-sulb: $3\text{ g/ngày}$ (PO/IV); Moxi: $400\text{ mg/24h}$; Levo: $750\text{ mg/24h}$ | **5–10 ngày.** Chỉ định KS khi có đủ 3 TC Anthonisen (tăng khó thở, tăng đờm, đờm mủ), 2/3 TC có đờm mủ, hoặc cần thở máy. |
| | **Trung bình** | (**Cefotaxime** hoặc **Ceftriaxone**) + (**Amikacin**, **Ciprofloxacin**, hoặc **Levofloxacin**) | Cefotaxime $1\text{ g}\times 3\text{/ngày}$ hoặc Ceftriaxone $1\text{ g}\times 3\text{/ngày}$ IV + Amikacin $15\text{ mg/kg/24h}$ hoặc Cipro $1\text{ g/ngày}$ (PO) / Levo $500\text{ mg/24h}$ | **5–10 ngày.** Đánh giá lại sau 48–72h. |
| | **Nặng / Nguy kịch** | **Imipenem-cilastatin** + (**Amikacin**, **Ciprofloxacin**, hoặc **Levofloxacin**) | Imipenem $50\text{ mg/kg/ngày}$ chia 3–4 IV + Amikacin $15\text{ mg/kg/24h}$ hoặc Cipro $400\text{ mg}\times 2\text{/ngày}$ IV hoặc Levo $750\text{ mg/24h}$ IV | **5–10 ngày.** Phủ *P. aeruginosa* ở BN nặng/thở máy. |
| **2. Viêm phổi cộng đồng (CAP)** | **CURB-65 = 0–1** (khỏe mạnh, không dùng KS 3 tháng) | **Amoxicillin** hoặc **Erythromycin** | Amoxicillin $500\text{ mg}\times 3\text{/ngày}$ (PO/IV) hoặc Erythromycin $2\text{ g/ngày}$ chia 4 | **7–10 ngày** (điển hình); **14 ngày** (không điển hình / *P. aeruginosa*). |
| | **CURB-65 = 0–1** (có bệnh nền / ung thư / dùng KS 3 tháng) | **Moxifloxacin** hoặc **Levofloxacin**; HOẶC **Amoxicillin** liều cao / **Amoxicillin-clavulanate** + Macrolid | Moxi $400\text{ mg/24h}$ hoặc Levo $500\text{–}750\text{ mg/24h}$; Amox / Amox-clav $1\text{ g}\times 3\text{/ngày}$ + Erythromycin | Bệnh nhân ung thư/SGMD luôn xếp nhóm có bệnh nền. |
| | **CURB-65 = 2** (Nội trú khoa nội) | **Amoxicillin**, **Cefotaxime**, **Ceftriaxone**, hoặc **Ampicillin-sulbactam** + Macrolid/FQ hô hấp | Amox $1\text{ g}\times 3$; Cefotaxime $1\text{ g}\times 3$; Ceftriaxone $1\text{ g}\times 2$; Ampi-sulb $1.5\text{ g}\times 3$ IV + Erythromycin/FQ | Chuyển PO khi hết sốt, huyết động ổn định. |
| | **CURB-65 = 3–5** (Nặng / ICU) | (**Amoxicillin-clavulanate**, **Cefotaxime**, hoặc **Ceftriaxone**) + (Macrolid hoặc **Levofloxacin** / **Ciprofloxacin**) | Amox-clav $1\text{–}2\text{ g}\times 3$ IV; Cefotaxime $1\text{ g}\times 3$ IV; Ceftriaxone $2\text{ g/24h}$ IV + Levo $500\text{ mg}\times 2$ IV hoặc Cipro $400\text{ mg}\times 2$ IV | **Nghi *P. aeruginosa*:** Pip-tazo $4.5\text{ g}\times 3$, Cefepime $1\text{–}2\text{ g}\times 3$, Imipenem/Meropenem $1\text{ g}\times 3$ + Cipro/Levo/AG. **Nghi MRSA:** + Vancomycin $1\text{ g/12h}$ IV. **Nghi PCP:** Co-trimoxazole. |
| **3. Viêm phổi bệnh viện (HAP)** | **Sớm** ($< 5$ ngày, không YTNC MDR) | **Ceftriaxone**, **Cefotaxime**, **Cefepime**, **Piperacillin-tazobactam**, **Levofloxacin**, hoặc **Moxifloxacin** | Ceftriaxone $1\text{–}2\text{ g/24h}$; Cefotaxime $1\text{–}2\text{ g/8h}$; Cefepime $1\text{–}2\text{ g/12h}$; Pip-tazo $4.5\text{ g/8h}$; Levo $750\text{ mg/24h}$; Moxi $400\text{ mg/24h}$ (IV) | **10–14 ngày** (kéo dài **21 ngày** nếu *P. aeruginosa*, *Acinetobacter*, MRSA). |
| | **Muộn nhẹ–vừa** ($\ge 5$ ngày / có YTNC MDR) | **Cefepime**, **Piperacillin-tazobactam**, **Imipenem-cilastatin**, **Meropenem**, hoặc **Levofloxacin** / **Moxifloxacin** $\pm$ **Vancomycin** | Cefepime $1\text{–}2\text{ g/8–12h}$; Pip-tazo $4.5\text{ g/6h}$; Imipenem $500\text{ mg/8h}$; Meropenem $500\text{ mg/8h}$ $\pm$ Vancomycin $1\text{ g/12h}$ IV | YTNC MDR: dùng KS trong 90 ngày, nằm viện $\ge 5$ ngày, chăm sóc y tế dài hạn. |
| | **Muộn nặng (ICU)** | (**Cefepime**, **Piperacillin-tazobactam**, **Imipenem-cilastatin**, hoặc **Meropenem**) + (**Ciprofloxacin**, **Levofloxacin**, **Gentamicin**, hoặc **Amikacin**) $\pm$ **Vancomycin** | Cefepime $1\text{–}2\text{ g/8–12h}$; Pip-tazo $4.5\text{ g/6h}$; Imipenem $0.5\text{–}1\text{ g/6h}$; Meropenem $1\text{ g/8h}$ + Cipro $400\text{ mg/8h}$ / Levo $750\text{ mg/24h}$ / Genta $5\text{–}7\text{ mg/kg/24h}$ / Amikacin $15\text{–}20\text{ mg/kg/24h}$ $\pm$ Vanco $1\text{ g/12h}$ | **ESBL:** Carbapenem $\pm$ AG (thay thế Pip-tazo). **MDR *P. aeruginosa*:** Carbapenem/Pip-tazo + AG/Cipro. |
| **4. Áp xe phổi** | **Phác đồ nền (phối hợp $\ge 2$ KS IV/IM)** | (**Amoxicillin-clavulanate** hoặc **Ampicillin-sulbactam**) + (**Gentamicin** hoặc **Amikacin**) | Amox-clav / Ampi-sulb $3\text{–}6\text{ g/ngày}$ IV + Gentamicin $3\text{–}5\text{ mg/kg/24h}$ IM hoặc Amikacin $15\text{ mg/kg/24h}$ IV/IM | **$\ge 4\text{–}6$ tuần** (đến khi hết hình ảnh hang/ổ áp xe). |
| | **Nghi Gram âm / Kỵ khí / Tụ cầu kháng thuốc** | Gram(-): **Cefotaxime** + AG; Kỵ khí (đờm hôi): + **Metronidazole**; Tụ cầu kháng thuốc: **Vancomycin** ($\pm$ **Amikacin**) | Cefotaxime $3\text{–}6\text{ g/ngày}$ IV; Metronidazole $500\text{ mg}\times 2\text{–}3\text{/ngày}$ IV; Vancomycin $1\text{–}2\text{ g/ngày}$ IV | Phối hợp dẫn lưu tư thế, nội soi phế quản hút mủ nếu cần. |

---

### 3.2. Chương II — Nhiễm khuẩn huyết và Sốc nhiễm khuẩn (1 chẩn đoán)

| Chẩn đoán | Phân tầng / Tình huống | Phác đồ khuyến cáo (trong 24 KS) | Liều chuẩn người lớn & Đường dùng | Thời gian & Lưu ý lâm sàng |
| :--- | :--- | :--- | :--- | :--- |
| **5. Nhiễm khuẩn huyết & Sốc nhiễm khuẩn** | **Chưa rõ ổ, miễn dịch bình thường, không nguy cơ NKBV** | (**Piperacillin-tazobactam**, **Ceftriaxone**, **Cefotaxime**, **Cefoperazone**, hoặc **Cefepime**) + (**Ciprofloxacin**, **Levofloxacin**, **Moxifloxacin**, hoặc **Amikacin**) | Pip-tazo $4.5\text{ g/6–8h}$; Ceftriaxone $1\text{–}2\text{ g/24h}$ (max $4\text{ g}$); Cefepime $1\text{–}2\text{ g/12h}$ (nặng $2\text{ g/8h}$); Cipro $400\text{ mg/8–12h}$; Levo $500\text{–}750\text{ mg/24h}$; Moxi $400\text{ mg/24h}$; Amikacin $16\text{–}24\text{ mg/kg/24h}$ | **Dùng KS IV trong giờ đầu.** Cấy máu 2 vị trí trước KS (không trì hoãn $> 45$ phút). Nghi MSSA: + **Cefazolin**; nghi MRSA: + **Vancomycin** $1\text{ g/12h}$; nghi kỵ khí: + **Metronidazole** (nạp $15\text{ mg/kg}$, duy trì $7.5\text{ mg/kg/6h}$). |
| | **Giảm bạch cầu hạt ($< 0.5\text{ G/L}$)** | (**Imipenem-cilastatin**, **Meropenem**, hoặc **Piperacillin-tazobactam**) + (**Ciprofloxacin**, **Levofloxacin**, **Moxifloxacin**, hoặc **Amikacin**) | Imipenem $0.5\text{–}1\text{ g/6h}$ (max $4\text{ g/ngày}$); Meropenem $1\text{ g/8h}$ (max $2\text{ g/8h}$); Pip-tazo $4.5\text{ g/6h}$ + FQ hoặc Amikacin | Thời gian thông thường **7–14 ngày** (kéo dài hơn nếu ổ sâu/tụ cầu/nấm hoặc chưa hồi phục ANC). |
| | **Có nguy cơ NKBV / Đa kháng** | (**Imipenem-cilastatin**, **Meropenem**, hoặc **Piperacillin-tazobactam**) + (**FQ**, **Amikacin**, hoặc **Fosfomycin**) $\pm$ **Vancomycin** | Như trên; Fosfomycin $4\text{ g/8h}$ hoặc $4\text{–}8\text{ g/12h}$ IV (tối đa $16\text{ g/ngày}$); Vancomycin $1\text{ g/12h}$ IV | Xem xét truyền kéo dài Beta-lactam (Imipenem/Meropenem/Pip-tazo) trong sốc nhiễm khuẩn. |

---

### 3.3. Chương IV & V — Da mô mềm & Tiêu hóa (5 chẩn đoán)

| Chẩn đoán | Phân tầng / Tình huống | Phác đồ khuyến cáo (trong 24 KS) | Liều chuẩn người lớn & Đường dùng | Thời gian & Lưu ý lâm sàng |
| :--- | :--- | :--- | :--- | :--- |
| **6. Viêm mô bào** | **Nhẹ – Trung bình / Nặng** | **Amoxicillin-clavulanate** hoặc **Ceftriaxone** (nếu nghi MSSA nặng cân nhắc **Cefazolin**) | Amox-clav $1.5\text{–}2\text{ g}$ (tính theo amoxicillin)/ngày chia 3 (PO nhẹ, IV nặng); Ceftriaxone $1\text{–}2\text{ g/24h}$ IV (nặng đến $4\text{ g/ngày}$) | **$\ge 10$ ngày.** Nếu có huyết khối tĩnh mạch nông/sâu phối hợp chống đông. |
| **7. Tiêu chảy do vi khuẩn** | ***E. coli*, *Campylobacter*, *Salmonella*, *Shigella*, *Yersinia*** | Ưu tiên: **Ciprofloxacin**; Thay thế: **Ceftriaxone** IV hoặc **Co-trimoxazole** | Cipro $500\text{ mg}\times 2\text{/ngày}$ PO; Ceftriaxone $50\text{–}100\text{ mg/kg/ngày}$ IV; Co-trimoxazole $960\text{ mg}\times 2\text{/ngày}$ PO | **5 ngày** (*Shigella/E. coli/Salmonella*); **10–14 ngày** (*S. typhi/paratyphi* — thương hàn). |
| | **Tả (*Vibrio cholerae*)** | **Ciprofloxacin**; Thay thế: **Erythromycin** | Cipro $500\text{ mg}\times 2\text{/ngày}$ PO; Erythromycin $1\text{ g/ngày}$ chia 4 PO | **3 ngày.** Bù nước điện giải là nền tảng. |
| | ***C. difficile*** | Ưu tiên: **Metronidazole** PO; Thay thế/nặng: **Vancomycin** PO | Metronidazole $250\text{ mg/6h}$ PO; Vancomycin $250\text{ mg/6h}$ PO *(dạng uống/pha ống tiêm uống)* | **7–10 ngày.** Ngừng KS gây bệnh nếu có thể. |
| **8. Nhiễm khuẩn đường mật** | **Độ I (Nhẹ)** | **Ampicillin-sulbactam**; hoặc **Cefazolin** / **Cefoxitin** / **Ceftriaxone** | Ampi-sulb $1.5\text{–}3\text{ g/6h}$ IV; Ceftriaxone $2\text{ g/24h}$ IV | **5–7 ngày.** Dẫn lưu đường mật (ERCP/PTBD) khi có tắc mật. |
| | **Độ II–III (TB – Nặng)** | **Lựa chọn 1:** **Ampicillin-sulbactam**, **Piperacillin-tazobactam**, **Ceftriaxone**, **Cefepime**, **Cefoperazone**, **Gentamicin**, hoặc **Amikacin** (+ **Metronidazole** nếu nặng/nghi kỵ khí)<br>**Lựa chọn 2:** **Ciprofloxacin**, **Levofloxacin**, **Moxifloxacin** (+ **Metronidazole**); hoặc **Meropenem** / **Imipenem-cilastatin** | Pip-tazo $4.5\text{ g/6h}$; Ceftriaxone $2\text{–}4\text{ g/24h}$; Cefepime $1\text{–}2\text{ g/12h}$; Cefoperazone $2\text{ g/12h}$; Genta $80\text{ mg/8h}$; Amikacin $5\text{ mg/kg/8h}$; Cipro $500\text{ mg/12h}$; Levo $500\text{ mg/24h}$; Moxi $400\text{ mg/24h}$; Meropenem $1\text{ g/8h}$; Imipenem $1\text{–}2\text{ g/12h}$; Metronidazole $500\text{ mg/8h}$ IV | **7–14 ngày.** Lưu ý giảm liều Cefoperazone nếu tắc mật nặng/suy gan. |
| **9. Áp xe gan do vi khuẩn** | **Tất cả mức độ (Bảng II.16 BYT)** | Tương tự Nhiễm khuẩn đường mật độ II–III (**Ampicillin-sulbactam**, **Piperacillin-tazobactam**, **Ceftriaxone**, **Cefepime**, **Cefoperazone**, **FQ**, **AG**, **Carbapenem**) + **Metronidazole** nếu nghi kỵ khí | Liều IV tương tự bảng Nhiễm khuẩn đường mật ở trên; Metronidazole $500\text{ mg/8h}$ IV | **2–4 tuần** (IV tối thiểu 2 tuần rồi chuyển PO). Chọc hút/dẫn lưu ổ áp xe nếu $> 5\text{ cm}$ hoặc dọa vỡ. |
| **10. Viêm phúc mạc** | **Tiên phát (SBP — xơ gan)** | **Ceftriaxone**, **Cefotaxime**, **Levofloxacin**, hoặc **Moxifloxacin** (kháng thuốc: **Imipenem**, **Meropenem**, **Ciprofloxacin**) | Ceftriaxone $1\text{–}2\text{ g/12–24h}$ IV; Cefotaxime $1\text{–}2\text{ g/6–8h}$ IV; Levo $750\text{ mg/24h}$ IV; Moxi $400\text{ mg/12–24h}$ IV; Imipenem $500\text{ mg/6h}$ ($1\text{ g/8h}$); Meropenem $1\text{ g/8h}$; Cipro $400\text{ mg/12h}$ IV | **5–14 ngày.** Truyền **Albumin** $1.5\text{ g/kg}$ trong 6h đầu + $1\text{ g/kg}$ ngày 3. Dự phòng XHTH xơ gan: Ceftriaxone $1\text{ g/ngày}$ hoặc Cipro $400\text{ mg}\times 2$ $\times 7$ ngày. |
| | **Thứ phát (thủng tạng, ổ bụng)** | **Piperacillin-tazobactam** + **Metronidazole**; Nặng: (**Imipenem-cilastatin** hoặc **Meropenem**) + **Metronidazole** | Pip-tazo $4.5\text{ g/8h}$ IV; Imipenem $500\text{ mg/6h}$ hoặc $1\text{ g/8h}$; Meropenem $1\text{ g/8h}$ + Metronidazole $500\text{ mg/8–12h}$ IV | Kết hợp phẫu thuật xử trí ổ nhiễm nguyên phát. |

---

### 3.4. Chương VI, IX, X & XI — Xương khớp, Thần kinh, Tiết niệu & Suy giảm miễn dịch (5 chẩn đoán)

| Chẩn đoán | Phân tầng / Tình huống | Phác đồ khuyến cáo (trong 24 KS) | Liều chuẩn người lớn & Đường dùng | Thời gian & Lưu ý lâm sàng |
| :--- | :--- | :--- | :--- | :--- |
| **11. Viêm xương tủy nhiễm khuẩn** | **Nghi MRSA** | **Vancomycin** (thay thế/dị ứng: **Levofloxacin** PO $\pm$ Rifampicin `[Ngoài DM]`) | Vancomycin $1\text{ g/12h}$ IV; Levofloxacin $750\text{ mg/24h}$ PO | **$\ge 6$ tuần** (IV liều cao kéo dài). |
| | **Nghi *P. aeruginosa* / Gram âm** | *P. aeruginosa*: (**Cefepime** hoặc **Piperacillin-tazobactam**) + (**Gentamicin** hoặc **Amikacin**) $\rightarrow$ sau đó **Ciprofloxacin** PO<br>Gram âm đường ruột: **Ceph TH3/TH4** IV hoặc **Levofloxacin** | Gentamicin $5\text{ mg/kg/24h}$ hoặc Amikacin $15\text{ mg/kg/24h}$ (~2 tuần) $\rightarrow$ Cipro $500\text{ mg}\times 2\text{/ngày}$ PO; Levo $500\text{ mg/24h}$ IV/PO | **3–4 tuần** (Gram âm) đến **6 tuần** (*P. aeruginosa*). |
| **12. Viêm màng não mủ** | **Người lớn 18–50 tuổi** | **Ceftriaxone** hoặc **Cefotaxime** ($\pm$ **Vancomycin** nếu nghi phế cầu kháng thuốc) | Ceftriaxone $4\text{ g/ngày}$ (chia 12–24h) IV; Cefotaxime $8\text{–}12\text{ g/ngày}$ (chia 4–6h) IV; Vancomycin $30\text{–}45\text{ mg/kg/ngày}$ chia 8–12h (trough $15\text{–}20\text{ µg/mL}$) | **10–14 ngày** & hết sốt $\ge 3$ ngày (Não mô cầu 7 ngày; Hib 10 ngày; Phế cầu 14 ngày; Gram âm/tụ cầu 21 ngày). **Dexamethasone** $0.6\text{ mg/kg/ngày}\times 4$ ngày trước/cùng KS 15 phút. |
| | **$> 50$ tuổi / Suy giảm miễn dịch** | **Ceftriaxone** / **Cefotaxime** + Ampicillin `[Ngoài DM — phủ Listeria]` $\pm$ **Vancomycin** | Như trên | Không trì hoãn KS khi chờ chụp CT sọ não. |
| | **Sau chấn thương / Phẫu thuật sọ não / Dò DNT** | **Vancomycin** + (**Cefepime** hoặc **Meropenem**) | Vancomycin $30\text{–}45\text{ mg/kg/ngày}$ + Cefepime $6\text{ g/ngày}$ (chia 8h) hoặc Meropenem $6\text{ g/ngày}$ (chia 8h) IV | Bảng II.20 BYT cũng nêu Cipro $800\text{–}1200\text{ mg/ngày}$ chia 8–12h, Amikacin $15\text{ mg/kg/ngày}$ chia 8h, Genta $5\text{ mg/kg/ngày}$ chia 8h. |
| **13. Viêm thận bể thận cấp** | **Nhẹ (ngoại trú — PO)** | **Amoxicillin**, **Amoxicillin-clavulanate**, **Co-trimoxazole**, **Ciprofloxacin**, hoặc **Ofloxacin** | Amox $500\text{ mg}\times 3$; Amox-clav $500/62.5\text{ mg}\times 3$; Co-tri $80/400\text{ mg}\times 2\text{ viên/12h}$; Cipro $250\text{–}500\text{ mg}\times 2$; Oflo $200\text{ mg}\times 2$ | **7–14 ngày** (không biến chứng). |
| | **Nặng / Nội trú (IV)** | **Amoxicillin**, **Amoxicillin-clavulanate**, **Ampicillin-sulbactam**, **Cefotaxime**, **Ceftriaxone**, **Cefoperazone**, **Imipenem**, **Meropenem**, **Ciprofloxacin**, hoặc **Levofloxacin** ($\pm$ **Gentamicin** / **Amikacin**) | Amox $1\text{ g}\times 4$; Amox-clav $1.2\text{ g}\times 2\text{–}3$; Ampi-sulb $1.5\text{ g}\times 4$; Cefotaxime $1\text{ g}\times 3$; Ceftriaxone $1\text{–}2\text{ g/24h}$; Cefoperazone $1\text{–}2\text{ g}\times 2$; Imipenem $250\text{–}500\text{ mg}\times 3\text{–}4$; Meropenem $500\text{ mg}\times 3$; Cipro $200\text{–}400\text{ mg}\times 2$; Levo $250\text{–}750\text{ mg}\times 1$; Genta $3\text{–}5\text{ mg/kg/24h}$; Amikacin $15\text{ mg/kg/24h}$ | **10–14 ngày** IV (chuyển PO sau hết sốt, duy trì tổng **14–21 ngày**). |
| **14. Viêm bàng quang cấp** | **Nữ không biến chứng** | **Co-trimoxazole** hoặc **Amoxicillin-clavulanate** | Co-tri $80/400\text{ mg}\times 1\text{ viên}\times 2\text{/ngày}$ ($\times 3\text{–}5$ ngày); Amox-clav $500/125\text{ mg}\times 2\text{/ngày}$ ($\times 5$ ngày) | Không ưu tiên FQ đầu tay. **Có thai:** Amox-clav 5–7 ngày (tránh FQ, Co-trimoxazole). |
| | **Nam giới / Có yếu tố thuận lợi** | **Co-trimoxazole** hoặc **Amoxicillin-clavulanate** | Như trên | Nam giới: **14 ngày**; có yếu tố thuận lợi: **7–10 ngày**. |
| **15. Sốt giảm bạch cầu hạt trung tính & Sau ghép tủy** | **Nguy cơ cao** (MASCC $< 21$, ANC $< 500$ kéo dài $> 7$ ngày, suy tạng) — **Đơn trị liệu khởi đầu** | **Cefepime**, **Piperacillin-tazobactam**, **Imipenem-cilastatin**, hoặc **Meropenem** | Cefepime $2\text{ g/8h}$ IV; Pip-tazo $4.5\text{ g/6h}$ IV; Imipenem $500\text{ mg/6h}$ hoặc $1\text{ g/8h}$ IV; Meropenem $1\text{ g/8h}$ IV | **Dùng KS IV trong vòng 60 phút.** Nếu rõ ổ/VK: theo phác đồ VK đó (VD: NKH *E. coli* $\ge 14$ ngày) và đến khi ANC $> 500\text{/µL}$. Nếu không rõ ổ, cấy (-): đến khi hết sốt $\ge 48\text{h}$ VÀ ANC $> 500\text{/µL}$. |
| | **Phối hợp bổ sung khi có chỉ định** | + **Amikacin** / **Gentamicin** (sốc/nghi kháng thuốc);<br>+ **Ciprofloxacin** / **Levofloxacin** / **Moxifloxacin**;<br>+ **Vancomycin** (NK da mô mềm, chân catheter, viêm phổi, NKH nghi Gram+) | Cipro $400\text{ mg/8h}$; Levo $750\text{ mg/24h}$; Moxi $400\text{ mg/24h}$; Vancomycin $1\text{ g/12h}$ IV; Amikacin $15\text{–}20\text{ mg/kg/24h}$ | Nếu sốt kéo dài $> 4\text{–}7$ ngày không đáp ứng KS $\rightarrow$ đánh giá bổ sung thuốc kháng nấm. |

---

## 4. HƯỚNG DẪN PHA TIÊM/TRUYỀN, TỐC ĐỘ TRUYỀN & DUNG MÔI TƯƠNG HỢP (PHỤ LỤC 4 — 24 KHÁNG SINH)

> *Viết tắt:* **NCPT** = Nước cất pha tiêm; **NaCl 0,9%** = Natri clorid 0,9%; **Glu 5%** = Glucose 5%; **RL** = Ringer Lactat; **IM** = Tiêm bắp; **IV bolus** = Tiêm tĩnh mạch chậm; **IV truyền** = Truyền tĩnh mạch.

| # | Kháng sinh (Hàm lượng) | Tiêm bắp (IM) | Tiêm TM chậm (IV bolus) | Truyền TM (IV truyền) & Thời gian truyền | Dung môi tương hợp & Lưu ý ổn định/an toàn |
| :-: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Ampicillin-sulbactam** (1,5g; 3g) | 1,5g / 3,2mL NCPT hoặc Lidocain 0,5–2% (dùng trong 1h) | 1,5g / 3,2mL NCPT, tiêm **10–15 phút** | Hòa tan 1,5g/3,2mL NCPT, pha loãng 50–100mL, truyền **15–30 phút** | **NaCl 0,9%.** Dung dịch pha loãng dùng trong vòng 8 giờ. |
| **2** | **Amoxicillin** (250mg; 500mg; 1g) | 500mg / 2,5mL; 1g / 4mL NCPT | 250mg / 5mL NCPT, tiêm **3–4 phút** | Hòa tan 250mg/5mL NCPT, pha loãng 50–100mL, truyền **30–60 phút** | **NaCl 0,9%.** |
| **3** | **Amoxicillin-clavulanate** (600mg; 1,2g) | **Không IM** | 600mg/10mL hoặc 1,2g/20mL NCPT, tiêm **3–4 phút** | 600mg / 50mL (1,2g / 100mL), truyền **30–40 phút** | **NCPT, NaCl 0,9%.** Hoàn tất truyền trong 3–4 giờ ở 25°C. |
| **4** | **Piperacillin** (2g; 3g; 4g) | 1g / 2,5mL (không tiêm $> 2\text{ g}$/vị trí) | 1g / 5mL, tiêm **3–5 phút** | Pha loãng $\ge 50\text{ mL}$, truyền **20–30 phút** | **Glu 5%.** |
| **5** | **Piperacillin-tazobactam** (2,5g; 4,5g) | **Không IM** | 2,5g/10mL hoặc 4,5g/20mL NCPT/NaCl 0,9%, tiêm **3–5 phút** | Pha loãng $\ge 50\text{ mL}$, truyền **$\ge 30$ phút** | **Glu 5%, NaCl 0,9%, RL.** Hòa tan hoàn toàn có thể mất 10 phút. |
| **6** | **Cefazolin** (500mg; 1g) | 500mg / 2mL; 1g / 2,5mL NCPT | Pha 5mL NCPT, tiêm **3–5 phút** | Pha loãng 50–100mL, truyền gián đoạn (30–60 phút) hoặc liên tục | **Glu 5%, NaCl 0,9%, RL.** |
| **7** | **Cefoxitin** (1g; 2g) | **Không IM** | 1g/10mL; 2g/10–20mL, tiêm **3–5 phút** | Pha loãng 50–100mL, truyền gián đoạn/liên tục | **Glu 5%, NaCl 0,9%, NaCl-Glu, Ringer, Hartmann.** |
| **8** | **Ceftriaxone** (250mg; 500mg; 1g; 2g) | Mỗi 250mg / 1mL Lidocain ($> 1\text{ g}$ chia 2 vị trí) | 1g / 10mL NCPT, tiêm **2–4 phút** | Hòa tan 1g/10mL NCPT, pha loãng 50–100mL, truyền **15–30 phút** (hoặc $\ge 30$ phút) | **Glu 5%, NaCl 0,9%, NaCl-Glu.** **CẢNH BÁO:** Không pha/truyền chung đường với dịch chứa $\text{Ca}^{2+}$ (Ringer Lactat, Hartmann) do nguy cơ kết tủa. |
| **9** | **Cefotaxime** (500mg; 1g; 2g) | 500mg/2mL; 1g/3mL; 2g/5mL NCPT ($> 2\text{ g}$ chia 2 vị trí) | Pha 10mL NCPT, tiêm **3–5 phút** | Hòa tan 4mL NCPT, pha loãng 50–100mL, truyền **20–60 phút** | **Glu 5%, NaCl 0,9%.** |
| **10** | **Cefoperazone** | Tiêm bắp sâu | **Không IV bolus** | Truyền gián đoạn **15–30 phút** hoặc truyền liên tục | **NaCl 0,9%, Glu 5%, RL.** Nồng độ $> 333\text{ mg/mL}$ cần lắc mạnh. |
| **11** | **Cefepime HCl** (500mg; 1g; 2g) | 500mg/1,3mL; 1g/2,4mL NCPT, NaCl 0,9% hoặc Lidocain 0,5–1% | **Không IV bolus** | Pha loãng trong 50–100mL, truyền **$\ge 30$ phút** | **Glu 5%, NaCl 0,9%, Glu-NaCl.** |
| **12** | **Imipenem-cilastatin** (250mg; 500mg) | 500mg / 2mL Lidocain 1% (dùng trong 1h) | **Không IV bolus** | Hòa tan 10mL NaCl 0,9%, pha loãng 100mL; truyền **20–30 phút** (250–500mg) hoặc **40–60 phút** (1g) *(NKH/HAP nặng có thể truyền kéo dài 3–4h)* | **NaCl 0,9%, Glu 5%, NaCl-Glu, RL.** Không đun nóng dung dịch. |
| **13** | **Meropenem** (500mg; 1g) | **Không IM** | 500mg / 10mL NCPT, tiêm **3–5 phút** | Pha nồng độ 1–20 mg/mL (50–100mL), truyền **15–30 phút** | **NaCl 0,9%, Glu 5%.** Dùng ngay nếu pha Glu 5%; ổn định 3 giờ ở 25°C trong NaCl 0,9%. |
| **14** | **Ciprofloxacin** (chai 2mg/mL; ống 10mg/mL) | **Không IM** | **Không IV bolus** | Pha loãng đến **1–2 mg/mL**, truyền **$\ge 60$ phút** | **Glu 5%, NaCl 0,9%, Ringer, Hartmann.** Chai pha sẵn dùng trực tiếp. |
| **15** | **Levofloxacin** (chai 5mg/mL; ống 25mg/mL) | **Không IM** | **Không IV bolus** | Pha loãng đến **5 mg/mL**; truyền **$\ge 60$ phút** (500mg), **$\ge 90$ phút** (750mg) | **NaCl 0,9%, Glu 5%.** Truyền quá nhanh gây tụt huyết áp. |
| **16** | **Ofloxacin** (chai pha sẵn 2mg/mL) | **Không IM** | **Không IV bolus** | Không cần pha loãng; truyền **30 phút** (200mg), **60 phút** (400mg) | **NaCl 0,9%, Glu 5%.** |
| **17** | **Moxifloxacin** (chai 400mg/250mL) | **Không IM** | **Không IV bolus** | Không cần pha loãng; truyền **$> 60$ phút** | **Glu 5%** (chai pha sẵn). |
| **18** | **Amikacin** (ống 50–250mg/mL) | Tiêm bắp trực tiếp | **Tránh IV bolus** *(nguy cơ liệt cơ hô hấp — Phần I BYT)* | Pha loãng 500mg / 100–200mL, truyền **30–60 phút** | **NaCl 0,9%, Ringer, RL.** Không trộn chung chai với Beta-lactam. |
| **19** | **Gentamicin** (ống 40mg/mL) | Tiêm bắp ($\ge 4\text{ mL}$ chia nhiều vị trí) | **Tránh IV bolus** *(nguy cơ liệt cơ hô hấp)* | Pha loãng 50–200mL, truyền **30 phút – 2 giờ** | **NaCl 0,9%, Glu 5%, RL, Hartmann.** Không trộn chung chai với Beta-lactam. |
| **20** | **Vancomycin** (500mg; 1g) | **Không IM** | **Không IV bolus** | Hòa tan 500mg/10mL NCPT, pha loãng mỗi **500mg / 100mL** ($\le 5\text{ mg/mL}$), truyền **$\ge 60$ phút** (liều $> 1\text{ g}$ truyền **90–120 phút**). Truyền liên tục: 2,5–5 mg/mL trong 24h | **Glu 5%, NaCl 0,9%.** Truyền nhanh gây **hội chứng Red-man** (đỏ da, ngứa, tụt HA). |
| **21** | **Erythromycin** (500mg; 1g) | **Không IM** | **Không IV bolus** | Hòa tan 500mg/10mL NCPT, pha loãng 100mL, truyền **20–60 phút** | **NaCl 0,9%, Ringer.** Dễ gây viêm tĩnh mạch tại chỗ nếu nồng độ cao. |
| **22** | **Metronidazole** (chai 5mg/mL) | **Không IM** | **Không IV bolus** | Không cần pha loãng, truyền **$\ge 60$ phút** (hoặc truyền liên tục) | **NaCl 0,9%, Glu 5%, NaCl-Glu.** Không bảo quản lạnh (tránh kết tinh). |
| **23** | **Fosfomycin** (bột 1g) | Pha 10mL NCPT | **Không IV bolus** | Pha loãng trong **$\ge 250\text{ mL}$**, truyền **30–60 phút** | **NaCl 0,9%, RL, Glu 5%.** Mỗi 1g chứa ~14,4 mEq $\text{Na}^+$ (thận trọng suy tim/quá tải dịch). |
| **24** | **Co-trimoxazole** (ống 10; 20; 30mL) | **Không IM** | **Không IV bolus** | Pha loãng mỗi **5mL trong 125mL** (hoặc 75mL nếu hạn chế dịch), truyền **60–90 phút** | **Glu 5%.** Dùng ngay sau pha, không để kết tủa. |

---

## 5. HIỆU CHỈNH LIỀU THEO CHỨC NĂNG THẬN (`CrCl`) & GAN (CHILD-PUGH) — 24 KHÁNG SINH

> **Nguyên tắc vàng cho App:** Liều đầu tiên (**Loading dose**) của hầu hết kháng sinh (đặc biệt trong nhiễm khuẩn huyết, sốc nhiễm khuẩn, viêm màng não) **luôn giữ nguyên 100% liều chuẩn**, sau đó mới áp dụng hiệu chỉnh liều duy trì theo `CrCl` / `Child-Pugh`.

| # | Kháng sinh | CrCl $> 50$ mL/phút | CrCl $30\text{–}50$ mL/phút | CrCl $10\text{–}29$ mL/phút | CrCl $< 10$ mL/phút / Lọc máu (HD) | Hiệu chỉnh Suy gan (Child-Pugh) |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Ampicillin-sulbactam** | $1.5\text{–}3\text{ g/6h}$ | $1.5\text{–}3\text{ g/6–8h}$ | $1.5\text{–}3\text{ g/12h}$ | $1.5\text{–}3\text{ g/24h}$; HD: dùng liều sau lọc máu | Không cần chỉnh liều |
| **2** | **Amoxicillin** | $500\text{ mg–1 g/8h}$ | Giữ nguyên | $500\text{ mg–1 g/12h}$ | $500\text{ mg–1 g/24h}$; HD: bổ sung sau lọc máu | Không cần chỉnh liều |
| **3** | **Amoxicillin-clavulanate** | $1.2\text{ g/8h}$ IV | Giữ nguyên | $1.2\text{ g}$ nạp, sau $600\text{ mg/12h}$ | $1.2\text{ g}$ nạp, sau $600\text{ mg/24h}$; HD: + $600\text{ mg}$ sau HD | Thận trọng (nguy cơ viêm gan ứ mật), theo dõi men gan |
| **4** | **Piperacillin** | $3\text{–}4\text{ g/4–6h}$ | $3\text{–}4\text{ g/6–8h}$ | $3\text{–}4\text{ g/8–12h}$ | $3\text{–}4\text{ g/12h}$; HD: bổ sung $1\text{ g}$ sau HD | Không cần chỉnh liều |
| **5** | **Piperacillin-tazobactam**[^piptazo] | $> 40$: $4.5\text{ g/6–8h}$ | $20\text{–}40$: $2.25\text{ g/6h}$ (HAP: $3.375\text{ g/6h}$) | $< 20$: $2.25\text{ g/8h}$ (HAP: $2.25\text{ g/6h}$) | HD: $2.25\text{ g/12h}$ (HAP: $/8\text{h}$) + $0.75\text{ g}$ sau HD | Không cần chỉnh liều |
| **6** | **Cefazolin** | $1\text{–}2\text{ g/8h}$ | $1\text{–}2\text{ g/12h}$ | $0.5\text{–}1\text{ g/12–24h}$ | $0.5\text{–}1\text{ g/24–48h}$; HD: $1\text{–}2\text{ g}$ sau mỗi lần HD | Không cần chỉnh liều |
| **7** | **Cefoxitin** | $1\text{–}2\text{ g/6–8h}$ | $1\text{–}2\text{ g/8–12h}$ | $1\text{–}2\text{ g/12–24h}$ | $0.5\text{–}1\text{ g/24–48h}$; HD: liều nạp sau HD | Không cần chỉnh liều |
| **8** | **Ceftriaxone** | $1\text{–}2\text{ g/12–24h}$ | **Không cần chỉnh** | **Không cần chỉnh** | **Không cần chỉnh** (không bị lọc qua HD) | Không cần chỉnh (nếu suy gan + suy thận nặng phối hợp: tối đa $2\text{ g/ngày}$) |
| **9** | **Cefotaxime** | $1\text{–}2\text{ g/6–8h}$ | Giữ nguyên | $1\text{–}2\text{ g/12h}$ (khi CrCl $< 20$) | $1\text{–}2\text{ g/24h}$; HD: bổ sung $0.5\text{–}1\text{ g}$ sau HD | Không cần chỉnh liều |
| **10** | **Cefoperazone**[^cefop] | $1\text{–}2\text{ g/12h}$ | **Không cần chỉnh** | **Không cần chỉnh** | **Không cần chỉnh** (dùng sau HD) | **Tắc mật / Suy gan nặng:** tối đa $2\text{–}4\text{ g/ngày}$; **Suy gan + suy thận:** tối đa $1\text{–}2\text{ g/ngày}$ |
| **11** | **Cefepime HCl** | $> 60$: $1\text{–}2\text{ g/8–12h}$ | $30\text{–}60$: $1\text{–}2\text{ g/12–24h}$ | $11\text{–}29$: $0.5\text{–}2\text{ g/24h}$ | $\le 10$: $0.25\text{–}1\text{ g/24h}$; HD: $1\text{ g}$ sau mỗi lần HD | Không cần chỉnh liều *(Cảnh báo độc thần kinh nếu không giảm liều khi suy thận)* |
| **12** | **Imipenem-cilastatin** | $500\text{ mg/6h}$ ($1\text{ g/8h}$) | $30\text{–}59$: $250\text{–}500\text{ mg/6–8h}$ | $15\text{–}29$: $250\text{–}500\text{ mg/12h}$ | $< 15$: **Tránh dùng** trừ khi có HD ($250\text{–}500\text{ mg/12h}$ sau HD) | Không cần chỉnh liều |
| **13** | **Meropenem** | $1\text{ g/8h}$ (VMN $2\text{ g/8h}$) | $26\text{–}50$: $1\text{ g/12h}$ | $10\text{–}25$: $500\text{ mg/12h}$ | $< 10$: $500\text{ mg/24h}$; HD: dùng sau lọc máu | Không cần chỉnh liều |
| **14** | **Ciprofloxacin** | $400\text{ mg/8–12h}$ IV | Giữ nguyên | $200\text{–}400\text{ mg/12–24h}$ | $200\text{–}400\text{ mg/24h}$; HD: sau lọc máu | Không cần chỉnh (thận trọng Child-Pugh C) |
| **15** | **Levofloxacin** | $500\text{–}750\text{ mg/24h}$ | $20\text{–}49$: $750\text{ mg/48h}$ hoặc nạp $500\text{ mg}\rightarrow 250\text{ mg/24h}$ | $10\text{–}19$: nạp $750\text{ mg}\rightarrow 500\text{ mg/48h}$ (hoặc nạp $500\text{ mg}\rightarrow 250\text{ mg/48h}$) | HD: tương tự CrCl $10\text{–}19$, không cần liều bù sau HD | Không cần chỉnh liều |
| **16** | **Ofloxacin** | $200\text{–}400\text{ mg/12h}$ | $20\text{–}50$: $200\text{–}400\text{ mg/24h}$ | $< 20$: nạp $200\text{–}400\text{ mg}\rightarrow 100\text{–}200\text{ mg/24h}$ | HD: $100\text{–}200\text{ mg/24h}$ | Suy gan nặng (xơ gan cổ trướng): tối đa $400\text{ mg/ngày}$ |
| **17** | **Moxifloxacin** | $400\text{ mg/24h}$ | **Không cần chỉnh** | **Không cần chỉnh** | **Không cần chỉnh** | Không cần chỉnh Child-Pugh A–B; thận trọng Child-Pugh C |
| **18** | **Amikacin** | $15\text{–}20\text{ mg/kg/24h}$ | $15\text{ mg/kg/36h}$ hoặc $7.5\text{ mg/kg/24h}$ | $7.5\text{ mg/kg/48h}$ (theo TDM) | Liều nạp $7.5\text{ mg/kg}$, lặp lại theo **TDM** (đáy $< 5\text{ µg/mL}$); HD: $5\text{–}7.5\text{ mg/kg}$ sau HD | Không cần chỉnh liều |
| **19** | **Gentamicin** | $5\text{–}7\text{ mg/kg/24h}$ | $5\text{ mg/kg/36h}$ | $5\text{ mg/kg/48h}$ (theo TDM) | Liều nạp $2\text{ mg/kg}$, lặp lại theo **TDM** (đáy $< 1\text{ µg/mL}$); HD: $1\text{–}2\text{ mg/kg}$ sau HD | Không cần chỉnh liều |
| **20** | **Vancomycin** | $15\text{–}20\text{ mg/kg/8–12h}$ | $15\text{ mg/kg/24h}$ | $15\text{ mg/kg/24–48h}$ | Liều nạp $15\text{–}25\text{ mg/kg}$, duy trì theo **TDM** (đáy $10\text{–}15$ hoặc $15\text{–}20\text{ µg/mL}$ cho NK nặng); HD: $500\text{–}1000\text{ mg}$ sau HD | Không cần chỉnh liều |
| **21** | **Erythromycin** | $500\text{ mg–1 g/6h}$ | Giữ nguyên | Giữ nguyên | $50\text{–}75\%$ liều chuẩn (tối đa $2\text{ g/ngày}$) | **Suy gan nặng:** giảm 50% liều hoặc tránh dùng (nguy cơ viêm gan ứ mật) |
| **22** | **Metronidazole** | $500\text{ mg/8h}$ | Giữ nguyên | Giữ nguyên | Giữ nguyên (hoặc giảm 50% nếu dùng kéo dài/suy thận giai đoạn cuối) | **Child-Pugh C:** giảm 50% liều ($500\text{ mg/12–24h}$) |
| **23** | **Fosfomycin IV**[^fosfo] | $> 40$: $4\text{ g/6–8h}$ | $31\text{–}40$: nạp $\le 8\text{ g}\rightarrow 70\%$ liều ngày (chia 2–3); $21\text{–}30$: $60\%$ liều ngày | $11\text{–}20$: $40\%$ liều ngày | $< 10$: $20\%$ liều ngày (chia 1–2); HD: $2\text{–}4\text{ g}$ sau mỗi lần HD | Không cần chỉnh liều |
| **24** | **Co-trimoxazole IV**[^cotri] | $> 30$: $100\%$ liều ($8\text{–}20\text{ mg TMP/kg/ngày}$) | Giữ nguyên (nếu $> 30$) | $15\text{–}30$: **giảm 50% liều** | $< 15$: **Tránh dùng** (nếu bắt buộc: 50% liều + theo dõi sát $\text{K}^+$, SCr) | **Suy gan nặng:** tránh dùng |

[^piptazo]: [NephroResource — Piperacillin-tazobactam Renal Dosing (FDA Zosyn Label)](https://nephroresource.com/database/piperacillin-tazobactam)
[^cefop]: [MIMS Việt Nam — Cefoperazone](https://www.mims.com/vietnam/drug/info/cefoperazone?mtype=generic) & [Pfizer Magnamycin Label](https://labeling.pfizer.com/ShowLabeling.aspx?id=14801)
[^fosfo]: [Oxford University Hospitals NHS — Adult Antimicrobial Guide: Fosfomycin](https://ouh.quris.com/hospital-guidelines/adult-antimicrobial-guide/adult-antimicrobial-drug-monographs/fosfomycin/)
[^cotri]: [IDdocs.ca — Antibiotic Dosing Guidelines for Adults with Renal Dysfunction](https://iddocs.ca/handbook/4-antibiotic-dosing-guidelines-for-adults-with-renal-dysfunction.html)

---

## 6. TÁC DỤNG KHÔNG MONG MUỐN (ADR), CHỐNG CHỈ ĐỊNH & TƯƠNG TÁC THUỐC (24 KHÁNG SINH)

| Nhóm / Kháng sinh | ADR nổi bật cần theo dõi | Chống chỉ định chính | Tương tác thuốc quan trọng (App cảnh báo tự động) |
| :--- | :--- | :--- | :--- |
| **Penicillin & Ức chế Beta-lactamase**<br>*(Ampicillin-sulbactam, Amoxicillin, Amox-clav, Piperacillin, Pip-tazo)* | Quá mẫn / sốc phản vệ; tiêu chảy, viêm đại tràng *C. difficile*; **viêm gan ứ mật** (Amox-clav); hạ $\text{K}^+$, quá tải $\text{Na}^+$, giảm tiểu cầu (Pip-tazo liều cao) | Dị ứng Penicillin nặng (phản vệ, SJS/TEN); tiền sử vàng da ứ mật do Amox-clav | **Pip-tazo + Vancomycin:** tăng mạnh nguy cơ tổn thương thận cấp (AKI). **Beta-lactam + Aminoglycosid:** bất hoạt nhau nếu trộn chung chai. **Methotrexate:** giảm thải trừ MTX (độc tính tủy xương). **Allopurinol + Amox/Ampi:** tăng phát ban da. |
| **Cephalosporin**<br>*(Cefazolin, Cefoxitin, Ceftriaxone, Cefotaxime, Cefoperazone, Cefepime)* | Quá mẫn; tiêu chảy; **bùn mật/sỏi giả đường mật** (Ceftriaxone); **rối loạn đông máu / giảm Prothrombin** (Cefoperazone, Cefoxitin — vòng MTT); **độc thần kinh/bệnh não/co giật** (Cefepime khi suy thận) | Dị ứng Cephalosporin hoặc phản vệ nặng với Beta-lactam (đặc biệt cùng chuỗi bên R1); trẻ sơ sinh tăng bilirubin (Ceftriaxone) | **Ceftriaxone + Dịch chứa $\text{Ca}^{2+}$ (RL/Hartmann):** kết tủa phổi–thận. **Cefoperazone + Rượu:** phản ứng kiểu Disulfiram; **+ Warfarin:** tăng INR mạnh (bổ sung Vitamin K nếu cần). |
| **Carbapenem**<br>*(Imipenem-cilastatin, Meropenem)* | **Hạ ngưỡng co giật** (Imipenem cao hơn rõ so với Meropenem, nhất là khi suy thận/bệnh lý TKTW); tiêu chảy *C. difficile*; tăng men gan thoáng qua | Quá mẫn Carbapenem hoặc phản vệ nặng Beta-lactam | **Carbapenem + Valproic acid / Natri valproat:** giảm nồng độ Valproate $60\text{–}90\%$ trong 24–48h $\rightarrow$ **CHỐNG CHỈ ĐỊNH PHỐI HỢP** (nguy cơ co giật không kiểm soát). **Imipenem + Ganciclovir:** tăng nguy cơ co giật toàn thể. |
| **Fluoroquinolon**<br>*(Ciprofloxacin, Levofloxacin, Ofloxacin, Moxifloxacin)* | **Kéo dài khoảng QTc / xoắn đỉnh** (Moxifloxacin > Levofloxacin); **viêm/đứt gân Achilles** (người cao tuổi, dùng Corticoid); hạ/tăng đường huyết; lú lẫn/co giật; phình tách động mạch chủ | Tiền sử đứt gân do FQ; **nhược cơ nặng** (làm nặng yếu cơ hô hấp); phụ nữ có thai/cho con bú; kéo dài QTc bẩm sinh (Moxifloxacin) | **+ Thuốc kéo dài QTc** (Amiodarone, Ondansetron, Erythromycin, Haloperidol): nguy cơ xoắn đỉnh. **+ Corticoid:** tăng nguy cơ đứt gân. **Ciprofloxacin + Theophyllin / Warfarin / Tizanidin:** ức chế CYP1A2, tăng độc tính mạnh. **Đường uống + Cation ($\text{Ca}^{2+}, \text{Mg}^{2+}, \text{Al}^{3+}, \text{Fe}^{2+}$):** giảm hấp thu mạnh (uống cách 2–4h). |
| **Aminoglycosid**<br>*(Amikacin, Gentamicin)* | **Độc thận** (hoại tử ống thận cấp, hồi phục nếu phát hiện sớm); **độc tai** (tiền đình & ốc tai, thường không hồi phục); **chẹn thần kinh–cơ** (liệt cơ hô hấp nếu tiêm IV bolus) | Nhược cơ nặng; tiền sử độc tai/dị ứng AG; thận trọng tối đa ở phụ nữ có thai | **+ Vancomycin / Amphotericin B / Cisplatin / NSAID / Furosemid:** cộng hưởng độc thận & độc tai nghiêm trọng (đặc biệt quan trọng ở **BN Ung thư truyền Cisplatin**). **+ Thuốc giãn cơ:** kéo dài liệt cơ. |
| **Vancomycin** | **Hội chứng Red-man** (truyền nhanh); **độc thận** (tăng khi trough $> 20\text{ µg/mL}$); độc tai; giảm bạch cầu hạt khi dùng kéo dài | Quá mẫn với Vancomycin | **+ Piperacillin-tazobactam hoặc Aminoglycosid hoặc Cisplatin:** tăng nguy cơ AKI rõ rệt $\rightarrow$ theo dõi SCr mỗi ngày & định lượng TDM. |
| **Erythromycin** | Rối loạn tiêu hóa (co thắt ruột); **kéo dài QTc / xoắn đỉnh**; viêm tĩnh mạch tại chỗ (IV); viêm gan ứ mật; điếc thoáng qua liều cao | Tiền sử kéo dài QTc; suy gan nặng; đang dùng thuốc ức chế/chuyển hóa mạnh qua CYP3A4 gây loạn nhịp | **Ức chế mạnh CYP3A4:** tăng nồng độ **Warfarin** (chảy máu), **Simvastatin/Atorvastatin** (tiêu cơ vân), **Digoxin**, **Carbamazepin**, **Cyclosporin/Tacrolimus**, **Colchicin** (ngộ độc tử vong). **+ FQ/Ondansetron:** kéo dài QTc. |
| **Metronidazole** | Vị kim loại, buồn nôn; **bệnh thần kinh ngoại biên** (tê bì tay chân khi dùng kéo dài $> 4$ tuần); giảm bạch cầu; nước tiểu sẫm màu | Quá mẫn Nitroimidazol; 3 tháng đầu thai kỳ (thận trọng) | **+ Rượu / Ethanol:** phản ứng Disulfiram (đỏ bừng, nôn, tụt HA). **+ Warfarin:** ức chế CYP2C9, tăng INR mạnh. **+ Lithium:** tăng độc tính Lithium. **+ 5-FU / Busulfan** (hóa trị ung thư): tăng độc tính thuốc hóa chất. |
| **Fosfomycin** | **Quá tải Natri & Hạ Kali máu** (mỗi $1\text{ g}$ chứa ~14,4 mEq $\text{Na}^+$); tiêu chảy; tăng men gan nhẹ | Suy tim mất bù / phù nặng không kiểm soát (dạng IV liều cao); quá mẫn | **+ Lợi tiểu thải Kali / Corticoid:** làm nặng thêm hạ Kali máu $\rightarrow$ theo dõi $\text{K}^+$ máu. |
| **Co-trimoxazole** | **Phát ban nặng / SJS–TEN**; **tăng Kali máu** (Trimethoprim ức chế kênh ENaC giống Amilorid); tăng nhẹ SCr giả tạo (ức chế bài tiết ống thận); **ức chế tủy xương** (giảm tiểu cầu/BCH); tan máu (thiếu G6PD) | Dị ứng Sulfonamid; suy gan nặng; CrCl $< 15\text{ mL/phút}$; thiếu máu hồng cầu to do thiếu folat; 3 tháng cuối thai kỳ | **+ Methotrexate (hóa trị):** **CHỐNG CHỈ ĐỊNH** (ức chế tủy xương chí mạng do hiệp đồng kháng folat). **+ Warfarin:** tăng INR mạnh. **+ ACEi/ARB/Spironolacton:** tăng Kali máu nặng. **+ Sulfonylurea:** hạ đường huyết nặng. |

---

## 7. LOGIC CẢNH BÁO AN TOÀN TỰ ĐỘNG & ĐÁNH GIÁ XUỐNG THANG (48–72 GIỜ)

### 7.1. Luật cảnh báo cứng (Red / Yellow Flags) trong App
1. **Cảnh báo Đỏ (Chặn / Yêu cầu xác nhận):**
   * Chọn **Carbapenem** (Imipenem/Meropenem) ở BN đang dùng Valproate.
   * Chọn **Co-trimoxazole** ở BN đang hóa trị Methotrexate hoặc có CrCl $< 15\text{ mL/phút}$.
   * Chọn **Ceftriaxone** pha/truyền chung đường với dịch chứa $\text{Ca}^{2+}$ (Ringer Lactat / Hartmann).
   * Chọn **Beta-lactam** khi cờ `Dị ứng nặng Beta-lactam = Có`.
   * Chọn **IV bolus** cho Vancomycin, Fluoroquinolon, Amikacin, Gentamicin, Metronidazole, Cefepime, Cefoperazone, Imipenem, Erythromycin, Fosfomycin, Co-trimoxazole.
2. **Cảnh báo Vàng (Hiển thị thẻ theo dõi bắt buộc):**
   * Phối hợp **Vancomycin + Piperacillin-tazobactam** hoặc **Vancomycin/Aminoglycosid ở BN hóa trị Cisplatin** $\rightarrow$ nhắc theo dõi SCr hằng ngày & TDM.
   * Phối hợp **Fluoroquinolon + Erythromycin** (hoặc thuốc chống nôn Ondansetron ở BN ung thư) $\rightarrow$ nhắc đo ECG kiểm tra **QTc**.
   * Dùng **Cefepime** hoặc **Imipenem** khi `CrCl < 50 mL/phút` $\rightarrow$ nhắc nguy cơ bệnh não/co giật, kiểm tra lại liều đã giảm.
   * Dùng **Fosfomycin IV** $\rightarrow$ tự động tính tải lượng $\text{Na}^+$ (`Số gam/ngày × 14,4 mEq`) và nhắc theo dõi $\text{K}^+$ máu.
   * Dùng **Cefoperazone** ở BN có tắc mật/suy gan hoặc **Metronidazole / Co-trimoxazole** ở BN dùng Warfarin $\rightarrow$ nhắc kiểm tra **INR** sau 48–72 giờ.

### 7.2. Tiêu chuẩn đánh giá đáp ứng, xuống thang & chuyển IV $\rightarrow$ PO (sau 48–72 giờ)
* **Xuống thang (De-escalation):** Ngay khi có kết quả cấy máu/đờm/nước tiểu và kháng sinh đồ, chuyển từ phác đồ phổ rộng sang kháng sinh phổ hẹp nhất còn nhạy cảm; ngừng Vancomycin nếu cấy âm tính với MRSA sau 48–72 giờ.
* **Điều kiện chuyển đổi từ IV sang PO (Switch therapy):**
  1. Cải thiện lâm sàng rõ rệt, **hết sốt $\ge 24\text{–}48$ giờ**, huyết động ổn định.
  2. Đường tiêu hóa hấp thu tốt (không nôn, không tiêu chảy nặng, không tắc ruột).
  3. Không thuộc nhóm bắt buộc duy trì IV kéo dài (viêm màng não mủ, viêm nội tâm mạc, áp xe sâu chưa dẫn lưu, sốc nhiễm khuẩn chưa ổn định).
  4. Ưu tiên các kháng sinh có sinh khả dụng đường uống cao tương đương IV: **Levofloxacin, Moxifloxacin, Ciprofloxacin, Metronidazole, Co-trimoxazole**.
