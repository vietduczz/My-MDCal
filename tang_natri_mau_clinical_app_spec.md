# Đặc Tả Tài Liệu Nguồn: App Tra Cứu & Tính Bù Dịch Tăng Natri Máu Lâm Sàng

> **Phạm vi:** Rút gọn tối đa từ **Phác đồ Bộ Y tế Việt Nam** (*Tăng Natri máu BYT*), ghi chú thực hành lâm sàng, bài tổng quan *Critical Care* (Overgaard-Steensen & Ring) và **Cập nhật Quốc tế 2024–2026** (tích hợp đặc thù bệnh nhân ung thư). Bác sĩ chỉ nhập thông số lâm sàng cơ bản của bệnh nhân; **App tự động khuyến nghị loại dịch truyền, thời gian truyền, thể tích và tốc độ truyền an toàn**.

---

## 1. Dữ Liệu Đầu Vào Của App (Minimal Inputs)

### Thông số bắt buộc (Bác sĩ nhập)
| Biến số | Đơn vị / Giá trị | Ghi chú xử lý |
| :--- | :--- | :--- |
| **Tuổi** | `< 65` hoặc `≥ 65` | Xác định hệ số nước toàn phần (`TBW`) |
| **Giới tính** | `Nam` / `Nữ` | Xác định hệ số nước toàn phần (`TBW`) |
| **Cân nặng** | `kg` | Nhập số thực |
| **Na⁺ máu hiện tại** | `mmol/L` | Tăng Na⁺ khi `> 145`; nặng `> 158–160 mmol/L` |
| **Trạng thái thể tích (ECV)** | `Giảm thể tích` / `Đẳng thể tích` / `Tăng thể tích` | App dùng để **tự động đề xuất loại dịch & lợi tiểu** |
| **Thời gian khởi phát** | `Mạn (> 48h hoặc không rõ)` / `Cấp thực sự (≤ 24–48h)` | App dùng để **tự động tính thời gian truyền & trần tốc độ giảm** |
| **Đường dùng khả dụng** | `Uống / Sonde được` / `Cần truyền tĩnh mạch` | App ưu tiên nước tự do uống/sonde nếu khả dụng |

### Tùy chọn nhanh (Toggle / Checkbox)
* **Huyết động không ổn định / Sốc giảm thể tích:** `Có` / `Không` → App khóa ưu tiên bước 1 là **hồi sức tuần hoàn bằng NaCl 0,9% trước**.
* **Na⁺ mục tiêu** *(tùy chọn)*: Nếu không nhập, App tự đặt mục tiêu an toàn đợt đầu (giảm `8–10 mmol/L` trong 24h với thể mạn, hoặc về `145 mmol/L` với thể cấp).
* **Glucose máu** *(tùy chọn, chỉ nhập khi tăng đường huyết)*: Tự động tính `Na⁺ hiệu chỉnh` (Katz) trước khi tính lượng nước thiếu và tự động chuyển gợi ý từ Glucose 5% sang **NaCl 0,45%** nếu đường huyết cao.
* **K⁺ pha thêm vào 1 lít dịch** *(tùy chọn, mặc định `0 mmol/L`)*: Cộng vào tử số công thức Adrogué–Madias.
* **Cộng bù nước mất tiếp diễn (Ongoing losses)** *(tùy chọn)*: Cộng mặc định **`+30 mL/giờ`** (mất qua da/hô hấp/phân theo BYT; tăng thêm khi sốt) ± nước tự do mất qua nước tiểu nếu nhập `UV, UNa, UK`.

---

## 2. Chẩn Đoán, Phân Độ & Tra Cứu Nhanh Nguyên Nhân

### 2.1. Phân loại cấp / mạn & Hiệu chỉnh theo đường máu
* **Định nghĩa:** `Na⁺ máu > 145 mmol/L` (luôn đi kèm tăng áp lực thẩm thấu máu). Triệu chứng nặng (lú lẫn, kích thích, co giật, hôn mê) thường rõ khi `Na⁺ > 158–160 mmol/L` ở thể cấp.
* **Phân loại:**
  * **Cấp tính (`≤ 24–48 giờ`):** Nguy cơ co rút tế bào não cấp, cần hạ nhanh hơn trong vài giờ đầu.
  * **Mạn tính (`> 48 giờ` hoặc không rõ thời điểm khởi phát):** Não đã thích nghi bằng tích lũy chất thẩm thấu nội bào → **bắt buộc hạ từ từ** để phòng **phù não hồi ứng (rebound cerebral edema)**.
* **Hiệu chỉnh Na⁺ khi tăng đường huyết:** $\text{Na}^+_{\text{hiệu chỉnh}} = \text{Na}^+_{\text{đo}} + 0,4 \times (\text{Glucose (mmol/L)} - 5,6)$ *(hệ số 2,4 cho mỗi 100 mg/dL nếu Glucose `> 400 mg/dL`)*.

