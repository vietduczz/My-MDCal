# ĐẶC TẢ LÂM SÀNG: PHÂN GIAI ĐOẠN TNM UNG THƯ VÚ (AJCC 8th EDITION)

**Tài liệu nguồn:**

1. **AJCC Cancer Staging Manual, 8th Edition — Chapter 48: Breast** (Cập nhật 25/01/2018, bản dịch tiếng Việt).
2. **NCCN Clinical Practice Guidelines in Oncology: Breast Cancer, Version 2.2026** (27/02/2026 — Mục `ST-1` đến `ST-11`, `BINV-A`, `BINV-1/12/18`, `BINV-D/E`, `BINV-L`).

**Mục đích:** Tài liệu nguồn chuẩn hóa logic đầu vào, quy tắc gán nhãn `T/N/M`, ma trận tra cứu tự động 3 hệ thống phân giai đoạn (Giải phẫu, Tiên lượng Lâm sàng, Tiên lượng Mô bệnh học) và các quy tắc kiểm tra bẫy lâm sàng để tích hợp vào ứng dụng web tra cứu nhanh Ung thư vú.

---

## 1. LUỒNG VẬN HÀNH & DỮ LIỆU ĐẦU VÀO TỐI THIỂU (MINIMAL INPUTS)

App cho phép bác sĩ chọn **Chế độ phân giai đoạn (Staging Mode)** ngay từ đầu để mở đúng các trường nhập liệu và khóa các tổ hợp sai quy tắc.

| Bước | Trường nhập liệu (Input) | Tùy chọn / Định dạng | Ghi chú logic cho App |
| :--- | :--- | :--- | :--- |
| **1. Chế độ** | `staging_mode` | `Lâm sàng (cTNM)` / `Mô bệnh học mổ ngay (pTNM)` / `Sau điều trị tân bổ trợ (yc/ypTNM)` / `Giải phẫu thuần túy` | Nếu chọn `yc/ypTNM`: **khóa** Giai đoạn Tiên lượng Mô bệnh học; chỉ xuất `ypT ypN cM` + Đáp ứng + giữ nguyên Giai đoạn Tiên lượng Lâm sàng ban đầu. |
| **2. Mô bệnh học** | `histology_check` | `Ung thư biểu mô xâm nhập` / `DCIS` / `Paget núm vú` / `Khác (LCIS, Sarcoma, Phyllodes, Lymphoma)` | Nếu chọn `LCIS`, `Sarcoma`, `Phyllodes`, hoặc `Lymphoma` → **Chặn tính TNM vú** và hiện cảnh báo loại trừ (Mục 2.1). |
| **3. Khối u (T)** | `tumor_size_mm` + `local_extension` | Nhập kích thước lớn nhất (mm) + tick: `Không xâm lấn da/thành ngực`, `Thành ngực (xương sườn/liên sườn/răng trước)`, `Loét da / Nốt vệ tinh đại thể / Phù da`, `Ung thư vú thể viêm (IBC)`, `Đa ổ đại thể (m)` | App tự động áp dụng quy tắc làm tròn `>1.0–1.4 mm → 2 mm (T1a)` và gán `cT`/`pT`/`ypT`. |
| **4. Hạch vùng (N)** | `nodal_input` | **Chế độ `c`**: vị trí/tính chất hạch (di động, dính, vú trong, hạ/thượng đòn) + `FNA/Core (f)` hoặc `SLNB (sn)`.<br>**Chế độ `p`**: số hạch dương tính (`>0.2 mm`), kích thước ổ di căn lớn nhất (mm), có `ITC (≤0.2 mm)` hay `vú trong/hạ đòn/thượng đòn`, tổng số hạch vét (`<6` → gắn `(sn)`). | App tự động tách riêng `ITC` (không cộng vào số hạch dương tính `pN1–pN3`, vẫn tính vào mẫu số tổng số hạch khảo sát). |
| **5. Di căn xa (M)** | `m_status` | `cM0` / `cM0(i+)` / `cM1` / `pM1` | **Cấm chọn `pM0`** (không tồn tại trong AJCC). Nếu `cM1`/`pM1` → nhảy thẳng **Giai đoạn IV**. |
| **6. Dấu ấn & Độ mô học** | `grade`, `ER`, `PR`, `HER2` | `G1` / `G2` / `G3` / `GX` (hoặc nhập 3 điểm SBR: ống tuyến + nhân + phân bào); `ER` (`%` hoặc `+`/`-`); `PR` (`%` hoặc `+`/`-`); `HER2` (`IHC 0/1+/2+/3+` + `ISH`) | Nếu thiếu bất kỳ thông số nào (`GX` hoặc thiếu `ER/PR/HER2`) → App báo không tính được Giai đoạn Tiên lượng, chuyển sang **Giai đoạn Giải phẫu**. |
| **7. Xét nghiệm gen** | `oncotype_rs` *(tùy chọn)* | Nhập điểm `Oncotype DX RS` (chỉ mở khi chế độ `pTNM` + `T1–T2 N0 M0` + `HER2-` + `ER+`) | Nếu `RS < 11` → ghi đè kết quả **Giai đoạn Tiên lượng Mô bệnh học = IA**. |

**Đầu ra chuẩn của App (Output Panel):**

1. **Chuỗi phân loại TNM chuẩn hóa:** VD `cT2(m) cN1(f) cM0` hoặc `pT1c pN1a(sn) cM0` hoặc `ypT1a ypN0 cM0`.
2. **Giai đoạn chính (Primary Stage):** Giai đoạn Tiên lượng Lâm sàng (cho mọi bệnh nhân) và/hoặc Giai đoạn Tiên lượng Mô bệnh học (cho bệnh nhân mổ ngay).
3. **Giai đoạn Giải phẫu tham chiếu:** Luôn hiển thị kèm theo để đối chiếu dữ liệu nghiên cứu cũ hoặc khi thiếu dấu ấn sinh học.
4. **Cảnh báo lâm sàng & Bẫy phân loại:** Tự động bật nếu kích hoạt bất kỳ điều kiện nào ở Mục 8.

