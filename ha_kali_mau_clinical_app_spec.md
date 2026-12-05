# Đặc Tả Tài Liệu Nguồn: App Tra Cứu & Tính Bù Kali Máu Lâm Sàng

> **Phạm vi:** Rút gọn tối đa từ **Phác đồ Bộ Y tế Việt Nam** (*BYT Hạ Kali máu*), ghi chú thực hành lâm sàng và **Khuyến cáo Quốc tế 2024–2026** (tích hợp đặc thù bệnh nhân ung thư), thiết kế đồng bộ với file `Hạ Natri máu` để tính nhanh **liều K⁺ cần bù, số ống/viên, cách pha và tốc độ truyền** ngay tại giường bệnh.

---

## 1. Dữ Liệu Đầu Vào Của App (Minimal Inputs)

### Thông số bắt buộc (Tính toán & Phân tầng ngay)
| Biến số | Đơn vị / Giá trị | Ghi chú xử lý |
| :--- | :--- | :--- |
| **K⁺ máu hiện tại** | `mmol/L` | Hạ K⁺ khi `< 3,5`; Nhẹ `3,0–3,4`; Vừa `2,5–2,9`; Nặng `≤ 2,5` |
| **K⁺ máu mục tiêu** | `mmol/L` | Mặc định gợi ý `3,5` (hoặc `4,0` nếu tick nhóm tim mạch / Digoxin / thuốc kéo dài QTc) |
| **Cân nặng** | `kg` | Dùng tính giới hạn liều tối đa/24h (`2–3 mmol/kg/ngày` tại ICU) |
| **Đường dùng khả dụng** | `Uống được` / `Không uống được (IV)` | Quyết định ưu tiên KCl uống hay truyền tĩnh mạch |
| **Đường truyền tĩnh mạch** | `Ngoại biên` / `TM Trung tâm (CVC / Port-a-cath)` | Khóa giới hạn nồng độ pha và tốc độ truyền tối đa |

### Tùy chọn nhanh (Toggle / Checkbox)
* **Biến đổi ECG nặng / Triệu chứng nặng** *(sóng U rõ, QT kéo dài, loạn nhịp thất/xoắn đỉnh, yếu liệt cơ, tiêu cơ vân)*: `Có` / `Không` → Bật cảnh báo cấp cứu & bắt buộc mắc monitor ECG liên tục.
* **Nhóm nguy cơ tim mạch / Đang dùng Digoxin / Thuốc ung thư kéo dài QTc** *(ribociclib, arsenic trioxide, TKI, ondansetron liều cao)*: `Có` / `Không` → Nâng ngưỡng xử trí tích cực (`< 3,0 mmol/L`) và nâng mục tiêu lên **`≥ 4,0 mmol/L`**.
* **Suy thận nặng / Thiểu niệu** *(eGFR `< 30` hoặc nước tiểu `< 0,5 mL/kg/giờ`)*: `Có` / `Không` → Giảm 50% liều khởi đầu, cảnh báo nguy cơ tăng K⁺ máu.
* **Mg²⁺ máu** *(tùy chọn, `mmol/L`)*: Nếu `< 0,7 mmol/L` (hoặc bệnh nhân ung thư dùng Cisplatin, Cetuximab) → Bật cảnh báo bắt buộc kiểm tra & bù Magie.
* **pH máu động mạch** *(tùy chọn, mặc định `7,40`)*: Tự động ghi chú ảnh hưởng kiềm/toan lên K⁺ máu.

---

## 2. Chẩn Đoán, Đánh Giá Mức Độ & Tra Cứu Nhanh Nguyên Nhân

### 2.1. Phân độ nặng & Mục tiêu nồng độ K⁺
| Mức độ | Nồng độ K⁺ máu | Biểu hiện lâm sàng & ECG | Mục tiêu K⁺ máu |
| :--- | :---: | :--- | :--- |
| **Nhẹ** | `3,0 – 3,4 mmol/L` | Thường không triệu chứng, ECG bình thường | `≥ 3,5 mmol/L` *(hoặc `≥ 4,0` nếu có bệnh tim / Digoxin / thuốc kéo dài QTc)* |
| **Trung bình** | `2,5 – 2,9 mmol/L` | Mệt mỏi, chuột rút, chướng bụng; ECG có sóng T dẹt, ST chênh xuống | `≥ 3,5 – 4,0 mmol/L` |
| **Nặng (Cấp cứu)** | **`≤ 2,5 mmol/L`** *(hoặc `< 3,0` nếu dùng Digoxin)* | Yếu/liệt cơ (kể cả cơ hô hấp), tiêu cơ vân; ECG có **sóng U, QT kéo dài, nhịp nhanh thất, xoắn đỉnh** | Nâng nhanh qua ngưỡng nguy hiểm (`> 3,0 mmol/L`), sau đó về `3,5 – 4,5 mmol/L` |

