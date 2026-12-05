# Đặc Tả Tài Liệu Nguồn: App Tra Cứu & Xử Trí Tăng Calci Máu Lâm Sàng

> **Phạm vi:** Rút gọn tối đa từ **Phác đồ Bộ Y tế Việt Nam** (*Tăng Calci huyết — Hướng dẫn chẩn đoán và điều trị một số bệnh ung bướu*), tài liệu ung thư học lâm sàng (*Hypercalcemia*, Feldenzer & Sarno *J Adv Pract Oncol* 2018, Bartkiewicz et al. *Cells* 2024) và **Khuyến cáo Endocrine Society 2022/2023 (cập nhật 2024–2025)**. Bác sĩ chỉ nhập thông số lâm sàng cơ bản; **App tự động tính Calci hiệu chỉnh, phân độ, chọn phác đồ dịch truyền, thuốc hạ Calci và liều theo chức năng thận**.

## 1. Dữ Liệu Đầu Vào Của App (Minimal Inputs)

### Thông số bắt buộc (Bác sĩ nhập)

| Biến số | Đơn vị / Giá trị | Ghi chú xử lý |
| ----- | ----- | ----- |
| **Loại xét nghiệm Calci** | `Ca²⁺ toàn phần` hoặc `Ca²⁺ ion hóa` | Hỗ trợ nhập `mmol/L` hoặc `mg/dL` *(App tự quy đổi `1 mmol/L = 4,0 mg/dL`)* |
| **Albumin máu** | `g/L` *(hoặc `g/dL`)* | Bắt buộc khi nhập `Ca²⁺ toàn phần` để tự tính `Ca²⁺ hiệu chỉnh` |
| **Chức năng thận (`eGFR / CrCl`)** | `mL/phút` | App dùng để **tự động chỉnh liều Zoledronic acid** hoặc chuyển **Denosumab** khi `< 30` |
| **Cân nặng** | `kg` | App dùng tính liều **Calcitonin (`4–8 IU/kg`)** và **Pamidronate (`1–1,5 mg/kg`)** |
| **Triệu chứng lâm sàng / ECG** | `Không triệu chứng / Nhẹ` \| `Trung bình` \| `Nặng / Cấp cứu` | Nặng gồm: lơ mơ, lú lẫn, hôn mê, co giật (PRES), rối loạn nhịp / QT ngắn |

### Tùy chọn nhanh (Toggle / Checkbox)

* **Suy tim / Quá tải dịch / Nguy cơ phù phổi:** `Có` / `Không` → App tự giảm tốc độ truyền NaCl 0,9% và cho phép phối hợp **Furosemide TM** thận trọng.
* **U lympho / Đa u tủy xương / Bệnh u hạt / Ngộ độc Vitamin D:** `Có` / `Không` → App tự bổ sung phác đồ **Glucocorticoid**.
* **Kháng trị hoặc tái phát sau Bisphosphonate:** `Có` / `Không` → App tự khuyến nghị chuyển sang **Denosumab `120 mg` SC**.
* **Đang dùng Digoxin:** `Có` / `Không` → Bật cảnh báo đỏ **CHỐNG CHỈ ĐỊNH tuyệt đối Digoxin**.
* **Vô niệu / Suy thận nặng không đáp ứng nội khoa:** `Có` / `Không` → Bật chỉ định **lọc máu cấp cứu (dịch lọc không/ít Calci)**.

## 2. Chẩn Đoán, Phân Độ & Tra Cứu Nhanh Nguyên Nhân

### 2.1. Định nghĩa, Hiệu chỉnh theo Albumin & Phân độ

* **Chẩn đoán xác định:** `Ca²⁺ toàn phần hiệu chỉnh ≥ 2,6–2,7 mmol/L` (`> 10,5 mg/dL`) hoặc **`Ca²⁺ ion hóa > 1,3 mmol/L`**.
  * *Lưu ý Ung thư:* Ưu tiên đo **`Ca²⁺ ion hóa`** ở bệnh nhân **Đa u tủy xương** (paraprotein gắn Calci gây tăng Calci toàn phần giả tạo); lưu ý toan máu làm tăng tỷ lệ `Ca²⁺ ion hóa`.
