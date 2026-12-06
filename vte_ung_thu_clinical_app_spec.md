# Đặc Tả Tài Liệu Nguồn: App Tra Cứu & Xử Trí Huyết Khối Tĩnh Mạch Ở Bệnh Nhân Ung Thư (CAT)

> **Phạm vi:** Tổng hợp cô đọng, thực chiến từ **NCCN Guidelines v1.2026** (*Cancer-Associated Venous Thromboembolic Disease*, 05/2026), **ESMO 2023**, **ASCO 2023** và **Hướng dẫn Bộ Y tế / Hội Tim mạch học Việt Nam**. Bác sĩ chọn tình huống (**Điều trị VTE cấp** hoặc **Dự phòng VTE**) và nhập thông số bệnh nhân cơ bản; **App tự động tính các thang điểm nguy cơ (Khorana, Padua, IMPROVE, sPESI, 4T), sàng lọc chống chỉ định tuyệt đối/tương đối, chọn thuốc chống đông tối ưu theo đặc thù ung thư và tính liều chính xác theo cân nặng, BMI, chức năng thận và tiểu cầu**.

## 1. Dữ Liệu Đầu Vào Của App (Minimal Inputs)

### Chế độ hoạt động (Mode Selector)
* **Chế độ A — Điều trị VTE cấp (CAT):** DVT chi dưới (đoạn gần/xa), PE cấp, DVT liên quan catheter (CRT), Huyết khối tĩnh mạch tạng (SPVT).
* **Chế độ B — Dự phòng VTE:** Nội trú nội khoa ung thư, Phẫu thuật ung thư, Ngoại trú hóa trị toàn thân.
* **Tiện ích nhanh:** Đánh giá **HIT (Thang điểm 4T)** và **Hóa giải chống đông khi chảy máu nặng**.

### Thông số lâm sàng & xét nghiệm bắt buộc (Bác sĩ nhập)

| Biến số | Đơn vị / Giá trị | Ghi chú xử lý trong App |
| ----- | ----- | ----- |
| **Cân nặng & Chiều cao** | `kg` & `cm` *(App tự tính `BMI`)* | Chỉnh liều **Enoxaparin, UFH, Fondaparinux** (thấp cân `< 50 kg` / béo phì `BMI ≥ 40`) và tính điểm **Khorana (`BMI ≥ 35`)** |
| **Chức năng thận (`CrCl`)** | `mL/phút` *(Cockcroft-Gault)* | Mốc quyết định **`< 30 mL/phút`**: khóa DOAC/Dalteparin/Fondaparinux, ưu tiên **UFH** hoặc giảm liều Enoxaparin |
| **Tiểu cầu (`PLT`)** | `G/L` *(hoặc `×10⁹/L`)* | Mốc **`< 50 G/L`** (khóa DOAC & dự phòng), **`25–50 G/L`** (giảm 50% Enoxaparin hoặc truyền TC), **`< 25 G/L`** (tạm ngừng); **`≥ 350 G/L`** (+1 Khorana) |
| **Vị trí & Bối cảnh Ung thư** | Chọn loại u *(Dạ dày/Thực quản, Tụy, Phổi, Tiết niệu, Phụ khoa, U lympho, Não, Đa u tủy, Khác)* | Khóa/cảnh báo DOAC ở **u dạ dày–thực quản/đường tiêu hóa chưa cắt**; tính điểm **Khorana** |
| **Chức năng gan** | `Bình thường` \| `Child-Pugh B/C hoặc AST/ALT > 3× ULN` | Chống chỉ định DOAC nếu suy gan trung bình–nặng |

### Tùy chọn nhanh (Toggle / Checkbox)
* **Huyết động không ổn định (PE nguy cơ cao):** `HATT < 90 mmHg ≥ 15 phút` / sốc tắc nghẽn / ngừng tuần hoàn → App bật **UFH TM + Tiêu sợi huyết (rt-PA)** cấp cứu.
* **Chống chỉ định tuyệt đối chống đông:** Chảy máu nặng đang hoạt động, xuất huyết nội sọ, đang lưu catheter tủy sống/ngoài màng cứng → App khóa chống đông, chuyển **dự phòng cơ học (IPC)** hoặc **lưới lọc IVC tạm thời**.
* **Tương tác thuốc mạnh `CYP3A4 / P-gp`** *(Rifampin, Carbamazepine, Enzalutamide, Azole mạnh...)* hoặc **Hội chứng kháng phospholipid (APS)** → App loại trừ DOAC, chuyển **LMWH** *(hoặc Warfarin cho APS)*.
* **Tiền sử hoặc nghi ngờ HIT:** Mở nhanh bảng tính **4T Score** và khóa toàn bộ **UFH/LMWH**.
* **Đang lưu Catheter tĩnh mạch trung tâm (CVAD/Buồng tiêm):** Kích hoạt quy tắc xử trí **CRT** (giữ catheter nếu hoạt động tốt, không nhiễm trùng).

