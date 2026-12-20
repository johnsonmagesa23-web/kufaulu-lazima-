import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FlaskConical,
  MessageSquare,
  Search,
} from 'lucide-react';
import {
  FormLevel,
  LabId,
  Quiz,
  StudyProgressRecord,
  Subject,
  SubjectCategory,
  TopicNote,
} from '../types/app';
import { ALL_FORMS, FORM_DESCRIPTIONS, getSubjectsForForm, isCoreInForm } from '../data/curriculum';
import { getSubjectVisual } from '../utils/subjectVisuals';
import { SubjectIcon } from './SubjectIcon';

interface ClassSelectionScreenProps {
  selectedForm: FormLevel;
  subjects: Subject[];
  onSelectForm: (form: FormLevel) => void;
}

export const ClassSelectionScreen: React.FC<ClassSelectionScreenProps> = ({
  selectedForm,
  subjects,
  onSelectForm,
}) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 rounded-2xl p-6 text-white">
        <p className="text-xs font-semibold text-sky-100">Tanzania O-Level Secondary Education</p>
        <h1 className="text-2xl sm:text-3xl font-bold mt-1 font-display">
          Choose your class (Form)
        </h1>
        <p className="text-sm text-blue-50 mt-2 max-w-2xl">
          Subjects follow actual availability per class. For example, Literature in English and Additional Mathematics are offered in Form Three and Form Four.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ALL_FORMS.map((form, idx) => {
          const info = FORM_DESCRIPTIONS[form];
          const formSubjects = getSubjectsForForm(subjects, form);
          const coreCount = formSubjects.filter((s) => isCoreInForm(s, form)).length;
          const isSelected = selectedForm === form;
          return (
            <button
              key={form}
              onClick={() => onSelectForm(form)}
              className={`text-left p-6 rounded-2xl border transition-all cursor-pointer card-lift flex flex-col justify-between ${
                isSelected
                  ? 'bg-blue-50 border-blue-600 ring-1 ring-blue-600/20'
                  : 'bg-white border-blue-100 hover:border-blue-400'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-700 to-sky-500 text-white font-display font-bold flex items-center justify-center text-sm shadow-sm">
                      F{idx + 1}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 font-display">{form}</h2>
                      <p className="text-xs font-semibold text-emerald-700">{info.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-blue-700 tabular-nums">
                    {formSubjects.length} subjects
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">{info.focus}</p>
                <p className="text-xs text-slate-500 mt-3">
                  Core: {coreCount} · Optional/Streamed: {formSubjects.length - coreCount}
                </p>
                <p className="text-xs text-slate-500 mt-1">{info.examNote}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-blue-100 flex items-center justify-between text-xs font-semibold text-blue-700">
                <span>{isSelected ? 'Currently selected · Open Subjects' : `Select ${form}`}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface SubjectsScreenProps {
  selectedForm: FormLevel;
  subjects: Subject[];
  notes: TopicNote[];
  progress: StudyProgressRecord;
  onChangeForm: (form: FormLevel) => void;
  onOpenSubject: (subjectId: string) => void;
}

const CATEGORY_TABS: ('All' | SubjectCategory)[] = [
  'All',
  'Core',
  'Sciences & Maths',
  'Languages',
  'Humanities',
  'Business & Technical',
];

export const SubjectsScreen: React.FC<SubjectsScreenProps> = ({
  selectedForm,
  subjects,
  notes,
  progress,
  onChangeForm,
  onOpenSubject,
}) => {
  const [category, setCategory] = useState<'All' | SubjectCategory>('All');
  const [query, setQuery] = useState('');

  const available = useMemo(() => getSubjectsForForm(subjects, selectedForm), [subjects, selectedForm]);

  const filtered = useMemo(() => {
    return available.filter((s) => {
      const matchesCat =
        category === 'All' ||
        (category === 'Core' ? isCoreInForm(s, selectedForm) : s.category === category);
      const q = query.trim().toLowerCase();
      const matchesSearch =
        !q || s.name.toLowerCase().includes(q) || s.code.includes(q) || s.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [available, category, query, selectedForm]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700">TIE-Aligned Curriculum Subjects</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 font-display">
            Subjects for {selectedForm}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {available.length} subjects available in {selectedForm}
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-blue-50 rounded-xl w-fit border border-blue-100">
          {ALL_FORMS.map((f) => (
            <button
              key={f}
              onClick={() => onChangeForm(f)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                selectedForm === f
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-blue-900 hover:bg-blue-100/70'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setCategory(tab)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                category === tab
                  ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                  : 'bg-white text-slate-700 border-blue-100 hover:bg-blue-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-blue-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subjects or code..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-blue-200 rounded-xl focus:border-blue-600"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-blue-100 rounded-2xl p-8 text-center text-sm text-slate-500">
          No subjects match your filter in {selectedForm}.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((subject) => {
            const subjNotes = notes.filter((n) => n.subjectId === subject.id);
            const doneCount = subjNotes.filter((n) => progress.completedTopicIds.includes(n.id)).length;
            const pct = subjNotes.length > 0 ? Math.round((doneCount / subjNotes.length) * 100) : 0;
            const core = isCoreInForm(subject, selectedForm);
            const visual = getSubjectVisual(subject);

            return (
              <button
                key={subject.id}
                onClick={() => onOpenSubject(subject.id)}
                className={`text-left bg-white border border-blue-100 rounded-2xl overflow-hidden card-lift cursor-pointer flex flex-col justify-between ${visual.borderAccent}`}
              >
                <div>
                  {/* Photographic Subject Header */}
                  <div className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${visual.gradientClass}`}>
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
                      <div className="w-full h-full flex flex-col items-start justify-center px-6 text-white/95">
                        <SubjectIcon name={subject.iconName} className="w-12 h-12 opacity-90 mb-3" />
                        <span className="text-xs font-semibold text-white/80">
                          {subject.category}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-900/10 to-transparent" />
                    <div
                      className="absolute bottom-3 left-3 w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md border border-white/30"
                      style={{ backgroundColor: subject.colorHex }}
                    >
                      <SubjectIcon name={subject.iconName} className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 pb-3">
                    <p className="text-[11px] font-medium text-slate-500 tabular-nums">
                      {core ? 'Core Subject' : 'Optional / Stream'} · Code {subject.code}
                    </p>
                    <h2 className="text-base font-bold text-slate-900 mt-1 font-display leading-snug">
                      {subject.name}
                    </h2>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                      {subject.description}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-2">
                      Forms: {subject.forms.join(', ')}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 mt-2">
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
                    <span className="tabular-nums">
                      {subjNotes.length} {subjNotes.length === 1 ? 'topic note' : 'topic notes'}
                    </span>
                    <span className="tabular-nums font-semibold text-emerald-700">{pct}%</span>
                  </div>
                  <div className="w-full h-2 bg-blue-50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface TopicsScreenProps {
  subject: Subject;
  selectedForm: FormLevel;
  notes: TopicNote[];
  quizzes: Quiz[];
  progress: StudyProgressRecord;
  onBack: () => void;
  onOpenNote: (noteId: string) => void;
  onToggleOffline: (noteId: string) => void;
  onToggleComplete: (noteId: string) => void;
  onOpenLab: (labId?: LabId) => void;
  onStartQuiz: (quizId: string) => void;
  onAskTutor: (subjectName: string, topicTitle?: string) => void;
}

export const TopicsScreen: React.FC<TopicsScreenProps> = ({
  subject,
  selectedForm,
  notes,
  quizzes,
  progress,
  onBack,
  onOpenNote,
  onToggleOffline,
  onToggleComplete,
  onOpenLab,
  onStartQuiz,
  onAskTutor,
}) => {
  const subjectNotes = notes.filter((n) => n.subjectId === subject.id);
  const subjectQuizzes = quizzes.filter((q) => q.subjectId === subject.id);
  const visual = getSubjectVisual(subject);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Subjects
        </button>

        {/* Illustrated Subject Banner */}
        <div className="bg-white border border-blue-100 rounded-2xl overflow-hidden shadow-sm">
          <div className={`grid grid-cols-1 md:grid-cols-12 items-stretch`}>
            <div className="md:col-span-8 p-6 flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm"
                  style={{ backgroundColor: subject.colorHex }}
                >
                  <SubjectIcon name={subject.iconName} className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 font-display">{subject.name}</h1>
                  <p className="text-xs text-slate-500">
                    Code {subject.code} · {selectedForm} · Offered in {subject.forms.join(', ')}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-600 mt-3 max-w-xl leading-relaxed">{subject.description}</p>
              <div className="mt-4">
                <button
                  onClick={() => onAskTutor(subject.name)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 cursor-pointer whitespace-nowrap"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Ask AI Tutor about {subject.name}
                </button>
              </div>
            </div>

            <div className={`md:col-span-4 aspect-[4/3] md:aspect-auto min-h-[180px] bg-gradient-to-br ${visual.gradientClass} overflow-hidden flex items-center justify-center`}>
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
                <SubjectIcon name={subject.iconName} className="w-14 h-14 text-white/85" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Topic Notes List */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900 font-display">Topics & Learning Notes</h2>
        {subjectNotes.length === 0 ? (
          <div className="bg-white border border-blue-100 rounded-2xl p-8 text-center shadow-sm">
            <BookOpen className="w-8 h-8 text-blue-300 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-800">
              No demonstration notes added for {subject.name} yet.
            </p>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Teachers can add new topic notes from the Content Management workspace, or you can ask the AI Tutor to explain any {subject.name} topic right now.
            </p>
            <button
              onClick={() => onAskTutor(subject.name)}
              className="mt-4 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 cursor-pointer"
            >
              Ask AI Tutor for a {subject.name} Lesson
            </button>
          </div>
        ) : (
          subjectNotes.map((note) => {
            const isCompleted = progress.completedTopicIds.includes(note.id);
            const isOffline = progress.offlineTopicIds.includes(note.id);
            const linkedQuiz = subjectQuizzes.find((q) => q.topicId === note.id);

            return (
              <div key={note.id} className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm card-lift">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-xs text-slate-500">
                      Topic {note.topicNumber} · {note.formLevel} · {note.estimatedMinutes} min read ·{' '}
                      {note.contentStatus === 'sample_demo'
                        ? 'Sample demonstration note'
                        : note.contentStatus === 'approved'
                        ? 'Admin approved teacher note'
                        : 'Teacher draft'}
                    </p>
                    <h3 className="text-lg font-bold text-slate-900 font-display">{note.title}</h3>
                    <p className="text-xs text-slate-600">
                      Subtopics: {note.subtopics.join(' · ')}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onToggleComplete(note.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                        isCompleted
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-white text-slate-600 border-slate-300 hover:bg-emerald-50'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isCompleted ? 'Completed' : 'Mark Done'}
                    </button>
                    <button
                      onClick={() => onToggleOffline(note.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
                        isOffline
                          ? 'bg-blue-50 text-blue-800 border-blue-200'
                          : 'bg-white text-slate-600 border-slate-300 hover:bg-blue-50'
                      }`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      {isOffline ? 'Saved Offline' : 'Save Offline'}
                    </button>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => onOpenNote(note.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 cursor-pointer whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Read 10-Part Notes & Compare Sources
                  </button>
                  {note.interactiveLabId && (
                    <button
                      onClick={() => onOpenLab(note.interactiveLabId)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl hover:bg-emerald-100 cursor-pointer whitespace-nowrap"
                    >
                      <FlaskConical className="w-3.5 h-3.5" />
                      Interactive Activity
                    </button>
                  )}
                  {linkedQuiz && (
                    <button
                      onClick={() => onStartQuiz(linkedQuiz.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-800 bg-sky-50 border border-sky-200 rounded-xl hover:bg-sky-100 cursor-pointer whitespace-nowrap"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" />
                      Take Quiz
                    </button>
                  )}
                  <button
                    onClick={() => onAskTutor(subject.name, note.title)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-blue-700 cursor-pointer whitespace-nowrap"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Ask AI Tutor
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Subject Quizzes */}
      {subjectQuizzes.length > 0 && (
        <div className="space-y-3 pt-2">
          <h2 className="text-base font-bold text-slate-900 font-display">Practice Quizzes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjectQuizzes.map((q) => (
              <div key={q.id} className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm card-lift">
                <p className="text-xs text-slate-500">
                  {q.formLevel} · {q.questions.length} questions · {q.durationMinutes} min · {q.sourceLabel}
                </p>
                <h3 className="text-base font-bold text-slate-900 mt-1">{q.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{q.description}</p>
                <button
                  onClick={() => onStartQuiz(q.id)}
                  className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 cursor-pointer"
                >
                  Start Quiz
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