---

## 2. PHẠM VI ÁP DỤNG, LOẠI TRỪ & GIẢI PHẪU ĐỊNH KHU

### 2.1. Phạm vi áp dụng & Các thể bị loại trừ

* **Áp dụng TNM Ung thư vú (AJCC 8th):**
  * Ung thư biểu mô vú xâm nhập (Invasive breast carcinoma) các thể.
  * Ung thư biểu mô ống tại chỗ (**DCIS**), có hoặc không kèm vi xâm nhập (`T1mi`).
  * Ung thư biểu mô nhú có vỏ bọc (Encapsulated papillary carcinoma) không có thành phần xâm nhập điển hình → xếp **`pTis`**.
* **LOẠI TRỪ (KHÔNG dùng TNM Ung thư vú):**
  * **LCIS (Ung thư biểu mô tiểu thùy tại chỗ):** Đã được **loại bỏ hoàn toàn khỏi `pTis`** từ AJCC 8th (kể cả biến thể đa hình/độ cao) vì được xem là tổn thương lành tính/yếu tố nguy cơ.
  * **Sarcoma vú:** Xếp giai đoạn theo Sarcoma mô mềm (AJCC Chương 41).
  * **U diệp thể (Phyllodes tumor):** Không dùng TNM vú (xem NCCN `PHYLL-1` / AJCC Chương 45).
  * **Lymphoma vú:** Xếp giai đoạn theo Lymphoma (AJCC Chương 79–81).

### 2.2. Mã giải phẫu ICD-O-3 & Phân loại Mô bệnh học (WHO 5th Ed, 2019 — NCCN ST-5)

* **Mã vị trí ICD-O-3:** `C50.0` Núm vú | `C50.1` Trung tâm | `C50.2` 1/4 trên trong | `C50.3` 1/4 dưới trong | `C50.4` 1/4 trên ngoài (\~50% ca bệnh) | `C50.5` 1/4 dưới ngoài | `C50.6` Đuôi nách | `C50.8` Chồng lấn | `C50.9` Vú không đặc hiệu (NOS).
* **Thể tại chỗ (In situ):** DCIS (độ nhân thấp/trung bình/cao); Tân sinh nhú tại chỗ (DCIS nhú, biểu mô nhú có vỏ bọc, biểu mô nhú đặc tại chỗ).
* **Thể xâm nhập chính:** Ung thư biểu mô xâm nhập không đặc hiệu (IBC-NST / thể ống xâm nhập), vi xâm nhập, thể tiểu thùy xâm nhập (ILC), thể ống nhỏ (tubular), thể sàng (cribriform), thể nhầy (mucinous), u nang tuyến nhầy, vi nhú xâm nhập, nhú xâm nhập, nhú đặc xâm nhập, biệt hóa apocrine, thể dị sản (metaplastic), u thần kinh nội tiết (NET/NEC), thể giống tuyến nước bọt (tế bào acinic, nang tuyến/adenoid cystic, chế tiết, biểu bì nhầy, đa hình), biểu mô tế bào cao đảo cực.
* **Các thể mô bệnh học tiên lượng thuận lợi (Favorable Histologies):** Thể ống nhỏ (*tubular*), thể sàng (*cribriform*), thể nhầy (*mucinous*), thể nang tuyến (*adenoid cystic*), thể dị sản tuyến-vảy độ thấp (*low-grade adenosquamous metaplastic*), thể dị sản giống u xơ độ thấp (*low-grade fibromatosis-like metaplastic*).

### 2.3. Ranh giới Giải phẫu Thành ngực & Hạch vùng

* **Thành ngực (Chest wall):** Bao gồm **xương sườn, cơ liên sườn và cơ răng trước (serratus anterior)**. **KHÔNG bao gồm cơ ngực lớn và cơ ngực bé** (xâm lấn hoặc dính cơ ngực đơn thuần không xếp `T4a`).
* **Hạch vùng (Regional Lymph Nodes):**
  * **Hạch nách cùng bên:** Chặng I (ngoài bờ ngoài cơ ngực bé), Chặng II (sau cơ ngực bé + hạch gian cơ ngực Rotter), Chặng III (trong bờ trong cơ ngực bé / hạch hạ đòn / đỉnh nách).
  * **Hạch trong vú (Intramammary):** Được tính như **hạch nách cùng bên** (chặng I).
  * **Hạch vú trong cùng bên (Internal mammary):** Nằm trong khoang liên sườn dọc bờ xương ức.
  * **Hạch thượng đòn cùng bên:** Nằm trong tam giác hố thượng đòn (giới hạn bởi cơ ức-đòn-chũm, cơ vai-móng và xương đòn/tĩnh mạch dưới đòn).
* **Hạch được tính là Di căn xa (`M1`):** Hạch nách đối bên, hạch vú trong đối bên, hạch cổ thấp nằm ngoài hố thượng đòn, hoặc hạch thượng đòn đối bên.

---

## 3. TIÊU CHUẨN PHÂN LOẠI T, N (cN / pN), M & QUY TẮC ĐO ĐẠC

### 3.1. Khối u nguyên phát (T — Dùng chung tiêu chuẩn cho `cT` và `pT`)

