# ĐẶC TẢ LÂM SÀNG: ĐIỀU TRỊ TOÀN THÂN UNG THƯ VÚ (CLINICAL APP SPEC)

> **Mục đích:** Tài liệu nguồn chuẩn hóa để xây dựng ứng dụng web tra cứu nhanh & gợi ý phác đồ điều trị toàn thân (Hóa trị, Nội tiết, Điều trị đích, Miễn dịch, ADC, Thuốc biến đổi xương) cá thể hóa theo từng bệnh nhân Ung thư vú. **Nguồn chuẩn hóa:** **NCCN Clinical Practice Guidelines in Oncology: Breast Cancer Version 2.2026** (27/02/2026) và **Hướng dẫn chẩn đoán và điều trị Ung thư vú — Bộ Y tế Việt Nam (QĐ 3128/QĐ-BYT ngày 17/07/2020)**.

---

## 1. LUỒNG VẬN HÀNH & DỮ LIỆU ĐẦU VÀO TỐI THIỂU (MINIMAL INPUTS)

Người dùng chọn các thông tin bệnh nhân bên dưới; App sẽ chạy cây quyết định theo **NCCN v2.2026** (gắn nhãn cập nhật mới) đối chiếu với **QĐ 3128/QĐ-BYT** (phù hợp thực hành & BHYT Việt Nam), sau đó tự động tính **BSA**, **CrCl**, **Carboplatin (Calvert)**, xuất danh sách phác đồ ưu tiên/thay thế, liều cụ thể và cảnh báo an toàn.

| Nhóm đầu vào | Thông số người dùng chọn / nhập | Giá trị lựa chọn | Vai trò trong cây quyết định của App |
| :--- | :--- | :--- | :--- |
| **1. Đặc điểm BN** | Tuổi, Giới tính | Số năm; Nữ / Nam | Nam giới kích hoạt nhánh riêng (`BINV-J`: cấm AI đơn trị); tuổi ảnh hưởng OFS, CMF ($> 60$ tuổi giảm liều), G-CSF ($> 65$ tuổi) |
|  | Tình trạng mãn kinh *(nếu Nữ)* | Chưa mãn kinh / Đã mãn kinh / Không rõ *(App có popup kiểm tra theo Mục 2.2)* | Quyết định Tamoxifen vs AI, chỉ định OFS (GnRH agonist), ngưỡng Oncotype DX, Bisphosphonate bổ trợ |
|  | Mang thai *(nếu Nữ tuổi sinh sản)* | Không / Quý 1 / Quý 2–3 ($\le 35$ tuần) / $> 35$ tuần | Kích hoạt nhánh `PREG-1/2` (chặn tuyệt đối nội tiết, kháng HER2, CDK4/6i, PARPi, ADC, miễn dịch) |
| **2. Chẩn đoán & Giai đoạn** | Bối cảnh điều trị | • GĐ 0 (DCIS)<br>• GĐ I–III: Tân bổ trợ (trước mổ)<br>• GĐ I–III: Bổ trợ (sau mổ ngay)<br>• GĐ I–III: Bổ trợ sau tân bổ trợ (`pCR` vs Còn u `ypT1–4/ypN+`)<br>• GĐ IV di căn / Tái phát không mổ được (Bước 1 / Bước 2 / Bước 3+) | Chọn đúng nhánh thuật toán chính của App |
|  | Thể mô bệnh học | Thường gặp (NST/Ống, Tiểu thùy, Hỗn hợp, Vi nhú, Dị sản) / Thể tiên lượng tốt (Ống nhỏ, Nhầy, Mặt sàng, Dạng tuyến nang, Chế tiết) / Thể viêm (IBC — T4d) | Thể tiên lượng tốt (`BINV-11`) giảm tối đa hóa trị; IBC (`IBC-1`) bắt buộc tân bổ trợ |
|  | Phân giai đoạn T, N, M & Độ mô học | `T1mi/1a/1b/1c, T2, T3, T4`; `N0, N1mi, N1 (1–3), N2 (4–9), N3 (≥10)`; `M0/M1`; `G1–G3` | Xác định ngưỡng hóa trị, Pertuzumab, Abemaciclib, Ribociclib, Olaparib, Pembrolizumab |
| **3. Sinh học phân tử & Dấu ấn** | Thụ thể nội tiết (`ER`, `PR`) | `ER`: Âm tính ($<1\%$) / Thấp ($1\text{–}10\%$) / Dương tính ($>10\%$); `PR`: Âm / Dương ($<20\%$ vs $\ge 20\%$) | Phân loại HR+ vs HR-, phân nhóm St. Gallen 2015, cảnh báo ER-low hành xử như TNBC |
|  | Tình trạng `HER2` & `Ki-67` | `IHC 0` (HER2 Null) / `IHC 0+` (Ultralow) / `IHC 1+` hoặc `2+/ISH-` (HER2 Low) / `IHC 3+` hoặc `ISH+` (HER2 Positive); `Ki-67` (`%`) | Phân loại HER2+ vs HER2-low/ultralow (chỉ định **T-DXd** ở GĐ IV) và Lòng ống A vs B |
|  | Xét nghiệm gen & Đích *(tùy bối cảnh)* | **GĐ sớm:** Oncotype DX (`RS`), MammaPrint (`Low / High 1–2`)<br>**GĐ sớm/IV:** `gBRCA1/2`, `gPALB2`<br>**GĐ IV:** `PIK3CA`, `AKT1`, `PTEN`, `ESR1`, `PD-L1` (`CPS ≥10` \[22C3\] hoặc `IC ≥1%`), `MSI-H/dMMR`, `TMB-H ≥10`, `NTRK`, `RET` | Mở khóa thuốc đích đặc hiệu (PARPi, PI3Ki/AKTi, SERD uống, Pembrolizumab, ADC) |
| **4. Cờ lâm sàng & Nhân trắc** | Cờ lâm sàng đặc biệt | Khủng hoảng tạng (*Visceral crisis*), Tái phát $\le 12$ tháng sau NT bổ trợ, Di căn xương, Di căn não/CNS, Chống chỉ định Anthracycline / AI / Đã có tiền sử ILD | Lọc phác đồ tức thì (VD: Visceral crisis $\rightarrow$ hóa trị; CNS HER2+ $\rightarrow$ Tucatinib; ILD $\rightarrow$ tránh T-DXd) |
|  | Chiều cao (`H`), Cân nặng (`W`), `SCr` | `cm`, `kg`, `µmol/L` hoặc `mg/dL` | Tự động tính **BSA**, **CrCl** và **Carboplatin (Calvert)** cho đơn thuốc |

---

## 2. BỘ CÔNG THỨC TỰ ĐỘNG & TIÊU CHUẨN PHÂN LOẠI NỀN TẢNG

### 2.1. Công thức tính liều tự động

* **Diện tích da cơ thể (`BSA` — Mosteller):** $BSA\ (\text{m}^2) = \sqrt{\frac{H_{\text{cm}} \times W_{\text{kg}}}{3600}}$
* **Độ thanh thải Creatinin (`CrCl` — Cockcroft–Gault):**

  $$
  CrCl\ (\text{mL/phút}) = \frac{(140 - \text{Tuổi}) \times W_{\text{kg}}}{72 \times SCr_{\text{mg/dL}}} \times (\text{0.85 nếu Nữ})
  $$

  *(Quy đổi: $SCr_{\text{mg/dL}} = SCr_{\text{µmol/L}} / 88.4$)*
