# Đặc Tả Tài Liệu Nguồn: App Tra Cứu & Xử Trí Hạ Albumin Máu Lâm Sàng

> **Phạm vi:** Tổng hợp cô đọng từ **Khuyến cáo Quốc tế ICTMG 2024** (*Chest* 2024 — International Collaboration for Transfusion Medicine Guidelines), **AASLD/EASL** (xơ gan), **Surviving Sepsis Campaign 2021** và **Thực hành Dược lâm sàng Việt Nam** (tích hợp đặc thù bệnh nhân ung thư). Bác sĩ chỉ nhập thông số lâm sàng cơ bản và chọn bối cảnh bệnh lý; **App tự động quyết định CÓ/KHÔNG chỉ định truyền Albumin TM, chọn nồng độ (`5%` hay `20%–25%`), tính liều, quy đổi số chai và tốc độ truyền an toàn**.

## 1. Dữ Liệu Đầu Vào Của App (Minimal Inputs)

### Thông số bắt buộc (Bác sĩ nhập)

| Biến số | Đơn vị / Giá trị | Ghi chú xử lý |
| ----- | ----- | ----- |
| **Albumin máu hiện tại** | `g/L` *(hoặc `g/dL`)* | Hạ Albumin khi `< 35 g/L`; nặng `< 25 g/L`; rất nặng `< 20 g/L` *(App tự quy đổi `1 g/dL = 10 g/L`)* |
| **Cân nặng** | `kg` | App dùng tính liều SBP, HRS-AKI, trần liều `≤ 2 g/kg/ngày` và ước tính lượng Albumin thiếu |
| **Bối cảnh lâm sàng chính** | Chọn 1 trong 6 nhóm chỉ định bên dưới | App dùng để **tự động quyết định có truyền Albumin hay không**, loại chế phẩm và phác đồ liều |

**6 lựa chọn bối cảnh lâm sàng (Dropdown):**

1. `Xơ gan — Chọc tháo dịch báng lượng lớn (> 5 L)` *(hiện thêm ô nhập **Thể tích dịch báng tháo [L]**)*
2. `Xơ gan — Viêm phúc mạc nhiễm khuẩn nguyên phát (SBP)`
3. `Xơ gan — Hội chứng gan–thận (HRS-AKI)`
4. `Sốc nhiễm khuẩn / Sepsis đã bù lượng lớn dịch tinh thể`
5. `Hội chứng thận hư nặng / Phù toàn thân kháng lợi tiểu (Albumin < 20 g/L)`
6. `Hạ Albumin đơn thuần / Suy dinh dưỡng / Suy kiệt ung thư / Cổ trướng ác tính`

### Tùy chọn nhanh (Toggle / Checkbox)

* **Suy tim / Quá tải thể tích / Thiếu máu nặng:** `Có` / `Không` → Bật cảnh báo đỏ nguy cơ **phù phổi cấp / TACO** và tự giảm tốc độ truyền xuống tối thiểu.
* **Bệnh nhân Ung thư:** `Có` / `Không` → Hiện khối lưu ý đặc thù Ung thư (dinh dưỡng suy kiệt, cổ trướng ác tính, tăng độc tính thuốc gắn protein).

## 2. Chẩn Đoán, Phân Độ & Tra Cứu Nhanh Nguyên Nhân

### 2.1. Định nghĩa, Sinh lý lâm sàng & Phân độ

* **Giá trị bình thường:** `35 – 50 g/L` (`3,5 – 5,0 g/dL`). Albumin tạo **`~80%` áp lực keo huyết tương**, thời gian bán thải `~20 ngày`, phân bố **`40%` trong lòng mạch** và **`60%` ngoài lòng mạch**.
* **Phân độ lâm sàng:**
  * **Nhẹ:** `30 – 34,9 g/L` — Thường không triệu chứng, chủ yếu là dấu hiệu bệnh nền hoặc phản ứng viêm.
  * **Trung bình:** `25 – 29,9 g/L` — Giảm áp lực keo nhẹ, thường chưa có chỉ định truyền Albumin nếu không thuộc nhóm bệnh đặc hiệu.
  * **Nặng:** `20 – 24,9 g/L` — Bắt đầu xuất hiện phù ngoại vi, tăng nguy cơ biến chứng hậu phẫu/nhiễm khuẩn và tăng phần thuốc tự do.
  * **Rất nặng:** **`< 20 g/L`** — Phù toàn thân, tràn dịch đa màng (màng bụng, màng phổi), nguy cơ giảm thể tích lòng mạch hiệu dụng và đề kháng lợi tiểu.