## 2. Chẩn Đoán, Nguyên Nhân & Các Thang Điểm Cốt Lõi Trong App

### 2.1. Quy tắc chẩn đoán đặc thù ở bệnh nhân Ung thư (ESMO 2023 + NCCN 2026)

* **Nguyên tắc vàng:** Ở bệnh nhân ung thư, **D-dimer thường dương tính giả** và các thang điểm tiền nghiệm (Wells, Geneva) có hiệu năng loại trừ kém. **ESMO 2023 [I, A] & NCCN 2026 khuyến cáo đi thẳng vào chẩn đoán hình ảnh xác định** mà không dùng D-dimer để loại trừ:
  * **Nghi ngờ DVT:** **Siêu âm Duplex tĩnh mạch với nghiệm pháp ấn (CUS)** là lựa chọn hàng 1 *(CTV/MRV nếu siêu âm âm tính/không kết luận nhưng nghi ngờ cao hoặc nghi huyết khối tầng chậu–IVC)*.
  * **Nghi ngờ PE:** **Chụp CT động mạch phổi có cản quang (CTPA)** là lựa chọn hàng 1 *(xạ hình V/Q nếu chống chỉ định cản quang; siêu âm tim tại giường đánh giá quá tải thất phải nếu rối loạn huyết động)*.
  * **Huyết khối tình cờ (Incidental DVT / PE):** Phát hiện trên CT đánh giá giai đoạn ung thư — **điều trị giống hệt huyết khối có triệu chứng** *(trừ PE dưới phân thùy đơn độc không kèm DVT và nguy cơ chảy máu cao có thể cân nhắc theo dõi)*.
* **4 nhóm nguyên nhân / yếu tố nguy cơ CAT (BYT & NCCN):** (1) **Khối u:** tụy, dạ dày, não, phổi, phụ khoa, thận, u lympho, đa u tủy, giai đoạn di căn xa (`OR ≈ 19,8`); (2) **Điều trị:** đại phẫu ung thư (`tăng ~22 lần`), hóa trị (Cisplatin, 5-FU, IMiD như Thalidomide/Lenalidomide + Dexamethasone), kháng sinh mạch, nội tiết (Tamoxifen), ESA, CVAD; (3) **Bệnh nhân:** tiền sử VTE, bất động, nhiễm trùng, béo phì, tuổi cao; (4) **Sinh học:** tiểu cầu `≥ 350`, bạch cầu `> 11`, `Hb < 10 g/dL`.

### 2.2. Các thang điểm App tự động tính (Công thức cộng điểm)

#### A. Thang điểm Khorana *(Dự phòng ngoại trú BN ung thư bắt đầu hóa trị — NCCN 2026 / ASCO / ESMO)*
* **Vị trí u nguy cơ rất cao** *(Dạ dày, Tụy)*: **`+2`** | **Nguy cơ cao** *(Phổi, U lympho, Phụ khoa, Bàng quang, Tinh hoàn)*: **`+1`**
* **Tiểu cầu trước hóa trị `≥ 350 G/L`**: **`+1`** | **Bạch cầu trước hóa trị `> 11 G/L`**: **`+1`**
* **`Hb < 10 g/dL` hoặc đang dùng thuốc tạo hồng cầu (ESA)**: **`+1`** | **`BMI ≥ 35 kg/m²`**: **`+1`**
* **Diễn giải App:** `0–1 điểm` = Nguy cơ thấp (*không dự phòng thường quy*); **`≥ 2 điểm`** = Nguy cơ trung bình–cao (**cân nhắc dự phòng bằng Apixaban / Rivaroxaban / LMWH trong 6 tháng**; *ghi chú: BYT cũ lấy mốc `≥ 3` hoặc ung thư tụy tiến triển*). *(Không áp dụng cho Đa u tủy xương — dùng SAVED/IMPEDE-VTE, Bạch cầu cấp, u não.)*

#### B. Thang điểm Padua *(Nguy cơ VTE nội trú)* & IMPROVE *(Nguy cơ chảy máu nội trú — BYT)*
* **Padua (`≥ 4 điểm` = Nguy cơ cao → cần dự phòng):** Ung thư tiến triển (`+3`), tiền sử VTE (`+3`), bất động `≥ 3 ngày` (`+3`), bệnh tăng đông (`+3`), chấn thương/phẫu thuật `≤ 1 tháng` (`+2`), tuổi `> 70` (`+1`), suy tim/hô hấp (`+1`), NMCT/đột quỵ cấp (`+1`), nhiễm khuẩn cấp (`+1`), `BMI ≥ 30` (`+1`), dùng hormone (`+1`). *(Lưu ý: NCCN 2026 khuyến cáo dự phòng cho **hầu hết mọi BN ung thư nhập viện** trừ ung thư da TB đáy/vảy, không chờ điểm Padua.)*
* **IMPROVE-Bleeding (`≥ 7 điểm` = Nguy cơ chảy máu cao → ưu tiên IPC):** Loét dạ dày tá tràng tiến triển (`+4,5`), chảy máu trong 3 tháng (`+4`), `PLT < 50 G/L` (`+4`), tuổi `≥ 85` (`+3,5`), suy gan `INR > 1,5` (`+2,5`), `CrCl < 30` (`+2,5`), nằm ICU (`+2,5`), CVAD (`+2`), bệnh thấp khớp (`+2`), đang bị ung thư (`+2`), tuổi `40–84` (`+1,5`), nam (`+1`), `CrCl 30–59` (`+1`).