### 2.2. Bảng tra nhanh nguyên nhân theo thể tích dịch (Kèm đặc thù Ung thư)
| Thể tích dịch (ECV) | Dấu hiệu nhận biết nhanh | Nguyên nhân thường gặp (BYT & Quốc tế) | Lưu ý đặc thù bệnh nhân Ung thư |
| :--- | :--- | :--- | :--- |
| **Giảm thể tích** *(Mất nước > mất muối — phổ biến nhất)* | Da niêm khô, nếp véo da chậm, mạch nhanh, tụt HA tư thế, sụt cân | Thiếu nước uống (người già, rối loạn ý thức), lợi tiểu, **lợi niệu thẩm thấu (tăng đường huyết, nuôi ăn giàu đạm/ure, mannitol)**, tiêu chảy/nôn, sau giải áp tắc nghẽn tiết niệu | Giảm uống nước do **viêm niêm mạc miệng, khó nuốt, mê sảng**; tăng đường huyết do **corticoid liều cao**; tiêu chảy/nôn do hóa xạ trị; giải áp tắc nghẽn niệu quản do u chậu |
| **Đẳng thể tích** *(Mất nước tự do đơn thuần)* | Không phù, huyết động tương đối ổn định, có thể đa niệu loãng | Sốt, mất qua da/hô hấp; **Đái tháo nhạt trung ương (AVP-D)**; **Đái tháo nhạt do thận (AVP-R)** | **AVP-D:** Di căn tuyến yên/vùng dưới đồi, u não, sau xạ trị sọ não, bạch cầu cấp (AML). **AVP-R:** **Tăng Calci máu ác tính**, hạ Kali máu nặng, Cisplatin, Ifosfamide, Amphotericin B, Foscarnet |
| **Tăng thể tích** *(Quá tải muối — hay gặp ở ICU)* | Phù ngoại vi, tăng cân, tĩnh mạch cổ nổi, bilan dịch dương lớn | Truyền nhiều **NaCl 0,9%**, **NaCl 3%**, **NaHCO₃**, bù KCl ưu trương trên nền suy thận, hội chứng Cushing/Conn | Bù dịch NaCl 0,9% kéo dài trong chăm sóc nội trú/ICU mà không bổ sung nước tự do |

---

## 3. Logic App Tự Động Khuyến Nghị Loại Dịch & Thời Gian Truyền

### 3.1. Quy tắc App tự động đề xuất loại dịch truyền
| Điều kiện đầu vào | Dịch App khuyến nghị ưu tiên | `[Na⁺]` dịch | Dịch thay thế / Xử trí kèm theo |
| :--- | :--- | :---: | :--- |
| **Huyết động không ổn định / Sốc** *(bất kể ECV)* | **Bước 1: NaCl 0,9%** *(hồi sức tuần hoàn trước)* | `154 mmol/L` | Sau khi ổn định huyết động mới chuyển sang dịch nhược trương bên dưới |
| **Uống / Sonde được** *(huyết động ổn định)* | **Nước tự do (Uống / Sonde dạ dày)** | `0 mmol/L` | Sinh lý và an toàn nhất, tránh tăng đường huyết |
| **Truyền TM + Giảm thể tích** *(huyết động ổn định)* | **NaCl 0,45%** *(nhược trương)* | `77 mmol/L` | Hoặc **NaCl 0,9%** nếu còn dấu thiếu dịch lòng mạch rõ; tránh D5W nếu tăng đường huyết |
| **Truyền TM + Đẳng thể tích** | **Glucose 5% (D5W)** *(hoặc **NaCl 0,45%** nếu tăng đường huyết)* | `0` hoặc `77 mmol/L` | Nếu Đái tháo nhạt trung ương (AVP-D): phối hợp **Desmopressin (Minirin/DDAVP)** |
| **Truyền TM + Tăng thể tích** *(quá tải muối)* | **Glucose 5% (D5W) + Furosemide TM** | `0 mmol/L` | Tạo **bilan muối âm**; cân nhắc lọc máu nếu suy thận nặng/vô niệu |

### 3.2. Quy tắc App tự động tính thời gian truyền khuyến nghị
* **Với Tăng Na⁺ MẠN (`> 48h` hoặc không rõ thời điểm):**
  * Tốc độ giảm chuẩn App dùng để tính: **`0,4 mmol/L/giờ`** *(tương đương giảm `~9,6 mmol/L/24h`; trần cứng tuyệt đối `≤ 0,5 mmol/L/giờ` và `≤ 10–12 mmol/L/24h`)*.
  * **Thời gian truyền khuyến nghị cho đợt hiện tại (giờ):**
    $$T_{\text{khuyến nghị}}\text{ (giờ)} = \frac{\text{Na}^+_{\text{hiện tại}} - \text{Na}^+_{\text{mục tiêu}}}{0,4}$$
    *(Mặc định App hiển thị phác đồ cho **24 giờ đầu** ứng với mục tiêu giảm `8–10 mmol/L`, đồng thời hiển thị **tổng thời gian dự kiến 48–72 giờ** để bù hết lượng nước thiếu về `140 mmol/L`.)*
