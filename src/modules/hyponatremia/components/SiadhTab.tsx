import { useState } from 'react';
import {
  AlertOctagon,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  HeartHandshake,
  Pill,
  Ribbon,
  RotateCcw,
} from 'lucide-react';
import { formatViNumber, parseClinicalNumber } from '../../../utils/format';
import { calculateFurstRatio } from '../calculations';

interface SiadhTabProps {
  currentNaInput: string;
}

export function SiadhTab({ currentNaInput }: SiadhTabProps) {
  const [uNa, setUNa] = useState('');
  const [uK, setUK] = useState('');
  const [sNa, setSNa] = useState('');
  const [uOsm, setUOsm] = useState('');

  const parsedUNa = parseClinicalNumber(uNa);
  const parsedUK = parseClinicalNumber(uK);
  const parsedSNa = parseClinicalNumber(sNa);
  const parsedUOsm = parseClinicalNumber(uOsm);

  const furstResult =
    parsedUNa !== null && parsedUK !== null && parsedSNa !== null
      ? calculateFurstRatio(parsedUNa, parsedUK, parsedSNa, parsedUOsm)
      : null;

  const hasTab1Na = parseClinicalNumber(currentNaInput) !== null;

  return (
    <div className="space-y-5">
      {/* 1. MANDATORY PREREQUISITES */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Bước 0 · Nguyên tắc bắt buộc trước khi điều trị SIADH
            </span>
            <h2 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-50">
              Xác nhận chẩn đoán &amp; loại trừ nguyên nhân giả SIADH
            </h2>
          </div>
        </div>

        <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
            <span>
              <strong>Xác nhận đẳng thể tích:</strong> Không dấu mất nước (loại trừ RSWS do Cisplatin), không phù/cổ chướng.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
            <span>
              <strong>Loại trừ suy thượng thận &amp; suy giáp nặng:</strong> Đặc biệt ở bệnh nhân đang hoặc đã dùng{' '}
              <strong className="text-rose-700 dark:text-rose-400">
                thuốc miễn dịch (ICI)
              </strong>{' '}
              → bắt buộc kiểm tra <strong>Cortisol máu sáng (8h)</strong> và TSH/FT4.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
            <span>
              <strong>Rà soát &amp; ngừng thuốc nghi ngờ (nếu có thể):</strong> Lợi tiểu{' '}
              <strong>thiazide</strong>, <strong>SSRI</strong>, <strong>carbamazepine</strong>,{' '}
              <strong>vinca alkaloids</strong> (vincristine, vinblastine), cyclophosphamide...
            </span>
          </li>
          <li className="flex items-start gap-2.5 rounded-xl border border-teal-200/80 bg-teal-50/70 p-3 dark:border-teal-900/70 dark:bg-teal-950/30">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
            <span className="font-medium text-teal-950 dark:text-teal-100">
              <strong>Điều trị nguyên nhân nền</strong> (kiểm soát khối u, điều trị nhiễm trùng phổi/CNS, kiểm soát đau và buồn nôn) là biện pháp căn bản nhất.
            </span>
          </li>
        </ul>
      </section>

      {/* 2. STEP 1: FLUID RESTRICTION + FURST RATIO MINI-CALCULATOR */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-400">
            <Droplets className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold tracking-wider text-sky-700 uppercase dark:text-sky-400">
              Bước 1 · Điều trị đầu tay (Không có triệu chứng nặng)
            </span>
            <h2 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-50">
              Hạn chế dịch (Fluid Restriction — FR)
            </h2>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Clinical Rules */}
          <div className="space-y-2.5 text-xs text-slate-700 lg:col-span-5 dark:text-slate-300">
            <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3 dark:border-sky-900/60 dark:bg-sky-950/30">
              <p className="font-bold text-sky-900 dark:text-sky-200">Mức hạn chế dịch khuyến nghị:</p>
              <ul className="num-tabular mt-1.5 space-y-1 text-xs leading-relaxed">
                <li>
                  • Khởi đầu chuẩn: <strong>≤ 1.000 mL/ngày</strong> (hoặc thấp hơn{' '}
                  <strong>500 mL</strong> so với lượng nước tiểu 24h).
                </li>
                <li>
                  • Hạn chế chặt: <strong>≤ 500 mL/ngày</strong> nếu cần hoặc khi Tỷ số Furst 0,5–1,0.
                </li>
                <li>• Bao gồm toàn bộ nước uống, canh/súp và dịch truyền pha thuốc.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="font-bold text-slate-800 dark:text-slate-200">
                Ngưỡng diễn giải Tỷ số Furst = (U<sub>Na</sub> + U<sub>K</sub>) / S<sub>Na</sub>:
              </p>
              <ul className="num-tabular mt-1.5 space-y-1 text-[11px]">
                <li className="text-emerald-700 dark:text-emerald-400">
                  • <strong>&lt; 0,5:</strong> Hạn chế dịch ≤ 1.000 mL/ngày.
                </li>
                <li className="text-amber-700 dark:text-amber-400">
                  • <strong>0,5 – 1,0:</strong> Hạn chế dịch chặt ≤ 500 mL/ngày.
                </li>
                <li className="text-red-700 dark:text-red-400">
                  • <strong>&gt; 1,0</strong> (hoặc <strong>U<sub>osm</sub> &gt; 500 mOsm/kg</strong>): Khả năng cao thất bại → Chuyển sớm sang Bước 2.
                </li>
              </ul>
            </div>
          </div>

          {/* Interactive Furst Ratio Mini-Calculator */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
                <Calculator className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                Tính nhanh Tỷ số Furst (nếu có điện giải niệu)
              </h3>
              <div className="flex items-center gap-1.5">
                {hasTab1Na && (
                  <button
                    type="button"
                    onClick={() => setSNa(currentNaInput)}
                    className="rounded-md border border-teal-300 bg-teal-50 px-2 py-1 text-[10px] font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                  >
                    Lấy SNa từ Tab 1 ({currentNaInput})
                  </button>
                )}
                {(uNa || uK || sNa || uOsm) && (
                  <button
                    type="button"
                    onClick={() => {
                      setUNa('');
                      setUK('');
                      setSNa('');
                      setUOsm('');
                    }}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Xóa
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Na⁺ niệu (U<sub>Na</sub>)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={uNa}
                  onChange={(e) => setUNa(e.target.value)}
                  placeholder="mmol/L"
                  className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-900 placeholder:font-normal focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  K⁺ niệu (U<sub>K</sub>)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={uK}
                  onChange={(e) => setUK(e.target.value)}
                  placeholder="mmol/L"
                  className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-900 placeholder:font-normal focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  Na⁺ máu (S<sub>Na</sub>)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={sNa}
                  onChange={(e) => setSNa(e.target.value)}
                  placeholder="mmol/L"
                  className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-900 placeholder:font-normal focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  U<sub>osm</sub> (tùy chọn)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={uOsm}
                  onChange={(e) => setUOsm(e.target.value)}
                  placeholder="mOsm/kg"
                  className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-900 placeholder:font-normal focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            {furstResult ? (
              <div
                className={`mt-3 rounded-xl border p-3 ${
                  furstResult.category === 'likely_failure'
                    ? 'border-red-300 bg-red-50/90 text-red-950 dark:border-red-800 dark:bg-red-950/45 dark:text-red-100'
                    : furstResult.category === 'strict_restriction'
                      ? 'border-amber-300 bg-amber-50/90 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
                      : 'border-emerald-300 bg-emerald-50/90 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-extrabold">{furstResult.title}</span>
                  <span className="num-tabular text-lg font-extrabold">
                    Furst = {formatViNumber(furstResult.ratio, 2)}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed opacity-90">
                  {furstResult.recommendation}
                </p>
              </div>
            ) : (
              <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
                Nhập đủ U<sub>Na</sub>, U<sub>K</sub> và S<sub>Na</sub> để đánh giá khả năng đáp ứng với hạn chế dịch.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 3. STEP 2: SPECIFIC PHARMACOTHERAPY */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-400">
            <Pill className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold tracking-wider text-indigo-700 uppercase dark:text-indigo-400">
              Bước 2 · Điều trị thuốc đặc hiệu
            </span>
            <h2 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-50">
              Khi thất bại sau 24–48h hạn chế dịch hoặc không thể hạn chế dịch
            </h2>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {/* Oral Urea */}
          <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-900/70 dark:bg-emerald-950/20">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-emerald-950 dark:text-emerald-200">
                1. Urea đường uống
              </h3>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-900/80 dark:text-emerald-200">
                Ưu tiên hàng đầu ESE/ERA
              </span>
            </div>
            <p className="num-tabular mt-2 text-sm font-extrabold text-slate-900 dark:text-slate-100">
              15–30 g/ngày <span className="text-xs font-semibold text-slate-500">(tối đa 60 g/ngày)</span>
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Pha vào nước trái cây / nước có vị cho dễ uống. Tăng bài niệu thẩm thấu an toàn,{' '}
              <strong>rất ít nguy cơ bù quá mức (ODS)</strong>, dùng được kéo dài.
            </p>
          </div>

          {/* Tolvaptan */}
          <div className="rounded-xl border-2 border-rose-300 bg-white p-4 dark:border-rose-900/80 dark:bg-slate-900/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-50">
                2. Tolvaptan (Kháng thụ thể V2)
              </h3>
              <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                Theo dõi sát ODS
              </span>
            </div>
            <p className="num-tabular mt-2 text-sm font-extrabold text-slate-900 dark:text-slate-100">
              Khởi đầu liều thấp: 7,5 mg/ngày{' '}
              <span className="block text-xs font-semibold text-rose-700 dark:text-rose-400">
                (hoặc 3,75 mg/ngày nếu nguy cơ ODS cao / Na⁺ &lt; 120 mmol/L)
              </span>
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Uống vào <strong>buổi sáng</strong> (tránh tiểu đêm và dễ theo dõi Na⁺ ban ngày).
            </p>

            {/* RED WARNING BOX */}
            <div className="mt-2.5 rounded-lg border-2 border-red-400 bg-red-50 p-2.5 text-xs text-red-950 dark:border-red-700 dark:bg-red-950/60 dark:text-red-100">
              <div className="flex items-start gap-2">
                <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                <div className="leading-snug">
                  <strong className="uppercase">Cảnh báo đỏ:</strong>{' '}
                  <strong>KHÔNG hạn chế dịch đồng thời trong 24 giờ đầu</strong> dùng tolvaptan (để bệnh nhân uống tự do theo cơn khát); kiểm tra lại Na⁺ máu sau{' '}
                  <strong className="num-tabular">6–8 giờ và 24 giờ</strong>; thận trọng / tránh ở bệnh nhân <strong>bệnh gan</strong>.
                </div>
              </div>
            </div>
          </div>

          {/* Empagliflozin */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                3. Empagliflozin (Ức chế SGLT2)
              </h3>
              <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                Cập nhật mới
              </span>
            </div>
            <p className="num-tabular mt-2 text-sm font-extrabold text-slate-900 dark:text-slate-100">
              25 mg uống 1 lần/ngày
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Thường phối hợp hạn chế dịch nhẹ hơn (<span className="num-tabular font-semibold">1,0–1,5 L/ngày</span>). Thúc đẩy thải nước tự do qua glucose niệu, ít gây tăng Na⁺ quá nhanh.
            </p>
          </div>

          {/* Loop Diuretic + Oral NaCl */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                4. Lợi tiểu quai + Muối NaCl uống
              </h3>
              <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Khi không có Urea / Tolvaptan
              </span>
            </div>
            <p className="num-tabular mt-2 text-sm font-extrabold text-slate-900 dark:text-slate-100">
              Furosemide 20–40 mg mỗi 12–24h + NaCl uống 3–5 g/ngày
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Lợi tiểu quai làm giảm cô đặc nước tiểu vùng tủy thận, kết hợp bổ sung muối uống để tăng đào thải nước tự do.{' '}
              <strong className="text-amber-700 dark:text-amber-400">
                Chú ý theo dõi sát K⁺ máu
              </strong>{' '}
              để tránh hạ Kali.
            </p>
          </div>
        </div>
      </section>

      {/* 4. ONCOLOGY-SPECIFIC SIADH NOTES */}
      <section className="rounded-2xl border-2 border-purple-200 bg-purple-50/50 p-4 shadow-xs sm:p-5 dark:border-purple-900/70 dark:bg-purple-950/25">
        <div className="flex items-center gap-2.5 border-b border-purple-200/70 pb-3 dark:border-purple-900/50">
          <Ribbon className="h-5 w-5 text-purple-700 dark:text-purple-400" />
          <h2 className="text-base font-extrabold text-purple-950 dark:text-purple-100">
            Lưu ý đặc thù SIADH ở bệnh nhân Ung thư
          </h2>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          <div className="rounded-xl border border-purple-200 bg-white/90 p-3.5 dark:border-purple-900/60 dark:bg-slate-900/75">
            <h3 className="text-xs font-extrabold tracking-wide text-purple-800 uppercase dark:text-purple-300">
              Bệnh nhân cần truyền dịch hóa trị (Cisplatin, Cyclophosphamide...)
            </h3>
            <ul className="num-tabular mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <li>
                • <strong>Không thể áp dụng hạn chế dịch</strong> vì phác đồ hóa trị bắt buộc bù nước chống độc thận/bàng quang.
              </li>
              <li>
                • <strong>Na⁺ 120–129 mmol/L:</strong> Cân nhắc khởi trị sớm{' '}
                <strong>Tolvaptan liều thấp (7,5 mg/ngày)</strong> hoặc{' '}
                <strong>Urea đường uống</strong> để nâng ổn định Na⁺ mà không phải trì hoãn hóa trị.
              </li>
              <li>
                • <strong>Na⁺ &lt; 120 mmol/L:</strong> Xử trí <strong>NaCl 3%</strong> ổn định trong{' '}
                <strong>24–48 giờ trước</strong> khi bắt đầu truyền hóa chất.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-purple-200 bg-white/90 p-3.5 dark:border-purple-900/60 dark:bg-slate-900/75">
            <h3 className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-purple-800 uppercase dark:text-purple-300">
              <HeartHandshake className="h-4 w-4" />
              Chăm sóc giảm nhẹ (Palliative Care)
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Ưu tiên <strong>cải thiện triệu chứng và chất lượng sống</strong>. Tránh áp dụng hạn chế dịch khắt khe gây khát khó chịu kéo dài cho người bệnh giai đoạn cuối; cá thể hóa mục tiêu điều trị theo triệu chứng thực tế (lú lẫn, buồn nôn, mệt mỏi).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