* **Liều Carboplatin (Công thức Calvert):**

  $$
  \text{Liều Carboplatin (mg)} = \text{AUC mục tiêu} \times (\min(CrCl, 125) + 25)
  $$

  *(Trần `CrCl = 125 mL/phút` theo khuyến cáo FDA để tránh quá liều: AUC 6 tối đa $900\text{ mg}$, AUC 5 tối đa $750\text{ mg}$, AUC 2 tối đa $300\text{ mg}$).*

### 2.2. Tiêu chuẩn xác định Mãn kinh (NCCN BINV-O)

Bệnh nhân được xếp là **Đã mãn kinh** khi thỏa mãn **ít nhất 1** tiêu chí sau:

1. Đã cắt 2 buồng trứng trước đó.
2. Tuổi **$\ge 60$**.
3. Tuổi $< 60$ và vô kinh **$\ge 12$ tháng** (không do hóa trị, Tamoxifen, Toremifene, hoặc thuốc ức chế buồng trứng OFS) **VÀ** nồng độ `FSH` + `Estradiol` trong ngưỡng mãn kinh.
4. Tuổi $< 60$, đang dùng Tamoxifen hoặc vô kinh $\ge 12$ tháng sau hóa trị **VÀ** `FSH` + `Estradiol` trong ngưỡng mãn kinh trên các lần định lượng lặp lại.

* *Lưu ý App:* **Không thể xác định tình trạng mãn kinh khi đang dùng OFS.** Vô kinh $\ge 12$ tháng sau hóa trị đơn thuần KHÔNG đủ kết luận mãn kinh (đặc biệt ở BN $< 40$ tuổi) $\rightarrow$ không dùng AI đơn trị nếu chưa khẳng định mãn kinh bằng xét nghiệm lặp lại.

### 2.3. Phân loại Sinh học phân tử (Tích hợp NCCN v2.2026 `BINV-A` & BYT QĐ 3128 — St. Gallen 2015)

| Phân nhóm lâm sàng | Định nghĩa IHC / ISH (NCCN v2.2026) | Tương ứng St. Gallen 2015 (BYT QĐ 3128) | Ý nghĩa điều trị trong App |
| :--- | :--- | :--- | :--- |
| **HR+ / HER2-** | `ER ≥ 1%` và/hoặc `PR ≥ 1%` *(Lưu ý `ER 1–10%` là **ER-low-positive**, hành xử gần giống TNBC)*; `HER2` âm tính (`IHC 0/Null`, `0+/Ultralow`, `1+`, hoặc `2+/ISH-`) | • **Lòng ống A:** ER+, HER2-, Ki-67 thấp ($\le 10\text{–}14\%$), PR cao ($\ge 20\%$)<br>• **Lòng ống B (HER2-):** ER+, HER2-, Ki-67 cao ($\ge 20\text{–}30\%$) hoặc PR thấp ($<20\%$) | Nền tảng là **Nội tiết** $\pm$ Hóa trị / CDK4/6i / Đích. Ở GĐ IV: `HER2 1+ / 2+ISH-` (*HER2-low*) và `0+` (*HER2-ultralow*) đủ điều kiện dùng **T-DXd**. |
| **HR+ / HER2+** | `ER/PR ≥ 1%` VÀ `HER2 IHC 3+` hoặc `ISH+` (Nhóm 1; hoặc Nhóm 2–4 kèm IHC 3+ / Nhóm 3 kèm IHC 2+) | **Lòng ống B (HER2+):** ER+, HER2+, Ki-67 & PR bất kỳ | **Hóa trị + Kháng HER2 + Nội tiết**. |
| **HR- / HER2+** | `ER < 1%`, `PR < 1%` VÀ `HER2+` | **HER2 dương tính (không lòng ống)** | **Hóa trị + Kháng HER2**. |
| **HR- / HER2- (TNBC)** | `ER < 1%`, `PR < 1%`, `HER2-` (`0/Null`, `0+`, `1+`, `2+/ISH-`) | **Bộ ba âm tính (TNBC)** | **Hóa trị** $\pm$ **Miễn dịch (Pembrolizumab)** / **ADC (SG, Dato-DXd, T-DXd nếu HER2-low)** / **PARPi** (nếu gBRCA1/2). |

---

## 3. CÂY QUYẾT ĐỊNH ĐIỀU TRỊ TOÀN THÂN GIAI ĐOẠN 0 & GIAI ĐOẠN SỚM / TIẾN TRIỂN TẠI CHỖ (M0)

### 3.1. Giai đoạn 0 — Ung thư biểu mô thể ống tại chỗ (DCIS — `TisN0M0`)

* **Chỉ định:** Cân nhắc điều trị nội tiết **5 năm** sau phẫu thuật bảo tồn + xạ trị (Cat 1) hoặc cắt rộng đơn thuần ở **DCIS ER (+)** để giảm nguy cơ tái phát cùng bên và ung thư vú đối bên (không cần xét nghiệm HER2).
* **Phác đồ:**
  * *Chưa mãn kinh:* **Tamoxifen 20 mg/ngày × 5 năm** *(tùy chọn liều thấp `5 mg/ngày` hoặc `10 mg cách ngày` × 3–5 năm theo TAM-01 nếu không dung nạp liều 20 mg — NCCN 2.2026)*.
  * *Đã mãn kinh:* **Tamoxifen** hoặc **AI (Anastrozole/Letrozole/Exemestane) × 5 năm** (ưu tiên AI ở BN $< 60$ tuổi hoặc có nguy cơ huyết khối).

### 3.2. Điều trị Tân bổ trợ (Preoperative / Neoadjuvant — `BINV-L` & BYT Mục 4.3.2–4.3.3)

* **Chỉ định bắt buộc (Không mổ được ban đầu):** Ung thư vú thể viêm (**IBC — T4d**), **cT4**, hạch nách dính/lớn (**cN2**), **cN3**.
* **Chỉ định ưu tiên (Mổ được):** **HER2+** hoặc **TNBC** từ **$\ge$ cT2 hoặc $\ge$ cN1** (cân nhắc ngay từ `cT1cN0` theo NCCN 2.2026); u lớn so với tuyến vú muốn bảo tồn; `cN+` kỳ vọng chuyển `cN0` để sinh thiết hạch cửa.
* **Lựa chọn phác đồ tân bổ trợ theo phân nhóm:**
  * **HR+ / HER2-:** Hóa trị chuẩn (ddAC $\rightarrow$ Paclitaxel, hoặc TC — Mục 6.1). *Nội tiết tân bổ trợ đơn thuần (4–6 tháng, ưu tiên AI ở mãn kinh)* chỉ cân nhắc ở thể Lòng ống nguy cơ thấp/nhiều bệnh nền không thể hóa trị.
  * **HER2+ (HR+ hoặc HR-):** **Ưu tiên (NCCN 2.2026 & BYT):** **TCHP** (Docetaxel + Carboplatin + Trastuzumab + Pertuzumab × 6 chu kỳ) hoặc **ddAC/AC $\rightarrow$ Paclitaxel/Docetaxel + Trastuzumab + Pertuzumab** (u $> 2\text{ cm}$ hoặc cN+). *Không dùng đồng thời Anthracycline với Trastuzumab/Pertuzumab.*
  * **TNBC (HR- / HER2-):**
    * **GĐ II–III (Ưu tiên Cat 1 — NCCN 2.2026, KEYNOTE-522):** **Carboplatin + Paclitaxel + Pembrolizumab** (4 ck) $\rightarrow$ **Doxorubicin (hoặc Epirubicin) + Cyclophosphamide + Pembrolizumab** (4 ck) $\rightarrow$ Phẫu thuật $\rightarrow$ **Pembrolizumab bổ trợ** (9 ck). *(Nếu không có Pembrolizumab / theo BYT QĐ 3128: dùng ddAC $\rightarrow$ Paclitaxel $\pm$ Carboplatin hoặc TC).*