| Phân loại | Tiêu chuẩn chi tiết | Quy tắc đo & lưu ý App |
| :--- | :--- | :--- |
| **`TX`** | Không đánh giá được u nguyên phát | Chỉ dùng khi không có dữ liệu (VD đã mổ nơi khác không rõ kích thước). |
| **`T0`** | Không có bằng chứng u nguyên phát | Dùng cho ung thư vú ẩn (chỉ có hạch nách dương tính) hoặc `ypT0`. |
| **`Tis (DCIS)`** | Ung thư biểu mô ống tại chỗ | Không có thành phần xâm nhập. (LCIS đã bị loại bỏ). |
| **`Tis (Paget)`** | Bệnh Paget núm vú **KHÔNG** kèm ung thư xâm nhập hoặc DCIS trong nhu mô vú | Nếu có DCIS hoặc u xâm nhập bên dưới → xếp `T` theo tổn thương nhu mô và ghi chú kèm Paget. |
| **`T1mi`** | Vi xâm nhập **`≤ 1 mm`** | Nếu có nhiều ổ vi xâm nhập, **không cộng dồn**; chỉ lấy ổ lớn nhất. |
| **`T1a`** | **`> 1 mm` đến `≤ 5 mm`** | **Ngoại lệ làm tròn bắt buộc:** Mọi kích thước **`> 1.0 mm` đến `1.4 mm`** (hoặc `1.1–1.9 mm` khi làm tròn số nguyên) **PHẢI làm tròn LÊN `2 mm` (`T1a`)**, tuyệt đối không làm tròn xuống `1 mm` (`T1mi`). |
| **`T1b`** | **`> 5 mm` đến `≤ 10 mm`** | Các ngưỡng khác làm tròn đến mm gần nhất (VD `4.9 mm → 5 mm` là `T1a`; `10.4 mm → 10 mm` là `T1b`). |
| **`T1c`** | **`> 10 mm` đến `≤ 20 mm`** | VD `20.4 mm → 20 mm` (`T1c`); `20.5 mm → 21 mm` (`T2`). |
| **`T2`** | **`> 20 mm` đến `≤ 50 mm`** | — |
| **`T3`** | **`> 50 mm`** | — |
| **`T4a`** | Xâm lấn **thành ngực** (xương sườn, cơ liên sườn, cơ răng trước) | Xâm lấn cơ ngực lớn/bé đơn thuần **KHÔNG** phải `T4a`. |
| **`T4b`** | Loét da vú và/hoặc **nốt vệ tinh trên da đại thể** cùng bên và/hoặc phù da (gồm da cam) chưa đủ tiêu chuẩn IBC | Chỉ xâm lấn trung bì trên vi thể hoặc nốt vệ tinh vi thể trên da **KHÔNG** xếp `T4b`. Co kéo da/tụt núm vú đơn thuần không làm đổi `T1–T3`. |
| **`T4c`** | Có cả `T4a` và `T4b` | — |
| **`T4d`** | **Ung thư vú thể viêm (IBC)** | **Chẩn đoán lâm sàng:** Hồng ban và phù da (da cam) khởi phát nhanh (`≤ 6 tháng`) chiếm **`≥ 1/3` diện tích da vú** + xác nhận mô bệnh học ung thư xâm nhập. Huyết khối mạch bạch huyết bì (dermal lymphatic emboli) **không bắt buộc**; chỉ có huyết khối bạch huyết bì mà không có triệu chứng da lâm sàng thì **KHÔNG** xếp `T4d`. |

**Quy tắc đa ổ & u 2 bên:**

* Nhiều ổ xâm nhập đại thể cùng bên đồng thời → dùng **đường kính ổ lớn nhất duy nhất** (không cộng dồn) và thêm hậu tố **`(m)`** (VD `pT2(m)`). Không cộng các ổ vi vệ tinh quanh u chính.
* Ung thư vú 2 bên đồng thời → phân giai đoạn **độc lập cho từng bên**.
* Nếu u đã được sinh thiết lõi/sinh thiết mở trước mổ: chọn kích thước lớn hơn giữa hình ảnh học trước sinh thiết và đo đại thể/vi thể bệnh phẩm mổ (không cộng hai mảnh nếu không chắc chắn tách biệt hoàn toàn).

---

### 3.2. Hạch vùng Lâm sàng (`cN`)

| Phân loại | Tiêu chuẩn chi tiết | Ghi chú App |
| :--- | :--- | :--- |
| **`cNX`** | Không đánh giá được hạch vùng | Dùng hạn chế (đã vét hạch trước đó hoặc không có ghi nhận thăm khám). Khám nách âm tính lâm sàng là đủ xếp **`cN0`** (không bắt buộc siêu âm/MRI). |
| **`cN0`** | Không có di căn hạch vùng (lâm sàng và hình ảnh học nếu có) | — |
| **`cN1`** | Di căn hạch nách cùng bên **chặng I–II, còn di động** | — |
| **`cN1mi`** | Vi di căn (`> 0.2 mm` đến `≤ 2.0 mm`, khoảng `200` tế bào) | Chỉ dùng khi sinh thiết hạch gác (SLNB) **trước** khi cắt u nguyên phát hoặc trước hóa trị tân bổ trợ. |
| **`cN2a`** | Di căn hạch nách cùng bên chặng I–II **dính nhau (matted) hoặc dính cấu trúc lân cận** | — |
| **`cN2b`** | Di căn hạch **vú trong cùng bên** phát hiện lâm sàng/hình ảnh học (trừ xạ hình bạch huyết) và **KHÔNG** có di căn hạch nách | — |
| **`cN3a`** | Di căn hạch **hạ đòn cùng bên (chặng III)** có hoặc không kèm hạch nách chặng I–II | — |
| **`cN3b`** | Di căn hạch **vú trong cùng bên** (lâm sàng/hình ảnh) **KÈM** di căn hạch nách chặng I–II | — |
| **`cN3c`** | Di căn hạch **thượng đòn cùng bên** có hoặc không kèm hạch nách/vú trong | — |

