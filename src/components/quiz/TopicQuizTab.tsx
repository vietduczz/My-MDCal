import { useEffect, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Filter,
  GraduationCap,
  HelpCircle,
  RefreshCw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  getCachedTopicQuizBank,
  loadTopicQuizBank,
} from '../../quiz/banks';
import { buildQuizSession, gradeQuestion } from '../../quiz/engine';
import type {
  GradedAnswer,
  QuizAccent,
  QuizQuestion,
  TopicQuizBank,
  UserAnswerValue,
} from '../../quiz/types';

interface TopicQuizTabProps {
  topicId: string;
  topicTitle: string;
  accent?: QuizAccent;
}

type QuizStudyMode = 'instant' | 'exam';

function getAccentPalette(accent: QuizAccent) {
  switch (accent) {
    case 'amber':
      return {
        heroBg:
          'border-amber-200 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/40 dark:border-amber-500/30 dark:from-amber-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-amber-600 text-white shadow-sm shadow-amber-600/25 dark:bg-amber-400 dark:text-slate-950',
        primaryBtn:
          'bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300',
        progressFill: 'bg-amber-600 dark:bg-amber-400',
        selectedOption:
          'border-amber-500 bg-amber-50 text-amber-950 ring-2 ring-amber-400/40 dark:border-amber-400 dark:bg-amber-950/45 dark:text-amber-100',
        badge:
          'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200',
      };
    case 'indigo':
      return {
        heroBg:
          'border-indigo-200 bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/40 dark:border-indigo-500/30 dark:from-indigo-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-indigo-600 text-white shadow-sm shadow-indigo-600/25 dark:bg-indigo-400 dark:text-slate-950',
        primaryBtn:
          'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-400 dark:text-slate-950 dark:hover:bg-indigo-300',
        progressFill: 'bg-indigo-600 dark:bg-indigo-400',
        selectedOption:
          'border-indigo-500 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-400/40 dark:border-indigo-400 dark:bg-indigo-950/45 dark:text-indigo-100',
        badge:
          'bg-indigo-100 text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-200',
      };
    case 'rose':
      return {
        heroBg:
          'border-rose-200 bg-gradient-to-br from-rose-50/90 via-white to-orange-50/35 dark:border-rose-500/30 dark:from-rose-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-rose-600 text-white shadow-sm shadow-rose-600/25 dark:bg-rose-500 dark:text-white',
        primaryBtn:
          'bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-500 dark:text-white dark:hover:bg-rose-400',
        progressFill: 'bg-rose-600 dark:bg-rose-500',
        selectedOption:
          'border-rose-500 bg-rose-50 text-rose-950 ring-2 ring-rose-400/40 dark:border-rose-400 dark:bg-rose-950/45 dark:text-rose-100',
        badge:
          'bg-rose-100 text-rose-900 dark:bg-rose-500/20 dark:text-rose-200',
      };
    case 'emerald':
      return {
        heroBg:
          'border-emerald-200 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/40 dark:border-emerald-500/30 dark:from-emerald-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-emerald-600 text-white shadow-sm shadow-emerald-600/25 dark:bg-emerald-400 dark:text-slate-950',
        primaryBtn:
          'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300',
        progressFill: 'bg-emerald-600 dark:bg-emerald-400',
        selectedOption:
          'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-400/40 dark:border-emerald-400 dark:bg-emerald-950/45 dark:text-emerald-100',
        badge:
          'bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-200',
      };
    case 'purple':
      return {
        heroBg:
          'border-purple-200 bg-gradient-to-br from-purple-50/90 via-white to-indigo-50/40 dark:border-purple-500/30 dark:from-purple-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-purple-600 text-white shadow-sm shadow-purple-600/25 dark:bg-purple-400 dark:text-slate-950',
        primaryBtn:
          'bg-purple-600 text-white hover:bg-purple-700 dark:bg-purple-400 dark:text-slate-950 dark:hover:bg-purple-300',
        progressFill: 'bg-purple-600 dark:bg-purple-400',
        selectedOption:
          'border-purple-500 bg-purple-50 text-purple-950 ring-2 ring-purple-400/40 dark:border-purple-400 dark:bg-purple-950/45 dark:text-purple-100',
        badge:
          'bg-purple-100 text-purple-900 dark:bg-purple-500/20 dark:text-purple-200',
      };
    case 'orange':
      return {
        heroBg:
          'border-orange-200 bg-gradient-to-br from-orange-50/90 via-white to-amber-50/40 dark:border-orange-500/30 dark:from-orange-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-orange-600 text-white shadow-sm shadow-orange-600/25 dark:bg-orange-400 dark:text-slate-950',
        primaryBtn:
          'bg-orange-600 text-white hover:bg-orange-700 dark:bg-orange-400 dark:text-slate-950 dark:hover:bg-orange-300',
        progressFill: 'bg-orange-600 dark:bg-orange-400',
        selectedOption:
          'border-orange-500 bg-orange-50 text-orange-950 ring-2 ring-orange-400/40 dark:border-orange-400 dark:bg-orange-950/45 dark:text-orange-100',
        badge:
          'bg-orange-100 text-orange-900 dark:bg-orange-500/20 dark:text-orange-200',
      };
    case 'teal':
      return {
        heroBg:
          'border-teal-200 bg-gradient-to-br from-teal-50/90 via-white to-sky-50/40 dark:border-teal-500/30 dark:from-teal-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-teal-600 text-white shadow-sm shadow-teal-600/25 dark:bg-teal-400 dark:text-slate-950',
        primaryBtn:
          'bg-teal-600 text-white hover:bg-teal-700 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300',
        progressFill: 'bg-teal-600 dark:bg-teal-400',
        selectedOption:
          'border-teal-500 bg-teal-50 text-teal-950 ring-2 ring-teal-400/40 dark:border-teal-400 dark:bg-teal-950/45 dark:text-teal-100',
        badge:
          'bg-teal-100 text-teal-900 dark:bg-teal-500/20 dark:text-teal-200',
      };
    case 'sky':
    default:
      return {
        heroBg:
          'border-sky-200 bg-gradient-to-br from-sky-50/90 via-white to-teal-50/40 dark:border-sky-500/30 dark:from-sky-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-sky-600 text-white shadow-sm shadow-sky-600/25 dark:bg-sky-400 dark:text-slate-950',
        primaryBtn:
          'bg-sky-600 text-white hover:bg-sky-700 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300',
        progressFill: 'bg-sky-600 dark:bg-sky-400',
        selectedOption:
          'border-sky-500 bg-sky-50 text-sky-950 ring-2 ring-sky-400/40 dark:border-sky-400 dark:bg-sky-950/45 dark:text-sky-100',
        badge:
          'bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-200',
      };
  }
}