### 2.2. Hiệu chỉnh tham khảo theo pH máu (BYT)
* **Quy tắc:** `pH` tăng thêm `0,1` đơn vị → `K⁺` máu giảm tương đương **`~0,4 mmol/L`** (ngược lại, `pH` giảm `0,1` → `K⁺` máu tăng `~0,4–0,6 mmol/L`).

### 2.3. Bảng tra nhanh nguyên nhân (Kèm đặc thù Ung thư)
| Nhóm nguyên nhân | Nguyên nhân thường gặp (BYT & Quốc tế) | Lưu ý đặc thù bệnh nhân Ung thư |
| :--- | :--- | :--- |
| **Mất qua thận** | Lợi tiểu (furosemide, thiazide), **hạ Magie máu**, đa niệu, toan ống thận typ I/II, cường aldosterone, Cushing | **Cisplatin, Ifosfamide, Cetuximab/Panitumumab** (gây hạ Mg²⁺ kéo theo hạ K⁺ kháng trị), **Abiraterone**, Amphotericin B, u thận / ACTH lạc chỗ |
| **Mất qua tiêu hóa** | Nôn ói, dẫn lưu dạ dày, tiêu chảy nặng, mở thông hồi tràng, thụt tháo | Nôn ói / tiêu chảy do hóa trị, xạ trị vùng bụng–chậu, viêm niêm mạc ruột |
| **Dịch chuyển vào tế bào** | Insulin, truyền Glucose, kiềm máu, chủ vận β2 (salbutamol), hạ thân nhiệt, liệt chu kỳ Westphal | **Hội chứng nuôi ăn lại (Refeeding syndrome)**; điều trị thiếu B12/acid folic; **Giả hạ K⁺ máu** ở bạch cầu cấp/mạn (`WBC > 50–100 G/L`) để mẫu lâu |
| **Nhập không đủ** | Thiếu ăn, suy dinh dưỡng, nghiện rượu | Chán ăn, viêm niêm mạc miệng, tắc nghẽn đường tiêu hóa do u |

---

## 3. Tính Lượng Kali Cần Bù & Quy Đổi Chế Phẩm Thuốc

### 3.1. Công thức tính nhanh lượng K⁺ cần bù khi hạ Kali máu
* **Quy tắc lâm sàng:** Mỗi **`10 mmol KCl`** bù vào giúp nâng nồng độ `K⁺` máu trung bình khoảng **`+0,1 mmol/L`**.
* **Lượng K⁺ cần bù ước tính (mmol):**
  $$\text{K}^+_{\text{cần bù}}\text{ (mmol)} = (\text{K}^+_{\text{mục tiêu}} - \text{K}^+_{\text{hiện tại}}) \times 100$$
* **Quy tắc chia đợt an toàn cho App:**
  * Nếu `K⁺ cần bù ≤ 40 mmol`: Có thể bù trong **1 đợt** (uống chia 2 lần hoặc truyền 1 chai/đợt).
  * Nếu `K⁺ cần bù > 40 mmol`: **Tự động chia thành nhiều đợt `20–40 mmol/đợt`**, bắt buộc xét nghiệm lại `K⁺` máu sau mỗi đợt `40 mmol` (hoặc sau 2–4 giờ nếu nặng) trước khi bù tiếp. Không vượt quá trần ngày (`≤ 100 mmol/ngày` ở khoa thường; tối đa `2–3 mmol/kg/24h` ở ICU).
  * *(Ví dụ: `K⁺ hiện tại = 2,8`, mục tiêu `3,5` → `ΔK⁺ = 0,7` → cần bù **`70 mmol`** → chia 2 đợt `35–40 mmol`, kiểm tra lại K⁺ sau đợt 1.)*