**Hậu tố của `cN`:**

* **`(f)`:** Xác nhận bằng chọc hút tế bào kim nhỏ (FNA) hoặc sinh thiết lõi (core biopsy) → mặc định tính là đại di căn (macrometastasis) trừ khi có bằng chứng khác.
* **`(sn)`:** Xác nhận bằng sinh thiết hạch gác khi không có đánh giá `pT` (VD trước tân bổ trợ).

---

### 3.3. Hạch vùng Mô bệnh học (`pN` — Yêu cầu có `pT` và khảo sát vi thể `≥ 1` hạch)

| Phân loại | Tiêu chuẩn chi tiết | Ghi chú đếm hạch & đo kích thước |
| :--- | :--- | :--- |
| **`pNX`** | Không đánh giá được hạch vùng (không lấy hạch hoặc đã lấy trước đó) | — |
| **`pN0`** | Không có di căn hạch vùng về mặt mô học, hoặc chỉ có ITCs | `pN0(i+)` = chỉ có tế bào u đơn lẻ (**ITC**: `≤ 0.2 mm` hoặc `< 200` tế bào trên 1 mặt cắt ngang).<br>`pN0(mol+)` = RT-PCR dương tính nhưng không thấy ITC trên nhuộm H&E/IHC. |
| **`pN1mi`** | Vi di căn (**`> 0.2 mm` đến `≤ 2.0 mm`**, hoặc **`> 200` tế bào** trên 1 mặt cắt ngang, nhưng **không có ổ nào `> 2.0 mm`**) | — |
| **`pN1a`** | Di căn **1–3 hạch nách**, trong đó có **ít nhất 1 ổ `> 2.0 mm`** | Các hạch còn lại trong nhóm 1–3 hạch phải có ổ `> 0.2 mm` (không đếm hạch chỉ có ITC). |
| **`pN1b`** | Di căn hạch gác **vú trong cùng bên** (`> 0.2 mm`), âm tính trên lâm sàng/hình ảnh học | — |
| **`pN1c`** | Kết hợp **`pN1a` + `pN1b`** | — |
| **`pN2a`** | Di căn **4–9 hạch nách**, trong đó có **ít nhất 1 ổ `> 2.0 mm`** | — |
| **`pN2b`** | Di căn hạch **vú trong cùng bên** phát hiện trên lâm sàng/hình ảnh học, kèm **hạch nách âm tính về mô bệnh học** | — |
| **`pN3a`** | Di căn **`≥ 10` hạch nách** (ít nhất 1 ổ `> 2.0 mm`) **HOẶC** di căn hạch **hạ đòn (chặng III)** | — |
| **`pN3b`** | **`pN1a` hoặc `pN2a` + `cN2b`** (hạch vú trong dương tính trên hình ảnh), **HOẶC** **`pN2a` + `pN1b`** (hạch gác vú trong dương tính) | — |
| **`pN3c`** | Di căn hạch **thượng đòn cùng bên** | — |

**Quy tắc đo hạch & hậu tố `pN`:**

* Chỉ đo **ổ di căn liên tục lớn nhất** trong hạch; **KHÔNG cộng dồn** nhiều ổ rời rạc trong cùng một hạch.
* Hạch chỉ có ITC (`≤ 0.2 mm`) **không cộng vào tử số hạch dương tính**, nhưng **vẫn tính vào mẫu số tổng số hạch khảo sát**.
* Thêm hậu tố **`(sn)`** nếu chỉ làm sinh thiết hạch gác (không vét hạch nách và tổng số hạch lấy ra **`< 6` hạch**). Nếu tổng số hạch `≥ 6` hoặc có vét hạch nách (ALND) → bỏ `(sn)`.

---

### 3.4. Di căn xa (`M`)

| Phân loại | Định nghĩa | Quy tắc bắt buộc |
| :--- | :--- | :--- |
| **`cM0`** | Không có bằng chứng lâm sàng hoặc hình ảnh học của di căn xa | **KHÔNG TỒN TẠI `pM0`** (chỉ có thể chứng minh `M0` về mặt lâm sàng, dù đã phẫu thuật). |
| **`cM0(i+)`** | Không có di căn xa lâm sàng/hình ảnh, nhưng phát hiện tế bào u lưu hành (CTC) trong máu, tủy xương hoặc mô ngoài hạch vùng kích thước **`≤ 0.2 mm`** | Vẫn xếp nhóm giai đoạn như **`M0`**. |
| **`cM1`** | Có di căn xa phát hiện bằng lâm sàng và/hoặc chẩn đoán hình ảnh | Tự động xếp **Giai đoạn IV**. |
| **`pM1`** | Di căn xa được xác nhận bằng mô bệnh học (tạng xa hoặc hạch không phải hạch vùng có ổ di căn **`> 0.2 mm`**) | Tự động xếp **Giai đoạn IV**. |

**Quy tắc cửa sổ 4 tháng:** Nếu bệnh nhân chưa điều trị tân bổ trợ và kết quả chẩn đoán hình ảnh sau mổ trong vòng **4 tháng** kể từ lúc chẩn đoán phát hiện `M1` (không có bằng chứng bệnh tiến triển trong thời gian này) → chuyển thành **Giai đoạn IV**.

---

## 4. CÁC YẾU TỐ TIÊN LƯỢNG BẮT BUỘC (AJCC 8th & NCCN v2.2026 BINV-A)

### 4.1. Độ mô học (Histologic Grade — Hệ thống Nottingham / Elston-Ellis SBR)