function getQuestionTypeMeta(type: QuizQuestion['type']) {
  switch (type) {
    case 'fill_blank':
      return {
        label: 'Điền khuyết',
        classes:
          'bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200',
      };
    case 'true_false':
      return {
        label: 'Đúng / Sai',
        classes:
          'bg-cyan-100 text-cyan-900 dark:bg-cyan-500/20 dark:text-cyan-200',
      };
    case 'mcq':
    default:
      return {
        label: 'Trắc nghiệm',
        classes:
          'bg-slate-200/80 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
      };
  }
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function TopicQuizTab({
  topicId,
  topicTitle,
  accent = 'teal',
}: TopicQuizTabProps) {
  const palette = getAccentPalette(accent);

  const historyIdsRef = useRef<Set<string>>(new Set());
  const [bank, setBank] = useState<TopicQuizBank | null>(
    () => getCachedTopicQuizBank(topicId) ?? null
  );
  const [isLoadingBank, setIsLoadingBank] = useState<boolean>(
    () => !getCachedTopicQuizBank(topicId)
  );
  const [roundNumber, setRoundNumber] = useState(1);
  const [studyMode, setStudyMode] = useState<QuizStudyMode>('instant');
  const [onlyWrongFilter, setOnlyWrongFilter] = useState(false);

  const [questions, setQuestions] = useState<QuizQuestion[]>(() => {
    const cached = getCachedTopicQuizBank(topicId);
    if (!cached) return [];
    const initial = buildQuizSession(cached, new Set(), 10);
    historyIdsRef.current = new Set(
      initial.filter((q) => !q.isDynamic).map((q) => q.id)
    );
    return initial;
  });

  const [answers, setAnswers] = useState<Record<string, UserAnswerValue>>({});
  const [blankDrafts, setBlankDrafts] = useState<Record<string, string>>({});
  const [graded, setGraded] = useState<Record<string, GradedAnswer>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    const cached = getCachedTopicQuizBank(topicId);
    if (cached) {
      setBank(cached);
      setIsLoadingBank(false);
      if (questions.length === 0) {
        const initial = buildQuizSession(cached, new Set(), 10);
        historyIdsRef.current = new Set(
          initial.filter((q) => !q.isDynamic).map((q) => q.id)
        );
        setQuestions(initial);
      }
      return;
    }

    setIsLoadingBank(true);
    loadTopicQuizBank(topicId)
      .then((loaded) => {
        if (!active) return;
        if (!loaded) {
          setBank(null);
          setQuestions([]);
          setIsLoadingBank(false);
          return;
        }
        const initial = buildQuizSession(loaded, new Set(), 10);
        historyIdsRef.current = new Set(
          initial.filter((q) => !q.isDynamic).map((q) => q.id)
        );
        setBank(loaded);
        setQuestions(initial);
        setAnswers({});
        setBlankDrafts({});
        setGraded({});
        setExamSubmitted(false);
        setOnlyWrongFilter(false);
        setRoundNumber(1);
        setIsLoadingBank(false);
      })
      .catch(() => {
        if (!active) return;
        setBank(null);
        setIsLoadingBank(false);
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId]);

  if (isLoadingBank) {
    return (
      <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400">
        Đang tải ngân hàng 50 câu hỏi ôn tập...
      </div>
    );
  }

  if (!bank || questions.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-400">
        Ngân hàng câu hỏi ôn tập cho chuyên đề này đang được cập nhật.
      </div>
    );
  }

  const handleRefresh = () => {
    // Track rolling unseen curated questions so 5–7 consecutive refreshes stay 100% non-repeating
    const unseenCount = bank.curated.filter(
      (q) => !historyIdsRef.current.has(q.id)
    ).length;
    const prevIdsToAvoid =
      unseenCount < 7
        ? new Set(questions.filter((q) => !q.isDynamic).map((q) => q.id))
        : new Set(historyIdsRef.current);

    const nextQuestions = buildQuizSession(bank, prevIdsToAvoid, 10);
    const updatedHistory = new Set(prevIdsToAvoid);
    for (const q of nextQuestions) {
      if (!q.isDynamic) updatedHistory.add(q.id);
    }
    historyIdsRef.current = updatedHistory;

    setQuestions(nextQuestions);
    setAnswers({});
    setBlankDrafts({});
    setGraded({});
    setExamSubmitted(false);
    setOnlyWrongFilter(false);
    setRoundNumber((r) => r + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchStudyMode = (nextMode: QuizStudyMode) => {
    if (nextMode === studyMode) return;
    setStudyMode(nextMode);
    if (nextMode === 'instant') {
      // Grade any already-entered answers immediately
      const nextGraded: Record<string, GradedAnswer> = { ...graded };
      for (const q of questions) {
        if (nextGraded[q.id]) continue;
        const val =
          q.type === 'fill_blank' ? blankDrafts[q.id]?.trim() : answers[q.id];
        if (val !== undefined && val !== '') {
          nextGraded[q.id] = gradeQuestion(q, val);
        }
      }
      setGraded(nextGraded);
    }
  };

  const handleSelectChoice = (
    question: QuizQuestion,
    value: UserAnswerValue
  ) => {
    if (studyMode === 'instant' && graded[question.id]) return;
    if (studyMode === 'exam' && examSubmitted) return;

    setAnswers((prev) => ({ ...prev, [question.id]: value }));
    if (studyMode === 'instant') {
      setGraded((prev) => ({
        ...prev,
        [question.id]: gradeQuestion(question, value),
      }));
    }
  };

  const handleCheckFillBlank = (question: QuizQuestion) => {
    const draft = (blankDrafts[question.id] ?? '').trim();
    if (!draft) return;
    setAnswers((prev) => ({ ...prev, [question.id]: draft }));
    if (studyMode === 'instant') {
      setGraded((prev) => ({
        ...prev,
        [question.id]: gradeQuestion(question, draft),
      }));
    }
  };

  const handleSubmitExam = () => {
    const nextGraded: Record<string, GradedAnswer> = {};
    const nextAnswers: Record<string, UserAnswerValue> = { ...answers };
    for (const q of questions) {
      const val =
        q.type === 'fill_blank'
          ? (blankDrafts[q.id] ?? '').trim()
          : answers[q.id];
      if (val !== undefined) {
        nextAnswers[q.id] = val;
      }
      nextGraded[q.id] = gradeQuestion(q, val ?? '');
    }
    setAnswers(nextAnswers);
    setGraded(nextGraded);
    setExamSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCount = questions.length;
  const gradedCount = Object.keys(graded).length;
  const answeredCount = questions.filter((q) => {
    if (q.type === 'fill_blank') {
      return Boolean((blankDrafts[q.id] ?? '').trim() || answers[q.id]);
    }
    return answers[q.id] !== undefined;
  }).length;
  const correctCount = Object.values(graded).filter((g) => g.isCorrect).length;
  const wrongCount = gradedCount - correctCount;
  const isAllGraded = gradedCount === totalCount;
  const scorePercent =
    gradedCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const visibleQuestions = onlyWrongFilter
    ? questions.filter((q) => graded[q.id] && !graded[q.id].isCorrect)
    : questions;

  const progressPercent = Math.round(
    ((studyMode === 'instant' ? gradedCount : answeredCount) / totalCount) * 100
  );

  return (
    <div className="space-y-4">
      {/* QUIZ HERO & CONTROL BAR */}
      <section className={`rounded-2xl border p-4 shadow-xs sm:p-5 ${palette.heroBg}`}>
        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${palette.iconBox}`}
            >
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`num-tabular rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${palette.badge}`}
                >
                  Bộ đề #{roundNumber} · {totalCount} câu hỏi
                </span>
                <span className="num-tabular inline-flex items-center gap-1 rounded-full bg-white/80 px-2 py-0.5 text-[10.5px] font-bold text-slate-600 ring-1 ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
                  <Sparkles className="h-3 w-3 text-amber-500" />
                  Kho {bank.curated.length} câu + tự sinh bài toán
                </span>
              </div>
              <h2 className="mt-1.5 text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-white">
                Ôn tập lâm sàng: {topicTitle}
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                100% câu hỏi và bài toán tính liều được trích xuất trực tiếp từ kiến thức, phác đồ và công thức trong chuyên đề này.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
            {/* Study mode switcher */}
            <div className="inline-flex rounded-xl border border-slate-200/90 bg-white/90 p-1 shadow-2xs dark:border-slate-700 dark:bg-slate-900/90">
              <button
                type="button"
                onClick={() => handleSwitchStudyMode('instant')}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                  studyMode === 'instant'
                    ? palette.primaryBtn
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                Chấm ngay
              </button>
              <button
                type="button"
                onClick={() => handleSwitchStudyMode('exam')}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                  studyMode === 'exam'
                    ? palette.primaryBtn
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                Thi thử (Nộp bài)
              </button>
            </div>

            {/* Refresh button: generates 10 fresh questions */}
            <button
              type="button"
              onClick={handleRefresh}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold shadow-xs transition active:scale-[0.98] ${palette.primaryBtn}`}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Làm mới</span>
            </button>
          </div>
        </div>

        {/* Live Progress & Quick Question Map */}
        <div className="mt-4 space-y-2.5 rounded-xl border border-slate-200/80 bg-white/90 p-3 dark:border-slate-800 dark:bg-slate-900/75">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="num-tabular flex flex-wrap items-center gap-3 font-bold">
              <span className="text-slate-700 dark:text-slate-200">
                Tiến độ:{' '}
                <strong>
                  {studyMode === 'instant' ? gradedCount : answeredCount}/{totalCount}
                </strong>{' '}
                câu
              </span>
              {gradedCount > 0 && (
                <>
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Đúng: {correctCount}
                  </span>
                  <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-300">
                    <XCircle className="h-3.5 w-3.5" />
                    Sai: {wrongCount}
                  </span>
                </>
              )}
            </div>

            {wrongCount > 0 && (
              <button
                type="button"
                onClick={() => setOnlyWrongFilter((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                  onlyWrongFilter
                    ? 'border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-500/50 dark:bg-rose-950/50 dark:text-rose-200'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Filter className="h-3 w-3" />
                {onlyWrongFilter
                  ? 'Đang lọc câu sai (Xem tất cả)'
                  : `Chỉ xem ${wrongCount} câu sai`}
              </button>
            )}
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-300 ${palette.progressFill}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* 1..10 Quick Navigation Pills */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {questions.map((q, idx) => {
              const g = graded[q.id];
              const isAnswered =
                q.type === 'fill_blank'
                  ? Boolean((blankDrafts[q.id] ?? '').trim() || answers[q.id])
                  : answers[q.id] !== undefined;
              const pillStyle = g
                ? g.isCorrect
                  ? 'border-emerald-400 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                  : 'border-rose-400 bg-rose-600 text-white dark:border-rose-400 dark:bg-rose-500 dark:text-white'
                : isAnswered
                  ? 'border-sky-400 bg-sky-100 text-sky-900 dark:border-sky-500/60 dark:bg-sky-950/60 dark:text-sky-200'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300';

              return (
                <a
                  key={q.id}
                  href={`#quiz-q-${idx + 1}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setOnlyWrongFilter(false);
                    document
                      .getElementById(`quiz-q-${idx + 1}`)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`num-tabular inline-flex h-7 w-7 items-center justify-center rounded-lg border text-xs font-extrabold transition ${pillStyle}`}
                  title={`Câu ${idx + 1}`}
                >
                  {idx + 1}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPLETION SCORE SUMMARY BANNER (shown when all 10 graded) */}
      {isAllGraded && (
        <section
          role="status"
          className={`rounded-2xl border-2 p-4 shadow-sm sm:p-5 ${
            scorePercent >= 80
              ? 'border-emerald-400 bg-emerald-50/90 text-emerald-950 dark:border-emerald-500/70 dark:bg-emerald-950/40 dark:text-emerald-100'
              : scorePercent >= 60
                ? 'border-amber-400 bg-amber-50/90 text-amber-950 dark:border-amber-500/70 dark:bg-amber-950/40 dark:text-amber-100'
                : 'border-rose-400 bg-rose-50/90 text-rose-950 dark:border-rose-500/70 dark:bg-rose-950/40 dark:text-rose-100'
          }`}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/85 shadow-2xs dark:bg-slate-900/70">
                <Award
                  className={`h-6 w-6 ${
                    scorePercent >= 80
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : scorePercent >= 60
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-rose-600 dark:text-rose-400'
                  }`}
                />
              </div>
              <div>
                <p className="num-tabular text-base font-black sm:text-lg">
                  Kết quả Bộ đề #{roundNumber}: {correctCount}/{totalCount} câu đúng ({scorePercent}%)
                </p>
                <p className="mt-0.5 text-xs font-medium opacity-90">
                  {scorePercent >= 90
                    ? 'Xuất sắc! Bạn đã nắm rất vững phác đồ, công thức và chốt an toàn của chuyên đề này.'
                    : scorePercent >= 70
                      ? 'Khá tốt! Hãy xem lại nhanh giải thích ở các câu chưa đúng rồi bấm "Làm mới" để luyện thêm bộ đề mới.'
                      : 'Cần củng cố thêm các ngưỡng liều và chốt an toàn. Đọc kỹ giải thích bên dưới rồi bấm "Làm mới" để làm bộ đề mới.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold shadow-xs transition active:scale-[0.98] ${palette.primaryBtn}`}
            >
              <RefreshCw className="h-4 w-4" />
              <span>Làm mới (10 câu khác)</span>
            </button>
          </div>
        </section>
      )}

      {/* QUESTION LIST */}
      <div className="space-y-3.5">
        {visibleQuestions.map((question) => {
          const originalIdx = questions.findIndex((q) => q.id === question.id);
          const result = graded[question.id];
          const typeMeta = getQuestionTypeMeta(question.type);
          const userVal = answers[question.id];

          const cardBorder = result
            ? result.isCorrect
              ? 'border-emerald-300 dark:border-emerald-500/45'
              : 'border-rose-300 dark:border-rose-500/45'
            : 'border-slate-200 dark:border-slate-800';

          return (
            <article
              key={question.id}
              id={`quiz-q-${originalIdx + 1}`}
              className={`rounded-2xl border bg-white p-4 shadow-2xs transition sm:p-5 dark:bg-[#111827] ${cardBorder}`}
            >
              {/* Question Header Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="num-tabular rounded-lg bg-slate-900 px-2.5 py-0.5 text-xs font-black text-white dark:bg-slate-700">
                    Câu {originalIdx + 1}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10.5px] font-extrabold ${typeMeta.classes}`}
                  >
                    {typeMeta.label}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10.5px] font-semibold text-slate-600 dark:bg-slate-800/90 dark:text-slate-300">
                    {question.category}
                  </span>
                  {question.isDynamic && (
                    <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-200">
                      Tình huống tính toán mới
                    </span>
                  )}
                </div>

                {result && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                      result.isCorrect
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                    }`}
                  >
                    {result.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Chính xác
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" />
                        Chưa đúng
                      </>
                    )}
                  </span>
                )}
              </div>

              {/* Prompt */}
              <p className="num-tabular mt-3 text-sm leading-relaxed font-bold text-slate-900 dark:text-slate-50">
                {question.prompt}
              </p>

              {/* QUESTION INTERACTION AREA */}
              <div className="mt-3.5">
                {/* 1. MCQ */}
                {question.type === 'mcq' && (
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {question.options.map((opt, optIdx) => {
                      const isChosen = userVal === opt;
                      const isCorrectOpt = opt === question.correctOption;

                      let btnStyle =
                        'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-slate-600';
                      let letterStyle =
                        'bg-white text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700';

                      if (result) {
                        if (isCorrectOpt) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-400/50 dark:border-emerald-400 dark:bg-emerald-950/45 dark:text-emerald-100';
                          letterStyle =
                            'bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950';
                        } else if (isChosen && !isCorrectOpt) {
                          btnStyle =
                            'border-rose-500 bg-rose-50 text-rose-950 ring-1 ring-rose-400/50 dark:border-rose-500 dark:bg-rose-950/45 dark:text-rose-100';
                          letterStyle =
                            'bg-rose-600 text-white dark:bg-rose-500 dark:text-white';
                        } else {
                          btnStyle =
                            'border-slate-200/70 bg-slate-50/40 text-slate-500 opacity-75 dark:border-slate-800/70 dark:bg-slate-900/30 dark:text-slate-400';
                        }
                      } else if (isChosen) {
                        btnStyle = palette.selectedOption;
                        letterStyle = palette.primaryBtn;
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={Boolean(result)}
                          onClick={() => handleSelectChoice(question, opt)}
                          className={`num-tabular flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs leading-relaxed font-semibold transition ${btnStyle}`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-black ${letterStyle}`}
                          >
                            {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                          </span>
                          <span className="min-w-0 flex-1">{opt}</span>
                          {result && isCorrectOpt && (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          )}
                          {result && isChosen && !isCorrectOpt && (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* 2. TRUE / FALSE */}
                {question.type === 'true_false' && (
                  <div className="grid grid-cols-2 gap-2.5 sm:max-w-md">
                    {[
                      { val: true, label: 'ĐÚNG' },
                      { val: false, label: 'SAI' },
                    ].map((choice) => {
                      const isChosen = userVal === choice.val;
                      const isCorrectChoice =
                        choice.val === question.correctAnswer;

                      let btnStyle =
                        'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-slate-600';

                      if (result) {
                        if (isCorrectChoice) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-400/50 dark:border-emerald-400 dark:bg-emerald-950/45 dark:text-emerald-100';
                        } else if (isChosen && !isCorrectChoice) {
                          btnStyle =
                            'border-rose-500 bg-rose-50 text-rose-900 ring-1 ring-rose-400/50 dark:border-rose-500 dark:bg-rose-950/45 dark:text-rose-100';
                        } else {
                          btnStyle =
                            'border-slate-200/70 bg-slate-50/40 text-slate-400 opacity-70 dark:border-slate-800 dark:bg-slate-900/30';
                        }
                      } else if (isChosen) {
                        btnStyle = palette.selectedOption;
                      }

                      return (
                        <button
                          key={choice.label}
                          type="button"
                          disabled={Boolean(result)}
                          onClick={() =>
                            handleSelectChoice(question, choice.val)
                          }
                          className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold transition ${btnStyle}`}
                        >
                          <span>{choice.label}</span>
                          {result && isCorrectChoice && (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          )}
                          {result && isChosen && !isCorrectChoice && (
                            <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* 3. FILL-IN-THE-BLANK */}
                {question.type === 'fill_blank' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!result) handleCheckFillBlank(question);
                    }}
                    className="flex flex-col gap-2 sm:flex-row sm:items-center"
                  >
                    <div className="relative flex-1 sm:max-w-md">
                      <input
                        type="text"
                        inputMode={
                          question.inputMode === 'numeric' ? 'decimal' : 'text'
                        }
                        disabled={Boolean(result)}
                        value={blankDrafts[question.id] ?? ''}
                        onChange={(e) =>
                          setBlankDrafts((prev) => ({
                            ...prev,
                            [question.id]: e.target.value,
                          }))
                        }
                        placeholder={
                          question.placeholder ??
                          (question.inputMode === 'numeric'
                            ? 'Nhập số (VD: 12,5)...'
                            : 'Nhập câu trả lời...')
                        }
                        aria-label={`Đáp án câu ${originalIdx + 1}`}
                        className="num-tabular w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-20 pl-3.5 text-xs font-bold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:outline-none disabled:opacity-75 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-teal-400 dark:focus:bg-slate-900"
                      />
                      {question.unit && (
                        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded bg-slate-200/80 px-1.5 py-0.5 text-[10.5px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {question.unit}
                        </span>
                      )}
                    </div>

                    {studyMode === 'instant' && !result && (
                      <button
                        type="submit"
                        disabled={!(blankDrafts[question.id] ?? '').trim()}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold transition disabled:cursor-not-allowed disabled:opacity-45 ${palette.primaryBtn}`}
                      >
                        <ClipboardCheck className="h-3.5 w-3.5" />
                        <span>Kiểm tra</span>
                      </button>
                    )}
                  </form>
                )}
              </div>

              {/* GRADING RESULT + CORRECT ANSWER + EXPLANATION */}
              {result && (
                <div
                  className={`mt-3.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    result.isCorrect
                      ? 'border-emerald-200 bg-emerald-50/75 text-emerald-950 dark:border-emerald-500/35 dark:bg-emerald-950/30 dark:text-emerald-100'
                      : 'border-rose-200 bg-rose-50/75 text-rose-950 dark:border-rose-500/35 dark:bg-rose-950/30 dark:text-rose-100'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-extrabold">
                    <span className="inline-flex items-center gap-1">
                      <HelpCircle className="h-3.5 w-3.5 shrink-0" />
                      Đáp án đúng:
                    </span>
                    <span className="num-tabular rounded-md bg-white/90 px-2 py-0.5 text-slate-900 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-white dark:ring-slate-700">
                      {result.correctAnswerDisplay}
                    </span>
                    {!result.isCorrect && question.type === 'fill_blank' && (
                      <span className="text-[11px] font-semibold opacity-80">
                        (Bạn nhập: &ldquo;{result.userAnswerDisplay}&rdquo;)
                      </span>
                    )}
                  </div>
                  <p className="num-tabular mt-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    <strong className="text-slate-950 dark:text-white">
                      Giải thích:
                    </strong>{' '}
                    {question.explanation}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* BOTTOM ACTION BAR (Exam Submit or Refresh) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
        <p className="num-tabular text-xs font-semibold text-slate-600 dark:text-slate-300">
          {studyMode === 'exam' && !examSubmitted
            ? `Đã hoàn thành ${answeredCount}/${totalCount} câu — bấm Nộp bài để chấm điểm và xem toàn bộ giải thích.`
            : `Bộ đề #${roundNumber} · Bấm "Làm mới" để tạo ngay 10 câu hỏi khác từ nội dung chuyên đề.`}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {studyMode === 'exam' && !examSubmitted && (
            <button
              type="button"
              onClick={handleSubmitExam}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>Nộp bài &amp; Chấm điểm</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleRefresh}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold shadow-xs transition active:scale-[0.98] ${palette.primaryBtn}`}
          >
            <RefreshCw className="h-4 w-4" />
            <span>Làm mới (10 câu mới)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