### 3.3. Điều trị Bổ trợ sau phẫu thuật ngay (Upfront Surgery — `BINV-5` đến `BINV-11` & BYT Sơ đồ 3–6)

| Phân nhóm | Giai đoạn sau mổ (`pT`, `pN`) | Khuyến cáo chuẩn (NCCN v2.2026 & BYT QĐ 3128) |
| :--- | :--- | :--- |
| **HR+ / HER2+** | `pT1a (≤ 0.5 cm), pN0` | Cân nhắc **Nội tiết bổ trợ** đơn thuần HOẶC cân nhắc **Hóa trị + Trastuzumab** (Cat 2B) + Nội tiết *(lợi ích kháng HER2 rất nhỏ ở T1mic $< 1\text{ mm}$)*. |
|  | `pT1a, pN1mi` hoặc `pT1b (0.6–1.0 cm), pN0/N1mi` | **Nội tiết bổ trợ** HOẶC **Hóa trị (ưu tiên Paclitaxel + Trastuzumab 12 tuần — APT) + Nội tiết**. |
|  | `pT1c–pT3 (> 1 cm), pN0/N1mi` | **Hóa trị + Trastuzumab (Cat 1)** ($\pm$ Pertuzumab cho `pT2–T3`) + **Nội tiết**. |
|  | `pN+ (≥ 1 hạch > 2 mm)` | **Hóa trị + Pertuzumab + Trastuzumab (Cat 1, Preferred — APHINITY)** + **Nội tiết** (hoặc Hóa trị + Trastuzumab \[Cat 1\] + Nội tiết). Cân nhắc **Neratinib 1 năm** sau Trastuzumab ở HR+/HER2+ nguy cơ cao. |
| **HR+ / HER2-**<br>*(Mãn kinh)* | `pT1a, pN0` | Cân nhắc **Nội tiết bổ trợ** (Cat 2B). |
|  | `pT1b–T3 (> 0.5 cm)` hoặc `pN1mi` hoặc `pN1 (1–3 hạch)` | • Nếu ứng viên hóa trị: khuyến cáo mạnh **21-gene Oncotype DX** (Cat 1): **`RS < 26`** $\rightarrow$ **Nội tiết đơn thuần** (TAILORx/RxPONDER); **`RS ≥ 26`** $\rightarrow$ **Hóa trị $\rightarrow$ Nội tiết** (Cat 1).<br>• *Nếu không làm được XN gen (BYT QĐ 3128):* Lòng ống A pN0/pN1 nguy cơ thấp $\rightarrow$ Nội tiết; Lòng ống B (Ki-67 cao, PR thấp, G3, LVI) $\rightarrow$ Hóa trị $\rightarrow$ Nội tiết.<br>• Xem xét thêm **Abemaciclib (2 năm)** hoặc **Ribociclib (3 năm)** nếu đủ tiêu chí (Mục 4.2). |
|  | `pN2–pN3 (≥ 4 hạch)` | **Hóa trị $\rightarrow$ Nội tiết (Cat 1)** + xem xét **Abemaciclib** hoặc **Ribociclib** và/hoặc **Olaparib 1 năm** (nếu `gBRCA1/2+`). |
| **HR+ / HER2-**<br>*(Chưa mãn kinh)* | `pT1a, pN0` | Cân nhắc **Nội tiết bổ trợ** (Cat 2B). |
|  | `pT1b–T3, pN0` | • Oncotype DX: **`RS ≤ 15`** $\rightarrow$ Nội tiết $\pm$ OFS; **`RS 16–25`** $\rightarrow$ Cân nhắc Hóa trị $\rightarrow$ Nội tiết $\pm$ OFS HOẶC **OFS + Tamoxifen/AI**; **`RS ≥ 26`** $\rightarrow$ **Hóa trị $\rightarrow$ Nội tiết $\pm$ OFS (Cat 1)**.<br>• Xem xét **Ribociclib (3 năm)** nếu đủ tiêu chí NATALEE (Mục 4.2). |
|  | `pN1mi` hoặc `pN1 (1–3 hạch)` | **Hóa trị $\rightarrow$ Nội tiết $\pm$ OFS** HOẶC **OFS + Nội tiết** (nếu RS thấp/nguy cơ thấp). Xem xét **Abemaciclib** hoặc **Ribociclib**. |
|  | `pN2–pN3 (≥ 4 hạch)` | **Hóa trị $\rightarrow$ Nội tiết $\pm$ OFS (Cat 1)** + xem xét **Abemaciclib / Ribociclib** và/hoặc **Olaparib** (`gBRCA1/2+`). |
| **HR- / HER2+** | `pT1a, pN0` | Cân nhắc Hóa trị + Trastuzumab (Cat 2B). |
|  | `pT1a, pN1mi` hoặc `pT1b, pN0/N1mi` | Cân nhắc **Hóa trị (Paclitaxel + Trastuzumab) + Trastuzumab đủ 1 năm**. |
|  | `pT1c–pT3, pN0/N1mi` | **Hóa trị + Trastuzumab (Cat 1)** ($\pm$ Pertuzumab cho `pT2–T3`). |
|  | `pN+ (≥ 1 hạch > 2 mm)` | **Hóa trị + Pertuzumab + Trastuzumab (Cat 1, Preferred)** hoặc Hóa trị + Trastuzumab (Cat 1). |
| **HR- / HER2- (TNBC)** | `pT1a, pN0` | **Không điều trị bổ trợ** *(chỉ cân nhắc Cat 2B nếu rất trẻ/độ mô học cao)*. |
|  | `pT1a, pN1mi` hoặc `pT1b` | Cân nhắc **Hóa trị bổ trợ** + **Olaparib 1 năm** nếu `gBRCA1/2+` (khi đủ tiêu chí OlympiA: $\ge$ pT2 hoặc $\ge$ pN1). |
|  | `pT1c–pT3` hoặc `pN+` | **Hóa trị bổ trợ (Cat 1)** + **Olaparib 1 năm** nếu `gBRCA1/2+` (dùng sau hoàn tất xạ trị). |
| **Thể mô học tiên lượng tốt** *(Ống nhỏ, nhầy, mặt sàng đơn thuần >90%, HER2-)* | HR+, pN0/N1mi | `< 1 cm`: cân nhắc NT giảm nguy cơ; `1–2.9 cm`: cân nhắc NT; `≥ 3 cm`: **Nội tiết bổ trợ** (không cần hóa trị). Nếu `pN+`: Nội tiết $\pm$ Hóa trị. |
| *(Dạng tuyến nang, chế tiết, dị sản độ thấp)* | HR-, HER2- | Chủ yếu điều trị tại chỗ; chỉ cân nhắc điều trị toàn thân khi `pN+`. |

