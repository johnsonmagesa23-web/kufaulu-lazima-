import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  MessageSquare,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { Quiz, QuizAttempt, QuizAttemptAnswer, QuizQuestion } from '../types/app';
import { calculateNectaGrade } from '../services/storage';

interface QuizScreenProps {
  quizzes: Quiz[];
  activeQuizId: string | null;
  userId: string;
  userName: string;
  onSelectQuiz: (quizId: string | null) => void;
  onFinishQuiz: (attempt: QuizAttempt) => void;
}

function gradeQuestion(q: QuizQuestion, rawAnswer: string): { isCorrect: boolean; earnedMarks: number } {
  const cleaned = rawAnswer.trim().toLowerCase();
  if (!cleaned) return { isCorrect: false, earnedMarks: 0 };

  if (q.type === 'mcq' || q.type === 'true_false') {
    const ok = cleaned === q.correctAnswer.trim().toLowerCase();
    return { isCorrect: ok, earnedMarks: ok ? q.marks : 0 };
  }

  const keywords = (q.acceptedKeywords || []).map((k) => k.toLowerCase());
  if (keywords.length === 0) {
    const ok = cleaned.includes(q.correctAnswer.trim().toLowerCase());
    return { isCorrect: ok, earnedMarks: ok ? q.marks : 0 };
  }

  const matched = keywords.filter((k) => cleaned.includes(k)).length;
  if (q.type === 'short_answer') {
    const ok = matched >= 1;
    return { isCorrect: ok, earnedMarks: ok ? q.marks : 0 };
  }

  const ratio = Math.min(1, matched / Math.max(1, Math.min(2, keywords.length)));
  const earned = Math.round(q.marks * ratio);
  return { isCorrect: earned === q.marks, earnedMarks: earned };
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  quizzes,
  activeQuizId,
  userId,
  userName,
  onSelectQuiz,
  onFinishQuiz,
}) => {
  const activeQuiz = quizzes.find((q) => q.id === activeQuizId) || null;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  useEffect(() => {
    setCurrentIdx(0);
    setAnswers({});
    setCheckedMap({});
    setSecondsElapsed(0);
  }, [activeQuizId]);

  useEffect(() => {
    if (!activeQuiz) return;
    const timer = setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [activeQuiz]);

  if (!activeQuiz) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 rounded-2xl p-6 text-white">
          <p className="text-xs font-semibold text-sky-100">Tests, Drills & Past-Paper Style Questions</p>
          <h1 className="text-2xl sm:text-3xl font-bold mt-1 font-display">
            Practice Quizzes
          </h1>
          <p className="text-sm text-blue-50 mt-1.5 max-w-2xl">
            Includes multiple-choice, true/false, short-answer, and structured questions with instant feedback and NECTA grade bands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm card-lift flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-blue-700">
                  {quiz.subjectName} · {quiz.formLevel} · {quiz.sourceLabel}
                </p>
                <h2 className="text-lg font-bold text-slate-900 mt-1.5 font-display">{quiz.title}</h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{quiz.description}</p>
                <p className="text-xs text-slate-500 mt-3 tabular-nums">
                  {quiz.questions.length} questions · {quiz.durationMinutes} min suggested ·{' '}
                  {quiz.questions.reduce((acc, q) => acc + q.marks, 0)} marks
                </p>
              </div>
              <button
                onClick={() => onSelectQuiz(quiz.id)}
                className="mt-5 w-full py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <ClipboardCheck className="w-4 h-4" />
                Start Quiz
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const question = activeQuiz.questions[currentIdx];
  const totalMarks = activeQuiz.questions.reduce((sum, q) => sum + q.marks, 0);
  const answeredCount = activeQuiz.questions.filter((q) => (answers[q.id] || '').trim().length > 0).length;
  const userCurrentAns = answers[question.id] || '';
  const isChecked = Boolean(checkedMap[question.id]);
  const liveGrade = isChecked ? gradeQuestion(question, userCurrentAns) : null;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    const attemptAnswers: QuizAttemptAnswer[] = activeQuiz.questions.map((q) => {
      const userAnswer = answers[q.id] || '';
      const result = gradeQuestion(q, userAnswer);
      return {
        questionId: q.id,
        userAnswer,
        isCorrect: result.isCorrect,
        earnedMarks: result.earnedMarks,
        maxMarks: q.marks,
      };
    });

    const earnedMarks = attemptAnswers.reduce((s, a) => s + a.earnedMarks, 0);
    const scorePercent = totalMarks > 0 ? Math.round((earnedMarks / totalMarks) * 100) : 0;
    const weakSubtopics = Array.from(
      new Set(
        activeQuiz.questions
          .filter((q, idx) => !attemptAnswers[idx].isCorrect)
          .map((q) => q.subtopic)
      )
    );

    onFinishQuiz({
      id: `att-${Date.now()}`,
      userId,
      userName,
      quizId: activeQuiz.id,
      quizTitle: activeQuiz.title,
      subjectId: activeQuiz.subjectId,
      subjectName: activeQuiz.subjectName,
      formLevel: activeQuiz.formLevel,
      scorePercent,
      earnedMarks,
      totalMarks,
      grade: calculateNectaGrade(scorePercent),
      weakSubtopics,
      answers: attemptAnswers,
      durationSeconds: secondsElapsed,
      completedAt: new Date().toISOString(),
    });
  };

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => onSelectQuiz(null)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Exit Quiz
        </button>
        <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums">
          <span className="inline-flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-blue-100">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            {formatTime(secondsElapsed)}
          </span>
          <span className="bg-white px-2.5 py-1 rounded-lg border border-blue-100">
            {answeredCount}/{activeQuiz.questions.length} answered
          </span>
        </div>
      </div>

      <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
        <p className="text-xs text-slate-500">
          {activeQuiz.title} · Question {currentIdx + 1} of {activeQuiz.questions.length} ·{' '}
          {question.marks} {question.marks === 1 ? 'mark' : 'marks'}
        </p>

        <div className="w-full h-2 bg-blue-50 rounded-full overflow-hidden mt-2 mb-5">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300"
            style={{ width: `${((currentIdx + 1) / activeQuiz.questions.length) * 100}%` }}
          />
        </div>

        <p className="text-xs font-semibold text-blue-700 capitalize mb-1">
          {question.type.replace('_', ' / ')} · {question.subtopic}
        </p>
        <h2 className="text-lg font-bold text-slate-900 leading-snug font-display">{question.prompt}</h2>

        <div className="mt-5">
          {(question.type === 'mcq' || question.type === 'true_false') && question.options ? (
            <div className="space-y-2.5">
              {question.options.map((opt, idx) => {
                const picked = userCurrentAns === opt;
                const isCorrectOpt = opt.toLowerCase() === question.correctAnswer.toLowerCase();
                let cardStyle = 'bg-white border-slate-200 text-slate-800 hover:bg-blue-50/70 hover:border-blue-300';
                let letterStyle = 'bg-blue-50 text-blue-700';

                if (isChecked) {
                  if (isCorrectOpt) {
                    cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                    letterStyle = 'bg-emerald-600 text-white';
                  } else if (picked && !isCorrectOpt) {
                    cardStyle = 'bg-red-50 border-red-400 text-red-900';
                    letterStyle = 'bg-red-600 text-white';
                  }
                } else if (picked) {
                  cardStyle = 'bg-blue-50 border-blue-600 text-blue-950 font-semibold';
                  letterStyle = 'bg-blue-700 text-white';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, [question.id]: opt }));
                      if (isChecked) setCheckedMap((prev) => ({ ...prev, [question.id]: false }));
                    }}
                    className={`w-full text-left px-4 py-3 text-sm rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${cardStyle}`}
                  >
                    <span className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${letterStyle}`}>
                      {question.type === 'mcq' ? optionLetters[idx] || idx + 1 : opt[0]}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {isChecked && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                    {isChecked && picked && !isCorrectOpt && <XCircle className="w-4 h-4 text-red-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <textarea
              rows={question.type === 'structured' ? 5 : 2}
              value={userCurrentAns}
              onChange={(e) => {
                setAnswers((prev) => ({ ...prev, [question.id]: e.target.value }));
                if (isChecked) setCheckedMap((prev) => ({ ...prev, [question.id]: false }));
              }}
              placeholder={
                question.type === 'structured'
                  ? 'Write your explanation clearly in short sentences (mention key points)…'
                  : 'Type your short answer here (include units if needed)…'
              }
              className="w-full px-3.5 py-2.5 text-sm border border-blue-200 rounded-xl focus:border-blue-600"
            />
          )}
        </div>

        {/* Instant Feedback Panel */}
        {isChecked && liveGrade && (
          <div
            className={`mt-4 p-4 rounded-xl border text-xs leading-relaxed animate-fade-in ${
              liveGrade.isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <p className="font-bold flex items-center gap-1.5 mb-1">
              {liveGrade.isCorrect ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <XCircle className="w-4 h-4 text-red-600" />
              )}
              {liveGrade.isCorrect
                ? `Well done! Correct (${liveGrade.earnedMarks}/${question.marks} marks)`
                : `Review needed (${liveGrade.earnedMarks}/${question.marks} marks) · Correct answer: ${question.correctAnswer}`}
            </p>
            <p>{question.explanation}</p>
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-300 rounded-xl disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <button
              disabled={!userCurrentAns.trim()}
              onClick={() => setCheckedMap((prev) => ({ ...prev, [question.id]: true }))}
              className="px-3.5 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl hover:bg-emerald-100 disabled:opacity-40 cursor-pointer"
            >
              Check Answer
            </button>
          </div>

          {currentIdx < activeQuiz.questions.length - 1 ? (
            <button
              onClick={() => setCurrentIdx((i) => i + 1)}
              className="px-5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 cursor-pointer"
            >
              Next Question
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-5 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 cursor-pointer"
            >
              Submit Quiz & View Results
            </button>
          )}
        </div>
      </div>

      {/* Quick question jump pills */}
      <div className="flex flex-wrap gap-2">
        {activeQuiz.questions.map((q, i) => {
          const done = Boolean((answers[q.id] || '').trim());
          return (
            <button
              key={q.id}
              onClick={() => setCurrentIdx(i)}
              className={`w-9 h-9 text-xs font-semibold rounded-xl border cursor-pointer tabular-nums transition-colors ${
                i === currentIdx
                  ? 'bg-blue-700 text-white border-blue-700'
                  : done
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-white text-slate-600 border-blue-100'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface ResultsScreenProps {
  attempt: QuizAttempt;
  quiz: Quiz;
  onRetry: () => void;
  onBackQuizzes: () => void;
  onAskTutor: (subjectName: string, topicTitle?: string) => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  attempt,
  quiz,
  onRetry,
  onBackQuizzes,
  onAskTutor,
}) => {
  const [aiAdvice, setAiAdvice] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  const handleGetAIFeedback = async () => {
    setAiLoading(true);
    setAiError('');
    try {
      const summaryText = `Quiz: ${attempt.quizTitle} (${attempt.subjectName}, ${attempt.formLevel}). Score: ${attempt.scorePercent}% (${attempt.earnedMarks}/${attempt.totalMarks}, Grade ${attempt.grade}). Weak subtopics: ${attempt.weakSubtopics.join(', ') || 'None — all correct!'}. Give encouraging feedback and a short 3-step revision plan.`;
      const res = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: summaryText,
          mode: 'quiz_feedback',
          formLevel: attempt.formLevel,
          subject: attempt.subjectName,
          topic: attempt.quizTitle,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate AI feedback.');
      setAiAdvice(data.reply);
    } catch (e: unknown) {
      setAiError(e instanceof Error ? e.message : 'Unable to reach AI Tutor right now.');
    } finally {
      setAiLoading(false);
    }
  };

  const r = 46;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - attempt.scorePercent / 100);
  const ringColor = attempt.scorePercent >= 65 ? '#059669' : attempt.scorePercent >= 45 ? '#2563EB' : '#D97706';

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Score Summary Card with Circular Score Ring */}
      <div className="bg-white border border-blue-100 rounded-2xl p-6 sm:p-8 shadow-sm text-center">
        <p className="text-xs font-medium text-blue-700">
          {attempt.subjectName} · {attempt.formLevel} · Examination Result
        </p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1 font-display">{attempt.quizTitle}</h1>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-6">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg className="w-28 h-28 -rotate-90" viewBox="0 0 112 112">
              <circle cx="56" cy="56" r={r} fill="none" stroke="#E2E8F0" strokeWidth="9" />
              <circle
                cx="56"
                cy="56"
                r={r}
                fill="none"
                stroke={ringColor}
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={offset}
                style={{ transition: 'stroke-dashoffset 500ms ease' }}
              />
            </svg>
            <div className="absolute text-center">
              <p className="text-2xl font-bold text-slate-900 tabular-nums">{attempt.scorePercent}%</p>
              <p className="text-[10px] font-semibold text-slate-500">Score</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-left">
            <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-100 min-w-[110px]">
              <p className="text-[11px] text-blue-800">Marks</p>
              <p className="text-xl font-bold text-blue-950 tabular-nums mt-0.5">
                {attempt.earnedMarks}/{attempt.totalMarks}
              </p>
            </div>
            <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 min-w-[110px]">
              <p className="text-[11px] text-emerald-800">NECTA Grade</p>
              <p className="text-xl font-bold text-emerald-700 mt-0.5">{attempt.grade}</p>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-500 mt-5">
          NECTA O-Level Band: A (75–100%) · B (65–74%) · C (45–64%) · D (30–44%) · F (0–29%)
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retake Quiz
          </button>
          <button
            onClick={handleGetAIFeedback}
            disabled={aiLoading}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl hover:bg-emerald-100 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            {aiLoading ? 'Preparing AI Feedback…' : 'Get AI Study Advice'}
          </button>
          <button
            onClick={onBackQuizzes}
            className="px-4 py-2.5 text-xs font-semibold text-slate-700 border border-slate-300 rounded-xl hover:bg-slate-50 cursor-pointer"
          >
            All Quizzes
          </button>
        </div>
      </div>

      {aiError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{aiError}</span>
        </div>
      )}

      {aiAdvice && (
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-sm font-bold text-blue-950 mb-2">AI Tutor Study Feedback</h2>
          <p className="text-sm text-slate-800 whitespace-pre-line leading-relaxed">{aiAdvice}</p>
        </div>
      )}

      {/* Weak Areas */}
      {attempt.weakSubtopics.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
          <h2 className="text-sm font-bold text-amber-950">Areas Needing Improvement</h2>
          <p className="text-sm text-amber-900 mt-1">
            Review these subtopics: <strong>{attempt.weakSubtopics.join(', ')}</strong>
          </p>
          <button
            onClick={() => onAskTutor(attempt.subjectName, attempt.weakSubtopics[0])}
            className="mt-3 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            Ask AI Tutor to explain {attempt.weakSubtopics[0]} →
          </button>
        </div>
      )}

      {/* Detailed Answer Review */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-slate-900 font-display">Answers & Explanations</h2>
        {quiz.questions.map((q, idx) => {
          const ans = attempt.answers[idx];
          const ok = ans?.isCorrect;
          return (
            <div key={q.id} className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-slate-900">
                  {idx + 1}. {q.prompt}
                </p>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                    ok ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {ok ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {ans?.earnedMarks ?? 0}/{q.marks}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-2">
                <strong>Your answer:</strong> {ans?.userAnswer || '(No answer entered)'}
              </p>
              <p className="text-xs text-emerald-800 mt-1">
                <strong>Correct answer:</strong> {q.correctAnswer}
              </p>
              <p className="text-xs text-slate-700 mt-2 pt-2 border-t border-slate-100 leading-relaxed">
                <strong>Explanation:</strong> {q.explanation}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
