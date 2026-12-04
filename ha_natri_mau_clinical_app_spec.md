# Đặc Tả Tài Liệu Nguồn: App Tra Cứu & Tính Bù Natri Máu Lâm Sàng

> **Phạm vi:** Rút gọn tối đa từ **Phác đồ Bộ Y tế Việt Nam** và **Khuyến cáo Quốc tế 2024–2026** (có lưu ý bệnh nhân ung thư), chỉ giữ lại dữ liệu cốt lõi để tính nhanh **lượng Na⁺ thiếu, chọn dịch truyền, thể tích và tốc độ truyền** ngay tại giường bệnh.

---

## 1. Dữ Liệu Đầu Vào Của App (Minimal Inputs)

### Thông số bắt buộc (Tính toán ngay)
| Biến số | Đơn vị / Giá trị | Ghi chú xử lý |
| :--- | :--- | :--- |
| **Tuổi** | `< 65` hoặc `≥ 65` | Xác định hệ số nước toàn phần (`TBW`) |
| **Giới tính** | `Nam` / `Nữ` | Xác định hệ số nước toàn phần (`TBW`) |
| **Cân nặng** | `kg` | Nhập số thực |
| **Na⁺ máu hiện tại** | `mmol/L` | Hạ Na⁺ khi `< 135`; nặng `< 125` (BYT) / `< 120` (Quốc tế) |
| **Na⁺ mục tiêu (24h)** | `mmol/L` | Hoặc nhập trực tiếp mức tăng `ΔNa⁺` mong muốn (`4–10 mmol/L`) |
| **K⁺ máu hiện tại** | `mmol/L` | Nếu `< 3,5` → bật cảnh báo nguy cơ ODS & ô nhập `[K⁺]` pha dịch |
| **Thời gian truyền** | `giờ` (mặc định `24h`) | Dùng tính tốc độ bơm tiêm điện (`mL/giờ`) |

### Tùy chọn nhanh (Toggle / Checkbox)
* **Triệu chứng thần kinh nặng** *(nôn ói liên tục, lơ mơ, co giật, hôn mê)*: `Có` / `Không` → Nếu `Có`, hiện ngay phác đồ Bolus cấp cứu.
* **Trạng thái thể tích dịch:** `Giảm thể tích` / `Đẳng thể tích` / `Tăng thể tích` → Gợi ý chọn loại dịch.
* **Nguy cơ ODS cao** *(chỉ cần ≥ 1: ung thư suy kiệt, `Na⁺ ≤ 105`, hạ K⁺ `< 3,5`, nghiện rượu, bệnh gan)*: `Có` / `Không` → Khóa trần an toàn ở `≤ 8 mmol/L/24h`.
* **Glucose máu** *(tùy chọn, chỉ nhập khi tăng đường huyết)*: Tự động tính `Na⁺ hiệu chỉnh` trước khi bù.
* **K⁺ pha thêm vào 1 lít dịch** *(tùy chọn, mặc định `0 mmol/L`)*: Cộng vào tử số công thức Adrogué–Madias.

---

## 2. Chẩn Đoán & Tra Cứu Nhanh Nguyên Nhân

### 2.1. Hiệu chỉnh Natri máu khi tăng đường huyết (Công thức Katz)
* Theo **mmol/L** (BYT): $\text{Na}^+_{\text{hiệu chỉnh}} = \text{Na}^+_{\text{đo}} + \left(\frac{\text{Glucose} - 5,6}{5,6}\right) \times 1,6$
* Theo **mg/dL**: $\text{Na}^+_{\text{hiệu chỉnh}} = \text{Na}^+_{\text{đo}} + \left(\frac{\text{Glucose} - 100}{100}\right) \times 1,6$
*(Dùng hệ số `2,4` nếu Glucose `> 22,2 mmol/L` hoặc `> 400 mg/dL`. Loại trừ hạ Na⁺ giả nếu tăng protein/lipid máu nặng như đa u tủy xương.)*

