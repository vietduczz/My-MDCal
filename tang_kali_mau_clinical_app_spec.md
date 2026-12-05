# Đặc Tả Tài Liệu Nguồn: App Tra Cứu & Xử Trí Tăng Kali Máu Lâm Sàng

> **Phạm vi:** Rút gọn tối đa từ **Phác đồ Bộ Y tế Việt Nam** (*BYT Tăng Kali máu*), ghi chú thực hành lâm sàng và **Khuyến cáo Quốc tế 2024–2026** (UKKA, Australian Prescriber 2026, NEJM TLS 2025), thiết kế đồng bộ với 2 file `Hạ Natri máu` và `Hạ Kali máu` để làm dữ liệu nguồn cho Web App tra cứu và ra y lệnh nhanh tại giường bệnh.

---

## 1. Dữ Liệu Đầu Vào Của App (Minimal Inputs)

### Thông số bắt buộc (Phân tầng & Xuất y lệnh ngay)
| Biến số | Đơn vị / Giá trị | Ghi chú xử lý |
| :--- | :--- | :--- |
| **K⁺ máu hiện tại** | `mmol/L` | Tăng K⁺ khi `> 5,0`; Nhẹ `5,5–5,9`; Trung bình `6,0–6,4`; Nặng `≥ 6,5` |
| **Biến đổi ECG** | `Không` / `Sóng T nhọn` / `PR dài, P dẹt, QRS rộng, loạn nhịp` | **Yếu tố ưu tiên số 1** kích hoạt tiêm Calci cấp cứu & monitor liên tục |
| **Glucose máu hiện tại** | `mmol/L` (hoặc `mg/dL`) | Quyết định **lượng Glucose pha kèm Insulin** để phòng hạ đường huyết |
| **Cân nặng** | `kg` | Hỗ trợ tính liều Insulin giảm liều (`0,1 UI/kg`) khi suy thận/suy kiệt |
| **Chức năng thận / Nước tiểu** | `Bình thường` / `Suy thận (eGFR < 30)` / `Thiểu niệu – Vô niệu` | Quyết định giảm liều Insulin (`5 UI`), đáp ứng lợi tiểu và chỉ định lọc máu |

### Tùy chọn nhanh (Toggle / Checkbox)
* **Huyết động không ổn định / Ngừng tim:** `Có` / `Không` → Ưu tiên **Calcium Chloride 10%** thay vì Calcium Gluconate 10%.
* **pH máu động mạch** *(tùy chọn)*: Nếu `pH < 7,15` (toan chuyển hóa nặng) → Bật gợi ý bổ sung `NaHCO₃` (và nhắc quy tắc BYT: `pH` giảm `0,1` làm `K⁺` tăng `~0,5 mmol/L`).
* **Hội chứng ly giải khối u (TLS)** *(sau hóa trị/xạ trị, tăng acid uric + tăng phospho)*: `Có` / `Không` → Bật cảnh báo hạn chế dùng Calci nếu chưa có ECG đe dọa tính mạng & hội chẩn lọc máu sớm.
* **Bạch cầu tăng rất cao (`WBC > 50 G/L`) hoặc Tiểu cầu tăng (`PLT > 500–1.000 G/L`):** `Có` / `Không` → Bật cảnh báo kiểm tra loại trừ **Giả tăng Kali máu** bằng khí máu toàn phần trước khi xử trí mạnh (nếu ECG bình thường).
* **Đang dùng Digoxin / Nghi ngộ độc Digitalis:** `Có` / `Không` → Bật cảnh báo thận trọng tối đa với tiêm Calci nhanh.

---

## 2. Chẩn Đoán, Phân Độ Nặng & Tra Cứu Nhanh Nguyên Nhân

### 2.1. Phân độ nặng & Dấu hiệu ECG (BYT & Quốc tế)
| Mức độ | Nồng độ K⁺ máu | Biến đổi điện tim (ECG) đặc trưng | Mức độ khẩn cấp |
| :--- | :---: | :--- | :--- |
| **Nhẹ** | `5,1 – 5,9 mmol/L` *(Quốc tế: `5,5–5,9`)* | Bình thường hoặc sóng T bắt đầu cao nhọn | Xử trí nguyên nhân, ngừng thuốc giữ K⁺, thải K⁺ |
| **Trung bình** | `6,0 – 6,4 mmol/L` | Sóng T cao nhọn đối xứng (`≥ 2/3` sóng R ở V2–V3) | Đẩy K⁺ vào tế bào + Thải K⁺ + Theo dõi ECG |
| **Nặng (Cấp cứu)** | **`≥ 6,5 mmol/L`** *(hoặc bất kỳ mức K⁺ nào kèm ECG nặng)* | **PR kéo dài, sóng P dẹt/mất, QRS giãn rộng, sóng hình sin → Rung thất / Vô tâm thu** | **Cấp cứu tối khẩn 3 trụ cột** + Monitor ECG liên tục + Chuẩn bị lọc máu |