#### C. Thang điểm sPESI *(Phân tầng nguy cơ tử vong sớm PE cấp — BYT)*
* Mỗi tiêu chí **`+1 điểm`**: **Tuổi `> 80`**, **Ung thư**, **Suy tim/bệnh phổi mạn**, **Mạch `≥ 110`**, **`HATT < 100 mmHg`**, **`SpO₂ < 90%`**.
* **Phân tầng App:**
  * **Nguy cơ Cao:** Có rối loạn huyết động (`HATT < 90 mmHg` / sốc) → **UFH TM + Tiêu sợi huyết ngay**.
  * **Nguy cơ Trung bình–Cao:** Huyết động ổn + `sPESI ≥ 1` + **cả 2 dấu hiệu** giãn/rối loạn thất phải (SA tim/CTPA) **VÀ** tăng Troponin/NT-proBNP → **Nhập viện theo dõi sát, sẵn sàng tiêu sợi huyết cứu vãn**.
  * **Nguy cơ Trung bình–Thấp:** Huyết động ổn + `sPESI ≥ 1` + chỉ 1 hoặc 0/2 dấu hiệu tim → **Nhập viện chống đông chuẩn**.
  * **Nguy cơ Thấp:** Huyết động ổn + `sPESI = 0` *(ở BN ung thư luôn `≥ 1` điểm theo sPESI, nên dùng thêm đánh giá lâm sàng / Hestia để xét ngoại trú với PE tình cờ nguy cơ thấp)*.

#### D. Thang điểm 4T *(Nghi ngờ Giảm tiểu cầu do Heparin — HIT)*
* **Thrombocytopenia:** Giảm `> 50%` & đáy `≥ 20 G/L` (`+2`) | Giảm `30–50%` hoặc đáy `10–19 G/L` (`+1`) | Giảm `< 30%` hoặc đáy `< 10 G/L` (`0`).
* **Timing:** Ngày `5–10` sau Heparin hoặc `≤ 1 ngày` nếu từng dùng trong `30 ngày` (`+2`) | `> 10 ngày` hoặc `≤ 1 ngày` nếu dùng trong `30–100 ngày` (`+1`) | `≤ 4 ngày` không tiền sử (`0`).
* **Thrombosis:** Huyết khối mới / hoại tử da / phản ứng toàn thân (`+2`) | Huyết khối tiến triển/tái phát (`+1`) | Không (`0`).
* **oTher causes:** Không có nguyên nhân khác (`+2`) | Có thể có (`+1`) | Rõ ràng có nguyên nhân khác như hóa trị (`0`).
* **Hành động App:** **`0–3 điểm`** = Thấp (tiếp tục Heparin) | **`≥ 4 điểm` (Trung bình–Cao)** = **NGỪNG NGAY mọi nguồn Heparin**, xét nghiệm kháng thể PF4-ELISA, chuyển chống đông không Heparin (**Rivaroxaban / Apixaban** nếu ổn định, hoặc **Argatroban / Bivalirudin / Fondaparinux** nếu nặng).

## 3. Logic App Tự Động Khuyến Nghị Phác Đồ Điều Trị & Dự Phòng

### 3.1. Điều trị VTE cấp ở bệnh nhân Ung thư (NCCN 1.2026 + ASCO 2023 + ESMO 2023 + BYT)

