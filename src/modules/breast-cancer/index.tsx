import { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Dna,
  GraduationCap,
  Pill,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { TopicQuizTab } from '../../components/quiz/TopicQuizTab';
import { MolecularStagingTab } from './components/MolecularStagingTab';
import { OverviewScreeningTab } from './components/OverviewScreeningTab';
import { SpecialSafetyTab } from './components/SpecialSafetyTab';
import { TreatmentTab } from './components/TreatmentTab';
import { TrialsTab } from './components/TrialsTab';
import type { BreastTabId } from './types';

interface TabDef {
  id: BreastTabId;
  label: string;
  mobileLabel: string;
  icon: typeof BookOpen;
}

const TABS: TabDef[] = [
  {
    id: 'overview',
    label: 'Tổng Quan & Tầm Soát',
    mobileLabel: 'Tổng quan',
    icon: BookOpen,
  },
  {
    id: 'molecular_staging',
    label: 'Phân Giai Đoạn AJCC 8 & Gen',
    mobileLabel: 'TNM & Gen',
    icon: Dna,
  },
  {
    id: 'treatment',
    label: 'Điều Trị GĐ 0 → IV',
    mobileLabel: 'Điều trị',
    icon: Pill,
  },
  {
    id: 'trials',
    label: '6 Nhóm Nghiên Cứu',
    mobileLabel: 'Nghiên cứu',
    icon: BarChart3,
  },
  {
    id: 'special_safety',
    label: 'Thể Đặc Biệt, ILD & VN',
    mobileLabel: 'Đặc biệt',
    icon: ShieldCheck,
  },
  {
    id: 'quiz',
    label: 'Ôn Tập (10 Câu)',
    mobileLabel: 'Ôn tập',
    icon: GraduationCap,
  },
];

export function BreastCancerModule() {
  const [activeTab, setActiveTab] = useState<BreastTabId>('overview');

  return (
    <div className="space-y-4 pb-16 lg:pb-6">
      {/* TOPIC HEADER */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-900 dark:bg-rose-950 dark:text-rose-300">
              Tổng quan Ung thư · Tuyến vú (71 tài liệu)
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              NCCN v2.2026 &amp; Screening v2.2025 · ASTRO 2024 · AJCC 8th · Hội thảo QT UT vú 2026 BV K
            </span>
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            Ung thư vú{' '}
            <span className="text-base font-semibold text-slate-400 sm:text-lg dark:text-slate-500">
              (Breast Cancer — Cập nhật 2026)
            </span>
          </h1>
        </div>
      </header>

      {/* ALWAYS-VISIBLE CLINICAL SAFETY STRIP */}
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-2xl border-2 border-rose-400/90 bg-rose-50/90 px-3.5 py-3 text-rose-950 shadow-2xs dark:border-rose-500/60 dark:bg-rose-950/40 dark:text-rose-100"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
        <p className="num-tabular text-xs leading-relaxed font-medium">
          <strong className="font-extrabold text-rose-900 uppercase dark:text-rose-300">
            CHỐT AN TOÀN UNG THƯ VÚ:
          </strong>{' '}
          <strong>(1) ILD do T-DXd:</strong> Tạm ngưng ngay từ <strong>Độ 1</strong>, <strong>NGỪNG VĨNH VIỄN từ Độ ≥2</strong> ·{' '}
          <strong>(2) CẤM</strong> AI đơn trị ở <strong>nam giới</strong> (phải kèm GnRH), <strong>CẤM</strong> phối hợp đồng thời Olaparib + CDK4/6i, <strong>CẤM</strong> xạ trị/BCS ở <em>TP53</em> &amp; IBC <em>T4d</em> ·{' '}
          <strong>(3) Thai kỳ:</strong> CẤM MRI Gadolinium, thuốc nhuộm xanh, hóa trị quý 1 &amp; toàn bộ kháng HER2/ET/xạ trị!
        </p>
      </div>

      {/* 6-TAB NAVIGATION BAR (Desktop & Tablet — Hidden on Mobile < sm) */}
      <nav
        aria-label="Các mục Tổng quan Ung thư vú"
        className="hidden gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs sm:grid sm:grid-cols-6 dark:border-slate-800 dark:bg-[#111827]"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-center text-xs font-bold transition ${
                active
                  ? 'bg-rose-600 text-white shadow-xs dark:bg-rose-500 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-slate-100'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="hidden xl:inline">{tab.label}</span>
              <span className="xl:hidden">{tab.mobileLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* ACTIVE TAB VIEW */}
      <div className="min-w-0">
        {activeTab === 'overview' && <OverviewScreeningTab />}
        {activeTab === 'molecular_staging' && <MolecularStagingTab />}
        {activeTab === 'treatment' && <TreatmentTab />}
        {activeTab === 'trials' && <TrialsTab />}
        {activeTab === 'special_safety' && <SpecialSafetyTab />}
        {activeTab === 'quiz' && (
          <TopicQuizTab
            topicId="breast-cancer"
            topicTitle="Tổng quan Ung thư vú (2026)"
            accent="rose"
          />
        )}
      </div>

      {/* MOBILE STICKY BOTTOM QUICK-TAB NAV (< sm) */}
      <nav
        aria-label="Điều hướng nhanh 6 mục Ung thư vú"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-1.5 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden dark:border-slate-800 dark:bg-[#0f172a]/95"
      >
        <div className="grid grid-cols-6 gap-0.5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[9.5px] font-bold transition ${
                  active
                    ? 'bg-rose-50 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="max-w-full truncate px-0.5">
                  {tab.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default BreastCancerModule;