### 3.4. Điều trị Bổ trợ sau Điều trị Tân bổ trợ (`BINV-16` & BYT QĐ 3128)

*(Hoàn tất các chu kỳ hóa trị dự kiến nếu chưa đủ trước mổ; không áp dụng cho tồn dư DCIS đơn thuần `ypTis`)*

| Phân nhóm | Đáp ứng hoàn toàn (`ypT0N0` / pCR) | Còn u xâm nhập tồn dư (`ypT1–4` hoặc `ypN ≥ 1`) |
| :--- | :--- | :--- |
| **HR+ / HER2-** | **Nội tiết bổ trợ (Cat 1)**; cân nhắc **Ribociclib** nếu đủ tiêu chí (`BINV-K`). | **Nội tiết bổ trợ (Cat 1)** + **Olaparib 1 năm** nếu `gBRCA1/2+` (và điểm CPS+EG $\ge 3$, Cat 1); cân nhắc **Abemaciclib** hoặc **Ribociclib**. |
| **HER2+**<br>*(HR+ hoặc HR-)* | Hoàn tất đủ **1 năm Trastuzumab (Cat 1) $\pm$ Pertuzumab** (nếu `cN+` ban đầu $\rightarrow$ **Pertuzumab + Trastuzumab**, Cat 1). Thêm **Nội tiết (Cat 1)** nếu HR+. | • **Ado-trastuzumab emtansine (T-DM1) × 14 chu kỳ (Cat 1 — KATHERINE)**.<br>• **HOẶC Fam-trastuzumab deruxtecan-nxki (T-DXd) × 14 chu kỳ (Cat 1 — mới NCCN v2.2026)** cho nhóm **nguy cơ tái phát cao**: không mổ được ban đầu (`cT4` hoặc `cN2–3`) HOẶC mổ được (`cT1–3, N0–1`) nhưng còn hạch nách dương tính (`ypN1–3`) sau tân bổ trợ.<br>• Thêm **Nội tiết (Cat 1)** nếu HR+. *(Nếu không dung nạp T-DM1: hoàn tất 1 năm Trastuzumab $\pm$ Pertuzumab).* |
| **HR- / HER2- (TNBC)** | Nhóm nguy cơ cao: **Pembrolizumab bổ trợ** (đủ 9 ck nếu đã dùng Pembrolizumab tân bổ trợ). | **Pembrolizumab bổ trợ** (Cat 1, nếu đã dùng tân bổ trợ) **và/hoặc** **Capecitabine 6–8 chu kỳ** (CREATE-X) **và/hoặc** **Olaparib 1 năm** nếu `gBRCA1/2+` (Cat 1). |

---

## 4. ĐIỀU TRỊ NỘI TIẾT BỔ TRỢ, OFS, CDK4/6i BỔ TRỢ & BIẾN ĐỔI XƯƠNG (`BINV-K` & BYT)

### 4.1. Phác đồ Nội tiết bổ trợ 5 năm & Kéo dài 7.5–10 năm

* **Chưa mãn kinh lúc chẩn đoán:**
  * *Nguy cơ thấp:* **Tamoxifen 20 mg/ngày × 5 năm** (Cat 1). Sau 5 năm: nếu đã mãn kinh $\rightarrow$ chuyển **AI thêm 5 năm** (Cat 1) hoặc tiếp Tamoxifen đủ 10 năm; nếu còn kinh $\rightarrow$ cân nhắc Tamoxifen đủ 10 năm (ATLAS/aTTom).
  * *Nguy cơ cao (tuổi trẻ $< 35$, G3, hạch dương tính, đã hóa trị):* **OFS + AI (Exemestane/Anastrozole/Letrozole) × 5 năm** (Cat 1 — SOFT/TEXT 15 năm: DFS 73.5% vs 70.5% OFS+Tam vs 67.0% Tam đơn thuần) HOẶC **OFS + Tamoxifen × 5 năm**. Sau 5 năm: nếu đã mãn kinh cân nhắc AI thêm 3–5 năm; nếu ngừng OFS mà còn kinh chỉ dùng Tamoxifen.
  * *Phương pháp OFS (tối ưu 5 năm, tối thiểu 2 năm):* **Goserelin** `3.6 mg SC / 4 tuần` (hoặc `10.8 mg / 12 tuần`), **Leuprolide** `3.75–7.5 mg IM/SC / 4 tuần` (hoặc `11.25–22.5 mg / 12 tuần`), **Triptorelin** `3.75 mg IM / 4 tuần` (hoặc `11.25 mg / 12 tuần`), hoặc cắt buồng trứng (phẫu thuật/xạ trị).
* **Đã mãn kinh lúc chẩn đoán:**
  * **AI (Anastrozole 1 mg / Letrozole 2.5 mg / Exemestane 25 mg uống ngày 1 lần) × 5 năm** (Cat 1) $\rightarrow$ cân nhắc kéo dài AI thêm **3–5 năm** (tổng 7.5–10 năm, đặc biệt khi hạch dương tính hoặc BCI H/I cao).
  * Hoặc chiến lược chuyển đổi: AI 2–3 năm $\rightarrow$ Tamoxifen đủ 5 năm; hoặc Tamoxifen 2–3 năm $\rightarrow$ AI đủ 5 năm (hoặc thêm 5 năm AI); hoặc Tamoxifen 4.5–6 năm $\rightarrow$ AI thêm 5 năm (Cat 1).
  * Nếu chống chỉ định/không dung nạp AI: Tamoxifen 5–10 năm.

### 4.2. Tiêu chí chỉ định CDK4/6i bổ trợ (HR+/HER2- — NCCN v2.2026, Cat 1 Preferred)

* **Abemaciclib** (`150 mg PO × 2 lần/ngày × 2 năm` + Nội tiết — *monarchE*):
  * `≥ 4 hạch nách (+)` (xác định trước hoặc khi mổ), **HOẶC**
  * `1–3 hạch nách (+)` kèm **ít nhất 1 yếu tố**: Độ mô học **G3** HOẶC kích thước u **$\ge 5\text{ cm}$**. *(Thận trọng nguy cơ VTE khi phối hợp Abemaciclib + Tamoxifen).*
* **Ribociclib** (`400 mg PO × 1 lần/ngày`, ngày 1–21, chu kỳ 28 ngày × **3 năm** + AI \[$\pm$ OFS\] — *NATALEE*):
  * **Bất kỳ di căn hạch nách đại thể nào** (trừ vi di căn đơn thuần), **HOẶC**
  * **Hạch âm tính (`N0`)** nhưng: u **$> 5\text{ cm}$**, HOẶC u **$2\text{–}5\text{ cm}$** kèm **G3** hoặc **G2 + (nguy cơ gen cao hoặc `Ki-67 ≥ 20%`)**.
