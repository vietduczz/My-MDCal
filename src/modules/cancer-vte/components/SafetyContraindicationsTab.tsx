import {
  AlertOctagon,
  AlertTriangle,
  Ban,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { ANTICOAGULANT_CONTRA_TABLE } from '../constants';

export function SafetyContraindicationsTab() {
  return (
    <div className="space-y-5">
      {/* 1. ALL 6 MANDATORY RED-FLAG ALERTS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <ShieldAlert className="h-5 w-5 text-red-600 dark:text-red-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              6 Quy Tắc Cảnh Báo An Toàn Bắt Buộc (NCCN 1.2026 · ESMO · BYT)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Các chốt chặn an toàn tự động kích hoạt khi kê đơn chống đông ở bệnh nhân Ung thư.
            </p>
          </div>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-start gap-2.5 rounded-xl border border-red-200 border-l-4 border-l-red-600 bg-red-50/75 p-3.5 text-red-950 dark:border-red-900 dark:border-l-red-500 dark:bg-red-950/40 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <strong className="uppercase">ALERT 1 — Khóa DOAC ở u GI trên, suy thận/suy gan nặng, APS, PLT &lt; 50:</strong>
              <p className="mt-1 leading-relaxed">
                Khóa hoặc cảnh báo đỏ đối với Rivaroxaban/Edoxaban/Dabigatran khi bệnh nhân có <strong>u dạ dày–thực quản/đường tiêu hóa chưa cắt</strong> (nguy cơ xuất huyết tiêu hóa nặng), <strong>CrCl &lt; 30 mL/phút</strong>, <strong>Child-Pugh B/C (AST/ALT &gt; 3× ULN)</strong>, <strong>APS</strong> hoặc <strong>tiểu cầu &lt; 50 G/L</strong> → Chuyển sang <strong>LMWH / UFH</strong> (hoặc Warfarin cho APS).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 border-l-4 border-l-amber-500 bg-amber-50/75 p-3.5 text-amber-950 dark:border-amber-900 dark:border-l-amber-400 dark:bg-amber-950/35 dark:text-amber-100">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <strong className="uppercase">ALERT 2 — Bẫy D-dimer ở bệnh nhân Ung thư (ESMO 2023 [I, A]):</strong>
              <p className="mt-1 leading-relaxed">
                <strong>KHÔNG dùng D-dimer</strong> để loại trừ DVT/PE ở bệnh nhân ung thư vì dương tính giả rất cao — đi thẳng vào <strong>Siêu âm Duplex có nghiệm pháp ấn (CUS)</strong> cho DVT hoặc <strong>CTPA</strong> cho PE.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-red-200 border-l-4 border-l-red-600 bg-red-50/75 p-3.5 text-red-950 dark:border-red-900 dark:border-l-red-500 dark:bg-red-950/40 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <strong className="uppercase">ALERT 3 — Giảm tiểu cầu do hóa trị &amp; Quy tắc 50 / 25 G/L (NCCN VTE-F):</strong>
              <p className="num-tabular mt-1 leading-relaxed">
                Khi <strong>PLT &lt; 50 G/L</strong>: khóa toàn bộ DOAC và dự phòng thường quy. Với điều trị cấp: <strong>PLT 25–50 G/L</strong> → giảm 50% Enoxaparin (<strong>0,5 mg/kg × 2</strong>) nếu nguy cơ tái phát thấp, hoặc liều đủ + truyền TC giữ <strong>≥ 50 G/L</strong> nếu nguy cơ cao; <strong>PLT &lt; 25 G/L</strong> → <strong>TẠM NGỪNG hẳn chống đông</strong>.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-red-200 border-l-4 border-l-red-600 bg-red-50/75 p-3.5 text-red-950 dark:border-red-900 dark:border-l-red-500 dark:bg-red-950/40 dark:text-red-100">
            <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <strong className="uppercase">ALERT 4 — Gây tê trục thần kinh / Chọc dò tủy sống:</strong>
              <p className="num-tabular mt-1 leading-relaxed">
                Trì hoãn chọc hoặc rút catheter <strong>≥ 12 giờ</strong> sau liều dự phòng LMWH và <strong>≥ 24 giờ</strong> sau liều điều trị LMWH; chỉ tiêm lại sớm nhất <strong>4 giờ</strong> sau rút catheter. Khóa tuyệt đối DOAC, Fondaparinux và Enoxaparin &gt; 40 mg/ngày khi đang lưu catheter.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 border-l-4 border-l-amber-500 bg-amber-50/75 p-3.5 text-amber-950 dark:border-amber-900 dark:border-l-amber-400 dark:bg-amber-950/35 dark:text-amber-100">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <strong className="uppercase">ALERT 5 — Sàng lọc HIT &amp; Rút lưới lọc IVC:</strong>
              <p className="num-tabular mt-1 leading-relaxed">
                Khi dùng Heparin/LMWH: kiểm tra <strong>tiểu cầu mỗi 2–3 ngày trong 14 ngày đầu</strong>; nếu <strong>4T ≥ 4</strong> → ngừng mọi nguồn Heparin ngay (kể cả tráng catheter) và <strong>KHÔNG dùng Warfarin</strong> khi PLT chưa hồi phục <strong>≥ 150 G/L</strong>. Nếu đặt lưới lọc IVC → đánh giá rút ngay khi hết chống chỉ định chống đông.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-sky-200 border-l-4 border-l-sky-500 bg-sky-50/75 p-3.5 text-sky-950 dark:border-sky-900 dark:border-l-sky-400 dark:bg-sky-950/35 dark:text-sky-100">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
            <div>
              <strong className="uppercase">ALERT 6 — Thận trọng cân nặng cực đoan &amp; Chăm sóc giảm nhẹ (NCCN 1.2026):</strong>
              <p className="num-tabular mt-1 leading-relaxed">
                Thận trọng khi dùng DOAC ở bệnh nhân <strong>&lt; 50 kg</strong> (tránh Apixaban dự phòng nếu &lt; 40 kg), rà soát kỹ tương tác thuốc ung thư (<strong>CYP3A4 / P-gp</strong>), và <strong>cân nhắc ngừng chống đông ở giai đoạn cuối đời / chăm sóc giảm nhẹ</strong> khi gánh nặng tiêm hoặc nguy cơ chảy máu vượt quá lợi ích.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GENERAL ABSOLUTE & RELATIVE CONTRAINDICATIONS + IPC/GCS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Ban className="h-5 w-5 text-red-600 dark:text-red-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Chống chỉ định chung mọi thuốc chống đông &amp; Dự phòng cơ học (NCCN VTE-A/D/E)
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3.5 text-xs md:grid-cols-2">
          <div className="rounded-xl border border-red-200 bg-red-50/55 p-3.5 dark:border-red-900/70 dark:bg-red-950/30">
            <strong className="text-red-800 uppercase dark:text-red-300">
              Chống chỉ định TUYỆT ĐỐI (Khóa thuốc → IPC / IVC filter):
            </strong>
            <ul className="mt-2 space-y-1.5 leading-relaxed text-slate-800 dark:text-slate-200">
              <li>• <strong>Chảy máu nặng đang hoạt động:</strong> truyền &gt; 2 ĐV HCL, giảm Hb ≥ 2 g/dL, XH nội sọ/tủy sống, loét dạ dày–tá tràng đang chảy máu.</li>
              <li>• <strong>Thủ thuật trục thần kinh:</strong> đang lưu catheter ngoài màng cứng/tủy sống hoặc chưa đủ thời gian ngừng an toàn.</li>
              <li>• <strong>Quá mẫn đã biết:</strong> dị ứng Heparin, sản phẩm từ lợn, hoặc HIT cấp/mới xảy ra (với mọi Heparin).</li>
              <li>• <strong>Rối loạn đông máu xuất huyết nặng</strong> chưa bù yếu tố (Hemophilia, von Willebrand, suy gan/thận nặng kèm RL đông máu).</li>
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/55 p-3.5 dark:border-amber-900/70 dark:bg-amber-950/30">
            <strong className="text-amber-900 uppercase dark:text-amber-300">
              Chống chỉ định TƯƠNG ĐỐI / Thận trọng:
            </strong>
            <ul className="mt-2 space-y-1.5 leading-relaxed text-slate-800 dark:text-slate-200">
              <li>• Chảy máu mạn tính có ý nghĩa lâm sàng &gt; 48 giờ; giảm tiểu cầu &lt; 30–50 G/L (BYT lưu ý từ &lt; 100 G/L).</li>
              <li>• Mới phẫu thuật lớn nguy cơ chảy máu cao (sọ não, tủy sống, XH nội nhãn).</li>
              <li>• THA nặng chưa kiểm soát (<strong>&gt; 180/110 mmHg</strong>) hoặc nguy cơ té ngã cao.</li>
              <li>• U não / di căn não giàu mạch (melanoma, thận, tuyến giáp, choriocarcinoma — hội chẩn &amp; theo dõi sát).</li>
              <li>• Đang dùng chống ngưng tập tiểu cầu kép/kéo dài (xét giảm bớt nếu không bắt buộc).</li>
            </ul>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-slate-100">
            Chống chỉ định Dự phòng cơ học (IPC / GCS — NCCN VTE-A):
          </strong>{' '}
          <strong>Tuyệt đối:</strong> DVT cấp chưa dùng chống đông (IPC/GCS), suy động mạch chi dưới nặng (GCS).{' '}
          <strong>Tương đối:</strong> Khối máu tụ lớn, loét/vết thương da vùng chi dưới, suy động mạch nhẹ hoặc bệnh thần kinh ngoại biên (GCS).
        </div>
      </section>

      {/* 3. PER-CLASS ANTICOAGULANT CONTRAINDICATION MATRIX */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <h2 className="mb-3.5 border-b border-slate-100 pb-3 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-slate-50">
          Bảng chống chỉ định riêng theo từng nhóm thuốc chống đông
        </h2>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <th className="w-48 rounded-tl-xl px-3 py-3">Nhóm thuốc</th>
                <th className="px-3 py-3 text-red-700 dark:text-red-400">
                  Chống chỉ định TUYỆT ĐỐI (Khóa thuốc)
                </th>
                <th className="rounded-tr-xl px-3 py-3 text-amber-800 dark:text-amber-300">
                  Chống chỉ định TƯƠNG ĐỐI / Thận trọng
                </th>
              </tr>
            </thead>
            <tbody className="num-tabular divide-y divide-slate-100 dark:divide-slate-800">
              {ANTICOAGULANT_CONTRA_TABLE.map((row) => (
                <tr key={row.drugClass} className="align-top">
                  <td className="px-3 py-3 font-extrabold text-slate-900 dark:text-slate-100">
                    {row.drugClass}
                  </td>
                  <td className="px-3 py-3 whitespace-pre-line leading-relaxed text-red-950 dark:text-red-200">
                    {row.absolute}
                  </td>
                  <td className="px-3 py-3 whitespace-pre-line leading-relaxed text-slate-700 dark:text-slate-300">
                    {row.relative}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="num-tabular space-y-3 md:hidden">
          {ANTICOAGULANT_CONTRA_TABLE.map((row) => (
            <div
              key={row.drugClass}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/50"
            >
              <strong className="text-sm text-slate-900 dark:text-slate-100">
                {row.drugClass}
              </strong>
              <div className="mt-2 rounded-lg bg-red-50/80 p-2 text-red-950 dark:bg-red-950/35 dark:text-red-200">
                <span className="block text-[10px] font-extrabold uppercase">
                  Tuyệt đối (Khóa thuốc):
                </span>
                <p className="mt-0.5 whitespace-pre-line leading-relaxed">
                  {row.absolute}
                </p>
              </div>
              <div className="mt-2 rounded-lg bg-amber-50/75 p-2 text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                <span className="block text-[10px] font-extrabold uppercase">
                  Tương đối / Thận trọng:
                </span>
                <p className="mt-0.5 whitespace-pre-line leading-relaxed">
                  {row.relative}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