* **Phân độ lâm sàng & Ngưỡng can thiệp:**

| Mức độ | `Ca²⁺ hiệu chỉnh` (`mmol/L`) | `Ca²⁺ hiệu chỉnh` (`mg/dL`) | Biểu hiện lâm sàng & Hướng tiếp cận |
| ----- | ----- | ----- | ----- |
| **Nhẹ** | `2,60 – 2,99` | `10,5 – 11,9` | Thường không triệu chứng hoặc mệt mỏi, chán ăn, táo bón, tiểu nhiều. Bù dịch đường uống nếu không triệu chứng; điều trị bệnh nền. |
| **Trung bình** | `3,00 – 3,49` | `12,0 – 13,9` | Buồn nôn, nôn, mất nước, yếu cơ, bắt đầu rối loạn tri giác. **Mốc BYT (`> 3,0 mmol/L`) bắt đầu điều trị tích cực** (bù dịch TM + thuốc chống hủy xương). |
| **Nặng (Cấp cứu)** | **`≥ 3,50`** *(hoặc bất kỳ mức nào có triệu chứng nặng)* | **`≥ 14,0`** | Lơ mơ, lú lẫn, hôn mê, co giật (PRES), suy thận cấp, rối loạn nhịp. **Cấp cứu:** Bù dịch TM + **Calcitonin** bắc cầu + thuốc chống hủy xương ngay. *(BYT: đe dọa tính mạng `> 4,0–5,0 mmol/L`, nguy cơ ngừng tim `> 7,5 mmol/L`.)* |

* **Dấu hiệu ECG đặc trưng:** **Khoảng QT ngắn**, ST chênh xuống, kéo dài PR và QRS, nhịp chậm, block nhĩ-thất, loạn nhịp nhĩ/thất, hình ảnh giả nhồi máu cơ tim ST chênh lên (STEMI-mimic), ngừng tim.

### 2.2. Bảng tra nhanh nguyên nhân & 4 cơ chế đặc thù trong Ung thư (HCM)

> Hai nguyên nhân chiếm đa số trên lâm sàng là **Cường cận giáp nguyên phát (PHPT — PTH tăng/bình thường không phù hợp)** và **Bệnh lý ác tính (HCM — PTH bị ức chế/thấp)**. HCM gặp ở `20–30%` bệnh nhân ung thư giai đoạn tiến xa (tử vong trong 30 ngày ~`50%`); hay gặp nhất ở **Đa u tủy xương**, **Phổi**, **Vú**, **Thận**, **Ung thư biểu mô tế bào vảy (đầu cổ, thực quản, cổ tử cung)** và **U lympho**.

| Cơ chế / Nguyên nhân | Tỷ lệ trong HCM | Loại u / Bệnh cảnh điển hình | Đặc điểm xét nghiệm nhanh | Hướng xử trí đặc hiệu kèm theo |
| ----- | ----- | ----- | ----- | ----- |
| **1. Thể dịch (Humoral HCM — tiết PTHrP)** | **~80%** | Ung thư phổi, tế bào vảy đầu cổ/thực quản, thận, vú, bàng quang, buồng trứng | **PTH thấp**, **PTHrP tăng**, **Phospho thấp**, `1,25(OH)₂D` thấp/BT | Bù dịch + Bisphosphonate TM hoặc Denosumab |
| **2. Tiêu xương tại chỗ (Osteolytic)** | **~20%** | **Đa u tủy xương** (MIP-1α, RANKL, IL-6), ung thư vú di căn xương | **PTH thấp**, **Phospho BT/tăng**, PTHrP thấp | Bù dịch + Bisphosphonate TM hoặc Denosumab *(Đa u tủy xương có thể đáp ứng thêm Corticoid)* |
| **3. Tăng Calcitriol (`1,25(OH)₂D`)** | **~1%** | **U lympho Hodgkin & Không Hodgkin**, u tế bào mầm buồng trứng *(ngoài ung thư: lao, sarcoidosis)* | **PTH thấp**, **`1,25(OH)₂D` tăng**, Phospho BT/tăng | **Bổ sung Glucocorticoid** + bù dịch ± thuốc chống hủy xương |
| **4. Tiết PTH lạc chỗ / Cường cận giáp (PHPT)** | **< 1%** | Ung thư biểu mô tuyến cận giáp, u thần kinh nội tiết; hoặc PHPT lành tính | **PTH tăng** *(hoặc không bị ức chế)*, Phospho thấp | Phẫu thuật nếu có chỉ định; **Cinacalcet** cho ung thư biểu mô tuyến cận giáp |