| Tình huống lâm sàng đầu vào | Thuốc App khuyến nghị ưu tiên | Phác đồ liều chuẩn & Chỉnh liều tự động | Thời gian điều trị |
| ----- | ----- | ----- | ----- |
| **Không có u dạ dày–thực quản/GI chưa cắt**, `CrCl ≥ 30`, `PLT ≥ 50`, gan BT, không tương tác CYP3A4/P-gp | **DOACs ưu tiên:** **Apixaban** *(Cat 1)* hoặc **Rivaroxaban** *(Cat 2A)* *(VN sẵn có; Edoxaban chưa phổ biến tại VN)* | **Apixaban:** `10 mg` × 2 lần/ngày × **7 ngày** → `5 mg` × 2 lần/ngày.<br>**Rivaroxaban:** `15 mg` × 2 lần/ngày × **21 ngày** *(cùng bữa ăn)* → `20 mg` × 1 lần/ngày. | **Tối thiểu 3–6 tháng**; **kéo dài vô thời hạn** chừng nào ung thư còn hoạt động/đang điều trị. **Sau 6 tháng:** cân nhắc giảm **Apixaban `2,5 mg × 2`** *(Cat 1 — API-CAT, NCCN 2026; giữ `5 mg × 2` nếu `BMI > 30` & u tụy/glioma)*. |
| **U dạ dày / thực quản / đường tiêu hóa trên hoặc tiết niệu nguy cơ chảy máu cao**, nôn nhiều, sau cắt dạ dày, tương tác thuốc mạnh, di căn não *(ESMO)* | **LMWH ưu tiên:** **Enoxaparin** *(phổ biến VN)* hoặc **Dalteparin** *(Cat 1)* *(Apixaban có thể cân nhắc thay thế nếu từ chối tiêm — Cat 2B)* | **Enoxaparin:** `1 mg/kg` TDD mỗi **12 giờ** *(nếu `BMI ≥ 40` → **`0,8 mg/kg`** mỗi 12 giờ; sau tháng 1 có thể giảm `1,5 mg/kg` × 1 lần/ngày)*.<br>**Dalteparin:** `200 IU/kg/ngày` × 30 ngày → `150 IU/kg/ngày`. | Tương tự trên; chuyển DOAC khi tổn thương GI đã cắt/ổn định nếu bệnh nhân mong muốn. |
| **Suy thận nặng (`CrCl < 30 mL/phút`)** | **UFH** *(ưu tiên hàng 1)* hoặc **Enoxaparin chỉnh liều** *(cân nhắc đo anti-Xa)* | **UFH TM:** Bolus **`80 IU/kg`** (tối đa `10.000 IU`) → truyền **`18 IU/kg/giờ`**, chỉnh theo `aPTT 1,5–2,5× chứng`.<br>**Enoxaparin:** **`1 mg/kg`** TDD mỗi **24 giờ** *(tránh nếu `CrCl < 15`)*. | Sau giai đoạn cấp, chuyển **Warfarin** (`INR 2–3`) hoặc cân nhắc Apixaban thận trọng (nếu chạy thận nhân tạo — NCCN 2026). |
| **Giảm tiểu cầu do hóa trị (`PLT < 50 G/L`)** *(KHÔNG dùng DOAC)* | **Enoxaparin chỉnh theo nguy cơ tái phát** *(NCCN VTE-F)* | **`PLT 25–50 G/L`:** Nguy cơ tái phát **thấp** (`> 1 tháng`, DVT xa/catheter) → **giảm nửa liều `0,5 mg/kg` mỗi 12h**. Nguy cơ **cao** (DVT gần/PE `< 1 tháng`) → **liều đủ + truyền TC giữ `PLT ≥ 50`** hoặc đặt lưới lọc IVC tạm.<br>**`PLT < 25 G/L`:** **TẠM NGỪNG chống đông**. | Khởi động lại liều đầy đủ ngay khi `PLT ≥ 50 G/L`. |
| **PE nguy cơ cao (Rối loạn huyết động)** | **UFH TM + Tiêu sợi huyết toàn thân** *(nếu không chống chỉ định)* | **Alteplase (rt-PA):** **`100 mg`** TM trong **2 giờ** *(hoặc `0,6 mg/kg` trong 15 phút theo BYT; `50 mg` nếu tuổi `> 75`, mới mổ `< 1 tháng`, nguy cơ chảy máu cao)*. Ngừng UFH lúc truyền rt-PA, truyền lại (không bolus) sau 15–30 phút hoặc khi `aPTT < 2×`. | Nếu chống chỉ định tiêu sợi huyết: hút huyết khối qua ống thông / phẫu thuật / VA-ECMO. |
| **Huyết khối liên quan Catheter (CRT)** | **Chống đông + GIỮ Catheter** *(nếu vẫn cần, hoạt động tốt, không nhiễm trùng)* | LMWH hoặc DOAC liều điều trị chuẩn. Chỉ rút catheter nếu nhiễm trùng, tắc/hỏng, không còn cần thiết, hoặc chống chỉ định chống đông. | Tối thiểu **3 tháng** hoặc **suốt thời gian còn lưu catheter**. |

### 3.2. Dự phòng VTE ở bệnh nhân Ung thư (NCCN 1.2026 + ASCO 2023 + BYT)