Cộng 3 thành phần (mỗi thành phần 1–3 điểm): (1) Tạo ống tuyến + (2) Đa hình nhân + (3) Chỉ số phân bào (hiệu chỉnh theo đường kính vi trường kính hiển vi).

* **`G1` (Biệt hóa rõ):** 3–5 điểm.
* **`G2` (Biệt hóa vừa):** 6–7 điểm.
* **`G3` (Biệt hóa kém):** 8–9 điểm.
* **`GX`:** Không đánh giá được độ mô học.
* *Với DCIS:* Sử dụng **Độ nhân (Nuclear Grade)** (`G1` thấp, `G2` trung bình, `G3` cao).

### 4.2. Thụ thể nội tiết (ER / PR — Nhuộm hóa mô miễn dịch IHC)

* **Dương tính (`+`):** **`≥ 1%`** nhân tế bào u bắt màu.
* **Âm tính (`-`):** **`< 1%`** nhân tế bào u bắt màu.
* **Cập nhật NCCN v2.2026 (`BINV-A`):**
  * `ER 1%–10%` được phân nhóm riêng là **`ER-low-positive`** (hành vi sinh học không đồng nhất, thường gần giống bộ ba âm tính TNBC — cần cảnh báo lâm sàng khi chọn phác đồ toàn thân, nhưng trong **bảng tính AJCC 8th vẫn tính là `ER+`**).
  * `ER > 10%`: **`ER-positive`** điển hình.

### 4.3. Thụ thể HER2 (Cập nhật ASCO/CAP 2018/2023 & NCCN v2.2026 `BINV-A`)

| Kết quả IHC | Phân loại lâm sàng (NCCN v2.2026) | Phản xạ ISH (Dual-probe) | Quy đổi cho Bảng AJCC 8th |
| :--- | :--- | :--- | :--- |
| **`IHC 0` (không bắt màu)** | **HER2-Null** (Âm tính) | Không cần | **`HER2-`** |
| **`IHC 0+` (màng không hoàn chỉnh, nhạt, `≤ 10%`)** | **HER2-Ultralow** (Âm tính cổ điển) | Không cần | **`HER2-`** |
| **`IHC 1+`** | **HER2-Low** (Âm tính cổ điển) | Không cần | **`HER2-`** |
| **`IHC 2+` (Không xác định / Equivocal)** | Chờ kết quả ISH | **Bắt buộc làm ISH:**<br>- **Nhóm 1** (Ratio `≥ 2.0` & Copy `≥ 4.0`): **Dương tính**.<br>- **Nhóm 5** (Ratio `< 2.0` & Copy `< 4.0`): **Âm tính**.<br>- **Nhóm 2, 3, 4:** Đối chiếu IHC đồng thời (Nhóm 2 & 4 chỉ dương tính nếu IHC `3+`; Nhóm 3 dương tính nếu IHC `2+` hoặc `3+`). | Theo kết quả ISH cuối cùng. *(Nếu hồ sơ cũ ghi ISH "Equivocal" theo tiêu chuẩn 2013 → quy về **`HER2-`** khi tra bảng AJCC 8th)*. |
| **`IHC 3+`** | **HER2-Positive** | Không cần | **`HER2+`** |

### 4.4. Xét nghiệm đa gen (Multigene Panels) & Điểm Bioscore

* **Oncotype DX 21-gene (Recurrence Score — RS):** Là xét nghiệm đa gen **duy nhất** được tích hợp chính thức vào Bảng Giai đoạn Tiên lượng Mô bệnh học AJCC 8th (Chứng cứ mức I từ thử nghiệm TAILORx): `T1–T2 N0 M0` + `HER2-` + `ER+` + **`RS < 11`** → **Giai đoạn IA**.
* Các xét nghiệm khác (*MammaPrint, Prosigna/PAM50, EndoPredict, BCI*) có giá trị tiên lượng (Mức II) nhưng **không** làm thay đổi giai đoạn trong bảng AJCC 8th.
* **Thang điểm nguy cơ MD Anderson (Bioscore — tham khảo bổ sung, AJCC Bảng 48.4):** Cộng điểm: `G3` (+1), `ER-` (+1), `HER2-` (+1) → tổng 0–3 điểm, giúp tinh chỉnh tiên lượng sống còn 5 năm (DSS/OS).

---

## 5. MA TRẬN TRA CỨU ĐẦY ĐỦ 3 HỆ THỐNG PHÂN GIAI ĐOẠN (AJCC 8th)

**Quy ước ký hiệu chung cho toàn bộ Mục 5:**

* `T1*`: Bao gồm `T1mi`, `T1a`, `T1b`, `T1c`.
* `N1**`: `N1` **không bao gồm** `N1mi` (tức `N1a`, `N1b`, `N1c` hoặc `cN1`).
* `N1***`: `N1` **bao gồm cả** `N1mi` (`N1mi`, `N1a`, `N1b`, `N1c` hoặc `cN1`).
* `M0`: Bao gồm cả `cM0(i+)`.
* **Trường hợp `T0 N+` hoặc `Tis N+`:** Sử dụng `Grade`, `HER2`, `ER`, `PR` lấy từ **khối u trong hạch** để tra Giai đoạn Tiên lượng.

### 5.1. Giai đoạn Giải phẫu (Anatomic Stage Groups)

*Chỉ dùng làm giai đoạn chính tại các cơ sở không có xét nghiệm `ER/PR/HER2`, hoặc dùng làm giá trị tham chiếu song song.*