## 3. Logic App Tự Động Khuyến Nghị Phác Đồ Điều Trị

### Bước 1: Bù dịch tích cực bằng NaCl 0,9% (Mọi ca Trung bình–Nặng hoặc có triệu chứng)

| Tình trạng bệnh nhân | Phác đồ dịch truyền App khuyến nghị | Mục tiêu & Lưu ý thực hành |
| ----- | ----- | ----- |
| **Không suy tim / Không quá tải dịch** | **NaCl 0,9%:** Bolus **`1–2 L`**, sau đó duy trì **`200–300 mL/giờ`** *(tối đa `500 mL/giờ` nếu mất nước nặng và tim thận tốt)* | Mục tiêu nước tiểu **`100–150 mL/giờ`**. Giúp hạ Ca²⁺ ~`0,5 mmol/L` trong vài giờ đầu (tác dụng ngắn hạn). Theo BYT, cân nhắc bổ sung `KCl 0,5 g` và `MgSO₄ 1 g` mỗi lít nếu hạ K⁺/Mg²⁺. |
| **Có suy tim / Suy thận / Dấu hiệu quá tải dịch** | **NaCl 0,9% thận trọng** *(giảm tốc độ theo huyết động/bilan dịch)* + **Furosemide `20–40 mg` TM** khi có quá tải dịch | **Đối chiếu BYT & Quốc tế:** **KHÔNG dùng Furosemide thường quy** *(Endocrine Society 2022/2023 & Cells 2024 khuyến cáo tránh vì làm nặng mất nước và hạ K⁺/Mg²⁺)*; chỉ dùng khi thực sự có quá tải thể tích. |

### Bước 2: Hạ Calci nhanh bắc cầu bằng Calcitonin *(App tự kích hoạt khi `Ca²⁺ ≥ 3,5 mmol/L` hoặc triệu chứng nặng)*

* **Liều khuyến nghị:** **`4–8 IU/kg`** tiêm dưới da (**SC**) hoặc tiêm bắp (**IM**) mỗi **6–12 giờ** *(BYT cũng nêu đường truyền TM `250–400 IU` trong `6–8 giờ`)*.
* **Hiệu lực & Giới hạn:** Khởi phát nhanh trong **`2–6 giờ`** (giảm `0,25–0,5 mmol/L`). **Dùng tối đa `48–72 giờ`** do hiện tượng quen thuốc nhanh (*tachyphylaxis*). Luôn phối hợp đồng thời thuốc chống hủy xương ở Bước 3.

### Bước 3: Thuốc chống hủy xương nền tảng *(Khởi trị trong 48 giờ đầu ngay khi bù dịch đủ)*

| Điều kiện đầu vào | Thuốc App khuyến nghị ưu tiên | Liều lượng & Cách dùng chuẩn | Đặc điểm & Theo dõi |
| ----- | ----- | ----- | ----- |
| **`CrCl ≥ 30 mL/phút`** *(lần đầu, chưa kháng trị)* | **Zoledronic acid** *(Bisphosphonate TM hàng 1)* **HOẶC Denosumab** *(Endocrine Society gợi ý ưu tiên)* | **Zoledronic acid:** Pha trong `50–100 mL` NaCl 0,9% hoặc D5W, truyền TM **`15–30 phút`** *(kéo dài **`30–60 phút`** nếu `eGFR < 60`)* theo bảng chỉnh liều CrCl ở Mục 4. | Zoledronic acid vượt trội Pamidronate (đáp ứng `83–90%` vs `64%`, tái phát `30` vs `17` ngày). Khởi phát `24–48 giờ`, đáy `7–10 ngày`; lặp lại sau `≥ 7 ngày` nếu cần, sau đó mỗi `3–4 tuần`. |
| **Thay thế nếu không có Zoledronic acid** | **Pamidronate** | **`60–90 mg`** (`1–1,5 mg/kg`) truyền TM **`2–4 giờ`** *(tối đa `60 mg/giờ` theo BYT; kéo dài tới `24 giờ` nếu suy thận)*. | Hiệu quả thấp hơn và thời gian truyền dài hơn Zoledronic acid. |
| **`CrCl < 30 mL/phút`** **HOẶC kháng trị / tái phát sau Bisphosphonate** | **Denosumab** *(Kháng thể đơn dòng kháng RANKL — ưu tiên bắt buộc)* | **`120 mg` tiêm dưới da (SC)** vào các ngày **1, 8, 15, 29**, sau đó mỗi **4 tuần**. | **Không cần chỉnh liều theo thận.** Khởi phát `3–10 ngày`, duy trì trung vị `104 ngày`. Theo dõi sát nguy cơ **hạ Calci máu nặng kéo dài**. |