* **Nguyên tắc cốt lõi:** Albumin là **protein pha cấp âm tính (negative acute-phase reactant)** — giảm nhanh trong viêm cấp, nhiễm khuẩn, ung thư tiến xa chủ yếu do tăng tính thấm mao mạch và ức chế tổng hợp bởi cytokine (`IL-6`, `TNF-α`), **không đơn thuần phản ánh suy dinh dưỡng**.

### 2.2. Bảng tra nhanh nguyên nhân (4 nhóm cơ chế — Kèm đặc thù Ung thư)

| Nhóm cơ chế | Nguyên nhân thường gặp (Nội khoa chung) | Lưu ý đặc thù bệnh nhân Ung thư |
| ----- | ----- | ----- |
| **1. Giảm tổng hợp** | Xơ gan, suy gan cấp/mạn; suy dinh dưỡng nặng, kém hấp thu | **Suy kiệt ung thư (cancer cachexia)**, viêm hệ thống mạn tính do u, di căn gan lan tỏa, viêm niêm mạc/chán ăn do hóa xạ trị |
| **2. Tăng mất Albumin** | **Hội chứng thận hư** (tiểu đạm `> 3,5 g/24h`), bệnh ruột mất protein, bỏng nặng, chọc tháo dịch lặp lại | **Tràn dịch màng bụng / màng phổi ác tính** chọc tháo nhiều lần, rò tiêu hóa/dưỡng chấp, tổn thương cầu thận cận ung thư hoặc do thuốc đích (kháng VEGF/TKI) |
| **3. Thoát mạch / Phân bố lại** | Nhiễm khuẩn huyết, sốc, viêm tụy cấp, chấn thương/hậu phẫu lớn (*hội chứng rò mao mạch*) | Sốc nhiễm khuẩn giảm bạch cầu hạt, hội chứng giải phóng cytokine (**CRS**), viêm mạnh sau phẫu thuật ung thư lớn |
| **4. Hòa loãng máu** | Quá tải dịch truyền tinh thể, suy tim ứ huyết, SIADH | Truyền dịch kéo dài trong hóa trị hoặc hồi sức nội trú |

## 3. Logic App Tự Động Khuyến Nghị Chỉ Định, Chế Phẩm & Liều Dùng

### 3.1. Ma trận quyết định chỉ định truyền Albumin TM (ICTMG 2024 + AASLD/EASL + SSC 2021)