### 2.2. Bảng tra nhanh nguyên nhân theo thể tích dịch (Kèm lưu ý Ung thư)
| Thể tích dịch (ECV) | Dấu hiệu nhận biết nhanh | Nguyên nhân thường gặp | Lưu ý đặc thù Ung thư |
| :--- | :--- | :--- | :--- |
| **Giảm thể tích** | Da khô, mạch nhanh, tụt HA tư thế, Hct/Ure tăng | Nôn, tiêu chảy, dò tiêu hóa, bỏng, dùng lợi tiểu, suy thượng thận | **Hội chứng mất muối do Cisplatin (RSWS)** — không được hạn chế dịch |
| **Đẳng thể tích** | Không phù, không mất nước | **SIADH**, suy giáp, suy thượng thận thứ phát, lợi tiểu thiazide | **SIADH cận ung thư** (SCLC, đầu cổ, u não), vincristine, cyclophosphamide, **suy thượng thận do ICI** |
| **Tăng thể tích** | Phù, cổ chướng, tĩnh mạch cổ nổi | Suy tim, xơ gan cổ chướng, hội chứng thận hư, suy thận | Tràn dịch đa màng, suy kiệt giảm albumin máu nặng |

---

## 3. Lựa Chọn Loại Dịch Truyền & Quy Đổi Chuẩn

### 3.1. Bảng chọn dịch truyền theo tình huống lâm sàng
| Loại dịch truyền | `[Na⁺]` dịch | `[K⁺]` dịch | Chỉ định ưu tiên trên lâm sàng |
| :--- | :---: | :---: | :--- |
| **NaCl 3%** *(ưu trương)* | `513 mmol/L` | `0` | **Triệu chứng thần kinh nặng**, hạ Na⁺ cấp tính (`≤ 48h`), hoặc hạ Na⁺ nặng cần nâng kiểm soát chặt |
| **NaCl 0,9%** *(đẳng trương)* | `154 mmol/L` | `0` | **Hạ Na⁺ giảm thể tích** (mất nước, nôn, tiêu chảy, mất muối qua thận do Cisplatin) |
| **Ringer Lactate** | `130 mmol/L` | `4 mmol/L` | Bù thể tích nhẹ–trung bình *(chú ý `[Na⁺]` thấp hơn NaCl 0,9%)* |
| **Glucose 5% (D5W)** | `0 mmol/L` | `0` | **Cứu hộ khi bù quá mức** (truyền `6 mL/kg` trong 2h giúp hạ `~2 mmol/L`) |

### 3.2. Quy đổi muối & Cách pha NaCl 3% thực hành (từ NaCl 0,9% + ống NaCl 10%)
* **Quy đổi (BYT):** `1 g NaCl = 17 mmol Na⁺` | `1 mmol Na⁺ = 0,06 g NaCl` | 1 ống NaCl 10% (10 mL) = `1 g NaCl` (`17,1 mmol Na⁺`).
* **Pha 100 mL NaCl 3% (cho liều Bolus):** Chai NaCl 0,9% 100 mL → rút bỏ **23 mL**, thêm **23 mL NaCl 10%** (2,3 ống).
* **Pha 500 mL NaCl 3% (cho truyền duy trì):** Chai NaCl 0,9% 500 mL → rút bỏ **115 mL**, thêm **115 mL NaCl 10%** (11,5 ống).

---

## 4. Bộ Công Thức Tính Toán Nhanh Cho App

### Bước 1: Tổng lượng nước cơ thể ($\text{TBW}$, tính bằng lít)
$$\text{TBW} = \text{Cân nặng (kg)} \times k$$
* **Nam `< 65` tuổi:** $k = 0,60$
* **Nữ `< 65` tuổi** hoặc **Nam `≥ 65` tuổi:** $k = 0,50$
* **Nữ `≥ 65` tuổi:** $k = 0,45$

### Bước 2: Lượng Natri thiếu (Theo BYT — hiển thị tham khảo)
$$\text{Na}^+_{\text{thiếu}}\text{ (mmol)} = \text{TBW} \times (\text{Na}^+_{\text{mục tiêu}} - \text{Na}^+_{\text{hiện tại}})$$
$$\text{Lượng muối NaCl tương đương (g)} = \text{Na}^+_{\text{thiếu}} \times 0,06$$