### 2.2. Loại trừ Giả tăng Kali máu (Đặc biệt quan trọng ở bệnh nhân Ung thư)
* Chiếm tới ~20% mẫu tăng K⁺ bất ngờ khi **ECG hoàn toàn bình thường**: tán huyết khi lấy máu, garo chặt/nắm tay lâu, hoặc **ly giải tế bào trong ống nghiệm ở bệnh nhân bạch cầu cấp (AML/CLL/CML có `WBC > 50–100 G/L`) hay tăng tiểu cầu (`PLT > 500–1.000 G/L`)**.
* **Cách xác nhận nhanh:** Lấy máu nhẹ nhàng không garo chặt, làm **khí máu toàn phần (máu động mạch hoặc tĩnh mạch bằng bơm tiêm tráng heparin)** và **mang tay trực tiếp xuống phòng xét nghiệm** (không gửi qua hệ thống ống khí nén).

### 2.3. Bảng tra nhanh nguyên nhân (Kèm đặc thù Ung thư)
| Cơ chế | Nguyên nhân thường gặp (BYT & Quốc tế) | Lưu ý đặc thù bệnh nhân Ung thư |
| :--- | :--- | :--- |
| **1. Giảm bài tiết qua thận** | **Suy thận cấp/mạn** (phổ biến nhất), toan ống thận typ IV, suy thượng thận, **thuốc:** ACEi, ARB, lợi tiểu giữ K⁺, NSAIDs, Heparin, Trimethoprim–SMX | Tổn thương thận cấp do hóa chất (Cisplatin), tắc nghẽn niệu quản do u vùng chậu; **suy thượng thận do di căn thượng thận 2 bên hoặc viêm thượng thận do ICI**; dự phòng PJP bằng Trimethoprim–SMX |
| **2. Dịch chuyển ra ngoài tế bào** | **Hủy hoại tế bào** (tiêu cơ vân, tan máu, bỏng), toan chuyển hóa vô cơ, thuốc (chẹn beta, succinylcholine, ngộ độc digitalis) | **Hội chứng ly giải khối u (TLS)** trong vòng 7 ngày sau hóa trị/xạ trị/corticoid (u lympho độ ác cao, bạch cầu cấp) — tăng K⁺ là nguyên nhân gây tử vong nhanh nhất |
| **3. Tăng đưa vào** | Truyền máu lưu trữ lâu, bù KCl quá mức (đặc biệt trên nền suy thận) | Truyền nhiều khối hồng cầu ở bệnh nhân suy tủy/xuất huyết kèm suy thận |

---

## 3. Phác Đồ Điều Trị 3 Trụ Cột & Logic Tính Liều Cho App

### Trụ cột 1: Ổn định màng tế bào cơ tim *(Tác dụng sau 1–3 phút, kéo dài 30–60 phút — KHÔNG làm giảm K⁺ máu)*
* **Chỉ định bắt buộc:** Có **bất kỳ biến đổi ECG nào** do tăng K⁺ HOẶC **`K⁺ ≥ 6,5 mmol/L`**.
* **Lựa chọn thuốc & Liều dùng:**
  * **Calcium Gluconate 10%** *(ưu tiên nếu truyền đường ngoại biên, huyết động ổn định)*: Tiêm TM chậm **`10 mL` (`1 g`)** trong 3–5 phút *(cập nhật quốc tế 2024–2026 cho phép dùng tới `20–30 mL` = `2–3 g` truyền chậm trong 5–10 phút nếu ECG nặng)*; lặp lại sau 5–10 phút nếu ECG chưa cải thiện.
  * **Calcium Chloride 10%** *(ưu tiên khi **huyết động không ổn định / ngừng tim**, có đường truyền trung tâm — hàm lượng Ca²⁺ nguyên tố gấp 3 lần Ca gluconate)*: **BYT:** Tiêm TM chậm **`0,5 – 1 g` (`5–10 mL`)** trong 2–3 phút, lặp lại sau 5 phút nếu QRS chưa hẹp lại (tổng liều `0,5–3 g`).