### 3.2. Quy đổi chế phẩm Kali phổ biến tại Việt Nam
| Chế phẩm | Hàm lượng quy chuẩn | Công thức quy đổi trong App |
| :--- | :--- | :--- |
| **Viên KCl 500 mg** (uống) | `6,8 mmol K⁺` / viên *(~0,5 g KCl)* | $\text{Số viên} = \frac{\text{K}^+_{\text{cần bù}}}{6,8}$ *(uống nguyên viên với nhiều nước sau ăn)* |
| **Viên KCl 600 mg** (phóng thích chậm) | `8,0 mmol K⁺` / viên | $\text{Số viên} = \frac{\text{K}^+_{\text{cần bù}}}{8,0}$ |
| **Ống KCl 10% (10 mL)** (pha truyền TM) | **`13,6 mmol K⁺`** / ống *(`1 g KCl`)* | $\text{Số ống} = \frac{\text{K}^+_{\text{cần bù}}}{13,6}$ *(**BYT:** `1 g KCl = 13,6 mmol K⁺`; **cấm tiêm TM trực tiếp**)* |
| **Panangin** *(K⁺ + Mg²⁺)* | Viên: `~0,9 mmol K⁺` \| Ống: `~2,6 mmol K⁺` | Chỉ dùng hỗ trợ nhẹ/dự phòng, **không dùng** làm nguồn chính điều trị hạ K⁺ vừa–nặng |

---

## 4. Phác Đồ Chọn Thuốc, Cách Pha & Tốc Độ Truyền Cụ Thể

### 4.1. Lưu đồ chọn đường dùng & Liều theo mức độ (BYT & Quốc tế)
| Tình huống lâm sàng | Đường dùng ưu tiên | Liều lượng & Tốc độ cụ thể | Xét nghiệm lại K⁺ |
| :--- | :--- | :--- | :--- |
| **Nhẹ (`3,0–3,4 mmol/L`)**, không triệu chứng, uống được | **Đường uống** | **KCl uống `20–40 mmol/ngày`** chia 2–3 lần (3–6 viên KCl 500 mg/ngày) | Sau **24 giờ** |
| **Trung bình (`2,5–2,9 mmol/L`)**, không triệu chứng nặng, uống được | **Đường uống** *(hoặc IV nếu mất nhiều)* | **KCl uống `40–80 mmol/ngày`** chia nhỏ (`20 mmol` mỗi 4–6 giờ) | Sau **4–6 giờ** |
| **Nhẹ–Trung bình (`2,5–3,4 mmol/L`)** nhưng **KHÔNG uống được** *(nôn, viêm niêm mạc miệng, tắc ruột)* | **Truyền tĩnh mạch** | **KCl `20–40 mmol` pha trong 1.000 mL NaCl 0,9%**, truyền tốc độ **`10 mmol/giờ`** | Sau mỗi **40 mmol** hoặc **4–6 giờ** |
| **Nặng (`≤ 2,5 mmol/L`)**, chưa có liệt cơ / loạn nhịp nặng | **Truyền TM ± Uống** | **Truyền TM `KCl 10 mmol/giờ`** (và/hoặc uống KCl `10–20 mmol` mỗi 2–3 giờ nếu uống được; không cộng dồn quá liều) | Sau **2–4 giờ** |
| **Cấp cứu (`≤ 2,5 mmol/L` hoặc `< 3,0` dùng Digoxin) KÈM liệt cơ / ECG nặng** | **Truyền TM (ưu tiên CVC / Port-a-cath)** + **Monitor ECG liên tục** | **Truyền TM `KCl 13–20 mmol/giờ`** (`1–1,5 g/giờ`, ~1–1,5 ống KCl 10%/giờ) liên tục trong **3 giờ** | **Sau 2–3 giờ** |