| Bối cảnh dự phòng | Chỉ định | Phác đồ App khuyến nghị (Kèm chỉnh liều tự động) | Thời gian |
| ----- | ----- | ----- | ----- |
| **Nội trú nội khoa ung thư** | Mọi BN ung thư nằm viện cấp tính / giảm vận động không có chống chỉ định | **Enoxaparin `40 mg`** TDD × 1 lần/ngày *(chuẩn)*<br>• `CrCl 15–29`: **`30 mg/ngày`** | `CrCl < 15`: **UFH `5000 IU` mỗi 8–12h**<br>• `BMI ≥ 40`: **`40 mg` mỗi 12h** hoặc `0,5 mg/kg/ngày`<br>• Cân nặng `41–50 kg`: **`30 mg/ngày`**; `25–40 kg`: **`20 mg/ngày`** *(tránh nếu `CrCl < 30`)* | Suốt thời gian nằm viện (`6–14 ngày`) hoặc đến khi đi lại hoàn toàn. |
| **Phẫu thuật ung thư lớn (`> 45 phút`)** | Mọi BN phẫu thuật ung thư lớn | **Enoxaparin `40 mg`** TDD `12h` trước mổ (hoặc UFH `5000 IU` `2h` trước mổ), sau đó mỗi ngày *(phối hợp IPC nếu nguy cơ rất cao)* | Tối thiểu **7–10 ngày**. **Kéo dài 4 tuần (28 ngày)** sau phẫu thuật ung thư vùng **bụng–chậu** nguy cơ cao *(LMWH ưu tiên; có thể chuyển Apixaban `2,5 mg × 2` [phụ khoa] hoặc Rivaroxaban `10 mg/ngày` [nội soi đại trực tràng] sau tuần đầu)*. |
| **Ngoại trú hóa trị** | **`Khorana ≥ 2`** *(không có nguy cơ chảy máu cao, `PLT ≥ 50`, `CrCl ≥ 30`)* | **Apixaban `2,5 mg`** × 2 lần/ngày *(tránh nếu `< 40 kg`)* hoặc **Rivaroxaban `10 mg/ngày`** hoặc **Enoxaparin `40 mg/ngày`** *(ung thư tụy tiến triển: cân nhắc Enoxaparin `1 mg/kg/ngày` × 3 tháng)*. **Đa u tủy dùng IMiD:** Aspirin `100 mg/ngày` (nguy cơ thấp) hoặc LMWH (nguy cơ cao). | Tối đa **6 tháng** (hoặc lâu hơn nếu nguy cơ còn tồn tại). **Không dự phòng thường quy** chỉ vì có CVAD. |

### 3.3. Chống chỉ định tuyệt đối & tương đối của thuốc chống đông (NCCN 1.2026 VTE-A/D/E + BYT)

#### A. Chống chỉ định chung cho mọi thuốc chống đông *(App kiểm tra đầu tiên)*
* **Chống chỉ định tuyệt đối *(Khóa thuốc → chuyển dự phòng cơ học IPC hoặc lưới lọc IVC tạm thời)*:**
  * **Chảy máu nặng đang hoạt động:** Truyền `> 2 đơn vị` hồng cầu lắng, giảm `Hb ≥ 2 g/dL`, xuất huyết nội sọ / tủy sống, hoặc xuất huyết tiêu hóa (loét dạ dày–tá tràng) đang tiến triển.
  * **Thủ thuật trục thần kinh:** Đang lưu **catheter ngoài màng cứng/tủy sống** *(khóa tuyệt đối DOAC, Fondaparinux và Enoxaparin `> 40 mg/ngày`)*; gây tê trục thần kinh, chọc dò tủy sống hoặc thủ thuật can thiệp cột sống chưa đảm bảo khoảng thời gian ngừng thuốc an toàn.
  * **Quá mẫn đã biết** với thuốc chống đông *(dị ứng Heparin, dị ứng sản phẩm từ lợn, hoặc HIT cấp/mới xảy ra đối với mọi chế phẩm Heparin)*.
  * **Rối loạn đông máu xuất huyết nặng** bẩm sinh hoặc mắc phải *(Hemophilia, von Willebrand, suy gan/thận nặng kèm rối loạn đông máu)* chưa được điều trị bù yếu tố *(BYT & NCCN VTE-A)*.