---

### Trụ cột 2: Đẩy Kali vào trong tế bào *(Giảm `0,5–1,2 mmol/L` sau 15–30 phút, kéo dài 2–6 giờ)*

#### A. Phác đồ Insulin nhanh + Glucose (Logic tính tự động trong App để phòng hạ đường huyết)
1. **Chọn liều Insulin nhanh (Regular Insulin TM):**
   * **Mặc định:** **`10 UI`** tiêm/truyền TM.
   * **Giảm liều còn `5 UI`** *(hoặc `0,1 UI/kg`, tối đa `10 UI`)* nếu bệnh nhân có **suy thận nặng (`eGFR < 30`)**, **cân nặng thấp (`< 50 kg`)**, hoặc **ung thư suy kiệt** → giữ nguyên hiệu quả hạ K⁺ nhưng giảm ~50% nguy cơ hạ đường huyết muộn.
2. **Chọn liều Glucose (Dextrose) đi kèm theo `Glucose máu hiện tại`:**
   | Glucose máu trước điều trị | Phác đồ Glucose khuyến nghị | Quy đổi chai thực hành tại VN |
   | :--- | :--- | :--- |
   | **`< 7,0 mmol/L`** (`< 126 mg/dL`) | Bolus **`25 g`** Glucose + **truyền duy trì thêm `25 g`** trong 5 giờ (tổng `50 g`) | `125 mL` Glucose 20% (truyền 15–30 phút) + `250 mL` Glucose 10% (`50 mL/giờ` × 5h) |
   | **`7,0 – 13,9 mmol/L`** (`126–250 mg/dL`) | Truyền **`25 g`** Glucose trong 15–30 phút *(BYT: `50–100 mL` Glucose 20%)* | `125 mL` Glucose 20% (hoặc `50 mL` Glucose 50%, hoặc `250 mL` Glucose 10%) |
   | **`≥ 14,0 mmol/L`** (`≥ 250 mg/dL`) | **Không cần truyền thêm Glucose** (dùng Insulin đơn độc) | Theo dõi đường huyết mao mạch sát |
3. **Lịch theo dõi đường huyết bắt buộc:** Đo đường huyết mao mạch mỗi **30 phút** trong 2 giờ đầu, sau đó mỗi **1 giờ** trong ít nhất **6 giờ** (đỉnh hạ đường huyết thường xuất hiện sau ~2 giờ).

#### B. Các biện pháp đẩy Kali bổ trợ
* **Chủ vận β2 (Salbutamol / Albuterol):** Khí dung **`10–20 mg`** trong 15 phút (giảm thêm `0,5–1,0 mmol/L`, tác dụng hiệp đồng với Insulin; thận trọng ở bệnh nhân nhịp nhanh/bệnh mạch vành; không dùng đơn độc).
* **Natri Bicarbonate (`NaHCO₃`):** Chỉ dùng khi kèm **toan chuyển hóa nặng (`pH < 7,15` hoặc `HCO₃⁻ < 18 mmol/L`)** — theo BYT truyền **`45–50 mmol`** (ví dụ ~50 mL NaHCO₃ 8,4% hoặc ~300 mL NaHCO₃ 1,4%). *Không dùng đơn độc nếu không toan.*

---

