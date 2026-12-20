import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FilePlus2,
  Flame,
  FlaskConical,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  AppScreen,
  FormLevel,
  LessonPlan,
  MaterialReviewItem,
  Quiz,
  QuizAttempt,
  StudyProgressRecord,
  Subject,
  TopicNote,
  UserAccount,
  UserRole,
} from '../types/app';
import { ALL_FORMS, getSubjectsForForm, isCoreInForm } from '../data/curriculum';
import { formatShortDate } from '../services/storage';
import { getSubjectVisual } from '../utils/subjectVisuals';
import { SubjectIcon } from './SubjectIcon';

interface StudentDashboardProps {
  user: UserAccount;
  selectedForm: FormLevel;
  subjects: Subject[];
  notes: TopicNote[];
  quizzes: Quiz[];
  attempts: QuizAttempt[];
  progress: StudyProgressRecord;
  onSelectSubject: (subjectId: string) => void;
  onOpenNote: (noteId: string) => void;
  onStartQuiz: (quizId: string) => void;
  onNavigate: (screen: AppScreen) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  user,
  selectedForm,
  subjects,
  notes,
  quizzes,
  attempts,
  progress,
  onSelectSubject,
  onOpenNote,
  onStartQuiz,
  onNavigate,
}) => {
  const myAttempts = attempts.filter((a) => a.userId === user.id);
  const avgScore =
    myAttempts.length > 0
      ? Math.round(myAttempts.reduce((acc, a) => acc + a.scorePercent, 0) / myAttempts.length)
      : 0;

  const formSubjects = getSubjectsForForm(subjects, selectedForm);
  const completionPct =
    notes.length > 0 ? Math.round((progress.completedTopicIds.length / notes.length) * 100) : 0;
  const recommendedNote =
    notes.find((n) => n.formLevel === selectedForm && !progress.completedTopicIds.includes(n.id)) ||
    notes.find((n) => !progress.completedTopicIds.includes(n.id)) ||
    notes[0];

  const weakTopics = useMemo(() => {
    const counts = new Map<string, number>();
    myAttempts.forEach((a) => {
      a.weakSubtopics.forEach((wt) => counts.set(wt, (counts.get(wt) || 0) + 1));
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
  }, [myAttempts]);

  const achievements = [
    {
      title: 'First Topic Complete',
      desc: 'Finish 1 lesson note',
      earned: progress.completedTopicIds.length >= 1,
    },
    {
      title: 'Quiz Challenger',
      desc: 'Complete 2+ quizzes',
      earned: myAttempts.length >= 2,
    },
    {
      title: 'Grade A Achiever',
      desc: 'Score 75%+ on any quiz',
      earned: myAttempts.some((a) => a.scorePercent >= 75),
    },
    {
      title: 'Offline Ready',
      desc: 'Save 1+ note offline',
      earned: progress.offlineTopicIds.length >= 1,
    },
  ];

  const firstName = user.fullName.split(' ')[0];
  const ringRadius = 34;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - completionPct / 100);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Royal Blue Hero Greeting Banner with Realistic Celebration Photography & Live Progress Ring */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-sky-700 text-white shadow-md">
        <img
          src="/src/assets/images/photo_students_celebrating_1797716192663.jpg"
          alt="Tanzanian secondary school students celebrating exam success outdoors"
          className="absolute inset-0 w-full h-full object-cover object-top"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.opacity = '0';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/92 via-blue-900/82 to-blue-800/58" />
        <div className="relative z-10 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-sky-100">
              {selectedForm} · {user.schoolName}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold mt-1 font-display">
              Welcome back, {firstName}
            </h1>
            <p className="text-sm text-blue-100 mt-1.5 max-w-xl">
              Learn Today, Succeed Tomorrow. Keep building steady mastery across your O-Level subjects.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => onNavigate('ai_tutor')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-900 bg-white rounded-xl hover:bg-sky-50 cursor-pointer whitespace-nowrap shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Ask AI Tutor
              </button>
              <button
                onClick={() => onNavigate('class_selection')}
                className="px-4 py-2 text-xs font-semibold text-white bg-white/15 backdrop-blur-sm border border-white/30 rounded-xl hover:bg-white/25 cursor-pointer whitespace-nowrap"
              >
                Change Form
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-blue-950/55 backdrop-blur-sm border border-white/25 rounded-2xl px-5 py-4 w-fit shrink-0">
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 84 84">
                <circle cx="42" cy="42" r={ringRadius} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="7" />
                <circle
                  cx="42"
                  cy="42"
                  r={ringRadius}
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  style={{ transition: 'stroke-dashoffset 400ms ease' }}
                />
              </svg>
              <span className="absolute text-base font-bold tabular-nums">{completionPct}%</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-sky-100">Overall Mastery</p>
              <p className="text-sm font-bold mt-0.5 tabular-nums">
                {progress.completedTopicIds.length} of {notes.length} topics
              </p>
              <p className="text-[11px] text-emerald-200 mt-0.5">Keep going!</p>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Strip with Icons */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-slate-500">Topics Completed</p>
            <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {progress.completedTopicIds.length}
              <span className="text-sm font-medium text-slate-400"> / {notes.length}</span>
            </p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <Target className="w-4 h-4" />
          </div>
        </div>
        <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-slate-500">Average Score</p>
            <p className="text-2xl font-bold text-blue-700 mt-1 tabular-nums">
              {myAttempts.length > 0 ? `${avgScore}%` : '—'}
            </p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-slate-500">Offline Saved</p>
            <p className="text-2xl font-bold text-emerald-700 mt-1 tabular-nums">
              {progress.offlineTopicIds.length}
            </p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Download className="w-4 h-4" />
          </div>
        </div>
        <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-slate-500">Study Streak</p>
            <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {progress.streakDays} {progress.streakDays === 1 ? 'day' : 'days'}
            </p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Flame className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Continue Learning & Quick Revision */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {recommendedNote && (
          <div className="lg:col-span-7 bg-white border border-blue-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between card-lift">
            <div>
              <p className="text-xs font-semibold text-emerald-700">Continue Learning</p>
              <h2 className="text-xl font-bold text-slate-900 mt-2 font-display">
                {recommendedNote.title}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {recommendedNote.subjectName} · {recommendedNote.formLevel} · {recommendedNote.estimatedMinutes} min read
              </p>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {recommendedNote.summary}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenNote(recommendedNote.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 cursor-pointer whitespace-nowrap"
              >
                Read Topic Notes
                <ArrowRight className="w-4 h-4" />
              </button>
              {recommendedNote.interactiveLabId && (
                <button
                  onClick={() => onNavigate('interactive_lesson')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl hover:bg-emerald-100 cursor-pointer whitespace-nowrap"
                >
                  <FlaskConical className="w-4 h-4" />
                  Open Interactive Lab
                </button>
              )}
            </div>
          </div>
        )}

        <div className="lg:col-span-5 bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 font-display">Areas to Revise</h2>
          <p className="text-xs text-slate-500 mt-0.5">Based on your recent quiz answers</p>
          {weakTopics.length === 0 ? (
            <p className="text-sm text-slate-600 mt-5">
              Complete a practice quiz to see which subtopics need extra practice.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {weakTopics.map(([topicName, count]) => (
                <li key={topicName} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <span className="text-slate-800 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    {topicName}
                  </span>
                  <span className="text-xs text-slate-500 tabular-nums shrink-0">
                    Missed {count}×
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => onNavigate('quiz')}
              className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              Take a practice quiz →
            </button>
            <button
              onClick={() => onNavigate('progress')}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer inline-flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              Offline Library
            </button>
          </div>
        </div>
      </div>

      {/* Learning Achievements */}
      <section className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900 font-display">Learning Achievements</h2>
          </div>
          <span className="text-xs font-semibold text-emerald-700 tabular-nums">
            {achievements.filter((a) => a.earned).length}/{achievements.length} earned
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {achievements.map((ach) => (
            <div
              key={ach.title}
              className={`p-4 rounded-xl border ${
                ach.earned
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-slate-50 border-slate-200 opacity-75'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs font-semibold ${ach.earned ? 'text-emerald-700' : 'text-slate-500'}`}>
                  {ach.earned ? 'Earned' : 'Locked'}
                </span>
                <CheckCircle2 className={`w-4 h-4 ${ach.earned ? 'text-emerald-600' : 'text-slate-300'}`} />
              </div>
              <p className="text-sm font-bold text-slate-900 mt-1.5">{ach.title}</p>
              <p className="text-xs text-slate-600 mt-0.5">{ach.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Illustrated Subjects for Your Form */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 font-display">Subjects for {selectedForm}</h2>
            <p className="text-xs text-slate-500">{formSubjects.length} subjects available in this class</p>
          </div>
          <button
            onClick={() => onNavigate('subjects')}
            className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer whitespace-nowrap"
          >
            View all subjects →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {formSubjects.slice(0, 6).map((subject) => {
            const topicCount = notes.filter((n) => n.subjectId === subject.id).length;
            const completedCount = notes.filter(
              (n) => n.subjectId === subject.id && progress.completedTopicIds.includes(n.id)
            ).length;
            const pct = topicCount > 0 ? Math.round((completedCount / topicCount) * 100) : 0;
            const core = isCoreInForm(subject, selectedForm);
            const visual = getSubjectVisual(subject);

            return (
              <button
                key={subject.id}
                onClick={() => onSelectSubject(subject.id)}
                className="text-left bg-white border border-blue-100 rounded-2xl overflow-hidden card-lift cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className={`relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br ${visual.gradientClass}`}>
                    {visual.image ? (
                      <img
                        src={visual.image}
                        alt={subject.name}
                        className={`w-full h-full object-cover ${visual.imagePosition || 'object-center'}`}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.style.opacity = '0';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-between px-5 text-white/95">
                        <span className="text-xs font-semibold text-white/80 tracking-wide">
                          {subject.category}
                        </span>
                        <SubjectIcon name={subject.iconName} className="w-11 h-11 opacity-85" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-900/10 to-transparent" />
                    <div
                      className="absolute bottom-2.5 left-3 w-8 h-8 rounded-lg flex items-center justify-center text-white border border-white/30 shadow-sm"
                      style={{ backgroundColor: subject.colorHex }}
                    >
                      <SubjectIcon name={subject.iconName} className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-4 pb-2">
                    <p className="text-[11px] text-slate-500 tabular-nums">
                      {core ? 'Core' : 'Optional'} · {subject.code}
                    </p>
                    <h3 className="text-sm font-bold text-slate-900 mt-1">{subject.name}</h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{subject.description}</p>
                  </div>
                </div>
                <div className="px-4 pb-4 pt-2">
                  <div className="flex justify-between text-[11px] text-slate-600 mb-1 tabular-nums">
                    <span>{topicCount > 0 ? `${completedCount}/${topicCount} done` : 'Ask AI Tutor'}</span>
                    <span className="font-semibold text-emerald-700">{pct}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-blue-50 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent Quizzes */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-slate-900">Recent Quiz Results</h2>
          <button
            onClick={() => quizzes[0] && onStartQuiz(quizzes[0].id)}
            className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            Start Quick Drill
          </button>
        </div>
        {myAttempts.length === 0 ? (
          <p className="text-sm text-slate-500">No quizzes completed yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500 font-medium">
                  <th className="pb-2.5 pr-4">Quiz Title</th>
                  <th className="pb-2.5 pr-4">Subject</th>
                  <th className="pb-2.5 pr-4">Score</th>
                  <th className="pb-2.5 pr-4">Grade</th>
                  <th className="pb-2.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myAttempts.slice(0, 5).map((att) => (
                  <tr key={att.id}>
                    <td className="py-3 pr-4 font-medium text-slate-900">{att.quizTitle}</td>
                    <td className="py-3 pr-4 text-slate-600">{att.subjectName}</td>
                    <td className="py-3 pr-4 tabular-nums font-semibold text-slate-900">
                      {att.scorePercent}% ({att.earnedMarks}/{att.totalMarks})
                    </td>
                    <td className="py-3 pr-4 tabular-nums font-semibold text-blue-700">
                      Grade {att.grade}
                    </td>
                    <td className="py-3 text-slate-500 text-xs whitespace-nowrap">
                      {formatShortDate(att.completedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

interface TeacherDashboardProps {
  user: UserAccount;
  subjects: Subject[];
  notes: TopicNote[];
  quizzes: Quiz[];
  attempts: QuizAttempt[];
  lessonPlans: LessonPlan[];
  reviewQueue: MaterialReviewItem[];
  onNavigate: (screen: AppScreen) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  user,
  subjects,
  notes,
  quizzes,
  attempts,
  lessonPlans,
  reviewQueue,
  onNavigate,
}) => {
  const taughtIds = user.subjectsTaught || [];
  const taughtSubjects = subjects.filter((s) => taughtIds.includes(s.id));

  const subjectPerformance = useMemo(() => {
    const map = new Map<string, { name: string; total: number; count: number }>();
    attempts.forEach((att) => {
      const curr = map.get(att.subjectId) || { name: att.subjectName, total: 0, count: 0 };
      curr.total += att.scorePercent;
      curr.count += 1;
      map.set(att.subjectId, curr);
    });
    return Array.from(map.values()).map((row) => ({
      name: row.name,
      avg: Math.round(row.total / row.count),
      attempts: row.count,
    }));
  }, [attempts]);

  const difficultTopics = useMemo(() => {
    const counts = new Map<string, number>();
    attempts.forEach((att) => {
      att.weakSubtopics.forEach((wt) => counts.set(wt, (counts.get(wt) || 0) + 1));
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [attempts]);

  const myUploads = reviewQueue.filter((r) => r.uploadedById === user.id);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-sky-700 p-6 sm:p-7 text-white shadow-md">
        <img
          src="/src/assets/images/photo_students_computers_1797716194855.jpg"
          alt="Students learning in a bright modern computer laboratory"
          className="absolute inset-0 w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.opacity = '0';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/92 via-blue-900/82 to-blue-800/60" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-sky-100">Teacher Workspace · {user.schoolName}</p>
            <h1 className="text-2xl sm:text-3xl font-bold mt-1 font-display">
              {user.fullName}
            </h1>
            <p className="text-xs text-blue-100 mt-1">
              Teaching: {taughtSubjects.map((s) => s.name).join(' · ') || 'All O-Level Subjects'}
            </p>
          </div>
          <button
            onClick={() => onNavigate('teacher_cms')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-blue-900 bg-white rounded-xl hover:bg-sky-50 cursor-pointer whitespace-nowrap shadow-sm self-start sm:self-auto"
          >
            <FilePlus2 className="w-4 h-4" />
            Manage Content & Lesson Plans
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm">
          <p className="text-xs text-slate-500">Lesson Plans</p>
          <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{lessonPlans.length}</p>
        </div>
        <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm">
          <p className="text-xs text-slate-500">Quizzes Published</p>
          <p className="text-2xl font-bold text-blue-700 mt-1 tabular-nums">{quizzes.length}</p>
        </div>
        <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm">
          <p className="text-xs text-slate-500">Student Quiz Attempts</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1 tabular-nums">{attempts.length}</p>
        </div>
        <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm">
          <p className="text-xs text-slate-500">Submissions in Review</p>
          <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {myUploads.filter((m) => m.status === 'pending').length}
          </p>
        </div>
      </div>

      {/* Performance Chart & Difficult Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-slate-900">Average Student Score by Subject</h2>
          <p className="text-xs text-slate-500 mt-0.5">Calculated from saved quiz attempts</p>
          <div className="mt-6 space-y-4">
            {subjectPerformance.length === 0 ? (
              <p className="text-sm text-slate-500">No student attempts recorded yet.</p>
            ) : (
              subjectPerformance.map((row) => (
                <div key={row.name}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-medium text-slate-800">{row.name}</span>
                    <span className="tabular-nums text-slate-600">
                      {row.avg}% avg · {row.attempts} {row.attempts === 1 ? 'attempt' : 'attempts'}
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        row.avg >= 65 ? 'bg-emerald-600' : row.avg >= 45 ? 'bg-blue-600' : 'bg-amber-500'
                      }`}
                      style={{ width: `${row.avg}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-slate-900">Difficult Topics to Reteach</h2>
          <p className="text-xs text-slate-500 mt-0.5">Subtopics students miss most often</p>
          {difficultTopics.length === 0 ? (
            <p className="text-sm text-slate-500 mt-4">No difficult topics flagged yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {difficultTopics.map(([topic, count]) => (
                <li key={topic} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <span className="text-slate-800 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    {topic}
                  </span>
                  <span className="text-xs text-slate-500 tabular-nums shrink-0">{count} missed</span>
                </li>
              ))}
            </ul>
          )}
          <button
            onClick={() => onNavigate('teacher_cms')}
            className="mt-5 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            Create a revision lesson plan →
          </button>
        </div>
      </div>

      {/* Quick Teaching Tools */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => onNavigate('teacher_cms')}
          className="text-left p-5 bg-white border border-slate-200 rounded-xl hover:border-blue-300 cursor-pointer"
        >
          <FilePlus2 className="w-5 h-5 text-blue-700 mb-2" />
          <h3 className="text-sm font-semibold text-slate-900">Prepare Lesson Plan</h3>
          <p className="text-xs text-slate-600 mt-1">Use the TIE competence-based lesson structure.</p>
        </button>
        <button
          onClick={() => onNavigate('subjects')}
          className="text-left p-5 bg-white border border-slate-200 rounded-xl hover:border-blue-300 cursor-pointer"
        >
          <BookOpen className="w-5 h-5 text-emerald-700 mb-2" />
          <h3 className="text-sm font-semibold text-slate-900">Browse Teaching Notes ({notes.length})</h3>
          <p className="text-xs text-slate-600 mt-1">Inspect multi-source explanations and diagrams.</p>
        </button>
        <button
          onClick={() => onNavigate('quiz')}
          className="text-left p-5 bg-white border border-slate-200 rounded-xl hover:border-blue-300 cursor-pointer"
        >
          <ClipboardCheck className="w-5 h-5 text-blue-700 mb-2" />
          <h3 className="text-sm font-semibold text-slate-900">Review Quizzes</h3>
          <p className="text-xs text-slate-600 mt-1">Test student assessments before assigning.</p>
        </button>
      </div>
    </div>
  );
};

interface AdminDashboardProps {
  users: UserAccount[];
  subjects: Subject[];
  notes: TopicNote[];
  quizzes: Quiz[];
  attempts: QuizAttempt[];
  reviewQueue: MaterialReviewItem[];
  onReviewDecision: (itemId: string, status: 'approved' | 'needs_revision', feedback: string) => void;
  onToggleSubjectEnabled: (subjectId: string) => void;
  onToggleUserStatus: (userId: string) => void;
  onChangeUserRole: (userId: string, role: UserRole) => void;
  onAddSubject: (subject: Subject) => void;
  onResetDemo: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  users,
  subjects,
  notes,
  quizzes,
  attempts,
  reviewQueue,
  onReviewDecision,
  onToggleSubjectEnabled,
  onToggleUserStatus,
  onChangeUserRole,
  onAddSubject,
  onResetDemo,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'subjects' | 'users'>('overview');
  const [feedbackMap, setFeedbackMap] = useState<Record<string, string>>({});
  const [newSubjName, setNewSubjName] = useState('');
  const [newSubjCode, setNewSubjCode] = useState('');
  const [newSubjForms, setNewSubjForms] = useState<FormLevel[]>(['Form 3', 'Form 4']);

  const pendingCount = reviewQueue.filter((i) => i.status === 'pending').length;

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubjName.trim() || newSubjForms.length === 0) return;
    onAddSubject({
      id: `subj-${Date.now()}`,
      name: newSubjName.trim(),
      code: newSubjCode.trim() || '099',
      category: 'Business & Technical',
      forms: newSubjForms,
      coreInForms: [],
      description: 'Custom subject added by school administrator.',
      iconName: 'book',
      colorHex: '#1D4ED8',
      enabled: true,
    });
    setNewSubjName('');
    setNewSubjCode('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white shadow-md">
        <img
          src="/src/assets/images/photo_library_reading_books_1797716195977.jpg"
          alt="Students reading textbooks in a bright secondary school library"
          className="absolute inset-0 w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.opacity = '0';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/92 via-blue-900/84 to-blue-800/62" />
        <div className="relative z-10 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-sky-200">Administration · KUFAULU NI LAZIMA</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1 font-display">
              Administrator Console
            </h1>
            <p className="text-sm text-blue-100 mt-1">
              Review teacher materials, manage O-Level subjects, and monitor school accounts.
            </p>
          </div>
          <button
            onClick={onResetDemo}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-900 bg-white rounded-xl hover:bg-sky-50 cursor-pointer whitespace-nowrap shadow-sm self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Data
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-sky-100/80 border border-blue-100 rounded-xl w-fit">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'reviews', label: `Content Review (${pendingCount})` },
          { id: 'subjects', label: 'Subjects & Classes' },
          { id: 'users', label: `Users (${users.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab.id ? 'bg-blue-700 text-white shadow-sm' : 'text-slate-700 hover:text-blue-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Total Users</p>
              <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{users.length}</p>
            </div>
            <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Active Subjects</p>
              <p className="text-2xl font-bold text-blue-700 mt-1 tabular-nums">
                {subjects.filter((s) => s.enabled).length}
              </p>
            </div>
            <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Pending Approvals</p>
              <p className="text-2xl font-bold text-amber-600 mt-1 tabular-nums">{pendingCount}</p>
            </div>
            <div className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Quizzes Taken</p>
              <p className="text-2xl font-bold text-emerald-700 mt-1 tabular-nums">{attempts.length}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-blue-700" />
                <h2 className="text-base font-semibold text-slate-900">Content Quality Summary</h2>
              </div>
              <div className="space-y-2.5 text-sm text-slate-700">
                <div className="flex justify-between">
                  <span>Sample demo notes (clearly labelled)</span>
                  <span className="font-semibold tabular-nums">
                    {notes.filter((n) => n.contentStatus === 'sample_demo').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Teacher-uploaded approved notes</span>
                  <span className="font-semibold tabular-nums">
                    {notes.filter((n) => n.contentStatus === 'approved').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Published practice quizzes</span>
                  <span className="font-semibold tabular-nums">{quizzes.length}</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-emerald-700" />
                <h2 className="text-base font-semibold text-slate-900">Account Breakdown</h2>
              </div>
              <div className="space-y-2.5 text-sm text-slate-700">
                <div className="flex justify-between">
                  <span>Students</span>
                  <span className="font-semibold tabular-nums">
                    {users.filter((u) => u.role === 'student').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Teachers</span>
                  <span className="font-semibold tabular-nums">
                    {users.filter((u) => u.role === 'teacher').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Administrators</span>
                  <span className="font-semibold tabular-nums">
                    {users.filter((u) => u.role === 'admin').length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="space-y-4">
          {reviewQueue.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
              No teacher materials submitted for review yet.
            </div>
          ) : (
            reviewQueue.map((item) => (
              <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-slate-500">
                      {item.materialType} · {item.subjectName} · {item.formLevel} · Uploaded by {item.uploadedByName}
                    </p>
                    <h3 className="text-base font-semibold text-slate-900 mt-1">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-1.5">{item.summary}</p>
                    <p className="text-xs text-slate-500 mt-2">Reference: {item.referenceText}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold shrink-0 capitalize ${
                      item.status === 'approved'
                        ? 'text-emerald-700'
                        : item.status === 'needs_revision'
                        ? 'text-amber-700'
                        : 'text-blue-700'
                    }`}
                  >
                    {item.status === 'approved' ? (
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                      </span>
                    ) : item.status === 'needs_revision' ? (
                      'Needs Revision'
                    ) : (
                      'Pending Review'
                    )}
                  </span>
                </div>

                {item.status === 'pending' && (
                  <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={feedbackMap[item.id] || ''}
                      onChange={(e) =>
                        setFeedbackMap((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      placeholder="Optional reviewer note (e.g. verify textbook year)..."
                      className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          onReviewDecision(
                            item.id,
                            'approved',
                            feedbackMap[item.id] || 'Aligned with TIE topic guidelines.'
                          )
                        }
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap"
                      >
                        Approve Material
                      </button>
                      <button
                        onClick={() =>
                          onReviewDecision(
                            item.id,
                            'needs_revision',
                            feedbackMap[item.id] || 'Please check reference details and simplify language.'
                          )
                        }
                        className="px-3.5 py-2 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 cursor-pointer whitespace-nowrap"
                      >
                        Request Revision
                      </button>
                    </div>
                  </div>
                )}

                {item.reviewFeedback && item.status !== 'pending' && (
                  <p className="mt-3 text-xs text-slate-500">Review note: {item.reviewFeedback}</p>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'subjects' && (
        <div className="space-y-6">
          <form onSubmit={handleCreateSubject} className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">Add Subject</h2>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                type="text"
                required
                value={newSubjName}
                onChange={(e) => setNewSubjName(e.target.value)}
                placeholder="Subject name (e.g. French Language)"
                className="sm:col-span-2 px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                value={newSubjCode}
                onChange={(e) => setNewSubjCode(e.target.value)}
                placeholder="Code (e.g. 023)"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <button
                type="submit"
                className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
              >
                Add Subject
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500">Available in:</span>
              {ALL_FORMS.map((f) => {
                const active = newSubjForms.includes(f);
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() =>
                      setNewSubjForms((prev) =>
                        prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]
                      )
                    }
                    className={`px-2.5 py-1 rounded-md border font-medium cursor-pointer ${
                      active
                        ? 'bg-blue-50 text-blue-800 border-blue-200'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </form>

          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500 font-medium bg-slate-50">
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Forms Taught</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subjects.map((s) => (
                  <tr key={s.id}>
                    <td className="py-3 px-4 font-medium text-slate-900">{s.name}</td>
                    <td className="py-3 px-4 tabular-nums text-slate-600">{s.code}</td>
                    <td className="py-3 px-4 text-xs text-slate-600">{s.forms.join(', ')}</td>
                    <td className="py-3 px-4 text-xs font-semibold">
                      <span className={s.enabled ? 'text-emerald-700' : 'text-slate-400'}>
                        {s.enabled ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onToggleSubjectEnabled(s.id)}
                        className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                      >
                        {s.enabled ? 'Disable' : 'Enable'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 font-medium bg-slate-50">
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 px-4 font-medium text-slate-900">
                    {u.fullName}
                    {u.formLevel && <span className="text-xs text-slate-500 ml-1.5">· {u.formLevel}</span>}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600">{u.email}</td>
                  <td className="py-3 px-4">
                    <select
                      value={u.role}
                      onChange={(e) => onChangeUserRole(u.id, e.target.value as UserRole)}
                      className="text-xs border border-slate-300 rounded-md px-2 py-1 bg-white"
                    >
                      <option value="student">Student</option>
                      <option value="teacher">Teacher</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="py-3 px-4 text-xs font-semibold capitalize">
                    <span className={u.status === 'active' ? 'text-emerald-700' : 'text-red-700'}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onToggleUserStatus(u.id)}
                      className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                    >
                      {u.status === 'active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