### Bước 3: Tính thể tích & tốc độ truyền (Công thức Adrogué–Madias)
1. **Mức tăng Na⁺ dự kiến sau truyền 1 lít dịch:**
   $$\Delta[\text{Na}^+]_{\text{/1L}} = \frac{([\text{Na}^+]_{\text{dịch}} + [\text{K}^+]_{\text{dịch}}) - [\text{Na}^+]_{\text{hiện tại}}}{\text{TBW} + 1}$$
2. **Thể tích dịch cần truyền (mL):**
   $$V\text{ (mL)} = \frac{\text{Na}^+_{\text{mục tiêu}} - \text{Na}^+_{\text{hiện tại}}}{\Delta[\text{Na}^+]_{\text{/1L}}} \times 1000$$
   *(Hoặc dùng công thức bảo toàn khối lượng chính xác hơn ~1%: $V\text{ (mL)} = \frac{\text{TBW} \times \Delta\text{Na}^+}{([\text{Na}^+]_{\text{dịch}} + [\text{K}^+]_{\text{dịch}}) - \text{Na}^+_{\text{mục tiêu}}} \times 1000$.)*
3. **Tốc độ truyền bơm tiêm điện (mL/giờ):**
   $$\text{Tốc độ (mL/giờ)} = \frac{V\text{ (mL)}}{\text{Thời gian truyền (giờ)}}$$

---

## 5. Mục Tiêu, Phác Đồ Cấp Cứu & Cảnh Báo An Toàn

### 5.1. Phác đồ Cấp cứu (Khi có triệu chứng thần kinh nặng)
* **Bolus NaCl 3%:** Truyền tĩnh mạch **100–150 mL trong 20 phút** (dùng được đường tĩnh mạch ngoại biên).
* **Đánh giá lại sau 20–60 phút:** Lặp lại tối đa **2 lần** nếu triệu chứng nặng chưa cải thiện và `Na⁺` tăng `< 5 mmol/L`.
* **Mục tiêu cấp cứu:** Tăng **+4 đến +6 mmol/L** trong 1–6 giờ đầu → sau đó ngừng NaCl 3% và chuyển theo dõi/điều trị nguyên nhân.

### 5.2. Mục tiêu & Trần tốc độ tăng Na⁺ an toàn (Phòng hủy myelin - ODS)
| Nhóm nguy cơ | Mục tiêu khuyến nghị / 24h | Tốc độ tối đa | **TRẦN CỨNG / 24h** |
| :--- | :---: | :---: | :---: |
| **Nguy cơ ODS CAO** *(ung thư suy kiệt, `Na⁺ ≤ 105`, hạ K⁺, nghiện rượu, bệnh gan)* | `+4 đến +6 mmol/L` | `≤ 0,3–0,5 mmol/L/giờ` | **`≤ 8 mmol/L`** |
| **Nguy cơ ODS THẤP** | `+6 đến +8 mmol/L` | `≤ 0,5 mmol/L/giờ` | **`≤ 10 mmol/L`** *(BYT: tối đa `12`)* |

### 5.3. Quy tắc cảnh báo tự động bắt buộc trong App
1. **Cảnh báo vượt trần ODS (Đỏ):** Tự động cảnh báo ngay nếu `ΔNa⁺ mục tiêu > 8 mmol/L` (nhóm nguy cơ cao) hoặc `> 10 mmol/L` (nhóm nguy cơ thấp).
2. **Cảnh báo dịch nhược trương so với Na⁺ máu:** Nếu `([Na⁺] dịch + [K⁺] dịch) ≤ Na⁺ hiện tại` → Báo loại dịch đang chọn **không thể nâng Na⁺ máu** (thậm chí làm hạ thêm), đề nghị đổi sang NaCl 0,9% hoặc NaCl 3%.
3. **Cảnh báo cộng hưởng Kali:** Khi `K⁺ máu < 3,5 mmol/L`, nhắc bác sĩ **bắt buộc nhập `[K⁺]` pha dịch** vì bù Kali làm tăng `Na⁺` máu tương đương bù Natri.
4. **Nhắc lịch xét nghiệm:** Mọi công thức chỉ ước lượng khởi đầu; bắt buộc hiện dòng nhắc **định lượng lại Na⁺ máu mỗi 4–6 giờ** và theo dõi lượng nước tiểu để chỉnh tốc độ thực tế.