* **Chống chỉ định tương đối / Thận trọng *(App cảnh báo vàng → cân nhắc lợi ích–nguy cơ, chỉnh liều hoặc trì hoãn)*:**
  * Chảy máu mạn tính có ý nghĩa lâm sàng kéo dài `> 48 giờ`.
  * **Giảm tiểu cầu:** `PLT < 30–50 G/L` *(với dự phòng: tránh nếu `< 50 G/L`, chỉ cân nhắc đến `25 G/L` khi nguy cơ VTE rất cao; với điều trị: áp dụng quy tắc 50/25 G/L; BYT lưu ý thận trọng từ `< 100 G/L`)* hoặc rối loạn chức năng tiểu cầu nặng.
  * **Mới phẫu thuật lớn nguy cơ chảy máu cao** *(đặc biệt phẫu thuật sọ não, tủy sống hoặc xuất huyết nội nhãn)*.
  * **Tăng huyết áp nặng chưa kiểm soát** (`HATT > 180 mmHg` và/hoặc `HATTr > 110 mmHg` — BYT) hoặc **nguy cơ té ngã cao** (chấn thương đầu).
  * **U não nguyên phát hoặc di căn não** *(đặc biệt u giàu mạch dễ xuất huyết: melanoma, ung thư thận, tuyến giáp, choriocarcinoma — không chống chỉ định tuyệt đối nhưng cần hội chẩn & theo dõi sát)*.
  * **Đang dùng thuốc chống ngưng tập tiểu cầu kéo dài** *(Aspirin, Clopidogrel... → đánh giá ngừng hoặc giảm liều nếu không thật sự bắt buộc)*; **phụ nữ sắp chuyển dạ nguy cơ chảy máu cao** (rau tiền đạo...).

#### B. Chống chỉ định riêng theo từng nhóm thuốc chống đông *(Logic lọc thuốc trong App)*

| Nhóm thuốc | Chống chỉ định tuyệt đối *(App KHÓA thuốc)* | Chống chỉ định tương đối / Thận trọng *(App CẢNH BÁO)* |
| ----- | ----- | ----- |
| **UFH** *(Heparin không phân đoạn)* | • **HIT cấp hoặc mới xảy ra**.<br>• Quá mẫn với Heparin. | • Tiền sử **HIT cũ** *(ưu tiên thuốc không chứa Heparin)*. |
| **LMWH** *(Enoxaparin, Dalteparin)* | • **HIT cấp hoặc mới xảy ra**.<br>• **Dị ứng sản phẩm từ lợn** hoặc dị ứng LMWH.<br>• Đang lưu catheter trục thần kinh với liều `> 40 mg/ngày` *(Enoxaparin)*. | • Tiền sử **HIT cũ**.<br>• **Suy thận nặng (`CrCl < 30 mL/phút`)**: giảm liều Enoxaparin (`1 mg/kg/24h` điều trị; `30 mg/ngày` dự phòng) hoặc chuyển UFH; **tránh Dalteparin** khi `CrCl < 30`; cân nhắc theo dõi anti-Xa. |
| **Fondaparinux** *(ít sẵn có tại VN)* | • **Suy thận nặng (`CrCl < 30 mL/phút`)**.<br>• Đang lưu catheter trục thần kinh. | • Suy thận trung bình (`CrCl 30–50 mL/phút`), **cân nặng `< 50 kg`**, **tuổi `> 75`**. |
| **DOACs** *(Apixaban, Rivaroxaban, Dabigatran, Edoxaban)* | • **Hội chứng kháng phospholipid (APS)** *(ưu tiên Warfarin)*.<br>• **Phụ nữ có thai hoặc đang cho con bú**.<br>• **Suy thận giai đoạn IV–V (`CrCl < 30 mL/phút`)** *(riêng Apixaban có dữ liệu quan sát ở lọc máu, NCCN 2026 lưu ý thận trọng nếu dùng ngoài chỉ định chuẩn)*.<br>• **Bệnh gan có ý nghĩa lâm sàng:** **Apixaban / Rivaroxaban / Edoxaban** (`Child-Pugh B/C` hoặc `AST/ALT > 3× ULN`, `Bilirubin > 2× ULN`); **Dabigatran** (`Child-Pugh C` hoặc `AST/ALT > 2× ULN`, viêm gan cấp/xơ gan).<br>• Dùng đồng thời **thuốc ức chế/cảm ứng mạnh kép `CYP3A4 + P-gp`** *(Apixaban, Rivaroxaban)* hoặc **`P-gp`** *(Dabigatran, Edoxaban)*.<br>• **Đang lưu catheter trục thần kinh**; **`PLT < 50 G/L`** *(NCCN không khuyến cáo DOAC)*. | • **U hoặc tổn thương đường tiêu hóa (đặc biệt dạ dày–thực quản) / đường tiết niệu chưa cắt** *(tăng nguy cơ xuất huyết)*.<br>• **Cân nặng `< 50 kg`** *(cảnh báo mới NCCN 1.2026; tránh Apixaban dự phòng nếu `< 40 kg`)*.<br>• **Sau cắt dạ dày / cắt ruột non đoạn gần** *(nguy cơ giảm hấp thu; không dùng Dabigatran qua sonde dạ dày)*.<br>• Suy gan/thận nhẹ–trung bình hoặc đang hóa trị độc gan/thận *(theo dõi xét nghiệm sát)*; tương tác thuốc mức độ trung bình *(Rifampin, Carbamazepine, Azathioprine, Enzalutamide)*. |
| **Warfarin / Sintrom** *(Kháng Vitamin K)* | • **Phụ nữ có thai** *(gây quái thai)*.<br>• **HIT cấp khi tiểu cầu chưa hồi phục `< 150 G/L`** *(nguy cơ hoại tử chi tĩnh mạch)*. | • Dùng đồng thời thuốc ức chế/cảm ứng **`CYP2C9, CYP1A2, CYP3A4`**.<br>• Nôn nhiều, kém hấp thu do hóa trị, chế độ ăn thay đổi Vitamin K hoặc không thể theo dõi `INR` định kỳ. |