| Giai đoạn Giải phẫu | Tổ hợp T, N, M |
| :--- | :--- |
| **`0`** | `Tis N0 M0` |
| **`IA`** | `T1* N0 M0` |
| **`IB`** | `T0 N1mi M0` \| `T1* N1mi M0` |
| **`IIA`** | `T0 N1** M0` \| `T1* N1** M0` \| `T2 N0 M0` |
| **`IIB`** | `T2 N1*** M0` \| `T3 N0 M0` |
| **`IIIA`** | `T0 N2 M0` \| `T1* N2 M0` \| `T2 N2 M0` \| `T3 N1*** M0` \| `T3 N2 M0` |
| **`IIIB`** | `T4 N0 M0` \| `T4 N1*** M0` \| `T4 N2 M0` |
| **`IIIC`** | `Any T N3 M0` |
| **`IV`** | `Any T Any N M1` |

---

### 5.2. Giai đoạn Tiên lượng Lâm sàng (Clinical Prognostic Stage)

*Áp dụng cho **TẤT CẢ** bệnh nhân ung thư vú dựa trên bệnh sử, khám lâm sàng, hình ảnh học và sinh thiết lõi trước điều trị (kể cả bệnh nhân sẽ điều trị tân bổ trợ).*

* **`Tis N0 M0` (Mọi Grade, mọi HER2/ER/PR):** → **`Giai đoạn 0`**.
* **`Any T Any N M1` (Mọi Grade, mọi HER2/ER/PR):** → **`Giai đoạn IV`**.

#### Ma trận tra cứu chi tiết (120 tổ hợp cho bệnh nhân `M0` xâm nhập)

| Nhóm TNM | Grade | H+ E+ P+ | H+ E+ P- | H+ E- P+ | H+ E- P- | H- E+ P+ | H- E+ P- | H- E- P+ | H- E- P- |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Nhóm A**<br>`T1* N0 M0`<br>`T0 N1mi M0`<br>`T1* N1mi M0` | **G1** | IA | IA | IA | IA | IA | IA | IA | IB |
| **Nhóm A** | **G2** | IA | IA | IA | IA | IA | IA | IA | IB |
| **Nhóm A** | **G3** | IA | IA | IA | IA | IA | IB | IB | IB |
| **Nhóm B**<br>`T0 N1** M0`<br>`T1* N1** M0`<br>`T2 N0 M0` | **G1** | IB | IIA | IIA | IIA | IB | IIA | IIA | IIA |
| **Nhóm B** | **G2** | IB | IIA | IIA | IIA | IB | IIA | IIA | IIB |
| **Nhóm B** | **G3** | IB | IIA | IIA | IIA | IIA | IIB | IIB | IIB |
| **Nhóm C**<br>`T2 N1*** M0`<br>`T3 N0 M0` | **G1** | IB | IIA | IIA | IIB | IIA | IIB | IIB | IIB |
| **Nhóm C** | **G2** | IB | IIA | IIA | IIB | IIA | IIB | IIB | IIIB |
| **Nhóm C** | **G3** | IB | IIB | IIB | IIB | IIB | IIIA | IIIA | IIIB |
| **Nhóm D**<br>`T0 N2 M0`, `T1* N2 M0`<br>`T2 N2 M0`, `T3 N1*** M0`<br>`T3 N2 M0` | **G1** | IIA | IIIA | IIIA | IIIA | IIA | IIIA | IIIA | IIIB |
| **Nhóm D** | **G2** | IIA | IIIA | IIIA | IIIA | IIA | IIIA | IIIA | IIIB |
| **Nhóm D** | **G3** | IIB | IIIA | IIIA | IIIA | IIIA | IIIB | IIIB | IIIC |
| **Nhóm E**<br>`T4 N0 M0`, `T4 N1*** M0`<br>`T4 N2 M0`, `Any T N3 M0` | **G1** | IIIA | IIIB | IIIB | IIIB | IIIB | IIIB | IIIB | IIIC |
| **Nhóm E** | **G2** | IIIA | IIIB | IIIB | IIIB | IIIB | IIIB | IIIB | IIIC |
| **Nhóm E** | **G3** | IIIB | IIIB | IIIB | IIIB | IIIB | IIIC | IIIC | IIIC |

*(Chú thích viết tắt đầu cột: `H` = HER2, `E` = ER, `P` = PR).*

---

### 5.3. Giai đoạn Tiên lượng Mô bệnh học (Pathological Prognostic Stage)

*Áp dụng **CHỈ** cho bệnh nhân **phẫu thuật là phương pháp điều trị đầu tiên** (KHÔNG áp dụng cho bệnh nhân đã điều trị hóa chất/nội tiết/xạ trị tân bổ trợ).*

* **`Tis N0 M0` (Mọi Grade, mọi HER2/ER/PR):** → **`Giai đoạn 0`**.
* **`Any T Any N M1` (Mọi Grade, mọi HER2/ER/PR):** → **`Giai đoạn IV`**.
* **Ngoại lệ hồ sơ gen (Genomic Profile Override — AJCC Bảng 5):**
  * Điều kiện: **`pT1 N0 M0` hoặc `pT2 N0 M0`** + **Mọi Grade** + **`HER2-`** + **`ER+`** + **Mọi PR** + **`Oncotype DX RS < 11`** → **Giai đoạn IA** *(bất kể kết quả tra bảng bên dưới)*.

#### Ma trận tra cứu chi tiết (120 tổ hợp cho bệnh nhân `M0` xâm nhập mổ ngay)

