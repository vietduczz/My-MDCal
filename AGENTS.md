# Project Guidelines — MyMDCal (Sổ tay Ung thư lâm sàng)

## 1. Mandatory "Ôn tập" (Clinical Review Quiz) Requirement for EVERY New Topic

Whenever adding **any new clinical topic** to this app (in any mode: **Tổng quan**, **Nội khoa**, **Xạ trị**, or **Hóa trị**), you **MUST** include the **Ôn tập (10 Câu)** review feature built to the exact standard of existing topics:

1. **Module Tab Integration (`src/modules/<topic-id>/index.tsx`):**
   - Include a dedicated quiz tab (`id: 'quiz'`, `label: 'Ôn Tập (10 Câu)'`, `mobileLabel: 'Ôn tập'`, `icon: GraduationCap`) in both the Desktop/Tablet top tab bar (`hidden gap-1.5 ... sm:grid sm:grid-cols-5`) and the Mobile sticky bottom bar (`grid-cols-5` inside `sm:hidden`).
   - Render `<TopicQuizTab topicId="<topic-id>" topicTitle="<Tiêu đề tiếng Việt>" accent="<accent>" />` from `src/components/quiz/TopicQuizTab.tsx`.
   - Set `badge: '5 mục'` in `src/data/topics.ts` (adjusting count if the topic has a different number of tabs).

2. **50-Question Clinical Bank + Dynamic Case Generators (`src/quiz/banks/<topicBank>.ts`):**
   - Author **EXACTLY 50 curated clinical questions** (`curated` array) covering every tab, formula, cutoff, dosing table, safety alert, contraindication, and oncology pitfall of the topic.
   - Recommended mix per 50 questions: **~30 `mcq`** (strictly 4 distinct options, exact `correctOption` match), **~11 `fill_blank`** (numeric with sensible clinical tolerance or concise clinical terms with `acceptedTexts`), and **~9 `true_false`**.
   - **100% Groundedness:** Every single question, number, cutoff, and explanation MUST come strictly from the topic's clinical spec (`*_clinical_app_spec.md`) and implemented module code. Never invent outside trivia or contradict the app.
   - Include **at least 2–4 dynamic parametric/data-driven `generators`** calling the module's own `calculations.ts` or data tables so every click of **"Làm mới"** generates fresh randomized patient cases in addition to avoiding previously seen curated questions.
   - Register the lazy loader in `TOPIC_QUIZ_LOADERS` inside `src/quiz/banks/index.ts` (code-split per topic so each bank loads on demand).

3. **Automated CI Verification (`src/quiz/engine.test.ts`):**
   - `npm test` automatically verifies that **every active topic** in `CLINICAL_TOPICS` has a registered quiz bank with **exactly 50 curated questions**, **≥ 2 dynamic generators**, zero duplicate IDs/prompts, valid 4-option MCQs, self-grading fill-in-the-blanks, and 5 consecutive zero-overlap refresh rounds.
   - Always run `npm test` and `npm run build` (`tsc -b && vite build`) before committing and deploying.

## 2. Standing UI & Clinical Conventions

- **Branding:** Sidebar top-left displays **`MyMDCal`** with subtitle **`Sổ tay Ung thư lâm sàng`** (no extra tagline). Top-right displays the compact executive dark charcoal nameplate **`BSNT. Hồ Đức Việt`** with teal `Stethoscope` icon.
- **4 Clinical Modes:** `overview` (**Tổng quan**), `internal-medicine` (**Nội khoa**), `radiotherapy` (**Xạ trị**), `chemotherapy` (**Hóa trị**).
- **Dark Mode Safety:** Never use `focus:bg-white` without pairing `dark:focus:bg-slate-900`, and keep `<option>` text/background dark-mode legible.
- **Mobile (`390px`):** Maintain zero horizontal overflow and use a single bottom sticky navigation bar on `< sm` screens (hide the desktop top tab bar with `hidden sm:grid`).
- **Vietnamese Numbers:** Use comma `,` for decimal display (`formatViNumber`) and accept both `,` and `.` in inputs (`parseClinicalNumber`).