* **Lưu ý chống chỉ định dự phòng cơ học *(NCCN VTE-A — áp dụng khi App khóa thuốc chống đông)*:** **Tuyệt đối:** DVT cấp chưa dùng chống đông *(IPC/GCS)*, suy động mạch chi dưới nặng *(GCS)*. **Tương đối:** Khối máu tụ lớn, loét/vết thương da vùng chi dưới, suy động mạch nhẹ hoặc bệnh thần kinh ngoại biên *(GCS)*.

## 4. Bộ Công Thức Tính Toán Liều & Hóa Giải Tự Động Trong App

### 4.1. Tính liều thuốc theo cân nặng (`CN`, đơn vị `kg`)
* **Enoxaparin điều trị:**
  * `BMI < 40` & `CrCl ≥ 30` & `PLT > 50`: $\text{Liều mỗi 12h (mg)} = 1,0 \times \text{CN}$ *(làm tròn theo ống `40 / 60 / 80 / 100 mg`)*
  * `BMI ≥ 40` & `CrCl ≥ 30`: $\text{Liều mỗi 12h (mg)} = 0,8 \times \text{CN}$
  * `CrCl < 30` *(nếu không dùng UFH)*: $\text{Liều mỗi 24h (mg)} = 1,0 \times \text{CN}$
  * `PLT 25–50 G/L` *(nguy cơ tái phát thấp)*: $\text{Liều mỗi 12h (mg)} = 0,5 \times \text{CN}$
* **UFH truyền tĩnh mạch (có bơm tiêm điện):**
  * $\text{Bolus (IU)} = \min(80 \times \text{CN},\ 10000)$ | $\text{Tốc độ khởi đầu (IU/giờ)} = 18 \times \text{CN}$
  * **Chỉnh tốc độ theo `aPTT`** *(xét nghiệm mỗi 6h; mục tiêu `46–70 giây` hoặc `1,5–2,3× chứng` — BYT)*: `< 35s` → bolus `80 IU/kg` + tăng `4 IU/kg/h` | `35–45s` → bolus `40 IU/kg` + tăng `2 IU/kg/h` | `71–90s` → giảm `2 IU/kg/h` | `> 90s` → ngừng `2 giờ` + giảm `3 IU/kg/h`.
* **Chuyển đổi & Ngừng trước phẫu thuật (NCCN 1.2026):**
  * **Apixaban / Rivaroxaban (`CrCl ≥ 30`):** Thủ thuật nguy cơ chảy máu thấp → ngừng **24–48 giờ** (`2 liều` Rivaroxaban / `4 liều` Apixaban); nguy cơ trung bình–cao → ngừng **48–72 giờ** (`3 liều` Rivaroxaban / `6 liều` Apixaban).
  * **Enoxaparin điều trị (`CrCl > 50`):** Ngừng **24 giờ** (`2 liều`) trước phẫu thuật nguy cơ trung bình–cao *(kéo dài `24–36h` nếu `CrCl 30–50`, `24–48h` nếu `CrCl < 30`)*.

### 4.2. Công thức hóa giải nhanh khi chảy máu đe dọa tính mạng (NCCN 1.2026 + BYT)

| Thuốc đang dùng | Thuốc hóa giải ưu tiên & Công thức liều | Lưu ý an toàn bắt buộc |
| ----- | ----- | ----- |
| **UFH** | **Protamine sulfate:** `1 mg / 100 IU UFH` *(tính theo lượng UFH còn lại trong 4 giờ gần nhất)*, **tối đa `50 mg`** | Truyền TM chậm **`≤ 5 mg/phút`** (nguy cơ phản vệ, tụt HA); tránh quá liều (`> 1,3 mg/100 IU` gây chảy máu ngược). |
| **Enoxaparin** | **Protamine sulfate:** Trong vòng `8h` → **`1 mg / 1 mg Enoxaparin`**; từ `8–12h` → **`0,5 mg / 1 mg`**; `> 12h` thường không cần. **Tối đa `50 mg`** | Chỉ trung hòa được một phần hoạt tính anti-Xa (`~60–75%`). |
| **Apixaban / Rivaroxaban** | **4-factor PCC:** **`25–50 IU/kg`** *(hoặc liều cố định **`2000 IU`**)* + Than hoạt nếu uống trong vòng `2 giờ` | **Cập nhật NCCN 1.2026:** Đã loại bỏ Andexanet alfa khỏi khuyến cáo; 4F-PCC là lựa chọn chính (lưu ý nguy cơ huyết khối). |
| **Dabigatran** | **Idarucizumab:** **`2 × 2,5 g`** (tổng `5 g`) tiêm TM liên tiếp | Có thể lọc máu bổ sung nếu suy thận nặng. |
| **Warfarin / Sintrom** | **Vitamin K₁ `10 mg` TM chậm** (`≤ 1 mg/phút`) **+ 4-factor PCC** theo INR: `INR 2–<4` → `25 IU/kg` *(max `2500`)*; `INR 4–6` → `35 IU/kg` *(max `3500`)*; `INR > 6` → `50 IU/kg` *(max `5000`)* | Nếu không có PCC: dùng **FFP `10–15 mL/kg`**. |