| Nhóm TNM | Grade | H+ E+ P+ | H+ E+ P- | H+ E- P+ | H+ E- P- | H- E+ P+ | H- E+ P- | H- E- P+ | H- E- P- |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Nhóm A**<br>`T1* N0 M0`<br>`T0 N1mi M0`<br>`T1* N1mi M0` | **G1** | IA | IA | IA | IA | IA | IA | IA | IA |
| **Nhóm A** | **G2** | IA | IA | IA | IA | IA | IA | IA | IB |
| **Nhóm A** | **G3** | IA | IA | IA | IA | IA | IA | IA | IB |
| **Nhóm B**<br>`T0 N1** M0`<br>`T1* N1** M0`<br>`T2 N0 M0` | **G1** | IA | IB | IB | IIA | IA | IB | IB | IIA |
| **Nhóm B** | **G2** | IA | IB | IB | IIA | IA | IIA | IIA | IIA |
| **Nhóm B** | **G3** | IA | IIA | IIA | IIA | IB | IIA | IIA | IIA |
| **Nhóm C**<br>`T2 N1*** M0`<br>`T3 N0 M0` | **G1** | IA | IIB | IIB | IIB | IA | IIB | IIB | IIB |
| **Nhóm C** | **G2** | IB | IIB | IIB | IIB | IB | IIB | IIB | IIB |
| **Nhóm C** | **G3** | IB | IIB | IIB | IIB | IIA | IIB | IIB | IIIA |
| **Nhóm D**<br>`T0 N2 M0`, `T1* N2 M0`<br>`T2 N2 M0`, `T3 N1*** M0`<br>`T3 N2 M0` | **G1** | IB | IIIA | IIIA | IIIA | IB | IIIA | IIIA | IIIA |
| **Nhóm D** | **G2** | IB | IIIA | IIIA | IIIA | IB | IIIA | IIIA | IIIB |
| **Nhóm D** | **G3** | IIA | IIIA | IIIA | IIIA | IIB | IIIA | IIIA | IIIC |
| **Nhóm E**<br>`T4 N0 M0`, `T4 N1*** M0`<br>`T4 N2 M0`, `Any T N3 M0` | **G1** | IIIA | IIIB | IIIB | IIIB | IIIA | IIIB | IIIB | IIIB |
| **Nhóm E** | **G2** | IIIA | IIIB | IIIB | IIIB | IIIA | IIIB | IIIB | IIIC |
| **Nhóm E** | **G3** | IIIB | IIIB | IIIB | IIIB | IIIB | IIIC | IIIC | IIIC |

---

## 6. PHÂN GIAI ĐOẠN SAU ĐIỀU TRỊ TÂN BỔ TRỢ (`yc` / `yp`) & ĐÁNH GIÁ ĐÁP ỨNG

1. **Nguyên tắc cốt lõi:**
   * Điều trị tân bổ trợ **KHÔNG** làm thay đổi Giai đoạn Tiên lượng Lâm sàng ban đầu (`cTNM`).
   * **KHÔNG gán Giai đoạn Tiên lượng Mô bệnh học** sau điều trị tân bổ trợ. Hồ sơ bệnh nhân ghi nhận: `[Giai đoạn Tiên lượng Lâm sàng ban đầu] + [ypT ypN cM] + [Mức độ đáp ứng: CR / PR / NR]`.
   * Nếu bệnh nhân đã là **Giai đoạn IV (`M1`) trước điều trị tân bổ trợ** → **vẫn giữ nguyên Giai đoạn IV** bất kể đáp ứng tại vú và hạch.
2. **Quy tắc đo `ypT` và `ypN`:**
   * Đo **kích thước ổ xâm nhập còn tồn dư lớn nhất liên tục duy nhất**; **LOẠI TRỪ mô xơ hóa do điều trị** nằm giữa hoặc xung quanh các ổ tế bào u.
   * Thêm hậu tố **`(m)`** nếu có nhiều ổ xâm nhập tồn dư rời rạc.
   * Bệnh nhân ban đầu là **`cT4d` (IBC)** vẫn được xem là ung thư vú thể viêm sau điều trị kể cả khi hồng ban/phù da biến mất hoàn toàn (ghi nhận tiền sử `cT4d` trong báo cáo giải phẫu bệnh).
3. **Phân loại đáp ứng điều trị (Response Categories):**
   * **Đáp ứng hoàn toàn mô bệnh học (`pCR`):** Không còn tế bào ung thư xâm nhập tại cả vú và hạch vùng (**`ypT0 ypN0`** hoặc **`ypTis ypN0`**).
     * *Còn DCIS tồn dư (`ypTis`) vẫn được tính là `pCR`.*
     * ***LOẠI TRỪ `pCR`:** Còn xâm nhập mạch bạch huyết-mạch máu (**LVI**) đơn thuần dù không thấy ổ u nhu mô, hoặc còn tế bào u đơn lẻ trong hạch (`ypN0(i+)`*\*).\*
   * **Đáp ứng một phần (`cPR` / `pPR`):** Giảm bậc `T` và/hoặc `N` so với ban đầu và không tăng bậc ở bất kỳ thành phần nào.
   * **Không đáp ứng (`NR`):** Không thay đổi rõ rệt hoặc tăng bậc `T` / `N` (bệnh tiến triển).
4. **Chỉ số gánh nặng u tồn dư (`RCB` — Residual Cancer Burden):** Khuyến cáo tính bổ sung sau điều trị tân bổ trợ (NCCN `BINV-L` Cat 2B; AJCC trang 26) dựa trên kích thước diện giường u, mật độ tế bào u xâm nhập, tỷ lệ DCIS, số hạch dương tính và đường kính ổ di căn hạch lớn nhất (`RCB-0` = pCR, `RCB-I`, `RCB-II`, `RCB-III`).

---

## 7. CHỈ ĐỊNH CẬN LÂM SÀNG ĐÁNH GIÁ GIAI ĐOẠN (STAGING WORKUP — NCCN v2.2026)