* **Bisphosphonate bổ trợ (NCCN & BYT):** Cân nhắc **Zoledronic acid** (4 mg IV mỗi 6 tháng) hoặc **Clodronate** uống trong **3–5 năm** cho phụ nữ **đã mãn kinh** (tự nhiên hoặc nhân tạo do OFS) có nguy cơ tái phát cao để giảm di căn xương.

---

## 5. CÂY QUYẾT ĐỊNH ĐIỀU TRỊ TOÀN THÂN GIAI ĐOẠN IV (DI CĂN) & TÁI PHÁT KHÔNG MỔ ĐƯỢC

> **Bước 0 (Áp dụng cho MỌI phân nhóm có di căn xương):** Bổ sung thuốc biến đổi xương (**Cat 1**): **Zoledronic acid** `4 mg IV` mỗi **12 tuần** (lịch tối ưu NCCN) hoặc mỗi 4 tuần; **Pamidronate** `90 mg IV` mỗi 4–12 tuần; hoặc **Denosumab** `120 mg SC` mỗi 4 tuần — kèm Calci (`1200–1500 mg/ngày`), Vitamin D3 (`400–800 IU/ngày`) và khám răng dự phòng hoại tử xương hàm (ONJ).

### 5.1. HR+ / HER2- Di căn (`BINV-22/23`, `BINV-P`, `BINV-Q 2` & BYT Sơ đồ 11)

*(Nếu còn kinh: Bắt buộc **OFS/cắt buồng trứng** + phác đồ như mãn kinh)*

| Tình huống / Bước | Phân nhóm / Dấu ấn sinh học | Phác đồ Ưu tiên (Preferred — NCCN v2.2026) | Phác đồ Thay thế / BYT QĐ 3128 |
| :--- | :--- | :--- | :--- |
| **Bước 1**<br>*(Không khủng hoảng tạng)* | Chưa dùng NT trong 12 tháng qua | **AI + CDK4/6i** (**Ribociclib \[Cat 1\]**, Abemaciclib, hoặc Palbociclib) | Fulvestrant $\pm$ AI (Cat 1); AI đơn trị (BN yếu/nhiều bệnh nền); Tamoxifen |
|  | Tái phát trong vòng $\le 12$ tháng sau NT bổ trợ | • **Fulvestrant + CDK4/6i** (**Ribociclib / Abemaciclib \[Cat 1\]**, Palbociclib)<br>• Nếu **`PIK3CA` (+)**: **Fulvestrant + Inavolisib + Palbociclib (Cat 1 — mới NCCN 2.2026)** | Hóa trị đơn chất (nếu nghi kháng nội tiết sớm) |
| **Bước 2+**<br>*(Còn nhạy nội tiết)* | Chưa dùng CDK4/6i trước đó | **Fulvestrant + CDK4/6i (Cat 1)** | Nội tiết đơn trị khác nhóm |
|  | Đột biến **`PIK3CA`** | **Alpelisib + Fulvestrant (Cat 1)** hoặc **Capivasertib + Fulvestrant (Cat 1)** | Everolimus + Exemestane / Fulvestrant / Tamoxifen |
|  | Đột biến **`AKT1`** hoặc mất **`PTEN`** | **Capivasertib + Fulvestrant (Cat 1)** | Everolimus + Nội tiết |
|  | Đột biến **`ESR1`** (xét nghiệm ctDNA ưu tiên) | **Elacestrant** hoặc **Imlunestrant** (hoặc **Imlunestrant + Abemaciclib** — mới 2026) | Fulvestrant + Everolimus / Đổi nội tiết |
|  | Không có đột biến đích | **Everolimus + Exemestane / Fulvestrant / Tamoxifen** | Abemaciclib đơn trị (sau NT & hóa trị); Megestrol; Estradiol |
| **Khủng hoảng tạng** (*Visceral crisis*) **hoặc Kháng nội tiết** | **Bước 1** | • Không `gBRCA1/2`: **Hóa trị toàn thân (Cat 1)** *(đơn chất tuần tự ưu tiên; đa hóa chất nếu khủng hoảng tạng cấp)*<br>• Có **`gBRCA1/2+`**: **PARPi (Olaparib hoặc Talazoparib — Cat 1)** | **T-DXd** (nếu HER2 0+/1+/2+ISH-, đã qua $\ge 1$ bước NT) |
|  | **Bước 2+** | • **`HER2-low` (1+ hoặc 2+/ISH-)**: **T-DXd (Cat 1)**<br>• **`HER2-ultralow` (0+)**: **T-DXd** (Other recommended)<br>• Không dùng được T-DXd / HER2-null: **Sacituzumab govitecan (Cat 1)** hoặc Hóa trị | **Datopotamab deruxtecan (Dato-DXd)**; Đích theo biomarker chung (MSI-H, TMB-H, NTRK, RET) |

### 5.2. HR- / HER2- (TNBC) Di căn (`BINV-27`, `BINV-Q 3` & BYT Sơ đồ 11)

| Bước | Dấu ấn sinh học | Phác đồ Ưu tiên (Preferred — NCCN v2.2026) | Ghi chú đối chiếu BYT QĐ 3128 |
| :--- | :--- | :--- | :--- |
| **Bước 1** | **`PD-L1 CPS ≥ 10`** (22C3, bất kể BRCA) | • **Hóa trị (`nab-Paclitaxel`, `Paclitaxel`, hoặc `Carboplatin + Gemcitabine`) + Pembrolizumab (Cat 1)**<br>• **Sacituzumab govitecan + Pembrolizumab (Cat 1 — mới NCCN v2.2026)** | BYT QĐ 3128: `Atezolizumab + nab-Paclitaxel` (nếu PD-L1 IC $\ge 1\%$) hoặc Hóa trị đơn/đa chất |
|  | **`PD-L1 CPS < 10`** & không `gBRCA1/2` | • **Sacituzumab govitecan (Cat 1, Preferred — mới v2.2026)**<br>• **Datopotamab deruxtecan (Preferred — mới v2.2026)**<br>• **Hóa trị toàn thân** (`BINV-Q 5`) | Hóa trị đơn chất tuần tự ưu tiên (Paclitaxel, Capecitabine, Eribulin, Gemcitabine, Vinorelbine, Anthracycline) |
|  | **`PD-L1 CPS < 10`** & **`gBRCA1/2+`** | • **PARPi (Olaparib hoặc Talazoparib — Cat 1)**<br>• **Platinum (Carboplatin hoặc Cisplatin — Cat 1)** | Trùng khớp BYT QĐ 3128 (ưu tiên PARPi hoặc Platinum) |
| **Bước 2+** | Chung / Theo đích | • **`gBRCA1/2+`:** PARPi (Cat 1)<br>• **Chung:** **Sacituzumab govitecan (Cat 1)** hoặc Hóa trị<br>• **`HER2-low` (1+/2+ISH-):** **T-DXd**<br>• **`MSI-H/dMMR`, `TMB-H ≥ 10`, `NTRK`, `RET`:** Thuốc đích tương ứng (Mục 6.3) | Hóa trị chuyển bước tuần tự; hóa trị Metronomic (Vinorelbine/Capecitabine uống) nếu thể trạng kém |

### 5.3. HER2+ Di căn (HR+ hoặc HR- — `BINV-24/26`, `BINV-P 3`, `BINV-Q 4` & BYT Sơ đồ 12)