### Bước 4: Điều trị đặc hiệu theo nguyên nhân & Cứu vãn

* **Glucocorticoid *(CHỈ bật khi có U lympho, Đa u tủy xương, bệnh u hạt hoặc ngộ độc Vitamin D)*:**
  * **Hydrocortisone `200–300 mg/ngày` TM × 3–5 ngày** *(hoặc Methylprednisolone `40–80 mg/ngày` TM theo BYT)*, sau đó chuyển **Prednisone/Prednisolone `20–40 mg/ngày` uống**.
  * Khởi phát `2–5 ngày`; **ngừng nếu không đáp ứng sau 10 ngày**. *(Cảnh báo tăng nguy cơ hội chứng ly giải u — TLS ở U lympho.)*
* **Cinacalcet:** `30 mg` × 2 lần/ngày *(tăng dần tối đa `90 mg` × 3–4 lần/ngày)* cho **Ung thư biểu mô tuyến cận giáp** hoặc tăng Calci phụ thuộc PTH.
* **Lọc máu cấp cứu (dịch lọc không hoặc ít Calci):** Chỉ định khi tăng Calci đe dọa tính mạng (`> 4,5–5,0 mmol/L`, hôn mê, loạn nhịp nặng) kháng trị nội khoa, hoặc suy thận nặng/suy tim không thể bù dịch.

## 4. Bộ Công Thức Tính Toán Tự Động Trong App

### Công thức 1: Quy đổi đơn vị Calci

$$
\text{Ca}^{2+}\text{ (mmol/L)} = \frac{\text{Ca}^{2+}\text{ (mg/dL)}}{4,0}
$$

### Công thức 2: Calci toàn phần hiệu chỉnh theo Albumin (Bắt buộc)

* **Hệ đơn vị quốc tế (`mmol/L`, Albumin tính bằng `g/L`):**

$$
\text{Ca}_{\text{hiệu chỉnh}}\text{ (mmol/L)} = \text{Ca}_{\text{đo}}\text{ (mmol/L)} + 0,02 \times \big(40 - \text{Albumin (g/L)}\big)
$$

* **Hệ đơn vị Mỹ (`mg/dL`, Albumin tính bằng `g/dL`):**

$$
\text{Ca}_{\text{hiệu chỉnh}}\text{ (mg/dL)} = \text{Ca}_{\text{đo}}\text{ (mg/dL)} + 0,8 \times \big(4,0 - \text{Albumin (g/dL)}\big)
$$

### Công thức 3: Liều Calcitonin & Pamidronate theo cân nặng

* **Calcitonin (SC/IM mỗi 6–12 giờ, tối đa 48–72 giờ):** $\text{Liều (IU)} = (4 \text{ đến } 8) \times \text{Cân nặng (kg)}$
* **Pamidronate (truyền TM 2–4 giờ):** $\text{Liều (mg)} = (1,0 \text{ đến } 1,5) \times \text{Cân nặng (kg)}$ *(thực hành chuẩn `60–90 mg`, tối đa `90 mg`)*

### Công thức 4: Bảng tra tự động hiệu chỉnh liều Zoledronic acid theo `CrCl`