App hiển thị checklist cận lâm sàng khuyến cáo ngay bên dưới kết quả phân giai đoạn để bác sĩ đối chiếu chỉ định:

| Nhóm giai đoạn lâm sàng | Xét nghiệm & Chẩn đoán hình ảnh khuyến cáo (NCCN `BINV-1`, `BINV-12`, `BINV-18`, `IBC-1`) |
| :--- | :--- |
| **Giai đoạn sớm (GĐ I–IIB, không triệu chứng gợi ý di căn)** | \- **Bắt buộc:** Chụp nhũ ảnh chẩn đoán 2 bên (± siêu âm vú/nách), sinh thiết lõi xác định mô bệnh học + `ER/PR/HER2`, công thức máu (CBC), sinh hóa gan-thận + ALP. Tư vấn di truyền nếu đủ tiêu chuẩn.<br>- **KHÔNG làm thường quy:** CT ngực/bụng/chậu, xạ hình xương, FDG PET/CT nếu không có triệu chứng lâm sàng hoặc bất thường men gan/ALP. |
| **Giai đoạn tiến triển tại chỗ (`cT3 N1`, GĐ IIIA–IIIC) hoặc Ung thư vú thể viêm (`T4d`)** | \- **Khuyến cáo làm đầy đủ:** CT ngực có cản quang + CT bụng/chậu có cản quang (hoặc MRI bụng) + Xạ hình xương (hoặc NaF PET/CT).<br>- **FDG PET/CT** có thể thay thế hoặc bổ sung khi CT/xạ hình xương không rõ ràng (đặc biệt hữu ích ở GĐ III và IBC). |
| **Có triệu chứng khu trú ở bất kỳ giai đoạn nào** | \- Đau xương / tăng ALP → Xạ hình xương hoặc PET/CT.<br>- Triệu chứng bụng / tăng men gan → CT hoặc MRI bụng.<br>- Triệu chứng hô hấp → CT ngực.<br>- Triệu chứng thần kinh → MRI não có cản từ. |
| **Thai kỳ (NCCN `PREG-1`)** | \- Chụp X-quang ngực (che chắn bụng), siêu âm gan, MRI không tiêm gadolinium nếu cần đánh giá xương/não. **Chống chỉ định** CT/PET/xạ hình xương thường quy và thuốc cản từ gadolinium. |

---

## 8. CẢNH BÁO AN TOÀN, BẪY PHÂN LOẠI (RED FLAGS) & QUY TẮC KIỂM TRA APP

App cần cài đặt các bộ kiểm tra tự động (Validation Rules) và hiển thị hộp cảnh báo màu đỏ/vàng khi gặp các tình huống sau:

1. **Cảnh báo "Hạ giai đoạn tiên lượng ≠ Giảm điều trị":** Khi Giai đoạn Tiên lượng thấp hơn nhiều so với Giai đoạn Giải phẫu (VD `pT3 pN1a G2 HER2+ ER+ PR+` có GĐ Giải phẫu `IIIA` nhưng GĐ Tiên lượng Mô bệnh học chỉ là **`IB`**), App bắt buộc hiện banner: *"Giai đoạn Tiên lượng thuận lợi phản ánh kết quả sống còn KHI bệnh nhân được điều trị đa mô thức chuẩn đầy đủ (nội tiết / kháng HER2 / hóa trị). KHÔNG dùng mức hạ giai đoạn này để cắt giảm điều trị toàn thân."*
2. **Chặn lỗi `pM0`:** Không bao giờ cho phép xuất chuỗi `pM0`. Khi ở chế độ `pTNM` hoặc `ypTNM`, mặc định ghép với `cM0` (hoặc `cM0(i+)`, `cM1`, `pM1`).
3. **Chặn lỗi làm tròn `T1mi` vs `T1a`:** Nếu người dùng nhập kích thước u `1.1`, `1.2`, `1.3`, `1.4` mm → App tự động gán **`T1a` (làm tròn lên 2 mm)** và hiện chú thích quy tắc AJCC 8th.
4. **Chặn lỗi `LCIS`:** Nếu mô bệnh học là LCIS đơn thuần → cảnh báo *"LCIS không còn được xếp `Tis` trong AJCC 8th; quản lý như tổn thương nguy cơ cao."*
5. **Chặn lỗi `T4a` với cơ ngực:** Nếu người dùng chọn xâm lấn cơ ngực lớn/bé mà không có xâm lấn xương sườn/cơ liên sườn/cơ răng trước → cảnh báo *"Xâm lấn cơ ngực đơn thuần không xếp `T4a`; phân loại `T` theo kích thước u."*
6. **Cảnh báo `pCR` giả:** Sau điều trị tân bổ trợ, nếu `ypT0` kèm `LVI (+)` hoặc `ypN0(i+)` → gắn cờ **"KHÔNG ĐẠT pCR"** (dù không còn ổ u xâm nhập đại thể).
7. **Cảnh báo `ER-low-positive` (`1%–10%`):** Khi người dùng nhập `ER` từ `1%` đến `10%`, App vẫn tra bảng AJCC 8th ở cột `ER+`, đồng thời bật ghi chú NCCN v2.2026: *"Nhóm ER-low (1–10%) có đặc tính sinh học gần TNBC — cân nhắc chiến lược điều trị toàn thân tương tự TNBC kết hợp hội chẩn đa chuyên khoa."*
8. **Chặn lỗi `T0 N+` thiếu dấu ấn sinh học:** Nếu chọn `T0` + `N+` → nhắc người dùng nhập `Grade`, `ER`, `PR`, `HER2` từ mẫu **sinh thiết/bệnh phẩm hạch** để tính Giai đoạn Tiên lượng.