### 4.2. Giới hạn an toàn tuyệt đối khi pha & truyền KCl tĩnh mạch (Hard Limits cho App)
| Thông số an toàn | Đường truyền NGOẠI BIÊN | Đường truyền TRUNG TÂM (CVC / Port-a-cath) |
| :--- | :--- | :--- |
| **Dung môi pha truyền** | **NaCl 0,9%** *(tránh Glucose 5%)* | **NaCl 0,9%** |
| **Nồng độ pha tối đa** | **`≤ 40 mmol/L`** *(tối đa **3 ống KCl 10%** / 1.000 mL, hoặc 1,5 ống / 500 mL)* | `40–100 mmol/L` (ICU có monitor có thể pha đậm đặc hơn qua bơm tiêm điện) |
| **Tốc độ truyền chuẩn** | **`≤ 10 mmol/giờ`** *(~0,75 ống KCl 10%/giờ)* | `10–20 mmol/giờ` (tối đa `20 mmol/giờ` kèm monitor ECG) |
| **Tốc độ tối đa (Cấp cứu)** | `≤ 10–20 mmol/giờ` *(> 10 mmol/giờ phải dùng tĩnh mạch lớn + monitor ECG)* | **BYT:** `≤ 26 mmol/giờ` (`2 g/giờ`)<br>**ICU cấp cứu:** tối đa `30–40 mmol/giờ` + monitor ECG liên tục |
| **Tổng liều tối đa / 24 giờ** | Khoa thường: **`≤ 100 mmol/ngày`** *(~7 ống KCl 10%)* | Hồi sức: tối đa **`2–3 mmol/kg/24 giờ`** (chia đợt kiểm tra K⁺ liên tục) |

### 4.3. Bộ công thức tính pha dịch & tốc độ truyền cho 1 đợt IV trong App
Với **`Liều đợt (mmol)`** (mặc định `≤ 40 mmol/đợt`, hoặc lấy theo `K⁺ cần bù` nếu `≤ 40 mmol`):
1. **Số ống KCl 10% cần lấy:** $\text{Số ống} = \frac{\text{Liều đợt (mmol)}}{13,6}$
2. **Thể tích NaCl 0,9% tối thiểu để pha (đường ngoại biên, ≤ 40 mmol/L):**
   $$V_{\text{NaCl 0,9\% tối thiểu}}\text{ (mL)} = \frac{\text{Liều đợt (mmol)}}{40} \times 1000$$
3. **Thời gian truyền tối thiểu (giờ):**
   $$T_{\text{tối thiểu}}\text{ (giờ)} = \frac{\text{Liều đợt (mmol)}}{\text{Tốc độ tối đa cho phép (10 hoặc 20 mmol/giờ)}}$$
4. **Tốc độ bơm tiêm điện / máy truyền dịch (mL/giờ):**
   $$\text{Tốc độ (mL/giờ)} = \frac{V_{\text{dịch pha}}\text{ (mL)}}{T_{\text{truyền}}\text{ (giờ)}}$$

---

## 5. Quy Tắc Cảnh Báo Tự Động Bắt Buộc Trong App (Red-Flag Alerts)

1. **ALERT 1 — CẤM TIÊM TĨNH MẠCH TRỰC TIẾP (Đỏ):** Luôn hiển thị cố định: *"KCl đậm đặc là thuốc nguy cơ cao — TUYỆT ĐỐI KHÔNG tiêm tĩnh mạch trực tiếp (gây ngừng tim tức thì), bắt buộc pha loãng và kiểm soát tốc độ qua bơm tiêm điện / máy truyền dịch."*
2. **ALERT 2 — Bắt buộc kiểm tra & bù Magie (Vàng/Đỏ):** Bật khi `K⁺ ≤ 2,9 mmol/L`, `Mg²⁺ < 0,7 mmol/L`, hoặc bệnh nhân ung thư dùng **Cisplatin / Cetuximab / Amphotericin B** → Nhắc bù `MgSO₄` (1–2 g TM pha loãng trong 30–60 phút) trước hoặc song song (không pha chung chai với KCl).
3. **ALERT 3 — Vượt giới hạn đường ngoại biên (Đỏ):** Khóa hoặc báo đỏ nếu nồng độ pha **`> 40 mmol/L`** hoặc tốc độ **`> 10 mmol/giờ`** khi chọn đường truyền **Ngoại biên**.
4. **ALERT 4 — Tránh dung môi Glucose (Vàng):** Nhắc dùng **NaCl 0,9%** thay vì Glucose 5% (Glucose kích thích insulin đẩy K⁺ vào nội bào).
5. **ALERT 5 — Suy thận / Thiểu niệu (Đỏ):** Khi tick `eGFR < 30` → Cảnh báo giảm 50% liều, tốc độ `≤ 10 mmol/giờ` và kiểm tra K⁺ sau mỗi `20 mmol`.
6. **ALERT 6 — Bù đồng thời ở bệnh nhân Hạ Natri máu (Liên kết Module 1):** Nhắc rằng bù KCl làm tăng Na⁺ máu tương đương bù NaCl → cần cộng `[K⁺]` dịch vào công thức Adrogué–Madias để tránh vượt trần ODS.
