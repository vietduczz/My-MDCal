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
import { SafetyVietnamTab } from './components/SafetyVietnamTab';
import { TreatmentTab } from './components/TreatmentTab';
import { TrialsTab } from './components/TrialsTab';
import type { NsclcTabId } from './types';

interface TabDef {
  id: NsclcTabId;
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
    label: 'Phân Tử & TNM 8–9',
    mobileLabel: 'Gen & TNM',
    icon: Dna,
  },
  {
    id: 'treatment',
    label: 'Điều Trị GĐ I → IV',
    mobileLabel: 'Điều trị',
    icon: Pill,
  },
  {
    id: 'trials',
    label: '6 Bảng Nghiên Cứu',
    mobileLabel: 'Nghiên cứu',
    icon: BarChart3,
  },
  {
    id: 'safety_vn',
    label: 'Độc Tính & VN (BHYT)',
    mobileLabel: 'An toàn',
    icon: ShieldCheck,
  },
  {
    id: 'quiz',
    label: 'Ôn Tập (10 Câu)',
    mobileLabel: 'Ôn tập',
    icon: GraduationCap,
  },
];

export function NsclcModule() {
  const [activeTab, setActiveTab] = useState<NsclcTabId>('overview');

  return (
    <div className="space-y-4 pb-16 lg:pb-6">
      {/* TOPIC HEADER */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
              Tổng quan Ung thư · Phổi (NSCLC All-in-One)
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              NCCN v5.2026 &amp; Screening v1.2026 · ESMO/ASCO 2025 · AJCC 8–9 · 41 tài liệu nguồn &amp; Thực hành VN
            </span>
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            Ung thư Phổi Không Tế Bào Nhỏ — NSCLC{' '}
            <span className="text-base font-semibold text-slate-400 sm:text-lg dark:text-slate-500">
              (2025–2026)
            </span>
          </h1>
        </div>
      </header>

      {/* ALWAYS-VISIBLE CLINICAL SAFETY STRIP */}
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-2xl border-2 border-emerald-400/90 bg-emerald-50/90 px-3.5 py-3 text-emerald-950 shadow-2xs dark:border-emerald-500/60 dark:bg-emerald-950/40 dark:text-emerald-100"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
        <p className="num-tabular text-xs leading-relaxed font-medium">
          <strong className="font-extrabold text-emerald-900 uppercase dark:text-emerald-300">
            CHỐT AN TOÀN NSCLC:
          </strong>{' '}
          <strong>(1) CẤM đơn trị ICI</strong> khi chưa loại trừ <em>EGFR/ALK</em> (và tránh Osimertinib <strong>≤ 3 tháng</strong> sau ICI — nguy cơ DILD nặng) ·{' '}
          <strong>(2) CẤM</strong> 54–60 Gy/3 fx ở u trung tâm; <strong>CẤM</strong> PORT thường quy ở R0 N0–N2; <strong>CẤM</strong> Pemetrexed &amp; Bevacizumab ở K vảy (LUSC) ·{' '}
          <strong>(3) Hóa–Miễn dịch:</strong> ưu tiên truyền <strong>trước 15:00</strong> (Chronotherapy HR OS 0,45) · <strong>KHÔNG</strong> đổi thuốc cùng cơ chế khi kháng!
        </p>
      </div>

      {/* 6-TAB NAVIGATION BAR (Desktop & Tablet — Hidden on Mobile < sm) */}
      <nav
        aria-label="Các mục Tổng quan NSCLC"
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
                  ? 'bg-emerald-600 text-white shadow-xs dark:bg-emerald-400 dark:text-slate-950'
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
        {activeTab === 'safety_vn' && <SafetyVietnamTab />}
        {activeTab === 'quiz' && (
          <TopicQuizTab
            topicId="nsclc"
            topicTitle="Ung thư Phổi Không Tế Bào Nhỏ (NSCLC)"
            accent="emerald"
          />
        )}
      </div>

      {/* MOBILE STICKY BOTTOM QUICK-TAB NAV (< sm) */}
      <nav
        aria-label="Điều hướng nhanh 6 mục NSCLC"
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
                    ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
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

export default NsclcModule;