### Trụ cột 3: Đào thải Kali ra khỏi cơ thể *(Giải quyết gốc rễ — tránh tăng K⁺ hồi ứng)*
| Biện pháp | Liều dùng & Cách dùng | Khởi phát tác dụng | Chỉ định & Lưu ý lâm sàng |
| :--- | :--- | :---: | :--- |
| **Lợi tiểu quai (Furosemide)** | **`40–60 mg`** tiêm TM (có thể tăng liều nếu suy thận mạn) | `15–30 phút` | Chỉ hiệu quả khi bệnh nhân **còn nước tiểu** và không thiếu dịch (cân nhắc bù NaCl 0,9% song song nếu đẳng/giảm thể tích) |
| **Sodium Zirconium Cyclosilicate (SZC — Lokelma)** *(Ưu tiên mới 2024–2026)* | **`10 g`** uống × 3 lần/ngày (tối đa 48h), sau đó duy trì `5–10 g/ngày` | **`~1 giờ`** | An toàn nhất, hạ K⁺ nhanh, ưu tiên thay thế Kayexalate nếu cơ sở có thuốc |
| **Patiromer** *(Cập nhật mới)* | **`8,4 g`** uống 1 lần/ngày | `4–7 giờ` | Phù hợp kiểm soát tăng K⁺ mạn tính / duy trì thuốc tim mạch (RAASi) |
| **Kayexalate / Resonium (SPS)** *(Phổ biến tại VN — BYT)* | Uống **`15–30 g`** (pha nước) | `1–2 giờ` (đỉnh `6 giờ`) | **CẢNH BÁO:** Tránh pha với **sorbitol** do nguy cơ **hoại tử đại tràng** (đặc biệt ở bệnh nhân ung thư suy kiệt, táo bón, sau mổ bụng) |
| **Lọc máu cấp cứu (IHD / CRRT)** | Thẩm tách máu ngắt quãng (**IHD** hạ K⁺ nhanh nhất: `-1 mmol/L` sau 1h, `-2 mmol/L` sau 3h) | **`30 phút`** | **Chỉ định ngay:** Tăng K⁺ nặng (`≥ 6,5`) kèm ECG nặng kém đáp ứng nội khoa, vô niệu/thiểu niệu, quá tải dịch, toan nặng (`pH < 7,10`), hoặc **TLS tiến triển** *(CRRT ưu tiên trong TLS tăng phospho nặng để chống hồi ứng)* |

---

## 4. Quy Tắc Cảnh Báo Tự Động Bắt Buộc Trong App (Red-Flag Alerts)

1. **ALERT 1 — CẤP CỨU NGỪNG TIM / ECG NẶNG (Đỏ):** Tự động khóa banner đỏ lên đầu trang khi có biến đổi ECG hoặc `K⁺ ≥ 6,5 mmol/L` → Hiện ngay thứ tự: **1. Tiêm Calci (1–3 phút) → 2. Insulin + Glucose + Khí dung Salbutamol → 3. Thải K⁺ / Hội chẩn lọc máu + Monitor ECG liên tục**.
2. **ALERT 2 — Phòng hạ đường huyết sau Insulin (Vàng/Đỏ):** Tự động nhắc giảm liều xuống **`5 UI` Insulin** khi `eGFR < 30` hoặc cân nặng `< 50 kg`; tự động thêm **truyền duy trì Glucose 10% (50 mL/giờ × 5h)** khi `Glucose ban đầu < 7,0 mmol/L` và nhắc đo đường huyết ít nhất **6 giờ**.
3. **ALERT 3 — Cạm bẫy Calci trong Hội chứng Ly giải khối u (TLS) (Vàng/Đỏ):** Khi tick **TLS** → Nhắc *chỉ tiêm Calci khi có biến đổi ECG đe dọa tính mạng hoặc loạn nhịp* (tránh tiêm Calci khi tăng phospho nặng gây lắng đọng calci–phosphat tại thận/mô mềm) và ưu tiên hội chẩn lọc máu sớm.
4. **ALERT 4 — Giả tăng Kali máu trong Ung thư huyết học (Vàng):** Khi tick `WBC > 50 G/L` hoặc `PLT > 500 G/L` mà **ECG bình thường** → Nhắc kiểm tra lại bằng **khí máu toàn phần (gửi tay)** trước khi điều trị hạ K⁺ mạnh để tránh gây hạ K⁺ nặng do điều trị nhầm.
5. **ALERT 5 — Tương kỵ & Chống chỉ định thuốc (Đỏ):**
   * **Không pha chung hoặc truyền cùng 1 dây truyền** giữa **Calci** và **Natri Bicarbonate** (gây kết tủa).
   * **Thận trọng tối đa với Calci** nếu nghi ngờ **ngộ độc Digoxin** (tránh tiêm nhanh).
   * **Tránh phối hợp Kayexalate với Sorbitol** do nguy cơ hoại tử ruột.
6. **ALERT 6 — Lịch theo dõi xét nghiệm lại (Xanh dương):** Nhắc định lượng lại **K⁺ máu sau 1–2 giờ** (và mỗi 2 giờ cho đến khi `< 5,5 mmol/L`), kiểm tra ngay lập tức nếu có biến đổi mới trên ECG.