| Bước | Tình huống | Phác đồ Ưu tiên (NCCN v2.2026) | Phác đồ Thay thế / BYT QĐ 3128 |
| :--- | :--- | :--- | :--- |
| **Bước 1** | Tiêu chuẩn | **Docetaxel (Cat 1) hoặc Paclitaxel + Pertuzumab + Trastuzumab** $\rightarrow$ Duy trì **Pertuzumab + Trastuzumab**<br>*(Nếu **HR+**: thêm **AI $\pm$ Palbociclib** vào giai đoạn duy trì — cập nhật NCCN 2026)* | • **T-DXd + Pertuzumab** (Other recommended — DESTINY-Breast09, mới 2026)<br>• Nếu HR+ diễn tiến chậm/chống chỉ định hóa trị: **AI / Fulvestrant / Tamoxifen $\pm$ Trastuzumab / Lapatinib**<br>• Nếu tái phát nhanh ($\le 6$ tháng sau bổ trợ / $\le 12$ tháng sau Pertuzumab): cân nhắc **T-DXd** ngay bước 1 |
| **Bước 2 / 3** | Không có hoặc có di căn não | • **T-DXd (Cat 1, Preferred)** *(DESTINY-Breast03)*<br>• **Capecitabine + Tucatinib + Trastuzumab (Cat 1, Preferred)** *(ưu tiên số 1 khi có **di căn não/CNS tiến triển**)* | **T-DM1** (nếu không phải ứng viên T-DXd; BYT QĐ 3128 xếp T-DM1 ở bước 2) |
| **Bước 4+** | Đã qua các bước chuẩn | Tiếp tục ức chế HER2 kết hợp hóa trị khác (không dùng Anthracycline): **Capecitabine/Lapatinib**, **Lapatinib + Trastuzumab**, **Capecitabine/Neratinib**, **Hóa trị (Capecitabine, Eribulin, Gemcitabine, Vinorelbine, Taxane) + Trastuzumab** hoặc **+ Margetuximab**, **Abemaciclib + Fulvestrant + Trastuzumab** (HR+, Cat 2B) | Nếu không đủ điều kiện kháng HER2 (BYT): điều trị như hóa trị HER2 âm tính |

---

## 6. THƯ VIỆN TOÀN BỘ PHÁC ĐỒ & LIỀU CHUẨN CHI TIẾT (ĐỂ APP TÍNH ĐƠN THUỐC)

### 6.1. Phác đồ Tân bổ trợ & Bổ trợ (Giai đoạn I–III — NCCN `BINV-M` & BYT Mục 7.3)

| Phác đồ | Thành phần & Liều chuẩn | Chu kỳ & Số chu kỳ | G-CSF & Lưu ý |
| :--- | :--- | :--- | :--- |
| **ddAC $\rightarrow$ ddP** *(Ưu tiên HER2-)* | Doxorubicin $60\text{ mg/m}^2$ + Cyclophosphamide $600\text{ mg/m}^2$ IV N1 $\rightarrow$ Paclitaxel $175\text{ mg/m}^2$ IV N1 | AC: **14 ngày** $\times 4$ ck $\rightarrow$ P: **14 ngày** $\times 4$ ck | **Bắt buộc G-CSF dự phòng nguyên phát** |
| **ddAC $\rightarrow$ wP** *(Ưu tiên HER2-)* | ddAC như trên $\rightarrow$ Paclitaxel $80\text{ mg/m}^2$ IV hàng tuần | AC: **14 ngày** $\times 4$ ck $\rightarrow$ P: **7 ngày** $\times 12$ tuần | Bắt buộc G-CSF trong pha ddAC |
| **TC** *(Ưu tiên không Anthracycline)* | Docetaxel $75\text{ mg/m}^2$ + Cyclophosphamide $600\text{ mg/m}^2$ IV N1 | **21 ngày** $\times 4\text{–}6$ ck | **Bắt buộc G-CSF dự phòng nguyên phát** |
| **KEYNOTE-522** *(Ưu tiên TNBC GĐ II–III)* | **Tân bổ trợ:** Pembrolizumab $200\text{ mg}$ IV N1 + Paclitaxel $80\text{ mg/m}^2$ N1,8,15 + Carboplatin AUC 5 N1 (hoặc AUC 1.5 N1,8,15) \[4 ck\] $\rightarrow$ Pembrolizumab $200\text{ mg}$ + AC (Doxo $60$ hoặc Epi $90$ + Cyclo $600\text{ mg/m}^2$) N1 \[4 ck\].<br>**Bổ trợ:** Pembrolizumab $200\text{ mg}$ IV N1 | **21 ngày** $\times 8$ ck trước mổ $\rightarrow$ **21 ngày** $\times 9$ ck sau mổ *(hoặc 400 mg / 6 tuần)* | Bắt buộc G-CSF; theo dõi độc tính miễn dịch (tuyến giáp, thượng thận, phổi, gan) |
| **TCHP** *(Ưu tiên HER2+)* | Docetaxel $75\text{ mg/m}^2$ + Carboplatin AUC 6 + Trastuzumab ($8\rightarrow 6\text{ mg/kg}$) + Pertuzumab ($840\rightarrow 420\text{ mg}$) IV N1 | **21 ngày** $\times 6$ ck $\rightarrow$ Duy trì Trastuzumab + Pertuzumab đủ **1 năm** | **Bắt buộc G-CSF**; theo dõi LVEF mỗi 3 tháng |
| **TCH** *(Ưu tiên HER2+)* | Docetaxel $75\text{ mg/m}^2$ + Carboplatin AUC 6 + Trastuzumab ($8\rightarrow 6\text{ mg/kg}$ q21d hoặc $4\rightarrow 2\text{ mg/kg}$ q7d) | **21 ngày** $\times 6$ ck $\rightarrow$ Duy trì Trastuzumab đủ **1 năm** | **Bắt buộc G-CSF**; ưu tiên khi có nguy cơ tim mạch |
| **Paclitaxel + Trastuzumab (APT)** *(HER2+ T1N0)* | Paclitaxel $80\text{ mg/m}^2$ IV hàng tuần $\times 12$ tuần + Trastuzumab ($4\rightarrow 2\text{ mg/kg}$/tuần, sau đó có thể chuyển $6\text{ mg/kg}$ q21d) | Hàng tuần $\times 12$ tuần $\rightarrow$ Trastuzumab đủ **1 năm** | Độc tính tim rất thấp; không cần G-CSF thường quy |
| **AC/EC/FAC/FEC $\rightarrow$ Taxane** *(BYT & NCCN khác)* | • **AC:** Doxo $60$ + Cyclo $600\text{ mg/m}^2$ q21d $\times 4$ $\rightarrow$ Docetaxel $100\text{ mg/m}^2$ q21d $\times 4$ (hoặc wP $\times 12$ tuần)<br>• **EC:** Epi $90\text{–}100$ + Cyclo $600\text{–}830\text{ mg/m}^2$ q21d $\times 4\text{–}8$<br>• **3FEC $\rightarrow$ 3D (BYT):** 5-FU $500$ + Epi $100$ + Cyclo $500$ q21d $\times 3$ $\rightarrow$ Docetaxel $100$ q21d $\times 3$<br>• **TAC:** Doce $75$ + Doxo $50$ + Cyclo $500\text{ mg/m}^2$ q21d $\times 6$<br>• **CMF:** Cyclo $100\text{ mg/m}^2$ PO N1–14 + MTX $40$ + 5-FU $600$ IV N1,8 q28d $\times 6$ *(BYT $> 60$ tuổi: giảm MTX $30$, 5-FU $400$)* | Theo từng phác đồ (có thể gắn Trastuzumab $\pm$ Pertuzumab vào pha Taxane nếu HER2+) | **Không dùng Trastuzumab cùng pha Anthracycline.** TAC cần G-CSF dự phòng |
| **Bổ trợ tăng cường / Tồn dư** | • **T-DM1:** $3.6\text{ mg/kg}$ IV N1, q21d $\times 14$ ck (17 ck nếu ATEMPT)<br>• **T-DXd:** $5.4\text{ mg/kg}$ IV N1, q21d $\times 14$ ck *(mới 2026)*<br>• **Capecitabine (CREATE-X):** $1000\text{–}1250\text{ mg/m}^2$ PO $\times 2$/ngày, N1–14, q21d $\times 6\text{–}8$ ck *(duy trì SYSUCC-001: $650\text{ mg/m}^2 \times 2$/ngày $\times 1$ năm)*<br>• **Olaparib:** $300\text{ mg}$ PO $\times 2$/ngày $\times 1$ năm<br>• **Abemaciclib:** $150\text{ mg}$ PO $\times 2$/ngày $\times 2$ năm<br>• **Ribociclib (bổ trợ):** $400\text{ mg}$ PO $\times 1$/ngày N1–21, q28d $\times 3$ năm<br>• **Neratinib:** Tăng liều ck 1 ($120\rightarrow 160\rightarrow 240\text{ mg}$/ngày), sau đó $240\text{ mg}$/ngày $\times 12$ ck | Theo từng phác đồ | Capecitabine & Olaparib dùng **sau kết thúc xạ trị**. Trastuzumab tiêm dưới da cố định `600 mg SC q21d` (không thay cho T-DM1/T-DXd). |