| `CrCl` (`mL/phút`) | Liều Zoledronic acid khuyến nghị | Thời gian truyền TM | Xử trí App hiển thị |
| ----- | ----- | ----- | ----- |
| **`> 60`** | **`4,0 mg`** | `15–30 phút` | Dùng liều chuẩn |
| **`50 – 60`** | **`3,5 mg`** | `30–60 phút` | Giảm liều + kéo dài thời gian truyền |
| **`40 – 49`** | **`3,3 mg`** | `30–60 phút` | Giảm liều + kéo dài thời gian truyền |
| **`30 – 39`** | **`3,0 mg`** | `30–60 phút` | Giảm liều + theo dõi Creatinine sát |
| **`< 30`** | **CHỐNG CHỈ ĐỊNH** | — | **Tự động chuyển khuyến nghị sang Denosumab `120 mg` SC** |

## 5. Quy Tắc Cảnh Báo Tự Động Bắt Buộc Trong App (Red-Flag Alerts)

1. **ALERT 1 — CHỐNG CHỈ ĐỊNH Digoxin (Đỏ):** Tự động bật banner đỏ khi bệnh nhân đang dùng hoặc có chỉ định Digoxin → **Tuyệt đối không dùng Digoxin** khi đang tăng Calci máu vì nguy cơ **ngừng tim đột ngột** (BYT).
2. **ALERT 2 — Chống chỉ định Zoledronic acid khi suy thận nặng (Đỏ):** Khi `CrCl < 30 mL/phút` → Khóa đề xuất Zoledronic acid (nguy cơ hoại tử ống thận cấp), tự động chuyển sang **Denosumab `120 mg` SC**.
3. **ALERT 3 — Không dùng Furosemide thường quy (Đỏ):** Nhắc chỉ định Furosemide **giới hạn chặt cho ca có quá tải dịch / suy tim / suy thận** trong quá trình truyền NaCl 0,9%; tránh dùng để "ép thải Calci" ở bệnh nhân còn thiếu dịch.
4. **ALERT 4 — Quen thuốc nhanh với Calcitonin (Vàng):** Khi App đề xuất Calcitonin → Hiển thị đồng hồ/nhắc **ngừng sau `48–72 giờ`** (*tachyphylaxis*) và nhắc bắt buộc phối hợp thuốc chống hủy xương nền tảng.
5. **ALERT 5 — Hạ Calci máu nặng & Hoại tử xương hàm (Vàng):** Khi dùng **Denosumab** (đặc biệt trên nền CKD hoặc thiếu Vitamin D) hoặc **Bisphosphonate** → Nhắc theo dõi sát `Ca²⁺, Phospho, Mg²⁺` sau điều trị (bổ sung Vitamin D/Ca²⁺ khi hết tăng Calci và có nguy cơ tụt sâu) và đánh giá răng miệng phòng **ONJ**.
6. **ALERT 6 — Ngừng thuốc gây tăng Calci & Điều trị bệnh nền (Xanh dương):** Luôn hiển thị checklist: ngừng ngay **chế phẩm Calci, Vitamin D, lợi tiểu Thiazide, Lithium**; tránh bất động kéo dài; tránh các thuốc lỗi thời/độc tính cao (**Gallium nitrate, EDTA**); và **kiểm soát bệnh ung thư nền** là biện pháp duy nhất ngăn tái phát lâu dài.

---

**Tài liệu nguồn tham chiếu:** Phác đồ Bộ Y tế Việt Nam (*Tăng Calci huyết*); [Endocrine Society Clinical Practice Guideline — Hypercalcemia of Malignancy](https://www.endocrine.org/clinical-practice-guidelines/hypercalcemia) ([Full Guideline PDF, *JCEM* 2023](https://www.saedyn.es/wp-content/uploads/2024/02/Treatment-of-Hypercalcemia-of-Malignancy-in-Adults-An-Endocrine-Society-Clinical-Practice-Guideline.pdf)); [Thames Valley Cancer Alliance / OUH NHS Protocol (2025)](https://thamesvalleycanceralliance.nhs.uk/wp-content/uploads/2025/10/Hypercalcaemia-OUH_MIL.pdf); [Thieme Narrative Review (2025/2026)](https://www.thieme-connect.com/products/ejournals/html/10.1055/s-0046-1829868); Feldenzer & Sarno (*J Adv Pract Oncol* 2018); Bartkiewicz et al. (*Cells* 2024).