| Bối cảnh lâm sàng đầu vào | Khuyến nghị App | Chế phẩm ưu tiên | Phác đồ liều & Cách dùng chuẩn |
| ----- | ----- | ----- | ----- |
| **Xơ gan — Chọc tháo dịch báng `> 5 L`** | **CÓ CHỈ ĐỊNH** *(phòng rối loạn tuần hoàn sau chọc dịch — PICD)* | **Albumin `20%` hoặc `25%`** | **`6 – 8 g` cho mỗi lít dịch báng tháo ra** *(VD: tháo 6 L → 36–48 g)*, truyền cuối hoặc ngay sau thủ thuật. |
| **Xơ gan — Viêm phúc mạc nhiễm khuẩn (SBP)** | **CÓ CHỈ ĐỊNH** *(giảm suy thận & tử vong)* | **Albumin `20%` hoặc `25%`** | **Ngày 1:** **`1,5 g/kg`** *(tối đa `100 g`)* trong 6 giờ đầu; **Ngày 3:** **`1,0 g/kg`** *(tối đa `100 g`)*. |
| **Xơ gan — Hội chứng gan–thận (HRS-AKI)** | **CÓ CHỈ ĐỊNH** *(kết hợp thuốc co mạch)* | **Albumin `20%` hoặc `25%`** | **Ngày 1–2:** **`1,0 g/kg/ngày`** *(tối đa `100 g/ngày`)*; **Duy trì:** **`20 – 40 g/ngày`** cùng Terlipressin/Noradrenaline (tối đa 14 ngày). |
| **Sốc nhiễm khuẩn / Sepsis đã bù lượng lớn dịch tinh thể** | **CÂN NHẮC BỔ SUNG** *(không dùng làm dịch hàng 1)* | **Albumin `5%`** *(hoặc `20%` nếu hạn chế dịch)* | **Albumin `5%`:** `250 – 500 mL` truyền trong `30–60 phút` *(đánh giá đáp ứng huyết động, mục tiêu MAP `≥ 65 mmHg`)*. |
| **Hội chứng thận hư nặng (`< 20 g/L`) + phù kháng lợi tiểu** | **CÂN NHẮC NGẮN HẠN** *(chỉ khi phù nặng/giảm thể tích lòng mạch)* | **Albumin `20%` hoặc `25%`** | **`10 – 25 g/lần`** truyền chậm `2–4 giờ`, phối hợp **Furosemide TM** ngay giữa/cuối chai *(không truyền kéo dài nếu không đáp ứng)*. |
| **Hạ Albumin đơn thuần / Suy dinh dưỡng / Suy kiệt ung thư / Xơ gan nhập viện chỉ để nâng Albumin `> 30 g/L` / Lọc máu / Cổ trướng ác tính không tăng áp lực cửa** | **KHÔNG KHUYẾN CÁO TRUYỀN ALBUMIN TM** *(ICTMG 2024)* | — | **Điều trị bệnh nền + Dinh dưỡng tích cực** *(ung thư: đạm `1,2–1,5 g/kg/ngày`, năng lượng `25–30 kcal/kg/ngày`)*. Với cổ trướng ác tính chọc tháo lượng lớn không có tăng áp lực tĩnh mạch cửa: chưa có bằng chứng lợi ích bù Albumin thường quy, chỉ cân nhắc nếu tụt HA/suy thận. |

### 3.2. Chọn nồng độ chế phẩm & Tốc độ truyền an toàn (Quy đổi chai phổ biến tại Việt Nam)

| Chế phẩm | Quy cách phổ biến tại VN | Đặc tính sinh lý & Chỉ định ưu tiên | Tốc độ truyền tối đa |
| ----- | ----- | ----- | ----- |
| **Albumin `5%`** | Chai `250 mL` = **`12,5 g`** | **Đẳng áp keo** — bù thể tích lòng mạch 1:1 (sốc/sepsis, giảm thể tích, thay huyết tương) | **`2 – 5 mL/phút`** (`120 – 300 mL/giờ`); giảm còn `1–2 mL/phút` nếu nguy cơ quá tải dịch |
| **Albumin `20%`** | Chai `50 mL` = **`10 g`**; Chai `100 mL` = **`20 g`** | **Ưu trương keo** — kéo dịch từ khoảng kẽ vào lòng mạch gấp ~4 lần thể tích truyền (xơ gan, phù nặng, hạn chế dịch) | **`1 – 2 mL/phút`** (`60 – 120 mL/giờ`, tức chai `50 mL` trong `30–60 phút`, chai `100 mL` trong `1–2 giờ`; truyền chậm `2–4 giờ` nếu người già/suy tim) |
| **Albumin `25%`** | Chai `50 mL` = **`12,5 g`**; Chai `100 mL` = **`25 g`** | **Ưu trương keo mạnh** — kéo dịch gấp ~5 lần thể tích truyền | **`≤ 1 – 2 mL/phút`** (`60 – 120 mL/giờ`; ưu tiên truyền chậm `2–4 giờ` để tránh phù phổi cấp) |

## 4. Bộ Công Thức Tính Toán Tự Động Trong App

### Công thức 1: Tính liều theo chỉ định chuẩn chứng cứ

* **Chọc tháo dịch báng xơ gan (`> 5 L`):** $\text{Liều (g)} = (6 \text{ đến } 8) \times V_{\text{dịch báng (L)}}$
* **SBP (Xơ gan):** $\text{Ngày 1 (g)} = \min(1,5 \times \text{Cân nặng},\ 100)$ | $\text{Ngày 3 (g)} = \min(1,0 \times \text{Cân nặng},\ 100)$
* **HRS-AKI (Xơ gan):** $\text{Ngày 1–2 (g/ngày)} = \min(1,0 \times \text{Cân nặng},\ 100)$ | $\text{Duy trì} = 20\text{–}40\text{ g/ngày}$