* **Với Tăng Na⁺ CẤP thực sự (`≤ 24–48h`, xác định chắc chắn):**
  * **Giai đoạn đầu:** Hạ **`1 mmol/L/giờ`** trong **`6–10 giờ`** đầu (tối đa `1–2 mmol/L/giờ`), sau đó giảm chậm xuống `≤ 0,5 mmol/L/giờ` để hoàn tất đưa về `< 145 mmol/L` trong **`24 giờ`**.

---

## 4. Bộ Công Thức Tính Toán Tự Động Trong App

### Bước 1: Tổng lượng nước cơ thể ($\text{TBW}$, tính bằng lít)
$$\text{TBW} = \text{Cân nặng (kg)} \times k$$
* **Nam `< 65` tuổi:** $k = 0,60$ | **Nữ `< 65` tuổi** hoặc **Nam `≥ 65` tuổi:** $k = 0,50$ | **Nữ `≥ 65` tuổi:** $k = 0,45$

### Bước 2: Tổng lượng nước tự do thiếu (Free Water Deficit — BYT)
$$\text{Nước thiếu (L)} = \text{TBW} \times \left(\frac{\text{Na}^+_{\text{hiện tại}}}{140} - 1\right)$$

### Bước 3: Tính thể tích & tốc độ truyền theo dịch và thời gian App khuyến nghị (Adrogué–Madias)
1. **Mức giảm Na⁺ dự kiến sau truyền 1 lít dịch khuyến nghị (giá trị âm):**
   $$\Delta[\text{Na}^+]_{\text{/1L}} = \frac{([\text{Na}^+]_{\text{dịch khuyến nghị}} + [\text{K}^+]_{\text{dịch}}) - [\text{Na}^+]_{\text{hiện tại}}}{\text{TBW} + 1}$$
2. **Thể tích dịch cần truyền cho mục tiêu đợt điều trị (mL):**
   $$V_{\text{hạ Na}}\text{ (mL)} = \frac{\text{Na}^+_{\text{hiện tại}} - \text{Na}^+_{\text{mục tiêu}}}{|\Delta[\text{Na}^+]_{\text{/1L}}|} \times 1000$$
3. **Cộng bù nước mất tiếp diễn (nếu bật tùy chọn):**
   * Mất không nhận biết (da, hô hấp, phân — BYT): **`+30 mL/giờ`** *(+100–150 mL/ngày cho mỗi `1°C` sốt trên `37°C`)*.
   * Nước tự do mất qua nước tiểu (nếu nhập `UV, UNa, UK`): $\text{cH}_2\text{O}_e\text{ (mL/giờ)} = \text{UV} \times \left(1 - \frac{\text{UNa} + \text{UK}}{\text{Na}^+_{\text{máu}}}\right)$.
4. **Tổng tốc độ truyền khuyến nghị (mL/giờ):**
   $$\text{Tốc độ (mL/giờ)} = \frac{V_{\text{hạ Na}}\text{ (mL)}}{T_{\text{khuyến nghị}}\text{ (giờ)}} + \text{Nước mất tiếp diễn (mL/giờ)}$$

---

## 5. Quy Tắc Cảnh Báo Tự Động Bắt Buộc Trong App (Red-Flag Alerts)

1. **ALERT 1 — Vượt trần giảm Na⁺ (Đỏ):** Tự động cảnh báo ngay nếu mục tiêu người dùng tự chỉnh vượt **`> 10–12 mmol/L/24h`** hoặc tốc độ **`> 0,5 mmol/L/giờ`** (thể mạn/không rõ thời điểm) → Nguy cơ **phù não hồi ứng và co giật**. *(Nếu xuất hiện co giật khi đang hạ Na⁺ → Ngừng ngay dịch nhược trương!)*
2. **ALERT 2 — Ưu tiên hồi sức tuần hoàn (Đỏ):** Khi tick **Tụt HA / Sốc giảm thể tích** → Hiện banner yêu cầu truyền **NaCl 0,9%** ổn định huyết động trước khi hạ Na⁺ bằng dịch nhược trương.
3. **ALERT 3 — Cảnh báo tăng đường huyết khi truyền Glucose 5% (Vàng):** Khi App đề xuất **Glucose 5%** với tốc độ `> 150–200 mL/giờ` (hoặc bệnh nhân dùng corticoid / đái tháo đường) → Gợi ý cân nhắc **NaCl 0,45%** hoặc theo dõi đường huyết sát để tránh lợi niệu thẩm thấu làm nặng thêm tăng Na⁺.
4. **ALERT 4 — Đái tháo nhạt do thận ở bệnh nhân Ung thư (Vàng):** Nhắc kiểm tra và điều trị đồng thời **tăng Calci máu ác tính** và **hạ Kali máu** nếu bệnh nhân có đa niệu kèm tăng Na⁺.
5. **ALERT 5 — Nhắc lịch xét nghiệm (Xanh dương):** Luôn hiện nhắc kiểm tra lại **điện giải đồ (Na⁺, K⁺) và Glucose mỗi 4–6 giờ** (mỗi 2–4 giờ ở thể cấp) cùng bilan dịch vào–ra để điều chỉnh tốc độ truyền thực tế.