### 6.2. Phác đồ Hóa trị Giai đoạn IV / Tái phát (NCCN `BINV-Q 9–11` & BYT Mục 7.5)

* **Đơn hóa chất ưu tiên (HER2-):**
  * *Anthracycline:* Doxorubicin `60–75 mg/m² q21d` (hoặc `20 mg/m²/tuần`); Liposomal Doxorubicin `50 mg/m² q28d`.
  * *Taxane:* Paclitaxel `80 mg/m²/tuần` hoặc `175 mg/m² q21d`; Docetaxel `60–100 mg/m² q21d` (hoặc `35 mg/m²/tuần` × 6 tuần/8 tuần); nab-Paclitaxel `100–125 mg/m²` N1,8,15 q28d (hoặc `260 mg/m² q21d`).
  * *Chống chuyển hóa:* Capecitabine `1000–1250 mg/m² PO × 2/ngày` N1–14 q21d (hoặc lịch cố định `1500 mg × 2/ngày` 7 ngày uống / 7 ngày nghỉ — NCCN 2026); Gemcitabine `800–1200 mg/m²` N1,8,15 q28d.
  * *Ức chế vi ống:* Eribulin `1.4 mg/m²` N1,8 q21d; Vinorelbine `25 mg/m² IV/tuần` (hoặc `20–35 mg/m²` N1,8 q21d; uống BYT: `60→80 mg/m²` N1,8 q21d).
  * *Platinum (TNBC / gBRCA):* Carboplatin `AUC 6 q21–28d`; Cisplatin `75 mg/m² q21d`.
  * *Khác / Metronomic (BYT):* Cyclophosphamide `50 mg PO/ngày` N1–21 q28d; Etoposide `50 mg PO/ngày` N1–21; Vinorelbine `30–50 mg PO` T2–T4–T6 ($\pm$ Capecitabine `500 mg × 3/ngày` liên tục).
* **Đa hóa chất (khi khủng hoảng tạng / cần đáp ứng nhanh):** AC, EC, CMF, Capecitabine (`950 mg/m² × 2`) + Docetaxel (`75 mg/m²`), Gemcitabine (`1250 mg/m²` N1,8) + Paclitaxel (`175 mg/m²` N1), Carboplatin (`AUC 2` N1,8) + Gemcitabine (`1000 mg/m²` N1,8), Carboplatin + Paclitaxel/nab-Paclitaxel.
* **Kháng HER2 di căn:**
  * `Docetaxel (75–100)` hoặc `Paclitaxel (80 q7d / 175 q21d)` + `Pertuzumab (840→420 mg q21d)` + `Trastuzumab (8→6 mg/kg q21d)`.
  * `T-DXd`: **`5.4 mg/kg IV N1, q21d`** ($\pm$ Pertuzumab `840→420 mg`).
  * `Tucatinib (300 mg PO × 2/ngày, N1–21)` + `Capecitabine (1000 mg/m² PO × 2/ngày, N1–14)` + `Trastuzumab (8→6 mg/kg q21d)`.
  * `T-DM1`: `3.6 mg/kg IV q21d`.
  * `Lapatinib (1250 mg/ngày)` + `Capecitabine (1000 mg/m² × 2)`; hoặc `Lapatinib (1000 mg/ngày)` + `Trastuzumab`; `Neratinib (240 mg/ngày)` + `Capecitabine (750 mg/m² × 2)`; `Margetuximab (15 mg/kg q21d)` + Hóa trị.

### 6.3. Phác đồ Nội tiết, Thuốc đích, Miễn dịch & ADC Giai đoạn IV (`BINV-Q 14` & BYT Mục 7.4)

