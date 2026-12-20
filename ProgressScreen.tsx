import React from 'react';
import { BookOpen, CheckCircle2, Download, Trash2 } from 'lucide-react';
import { QuizAttempt, StudyProgressRecord, Subject, TopicNote } from '../types/app';
import { formatShortDate } from '../services/storage';

interface ProgressScreenProps {
  subjects: Subject[];
  notes: TopicNote[];
  attempts: QuizAttempt[];
  progress: StudyProgressRecord;
  onOpenNote: (noteId: string) => void;
  onRemoveOffline: (noteId: string) => void;
}

export const ProgressScreen: React.FC<ProgressScreenProps> = ({
  subjects,
  notes,
  attempts,
  progress,
  onOpenNote,
  onRemoveOffline,
}) => {
  const offlineNotes = notes.filter((n) => progress.offlineTopicIds.includes(n.id));
  const avgScore =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.scorePercent, 0) / attempts.length)
      : 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <p className="text-xs font-medium text-slate-500">Academic Tracking & Offline Revision</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 font-display">
          Progress & Offline Library
        </h1>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Completed Topics</p>
          <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {progress.completedTopicIds.length} / {notes.length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Quizzes Taken</p>
          <p className="text-2xl font-bold text-blue-700 mt-1 tabular-nums">{attempts.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Average Score</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1 tabular-nums">
            {attempts.length > 0 ? `${avgScore}%` : '—'}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Saved Offline</p>
          <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{offlineNotes.length}</p>
        </div>
      </div>

      {/* Offline Downloaded Notes Library */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-1">
          <Download className="w-4 h-4 text-blue-700" />
          <h2 className="text-base font-bold text-slate-900 font-display">Downloaded Notes for Offline Study</h2>
        </div>
        <p className="text-xs text-slate-500 mb-4">
          These notes stay saved inside your browser so you can revise even without mobile data.
        </p>

        {offlineNotes.length === 0 ? (
          <p className="text-sm text-slate-500 py-4">
            You have not saved any notes offline yet. Open any topic note and tap “Save Offline”.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {offlineNotes.map((note) => (
              <div key={note.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{note.title}</p>
                  <p className="text-xs text-slate-500">
                    {note.subjectName} · {note.formLevel} · {note.estimatedMinutes} min read
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenNote(note.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Read Offline
                  </button>
                  <button
                    onClick={() => onRemoveOffline(note.id)}
                    className="p-1.5 text-slate-500 hover:text-red-700 rounded-lg hover:bg-red-50 cursor-pointer"
                    aria-label="Remove offline copy"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Subject Mastery & Quiz History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900">Topic Completion by Subject</h2>
          {subjects
            .filter((s) => notes.some((n) => n.subjectId === s.id))
            .map((subj) => {
              const total = notes.filter((n) => n.subjectId === subj.id).length;
              const done = notes.filter(
                (n) => n.subjectId === subj.id && progress.completedTopicIds.includes(n.id)
              ).length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              return (
                <div key={subj.id}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-slate-800">{subj.name}</span>
                    <span className="tabular-nums text-slate-600">
                      {done}/{total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-4">Quiz Score History</h2>
          {attempts.length === 0 ? (
            <p className="text-sm text-slate-500">Complete your first quiz to build your score chart.</p>
          ) : (
            <div className="space-y-3">
              {attempts.slice(0, 6).map((att) => (
                <div key={att.id} className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-0">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{att.quizTitle}</p>
                    <p className="text-xs text-slate-500">{formatShortDate(att.completedAt)}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 text-xs font-semibold tabular-nums">
                    <span className="text-slate-900">{att.scorePercent}%</span>
                    <span className="text-blue-700 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Grade {att.grade}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
