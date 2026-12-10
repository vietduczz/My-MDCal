# ĐẶC TẢ LÂM SÀNG: XẠ TRỊ UNG THƯ TRỰC TRÀNG (CLINICAL APP SPEC)

> **Mục đích:** Tài liệu nguồn chuẩn hóa để xây dựng ứng dụng web tra cứu nhanh & tính toán kế hoạch xạ trị – hóa xạ trị đồng thời cho bệnh nhân Ung thư Trực tràng trên lâm sàng.
> **Nguồn chuẩn hóa:** [SFRO 2025 Update (*Cancer/Radiothérapie* 2025)](https://doi.org/10.1016/j.canrad.2025.104722), [ESTRO 2026 Technical Guideline on IMRT & IGRT (*Radiother Oncol* 2026)](https://doi.org/10.1016/j.radonc.2026.111409), và *Target Volume Delineation and Field Setup — Ch. 18: Rectal Cancer* (Miller et al., Stanford/MD Anderson, Springer 2022).

---

## 1. LUỒNG VẬN HÀNH & DỮ LIỆU ĐẦU VÀO TỐI THIỂU (MINIMAL INPUTS)

Người dùng chọn **Mục đích xạ trị / Giai đoạn bệnh** và nhập các thông số cơ bản của bệnh nhân; ứng dụng tự động xuất: **Chiến lược & Liều xạ khuyến cáo**, **Thể tích cần vẽ (GTV/CTV/PTV/OAR)**, **Bảng ràng buộc liều OAR**, **Chỉ số BED & EQD2** (tự chọn $\alpha/\beta$), **BSA** và **Đơn hóa trị đồng thời tính sẵn theo mg/viên**.

| Nhóm đầu vào | Thông số người dùng nhập | Đơn vị / Giá trị | Mục đích tính toán của App |
| :--- | :--- | :--- | :--- |
| **1. Lâm sàng & Phân giai đoạn** | Giai đoạn `cT` / `pT` và `cN` / `pN`, `M` | T1–T4b; N0–N2b; M0–M1 | Quyết định chỉ định xạ trị & mở rộng vùng hạch (chậu ngoài, hạch bịt, hạch bẹn) |
| | Vị trí u (cách rìa hậu môn / đường lược) | `cm` ($\le 5$ thấp; $5\text{–}10$ giữa; $> 10$ cao); Xâm lấn ống hậu môn / cơ thắt ngoài (Có/Không) | Quyết định bao phủ ống hậu môn, hạch bẹn, hố ngồi–trực tràng |
| | Yếu tố nguy cơ trên MRI | `CRM < 1 mm`, `EMVI (+)`, T4 xâm lấn cơ quan trước (bàng quang, TTL, âm đạo/TC) | Phân tầng TNT (PRODIGE 23 / RAPIDO) & mở rộng hạch chậu ngoài/bịt |
| | Mục đích điều trị | Tiền phẫu (LCRT / SCRT / TNT) / Hậu phẫu (R0 / R1–R2) / Bảo tồn trực tràng / Triệu chứng | Tự động chọn phác đồ liều xạ, hóa trị đồng thời & mốc đánh giá phẫu thuật |
| **2. Nhân trắc & An toàn** | Tuổi, ECOG | Năm; `0–4` | Gợi ý SCRT $5\times 5\text{ Gy}$ cho BN $> 75$ tuổi (NACRE-PRODIGE 42) hoặc thể trạng yếu |
| | Chiều cao (`H`), Cân nặng (`W`) | `cm`, `kg` | Tính **BSA (Mosteller)** $\rightarrow$ tính liều hóa trị đồng thời (Capecitabine, 5-FU) |
| | Creatinin máu (`SCr`) & Giới tính | `µmol/L` hoặc `mg/dL`; Nam/Nữ | Tính **CrCl** để hiệu chỉnh liều Capecitabine (giảm 25% khi CrCl $30\text{–}50$; chống chỉ định $< 30$) |
| **3. Tính sinh học phóng xạ** | Số phân liều (`n`) & Liều/phân liều (`d`) | Tự điền theo phác đồ đã chọn (cho phép sửa tay khi cần tính bù/xạ lại) | Tự động tính **Tổng liều ($D$)**, **BED**, **EQD2** với $\alpha/\beta$ khuyến cáo sẵn bởi App |

---

## 2. BỘ CÔNG THỨC TỰ ĐỘNG CHO APP: BSA, BED & EQD2

### 2.1. Diện tích da cơ thể (`BSA` — Mosteller)
$$BSA\ (\text{m}^2) = \sqrt{\frac{H_{\text{cm}} \times W_{\text{kg}}}{3600}}$$

### 2.2. Liều hiệu quả sinh học (`BED`) & Liều tương đương 2 Gy/phân liều (`EQD2`)
Với tổng liều $D = n \times d$ ($n$: số phân liều, $d$: liều mỗi phân liều tính bằng `Gy`):
$$BED = n \times d \times \left(1 + \frac{d}{\alpha/\beta}\right)$$
$$EQD2 = \frac{BED}{1 + \frac{2}{\alpha/\beta}} = D \times \frac{d + \alpha/\beta}{2 + \alpha/\beta}$$

### 2.3. Tỷ số $\alpha/\beta$ do App tự động khuyến cáo (Không bắt người dùng tự nhớ)
| Đối tượng mô đánh giá | $\alpha/\beta$ App khuyến cáo | Ý nghĩa ứng dụng trong App |
| :--- | :---: | :--- |
| **Ung thư biểu mô tuyến trực tràng (Chuẩn lâm sàng)** | **$10\text{ Gy}$** | Chuẩn quốc tế để so sánh hiệu quả kiểm soát u giữa LCRT, SCRT và xạ trị triệu chứng (và đánh giá phản ứng cấp tính niêm mạc ruột/da). |
| **Ung thư trực tràng (Ước tính bảo thủ / Tái xạ trị)**[^reirt] | **$5\text{ Gy}$** | Một số trung tâm châu Âu (AIRO) dùng $\alpha/\beta = 5\text{ Gy}$ cho tuyến trực tràng (đặc biệt khi tính tổng liều tích lũy tái xạ trị). App hiển thị song song để tham chiếu. |
| **Cơ quan lành đáp ứng muộn (OAR: Ruột non, Bàng quang, Trực tràng, Đám rối thần kinh)** | **$3\text{ Gy}$** | Đánh giá nguy cơ độc tính muộn (viêm trực tràng chảy máu, xơ hẹp miệng nối, rò, tắc ruột, hoại tử chỏm xương đùi). |

### 2.4. Bảng tra nhanh giá trị BED / EQD2 chuẩn (App dùng để kiểm chứng công thức)
| Phác đồ xạ trị | $D$ (`Gy`) | $n$ (`fx`) | $d$ (`Gy/fx`) | $BED_{10}$ / $EQD2_{10}$ (U) | $BED_5$ / $EQD2_5$ (U bảo thủ) | $BED_3$ / $EQD2_3$ (OAR muộn) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **LCRT chuẩn (CD)** | 50.4 | 28 | 1.8 | 59.5 / **49.6 Gy** | 68.5 / **49.0 Gy** | 80.6 / **48.4 Gy** |
| **LCRT chuẩn (SIB)** | 50.0 | 25 | 2.0 | 60.0 / **50.0 Gy** | 70.0 / **50.0 Gy** | 83.3 / **50.0 Gy** |
| **LCRT tăng liều T4 / R1** | 54.0 | 27 | 2.0 | 64.8 / **54.0 Gy** | 75.6 / **54.0 Gy** | 90.0 / **54.0 Gy** |
| **SCRT ngắn ngày** | 25.0 | 5 | 5.0 | 37.5 / **31.3 Gy** | 50.0 / **35.7 Gy** | 66.7 / **40.0 Gy** |
| **Xạ trị triệu chứng** | 30.0 | 10 | 3.0 | 39.0 / **32.5 Gy** | 48.0 / **34.3 Gy** | 60.0 / **36.0 Gy** |

---

## 3. CHỈ ĐỊNH & PHÁC ĐỒ LIỀU XẠ TRỊ THEO TỪNG TÌNH HUỐNG LÂM SÀNG

| Tình huống / Chỉ định | Đối tượng tiêu biểu | Liều xạ trị khuyến cáo (PTV-SR $\rightarrow$ PTV-HR) | Hóa trị kết hợp & Mốc phẫu thuật |
| :--- | :--- | :--- | :--- |
| **1. Tân bổ trợ chuẩn (LCRT)** | cT3–T4 và/hoặc cN+ (trực tràng giữa/thấp); cT2 thấp sát mạc trực tràng (`CRM < 1 mm`) | **SIB (IMRT/VMAT):** PTV-SR $45\text{ Gy}$ ($1.8\text{ Gy/fx}$) + PTV-HR **$50\text{ Gy}$** ($2.0\text{ Gy/fx}$) trong **25 fx**<br>**Tuần tự (CD):** PTV-SR $45\text{ Gy}$ ($1.8\text{ Gy/fx}$) + Boost $5.4\text{ Gy}$ $\rightarrow$ **$50.4\text{ Gy}$ / 28 fx**<br>*Nếu cT4:* Boost PTV-HR đến **$54\text{–}55.8\text{ Gy}$** (30–31 fx CD hoặc $54\text{ Gy}/27\text{ fx}$ SIB). Hạch to không mổ (VD: hạch bẹn): **$60\text{ Gy}/30\text{ fx}$**. | **Đồng thời:** Capecitabine hoặc 5-FU truyền liên tục (Mục 7).<br>**Phẫu thuật TME:** Sau kết thúc xạ trị **6–8 tuần** (GRECCAR 6: chờ 11 tuần không tăng pCR nhưng tăng biến chứng mổ). |
| **2. Tân bổ trợ toàn phần (TNT)** | Nguy cơ cao (cT4, `CRM < 1 mm`, `EMVI+`, cN2, hạch thành bên) | **Nhánh PRODIGE 23 (Ưu tiên SFRO 2025):** Hóa trị dẫn đầu 6 chu kỳ **mFOLFIRINOX** $\rightarrow$ LCRT **CAP50** ($50\text{ Gy}/25\text{ fx}$ + Capecitabine) $\rightarrow$ TME (6–8 tuần) $\rightarrow$ Bổ trợ 3 tháng.<br>**Nhánh RAPIDO:** SCRT **$25\text{ Gy}/5\text{ fx}$** $\rightarrow$ Hóa trị củng cố 6 chu kỳ **CAPOX** hoặc 9 chu kỳ **FOLFOX4** $\rightarrow$ TME. *(Lưu ý RAPIDO 5 năm: tái phát tại chỗ cao hơn 10.2% vs 6.1%, p=0.027).* | Tăng tỷ lệ đáp ứng hoàn toàn mô bệnh học (**pCR ~28% vs 12%**) và cải thiện sống còn toàn bộ 5 năm (PRODIGE 23: 86.9% vs 80%). |
| **3. Xạ trị ngắn ngày (SCRT)** | BN **cao tuổi ($> 75$ tuổi)** có u T3–T4 mổ được (NACRE-PRODIGE 42); hoặc BN nguy cơ trung bình không thể hóa xạ đồng thời | **$25\text{ Gy}$ / 5 phân liều** ($5\text{ Gy/fx}$, 5 ngày làm việc liên tiếp) cho toàn bộ thể tích dự phòng + khối u. | **Không hóa trị đồng thời.** Phẫu thuật TME sau **6–8 tuần** (Stockholm III: giảm biến chứng và tăng pCR hơn mổ ngay). |
| **4. Xạ trị hậu phẫu (Adjuvant)** | Chỉ định khi đánh giá ban đầu thiếu giai đoạn (pT3–T4, pN+) hoặc **cắt u chưa triệt để (R1/R2)** mà chưa xạ tiền phẫu | **R0 (diện cắt âm tính):** PTV-SR $45\text{ Gy}$ ($1.8\text{ Gy/fx}$) + PTV-HR **$54\text{–}55.8\text{ Gy}$** (CD) hoặc $54\text{ Gy}/27\text{ fx}$ (SIB).<br>**R1 / R2 (còn u đại thể/vi thể):** PTV-HR **$54\text{–}59.4\text{ Gy}$** (CD) hoặc **$54\text{–}60\text{ Gy}$** (SIB/CD). *(Giảm liều boost nếu ruột non nằm sát giường mổ).* | Hóa xạ trị đồng thời (Capecitabine hoặc 5-FU). Lưu ý: Xạ tiền phẫu luôn ưu tiên hơn hậu phẫu (độc tính ruột thấp hơn, kiểm soát tại chỗ tốt hơn). |
| **5. Chiến lược bảo tồn trực tràng** | Chọn lọc nghiêm ngặt: cT2–T3 $< 4\text{ cm}$, N0–N1 ($< 3$ hạch $< 8\text{ mm}$) đáp ứng tốt (u tồn dư $\le 2\text{ cm}$), hoặc BN từ chối/không mổ được | LCRT **CAP50** (hoặc TNT kiểu OPRA/GRECCAR 12).<br>**Tăng liều nội khoang (nếu có máy):** Xạ tiếp xúc Papillon 50 kVp (**90–110 Gy / 3–4 fx**, OPERA: bảo tồn 3 năm 81% vs 59%) hoặc áp sát suất liều cao Ir-192 (**30 Gy / 3 fx** hàng tuần sau xạ ngoài). | Theo dõi chặt (*Watch & Wait*: MRI + nội soi mỗi 3–4 tháng trong 2 năm đầu) hoặc cắt u qua đường hậu môn (GRECCAR 2). |
| **6. Xạ trị triệu chứng (Palliative)**[^pall] | Di căn xa không còn khả năng triệt căn hoặc BN suy kiệt không mổ được có **chảy máu, đau chậu, mót rặn, bán tắc** | **$25\text{ Gy}/5\text{ fx}$** ($5\text{ Gy/fx}$) hoặc **$30\text{ Gy}/10\text{ fx}$** ($3\text{ Gy/fx}$) hoặc **$20\text{ Gy}/5\text{ fx}$** ($4\text{ Gy/fx}$).<br>*Cầm máu cấp/thể trạng rất yếu:* **$8\text{–}10\text{ Gy} \times 1\text{ fx}$** (có thể lặp lại nếu cần). | Thường **không hóa trị đồng thời**. Tỷ lệ đáp ứng cầm máu 85–100%, giảm đau 75–95%. |

---

## 4. CHUẨN BỊ BỆNH NHÂN, BẤT ĐỘNG, CHỤP CT MÔ PHỎNG & IGRT (ESTRO 2026 & SFRO 2025)

1. **Chuẩn bị Bàng quang (Bắt buộc — đồng thuận mạnh ESTRO 2026):**
   * **Bàng quang đầy thoải mái** để đẩy ruột non ra khỏi khung chậu: Đi tiểu hết, sau đó uống **$300\text{–}500\text{ mL}$ nước** trước khi chụp CT mô phỏng và trước mỗi buổi xạ **$30\text{–}45$ phút**. Hướng dẫn bệnh nhân duy trì lượng nước uống ổn định mỗi ngày.
2. **Chuẩn bị Trực tràng (Bắt buộc — đồng thuận mạnh ESTRO 2026):**
   * **Trực tràng rỗng** (giảm tối đa phân và hơi) trước chụp CT và mỗi buổi xạ.
   * **Ngưỡng kiểm tra trên CT mô phỏng:** **Đường kính trực tràng không vượt quá $4\text{ cm}$** (nếu $> 4\text{ cm}$ do hơi/phân $\rightarrow$ cho BN đi đại tiện/xì hơi rồi chụp lại scout/CT). Không bơm gel trực tràng khi chụp CT mô phỏng (làm biến dạng và đẩy u lên cao).
3. **Tư thế & Bất động:**
   * **Ưu tiên số 1 (IMRT/VMAT):** **Nằm ngửa (Supine)**, hai tay khoanh trước ngực hoặc giơ trên đầu, cố định gối và bàn chân (đệm gối/footrest hoặc túi chân không). Ưu điểm: tái lập chính xác nhất, thoải mái (đặc biệt cho BN yếu, hậu phẫu, có hậu môn nhân tạo) và dễ ghép ảnh với MRI chẩn đoán.
   * **Lựa chọn thay thế:** **Nằm sấp (Prone) trên tấm Bellyboard** khi ưu tiên tuyệt đối là đẩy ruột non ra khỏi trường chiếu (đặc biệt nếu xạ 3D-CRT).
4. **Đánh dấu giải phẫu & Thông số CT mô phỏng:**
   * Đặt hạt cản quang tại **rìa hậu môn (anal verge)**; **dán dây chì cản quang dọc sẹo mổ tầng sinh môn** nếu xạ hậu phẫu sau cắt cụt trực tràng (APR).
   * Giới hạn quét: Từ khe liên đốt **L2–L3** đến **dưới mấu chuyển nhỏ $2\text{ cm}$**.
   * Độ dày lát cắt: **$\le 3\text{ mm}$** (chuẩn $2\text{–}3\text{ mm}$; tối đa $5\text{ mm}$), có tiêm thuốc cản quang tĩnh mạch; **ghép ảnh (fusion) với MRI tiểu khung chẩn đoán** (chuỗi T2 không xóa mỡ) để vẽ GTV chính xác. *Lưu ý:* Nếu có cản quang đường uống hoặc bóng khí lớn trong trực tràng, cần gán lại mật độ (density override) khi tối ưu kế hoạch.
5. **Hướng dẫn hình ảnh (IGRT — ESTRO 2026):**
   * Khuyến cáo **chụp 3D hằng ngày (CBCT / 3D-MV)** để khớp cấu trúc xương đồng thời đánh giá vị trí mô mềm (trực tràng, bàng quang, ruột non).
   * Áp dụng **Giao thức đèn giao thông (Traffic Light Protocol):** Nếu bàng quang tụt vào PTV, ruột non sa vào vùng liều cao, trực tràng giãn $> 4\text{ cm}$ không cải thiện sau chuẩn bị lại, hoặc thay đổi đường viền cơ thể lớn $\rightarrow$ **đánh giá chụp CT mô phỏng và lập kế hoạch lại (Rescan/Replan)**.

---

## 5. XÁC ĐỊNH THỂ TÍCH XẠ TRỊ (GTV, CTV, PTV) & CƠ QUAN LÀNH (OAR)

### 5.1. Thể tích bia (GTV, CTV, PTV) — Tích hợp SFRO 2025, RTOG & Stanford
* **Quy tắc cốt lõi cho TNT:** Khi bệnh nhân đã hóa trị dẫn đầu trước xạ trị (VD: PRODIGE 23), **PHẢI vẽ GTV/CTV và vùng tăng liều dựa trên thể tích u & hạch TRƯỚC HÓA TRỊ** (kể cả khi đáp ứng hoàn toàn trên MRI).

| Thể tích | Tiền phẫu (Preoperative) | Hậu phẫu (Postoperative) |
| :--- | :--- | :--- |
| **GTVp / GTVn** | Toàn bộ khối u nguyên phát trên khám lâm sàng, nội soi, MRI/CT (`GTVp`) + các hạch mạc treo/tiểu khung bệnh lý hoặc nghi ngờ (`GTVn`). | Không có u nguyên phát (trừ R2 còn u đại thể). Nếu R1/R2 $\rightarrow$ vẽ `CTV-P` = diện cắt dương tính / u tồn dư + biên **$1\text{–}2\text{ cm}$**. |
| **CTV-HR** *(Nguy cơ cao / Vùng Boost)* | `GTVp` + toàn bộ chu vi trực tràng tại mức u + biên trên–dưới **$1.5\text{–}2\text{ cm}$** (kèm toàn bộ mạc treo trực tràng & khoang trước xương cùng ngang mức u); `GTVn` + biên **$10\text{–}15\text{ mm}$** (trừ xương, cơ, khí không xâm lấn). Với **T4**: thêm biên **$1\text{–}2\text{ cm}$** vào cơ quan lân cận bị xâm lấn. | Phần trực tràng còn lại (nếu có), giường mạc treo trực tràng và khoang trước xương cùng ngang mức tổn thương ban đầu. |
| **CTV-SR / CTVe** *(Thể tích dự phòng)* | Bao gồm `CTV-HR` + toàn bộ **mạc treo trực tràng** (từ chỗ nối trực tràng–sigma / L5–S1 đến sàn chậu hoặc cách u $\ge 2\text{ cm}$ về phía dưới) + **khoang trước xương cùng** (bờ trước xương cùng ra trước $10\text{ mm}$, đến hết xương cụt) + **hạch chậu trong 2 bên** (biên $7\text{ mm}$ quanh mạch chậu trong từ chỗ chia động mạch chậu chung đến cơ nâng hậu môn; *T3N0 có thể dừng bờ trên ở ngang khe S2–S3 / chỗ chia ĐM mạc treo tràng dưới*). Thêm biên **$1\text{–}1.5\text{ cm}$ vào thành sau bàng quang** để bù thay đổi thể tích. | Tương tự tiền phẫu. **Bờ trên:** ít nhất $1\text{ cm}$ trên miệng nối (thường tới L5–S1). **Bờ dưới:** sàn chậu hoặc ít nhất $1\text{ cm}$ dưới miệng nối/mỏm cụt trực tràng. **Sau mổ cắt cụt APR:** Bắt buộc bao phủ toàn bộ giường mổ xuống tận **sẹo tầng sinh môn đã dán dây chì**. |
| **Vùng hạch mở rộng theo T & N** | • **Hạch bịt (Ilio-obturator, rộng $1.8\text{ cm}$ giữa mạch chậu trong–ngoài):** Chỉ vẽ khi **T4 xâm lấn cơ quan trước** (âm đạo, cổ TC, TTL, bàng quang) hoặc có hạch vùng này.<br>• **Hạch chậu ngoài (biên $7\text{–}10\text{ mm}$ trước–ngoài mạch):** Chỉ vẽ khi **T4 xâm lấn cơ quan trước**, **xâm lấn cơ thắt ngoài hậu môn**, hoặc có hạch chậu ngoài/bịt/bẹn.<br>• **Hạch bẹn & Hố ngồi–trực tràng:** Chỉ vẽ khi **xâm lấn ống hậu môn / cơ thắt ngoài** hoặc có di căn hạch bẹn.<br>• **Ống hậu môn:** Bao phủ khi u cách chỗ nối hậu môn–trực tràng **$< 1\text{ cm}$** hoặc có xâm lấn ống hậu môn. | Áp dụng quy tắc tương tự theo giai đoạn `pT/pN` và vị trí u trước mổ. |
| **PTV** | `CTV` + biên **$10\text{ mm}$** (có thể **$15\text{ mm}$** về phía trước do di động mạc treo/trực tràng). Giảm xuống **$5\text{–}7\text{ mm}$** khi có **IGRT 3D (CBCT) hằng ngày** (SFRO 2025 & Stanford). | `CTV` + biên **$5\text{–}10\text{ mm}$** tùy tần suất IGRT. |

### 5.2. Danh mục Cơ quan lành (OAR) chuẩn AAPM TG-263 (ESTRO 2026)
* **OAR Bắt buộc vẽ (Mandatory):** `Bladder` (toàn bộ bàng quang từ đáy đến đỉnh), `Spc_Bowel` (khoang phúc mạc chứa ruột non/ruột già trừ trực tràng, vẽ lên trên bờ trên PTV **$2\text{ cm}$**, trừ cơ/xương/mạch lớn/bàng quang/tử cung), `Femur_Head_R/L` (chỏm, cổ, mấu chuyển lớn tới bờ dưới mấu chuyển nhỏ).
* **OAR Khuyến cáo vẽ (Recommended):** `Genitals` (cơ quan sinh dục ngoài), `Vagina` (âm đạo), `PenileBulb` (hành dương vật), `Sphincter_Anal` (cơ thắt hậu môn — đặc biệt khi bảo tồn trực tràng/boost), `Bone_Sacrum` (xương cùng), `Bag_Ostomy` (hậu môn nhân tạo nếu nằm trong vòng $1\text{ cm}$ của PTV theo trục trên–dưới).
* **OAR Tùy chọn theo tình huống:** `BoneMarrow` (tủy xương chậu — khi làm **TNT** hoặc hóa xạ đồng thời mạnh), `SacralPlex` (đám rối thắt lưng–cùng L4 đến cổ xương đùi — khi **boost hạch chậu**), `Adnexa_R/L` (buồng trứng — tư vấn nguy cơ vô sinh/mãn kinh sớm cho BN nữ trẻ).

---

## 6. KỸ THUẬT XẠ TRỊ & RÀNG BUỘC LIỀU (PTV OBJECTIVES & OAR CONSTRAINTS)

### 6.1. Kỹ thuật xạ trị khuyến cáo (ESTRO 2026 & SFRO 2025)
* **Kỹ thuật chuẩn:** **IMRT hoặc VMAT** (năng lượng **6 MV** đủ cho đa số BN; xem xét 10–15 MV cho BN béo phì/u sâu lớn). VMAT 2 cung (dual arc) giảm rõ thời gian chiếu, giảm di động nội phân liều ($< 15$ phút); IMRT cố định 7 trường chiếu tránh chiếu thẳng từ phía trước. Cho phép thực hiện **SIB** (tăng liều tích hợp đồng thời) và giảm độc tính ruột–bàng quang cấp so với 3D-CRT.
* **Tính toán & Báo cáo liều:** Dùng thuật toán loại B/C (Convolution/Superposition, Monte Carlo, Boltzmann) và báo cáo theo **Dose-to-Medium ($D_m$)** (ESTRO 2026).
* **Mục tiêu độ phủ PTV (ESTRO 2026 & ICRU 83):**
  * `GTVp`, `GTVn`, `CTVp`, `CTVn`, `CTVe`: Tránh điểm lạnh; **$V_{95\%} \ge 99\%$**.
  * `PTVp`, `PTVn`, `PTVe`: **$D_{99\%} \ge 90\%$**, **$D_{95\%} \ge 95\%$** (ICRU 83: $D_{98\%} \ge 95\%$), **$D_{50\%} = 100\% \pm 2\%$**, **$D_{2\%} \le 105\%$** (chấp nhận $\le 107\text{–}110\%$ theo ICRU 83).
  * **Cấu trúc đánh giá SIB** (`PTVe minus [PTVp&n + 5 mm]`): **$V_{107\%} < 15\%$** (giới hạn tràn liều cao sang vùng dự phòng).

### 6.2. Bảng Ràng buộc liều Cơ quan lành (OAR Dose Constraints)
| Cơ quan lành (OAR) | Phác đồ dài ngày LCRT (45–54 Gy) — SFRO 2025 / ESTRO 2026 / RTOG 0822 | Phác đồ ngắn ngày SCRT (25 Gy / 5 fx) — RecoRad / SFRO 2025 |
| :--- | :--- | :--- |
| **Khoang ruột (`Spc_Bowel`)** *(ưu tiên tối ưu hóa kế hoạch)* | **SFRO 2025:** $V_{15\text{Gy}} < 830\text{ mL}$; **$V_{45\text{Gy}} < 150\text{ mL}$** (QUANTEC $< 195\text{ mL}$)<br>**RTOG 0822:** $V_{35\text{Gy}} < 180\text{ mL}$; $V_{40\text{Gy}} < 100\text{ mL}$; $V_{45\text{Gy}} < 65\text{ mL}$; $D_{\max} < 50\text{ Gy}$ | **Ống tiêu hóa:** **$V_{25\text{Gy}} < 5\text{ cm}^3$** |
| **Quai ruột non riêng lẻ** | **QUANTEC:** $V_{15\text{Gy}} < 120\text{ mL}$; **ESTRO 2026 (độc tính muộn):** **$V_{30\text{Gy}} < 200\text{ mL}$** (nguy cơ Độ 3+ là 5%) hoặc $< 300\text{ mL}$ (10%) | Tối ưu hóa giảm tối đa vùng liều trung bình–cao |
| **Đại tràng Sigma** | $D_{2\%} \le$ liều kê toa; $V_{40\text{Gy}} \le 90\text{ mL}$ | — |
| **Bàng quang (`Bladder`)** | **SFRO 2025:** $D_{2\%} \le$ liều kê toa; **$V_{40\text{Gy}} \le 35\%$** (RTOG 0822: $< 40\%$, $V_{45\text{Gy}} < 15\%$); $V_{60\text{Gy}} < 50\%$<br>**ESTRO 2026:** Tập trung hạn chế **$V_{30\text{–}35\text{Gy}}$** để giảm viêm bàng quang cấp | **$V_{18.5\text{Gy}} < 15\text{ cm}^3$** |
| **Chỏm xương đùi (`Femur_Head`)** | **SFRO 2025:** $D_{\text{mean}} < 30\text{ Gy}$; $V_{50\text{Gy}} < 2\%$<br>**RTOG 0822:** $V_{40\text{Gy}} < 40\%$; $V_{45\text{Gy}} < 15\%$; $D_{\max} < 50\text{ Gy}$ | Giữ liều thấp nhất có thể |
| **Xương chậu / Tủy xương** | **SFRO 2025:** $V_{10\text{Gy}} < 90\%$; $V_{20\text{Gy}} < 75\%$; $V_{40\text{Gy}} < 37\%$ | Quan trọng nhất khi làm TNT |
| **Âm hộ / Sinh dục ngoài nam** | Âm hộ: **$D_{2\%} < 10\text{ Gy}$**; Sinh dục nam: $V_{20\text{Gy}} < 50\%$, $V_{30\text{Gy}} < 35\%$ | Tránh chùm tia đi trực tiếp qua cơ quan sinh dục |

---

## 7. PHÁC ĐỒ & TÍNH LIỀU HÓA TRỊ ĐỒNG THỜI KÈM THEO (TỰ ĐỘNG THEO `BSA`)

### 7.1. Hóa trị đồng thời với Xạ trị dài ngày (LCRT — 5 tuần)
| Phác đồ | Công thức tính liều theo `BSA` | Lịch dùng & Lưu ý tính toán của App |
| :--- | :--- | :--- |
| **Capecitabine uống (Ưu tiên)** | **$825\text{ mg/m}^2$/lần** (hoặc $800\text{ mg/m}^2$ theo PRODIGE 23) $\times$ **2 lần/ngày** (tổng $1600\text{–}1650\text{ mg/m}^2$/ngày) | Uống **5 ngày/tuần** (vào các ngày có xạ trị, uống sau ăn 30 phút, sáng – tối cách nhau 12 giờ) trong suốt 5–5.5 tuần xạ.<br>*App tự động làm tròn liều theo viên $500\text{ mg}$ (và $150\text{ mg}$ nếu có).* |
| **5-FU truyền TM liên tục** | **$225\text{–}250\text{ mg/m}^2$/ngày** | Truyền tĩnh mạch liên tục (qua buồng tiêm/bơm truyền) **5 ngày/tuần** trong 5 tuần xạ trị (SFRO 2025: $250\text{ mg/m}^2$/ngày). |

### 7.2. Cảnh báo an toàn tự động cho App (Red / Yellow Flags)
1. **Suy thận với Capecitabine:** `CrCl 30–50 mL/phút` $\rightarrow$ **Cảnh báo vàng: Giảm 25% liều khởi đầu**; `CrCl < 30 mL/phút` $\rightarrow$ **Cảnh báo đỏ: CHỐNG CHỈ ĐỊNH Capecitabine** (chuyển sang 5-FU).
2. **Độc tính 5-FU / Capecitabine:** Nhắc sàng lọc thiếu hụt **DPD** (nếu triển khai) và cảnh báo **ngừng ngay Capecitabine** nếu có đau thắt ngực / thiếu máu cơ tim cấp, tiêu chảy Độ $\ge 2$, hoặc hội chứng bàn tay–bàn chân nặng.
3. **Bệnh nhân nữ còn tuổi sinh sản:** Luôn bật thẻ nhắc tư vấn **nguy cơ vô sinh và mãn kinh sớm** khi xạ tiểu khung (cân nhắc treo buồng trứng / trữ trứng trước xạ).
4. **Kiểm tra thời điểm mổ:** Tự động tính ngày dự kiến đánh giá MRI tái phân giai đoạn & phẫu thuật TME (**+6 đến +8 tuần** sau ngày kết thúc xạ trị).

[^reirt]: [AIRO GI Study Group — Pattern of care for re-irradiation in locally recurrent rectal cancer (PMC 2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10317862/)
[^pall]: [RAPASH Study — Palliative short-course radiotherapy in rectal cancer (PMC 2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10547409/) & [East Midlands Cancer Alliance Rectal RT Protocol 2024](https://eastmidlandscanceralliance.nhs.uk/images/EMCP_-_2-18_-_Radiotherapy_Protocol_For_The_Management_of_Rectal_Cancer.pdf)