| Nhóm / Thuốc | Liều chuẩn & Chu kỳ | Chỉ định / Biomarker bắt buộc |
| :--- | :--- | :--- |
| **CDK4/6i (GĐ IV)** | • **Ribociclib:** `600 mg PO × 1/ngày` N1–21, q28d *(lưu ý liều di căn 600 mg > bổ trợ 400 mg!)*<br>• **Palbociclib:** `125 mg PO × 1/ngày` N1–21, q28d<br>• **Abemaciclib:** `150 mg PO × 2/ngày` liên tục *(đơn trị: 200 mg × 2/ngày)* | HR+/HER2- di căn (+ AI hoặc Fulvestrant) |
| **Fulvestrant** | `500 mg IM` ngày 1, 15 (chu kỳ 1), sau đó ngày 1 mỗi **28 ngày** | HR+ di căn (đơn trị hoặc phối hợp) |
| **PI3K / AKT / mTOR** | • **Inavolisib + Palbo + Fulv:** Inavolisib `9 mg PO/ngày` + Palbociclib `125 mg` (N1–21) + Fulvestrant `500 mg IM`<br>• **Alpelisib + Fulvestrant:** Alpelisib `300 mg PO/ngày` + Fulvestrant<br>• **Capivasertib + Fulvestrant:** Capivasertib `400 mg PO × 2/ngày` (4 ngày uống / 3 ngày nghỉ: N1–4, 8–11, 15–18, 22–25) + Fulvestrant<br>• **Everolimus + Nội tiết:** Everolimus `10 mg PO/ngày` + Exemestane/Fulvestrant/Tamoxifen | `PIK3CA` (Inavolisib, Alpelisib); `PIK3CA/AKT1/PTEN` (Capivasertib); sau kháng AI (Everolimus) |
| **SERD uống (`ESR1+`)** | • **Elacestrant:** `345 mg PO/ngày`<br>• **Imlunestrant:** `400 mg PO/ngày` ($\pm$ Abemaciclib `150 mg × 2/ngày`) | HR+/HER2-, đột biến **`ESR1`** sau AI $\pm$ CDK4/6i |
| **ADC (HER2- / TNBC)** | • **Sacituzumab govitecan:** `10 mg/kg IV` N1,8, q21d ($\pm$ Pembrolizumab `200 mg` N1)<br>• **Datopotamab deruxtecan (Dato-DXd):** `6 mg/kg IV` N1, q21d<br>• **T-DXd:** `5.4 mg/kg IV` N1, q21d | TNBC & HR+/HER2- (SG, Dato-DXd); HER2-low/ultralow (T-DXd) |
| **PARP Inhibitors** | • **Olaparib:** `300 mg PO × 2/ngày` liên tục<br>• **Talazoparib:** `1 mg PO × 1/ngày` liên tục | Đột biến dòng mầm **`gBRCA1/2`** (Cat 1) hoặc `gPALB2` (Olaparib, Cat 2A) |
| **Miễn dịch (ICI)** | • **Pembrolizumab:** `200 mg IV q21d` (hoặc `400 mg IV q6w`) + nab-Paclitaxel `100` / Paclitaxel `90` (N1,8,15 q28d) / Carbo AUC 2 + Gem `1000` (N1,8 q21d) / SG<br>• **Atezolizumab (BYT):** `840 mg IV` N1,15 + nab-Paclitaxel `100 mg/m²` N1,8,15, q28d<br>• **Dostarlimab:** `500 mg IV q21d × 4` $\rightarrow$ `1000 mg q42d` | TNBC `PD-L1 CPS ≥ 10` (Pembro) / `IC ≥ 1%` (Atezo BYT); mọi phân nhóm có `MSI-H/dMMR` hoặc `TMB-H ≥ 10` |
| **Đích hiếm (Tissue-agnostic)** | • `NTRK1/2/3`: **Larotrectinib** (`100 mg × 2`), **Entrectinib** (`600 mg/ngày`), **Repotrectinib** (`160 mg/ngày` N1–14 $\rightarrow$ `160 mg × 2`)<br>• `RET`: **Selpercatinib** (`120 mg × 2` nếu $< 50\text{ kg}$; `160 mg × 2` nếu $\ge 50\text{ kg}$) | Bất kỳ phân nhóm nào có dung hợp gen tương ứng |

---

## 7. TÌNH HUỐNG ĐẶC BIỆT & CẢNH BÁO AN TOÀN TỰ ĐỘNG CHO APP

### 7.1. Tình huống đặc biệt

1. **Ung thư vú khi mang thai (`PREG-1/2` & BYT):**
   * **Quý 1:** **CẤM hóa trị** (tăng dị tật thai). Phẫu thuật có thể tiến hành, trì hoãn hóa trị sang Quý 2.
   * **Quý 2 & đầu Quý 3 ($\le 35$ tuần):** Dùng hóa trị chuẩn theo **cân nặng thực**; ưu tiên **AC mỗi 3 tuần** (hoặc FAC) và **Paclitaxel hàng tuần**. **Ngừng hóa trị sau tuần 35** (hoặc cách ngày sinh dự kiến $\ge 3$ tuần) để tránh giảm bạch cầu/chảy máu khi sinh.
   * **CHỐNG CHỈ ĐỊNH TUYỆT ĐỐI trong suốt thai kỳ:** Tất cả thuốc **kháng HER2**, **Nội tiết (Tamoxifen, AI, GnRH)**, **CDK4/6i**, **ADC**, **PARPi**, **Miễn dịch**, **Xạ trị**, và chống nôn **NK1i** (ưu tiên Ondansetron, Metoclopramide, Methylprednisolone/Prednisolone; tránh Dexamethasone).
2. **Ung thư vú ở Nam giới (`BINV-J` & BYT):**
   * Hóa trị, kháng HER2, CDK4/6i, PARPi, miễn dịch tương tự nữ giới.
   * **Nội tiết bổ trợ:** Ưu tiên **Tamoxifen 5–10 năm**. Nếu chống chỉ định Tamoxifen $\rightarrow$ **GnRH agonist + AI** (**CẤM dùng AI đơn trị** ở nam giới do không ức chế đủ estrogen). Trong GĐ IV, khi dùng AI cũng ưu tiên phối hợp GnRH agonist; đo mật độ xương mỗi 2 năm.

### 7.2. Luật cảnh báo cứng (Red / Yellow Flags) tích hợp vào App

* **Độc tính tim mạch:** CẢNH BÁO ĐỎ nếu phối hợp đồng thời **Anthracycline + Trastuzumab/Pertuzumab**. Bắt buộc đo **LVEF trước điều trị và mỗi 3 tháng** khi dùng kháng HER2.
* **Viêm phổi kẽ (ILD/Pneumonitis):** CẢNH BÁO ĐỎ khi chọn **T-DXd** (hoặc Dato-DXd / Everolimus) — theo dõi sát ho, khó thở, SpO₂; **không dùng T-DXd** nếu có tiền sử ILD đang hoạt động.
* **Trình tự phối hợp với Xạ trị (`BINV-I 2`):**
  * **Capecitabine** và **Olaparib**: Dùng **sau khi hoàn tất xạ trị**.
  * **Abemaciclib / Ribociclib**: Dùng **sau khi hoàn tất phẫu thuật, hóa trị và xạ trị** (dùng song song với nội tiết).
  * **Kháng HER2** có thể dùng song song với xạ trị; **CMF** là phác đồ hóa trị chuẩn duy nhất có thể dùng song song xạ trị.
* **Tương tác Tamoxifen & SSRI:** Tránh kê **Fluoxetine, Paroxetine** (ức chế mạnh CYP2D6 làm giảm Endoxifen); ưu tiên **Venlafaxine, Citalopram, Escitalopram** nếu cần điều trị bốc hỏa/trầm cảm.
* **Tăng đường huyết nặng:** Nhắc theo dõi Glucose máu đói & HbA1c chặt chẽ khi chọn **Alpelisib**, **Inavolisib**, hoặc **Capivasertib**.
* **Dự phòng G-CSF nguyên phát (BYT Mục 4.4.3 & NCCN):** Bắt buộc cho `ddAC`, `ddP`, `TC`, `TAC`, `TCHP`, `TCH`, `KEYNOTE-522`; và cân nhắc cho phác đồ nguy cơ 10–20% (Docetaxel, FEC→D, Paclitaxel q21d) nếu có $\ge 1$ yếu tố nguy cơ (tuổi $> 65$, `CrCl < 50 mL/phút`, `Bilirubin > 34.2 µmol/L`, đã hóa/xạ trị trước đó, xâm lấn tủy xương).
* **Phòng ngừa bệnh thần kinh ngoại biên do Taxane (NCCN 2.2026):** Gợi ý áp dụng **làm lạnh bàn tay–bàn chân (cryotherapy)** hoặc băng ép găng tay (POLAR trial) khi truyền Taxane.