## 5. Quy Tắc Cảnh Báo Tự Động Bắt Buộc Trong App (Red-Flag Alerts)

1. **ALERT 1 — Khóa DOAC ở u đường tiêu hóa trên & Suy thận/Suy gan nặng (Đỏ):** Tự động khóa hoặc cảnh báo đỏ đối với Rivaroxaban/Edoxaban/Dabigatran khi bệnh nhân có **u dạ dày–thực quản/đường tiêu hóa chưa cắt** (nguy cơ xuất huyết tiêu hóa nặng), **`CrCl < 30 mL/phút`**, **Child-Pugh B/C (`AST/ALT > 3× ULN`)**, **APS**, hoặc **tiểu cầu `< 50 G/L`** → Chuyển khuyến nghị sang **LMWH / UFH**.
2. **ALERT 2 — Bẫy D-dimer ở bệnh nhân Ung thư (Vàng):** Hiện nhắc ngay khi chẩn đoán: **KHÔNG dùng D-dimer để loại trừ DVT/PE ở bệnh nhân ung thư** — chỉ định thẳng **Siêu âm Duplex (CUS)** hoặc **CTPA**.
3. **ALERT 3 — Giảm tiểu cầu do hóa trị & Quy tắc 50 / 25 G/L (Đỏ):** Khi `PLT < 50 G/L` → Khóa toàn bộ DOAC và dự phòng thường quy; tự động phân nhánh **Enoxaparin 50% liều (`0,5 mg/kg × 2`)** vs **Truyền tiểu cầu giữ `≥ 50 G/L`** vs **Ngừng hẳn khi `< 25 G/L`**.
4. **ALERT 4 — Gây tê trục thần kinh / Chọc dò tủy sống (Đỏ):** Khi bệnh nhân có chỉ định chọc dịch não tủy / gây tê ngoài màng cứng → Nhắc **trì hoãn chọc/rút catheter `≥ 12 giờ`** sau liều dự phòng LMWH và **`≥ 24 giờ`** sau liều điều trị LMWH; chỉ tiêm lại sớm nhất **`4 giờ`** sau rút catheter.
5. **ALERT 5 — Sàng lọc HIT & Rút lưới lọc IVC (Vàng):** Khi dùng Heparin/LMWH → Nhắc kiểm tra **tiểu cầu mỗi 2–3 ngày** trong 14 ngày đầu; nếu `4T ≥ 4` → **ngừng mọi nguồn Heparin ngay** (kể cả tráng catheter) và **không dùng Warfarin** khi tiểu cầu chưa hồi phục `≥ 150 G/L`. Nếu đặt **lưới lọc IVC** → Nhắc đánh giá **rút lưới lọc** ngay khi hết chống chỉ định chống đông.
6. **ALERT 6 — Thận trọng cân nặng cực đoan & Đánh giá cuối đời (Xanh dương):** NCCN 1.2026 nhấn mạnh **thận trọng khi dùng DOAC ở BN `< 50 kg`**, kiểm tra tương tác thuốc ung thư (`CYP3A4 / P-gp`), và **cân nhắc ngừng chống đông** ở giai đoạn cuối đời / chăm sóc giảm nhẹ khi gánh nặng tiêm/chảy máu vượt quá lợi ích.

**Tài liệu nguồn tham chiếu:** NCCN Clinical Practice Guidelines in Oncology — *Cancer-Associated Venous Thromboembolic Disease* (Version 1.2026, May 5, 2026); ESMO Clinical Practice Guideline — *Venous thromboembolism in cancer patients* (*Ann Oncol* 2023;34:452–467); ASCO Guideline Update 2023 (*J Clin Oncol* 2023;41:3063–3071); Hướng dẫn Bộ Y tế Việt Nam (*Bài 14: Dự phòng TTHKTM ở bệnh nhân ung thư*) & Hướng dẫn Chẩn đoán, Điều trị và Dự phòng TTHKTM (Hội Tim mạch học Việt Nam / BYT).