### Công thức 2: Ước tính lượng Albumin thiếu *(Tham khảo Dược lâm sàng VN — chỉ dùng khi đã có chỉ định truyền phù hợp)*

$$
\text{Tổng liều ước tính (g)} = \frac{\big(25 - \text{Albumin}_{\text{hiện tại}}\text{ [g/L]}\big) \times \text{Cân nặng (kg)} \times 0,8}{10}
$$

*(Mục tiêu đích thực tế **`25 g/L`**; **trần liều an toàn tuyệt đối `≤ 2 g/kg/ngày`**. App tự quy đổi sang số chai `20% 50 mL [10 g]` hoặc `20% 100 mL [20 g]` làm tròn gần nhất và nhắc đánh giá lại lâm sàng sau truyền.)*

## 5. Quy Tắc Cảnh Báo Tự Động Bắt Buộc Trong App (Red-Flag Alerts)

1. **ALERT 1 — Chặn lạm dụng truyền Albumin (Đỏ/Vàng):** Khi chọn `Hạ Albumin đơn thuần / Suy dinh dưỡng / Suy kiệt ung thư` hoặc nhập `Albumin ≥ 25–30 g/L` không thuộc chỉ định chuẩn → Hiện banner **KHÔNG khuyến cáo truyền Albumin TM** *(ICTMG 2024: không cải thiện tử vong hay dinh dưỡng, tốn kém và tăng nguy cơ quá tải tuần hoàn)*.
2. **ALERT 2 — Nguy cơ phù phổi cấp / Quá tải tuần hoàn (TACO) (Đỏ):** Khi tick `Suy tim / Quá tải thể tích / Thiếu máu nặng` hoặc dùng Albumin `20%–25%` → Cảnh báo bắt buộc **truyền chậm `≤ 1 mL/phút`** (`2–4 giờ/chai`), theo dõi sát SpO₂, mạch, huyết áp, ran ẩm đáy phổi.
3. **ALERT 3 — Chống chỉ định pha loãng bằng nước cất (Đỏ):** **Tuyệt đối không pha loãng Albumin bằng nước cất pha tiêm** *(nguy cơ tan máu cấp đe dọa tính mạng)* — chỉ truyền trực tiếp hoặc qua đường truyền NaCl 0,9% / Glucose 5%.
4. **ALERT 4 — Tăng độc tính thuốc gắn Albumin cao (Vàng):** Khi `Albumin < 30 g/L` (đặc biệt ở bệnh nhân Ung thư) → Cảnh báo **tăng phần thuốc tự do gây độc tính** dù tổng nồng độ thuốc trong máu bình thường (**Phenytoin, Warfarin**, một số thuốc hóa trị/đích gắn protein cao như Cisplatin, Taxanes, TKI).
5. **ALERT 5 — Giới hạn liều & Theo dõi phản vệ (Xanh dương):** Tổng liều không vượt quá **`2 g/kg/ngày`**; theo dõi dấu hiệu phản vệ/sốt/rét run trong 15–30 phút đầu và đánh giá lại lâm sàng sau mỗi đợt truyền thay vì lặp lại tự động.

**Tài liệu nguồn tham chiếu:** [ICTMG 2024 Clinical Practice Guideline — Use of Intravenous Albumin (*CHEST* 2024, PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11317816/) ([ICTMG Official Page](https://www.ictmg.org/albumin)); [Surviving Sepsis Campaign Guidelines 2021 (SCCM)](https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-guidelines-2021); [MOH Prescribing Albumin Protocol (Dec 2024)](https://www.moh.gov.sa/en/Ministry/MediaCenter/Publications/Documents/Prescribing_Albumin_Protocol_Dec2024.pdf); [Bệnh viện TWQĐ 108 — Albumin trong thực hành lâm sàng](http://www.benhvien108.vn/duoc-lam-sang/albumin-trong-thuc-hanh-lam-sang.htm); [Bệnh viện Ung bướu Thanh Hóa (2025) — Cập nhật quản lý và sử dụng dịch truyền Albumin](https://benhvienungbuouthanhhoa.vn/web/trang-chu/thong-tin-thuoc/cap-nhat-quan-ly-va-su-dung-dich-truyen-albumin-trong-thuc-hanh-duoi-goc-nhin-duoc-lam-sang.html).