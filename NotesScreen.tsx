import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Columns2,
  Download,
  FlaskConical,
  MessageSquare,
  Printer,
} from 'lucide-react';
import { LabId, TopicNote } from '../types/app';

interface NotesScreenProps {
  note: TopicNote;
  isCompleted: boolean;
  isOffline: boolean;
  linkedQuizId?: string;
  onBack: () => void;
  onToggleComplete: () => void;
  onToggleOffline: () => void;
  onOpenLab: (labId?: LabId) => void;
  onStartQuiz: (quizId: string) => void;
  onAskTutor: (subjectName: string, topicTitle: string) => void;
}

export const NotesScreen: React.FC<NotesScreenProps> = ({
  note,
  isCompleted,
  isOffline,
  linkedQuizId,
  onBack,
  onToggleComplete,
  onToggleOffline,
  onOpenLab,
  onStartQuiz,
  onAskTutor,
}) => {
  const [compareOpen, setCompareOpen] = useState(true);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});
  const [selectedSourceIdx, setSelectedSourceIdx] = useState<'all' | number>('all');

  const toggleAnswer = (idx: number) => {
    setRevealedAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleDownloadText = () => {
    const lines = [
      `KUFAULU NI LAZIMA — Learn Today, Succeed Tomorrow.`,
      `${note.subjectName} · ${note.formLevel} · Topic ${note.topicNumber}`,
      `TITLE: ${note.title}`,
      `STATUS: ${note.contentStatus === 'sample_demo' ? 'Sample demonstration note (not officially endorsed by TIE)' : 'Approved educational material'}`,
      '',
      'LEARNING OBJECTIVES:',
      ...note.objectives.map((o, i) => `${i + 1}. ${o}`),
      '',
      'KEY DEFINITIONS:',
      ...note.definitions.map((d) => `- ${d.term}: ${d.simpleMeaning}`),
      '',
      'EXPLANATIONS:',
      ...note.explanations.flatMap((e) => [e.heading, e.body, '']),
      'EXAMPLES:',
      ...note.examples.flatMap((ex) => [ex.title, ex.scenario, ex.solution, '']),
      'IMPORTANT POINTS TO REMEMBER:',
      ...note.importantPoints.map((p) => `- ${p}`),
      '',
      'SUMMARY:',
      note.summary,
      '',
      'REVISION QUESTIONS:',
      ...note.revisionQuestions.flatMap((rq) => [rq.question, `Answer: ${rq.answer}`, '']),
      'REFERENCES:',
      ...note.references.map((r) => `- ${r.title} (${r.publisherOrBody}) — ${r.verificationStatus}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${note.id}-notes.txt`;
    a.click();
    URL.revokeObjectURL(url);

    if (!isOffline) {
      onToggleOffline();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Topics
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onToggleOffline}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer whitespace-nowrap ${
              isOffline
                ? 'bg-blue-50 text-blue-800 border-blue-200'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            {isOffline ? 'Saved Offline' : 'Save Offline'}
          </button>
          <button
            onClick={handleDownloadText}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            Download .txt
          </button>
          <button
            onClick={() => window.print()}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>
          <button
            onClick={onToggleComplete}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>
        </div>
      </div>

      {/* Section 1: Topic Title & Transparent Content Notice */}
      <header className="bg-gradient-to-br from-blue-800 via-blue-700 to-sky-600 text-white rounded-2xl p-6 sm:p-8 shadow-sm">
        <p className="text-xs font-medium text-sky-100">
          {note.subjectName} · {note.formLevel} · Topic {note.topicNumber} · {note.estimatedMinutes} min read
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold mt-2 font-display">
          01. {note.title}
        </h1>
        <p className="text-xs text-blue-100 mt-3 leading-relaxed max-w-2xl">
          {note.contentStatus === 'sample_demo'
            ? 'Demonstration sample note aligned with the TIE syllabus outline. Always cross-check exact exam requirements with your approved school textbooks and teacher.'
            : `Submitted by ${note.authorName || 'Teacher'} · ${note.contentStatus === 'approved' ? 'Approved by Administrator' : 'Pending review'}`}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setCompareOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer whitespace-nowrap transition-colors ${
              compareOpen
                ? 'bg-white text-blue-900 hover:bg-sky-50'
                : 'bg-white/15 text-white border border-white/25 hover:bg-white/25'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            Compare Explanations ({note.compareExplanations.length} sources)
          </button>
          {note.interactiveLabId && (
            <button
              onClick={() => onOpenLab(note.interactiveLabId)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-500 cursor-pointer whitespace-nowrap"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              Open Interactive Lab
            </button>
          )}
          <button
            onClick={() => onAskTutor(note.subjectName, note.title)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-white/15 border border-white/25 rounded-xl hover:bg-white/25 cursor-pointer whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Ask AI Tutor About This Topic
          </button>
        </div>
      </header>

      {/* SIGNATURE FEATURE: COMPARE EXPLANATIONS */}
      {compareOpen && note.compareExplanations.length > 0 && (
        <section className="bg-sky-50 border border-sky-200 rounded-2xl p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-base font-bold text-blue-950 font-display flex items-center gap-2">
                <Columns2 className="w-4 h-4 text-blue-700" />
                Compare Explanations
              </h2>
              <p className="text-xs text-blue-900/80 mt-0.5">
                Read the same concept from different reliable angles — all aligned to the Tanzanian O-Level curriculum.
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 bg-white rounded-lg border border-blue-200 w-fit">
              <button
                onClick={() => setSelectedSourceIdx('all')}
                className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer whitespace-nowrap ${
                  selectedSourceIdx === 'all' ? 'bg-blue-700 text-white' : 'text-slate-600'
                }`}
              >
                Side-by-Side
              </button>
              {note.compareExplanations.map((src, i) => (
                <button
                  key={src.sourceLabel}
                  onClick={() => setSelectedSourceIdx(i)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer whitespace-nowrap ${
                    selectedSourceIdx === i ? 'bg-blue-700 text-white' : 'text-slate-600'
                  }`}
                >
                  Source {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`grid gap-4 ${
              selectedSourceIdx === 'all' ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1'
            }`}
          >
            {note.compareExplanations
              .filter((_, i) => selectedSourceIdx === 'all' || selectedSourceIdx === i)
              .map((item) => (
                <div key={item.sourceLabel} className="bg-white border border-blue-100 rounded-xl p-4 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-blue-700">{item.sourceLabel}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.verificationNote}</p>
                    <p className="text-sm text-slate-800 mt-3 leading-relaxed">{item.explanation}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <p className="text-xs font-semibold text-emerald-800">Key Takeaway</p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.keyTakeaway}</p>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Section 2: Learning Objectives */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-lg font-bold text-slate-900 font-display">02. Learning Objectives</h2>
        <p className="text-xs text-slate-500 mt-0.5">By the end of this topic, you should be able to:</p>
        <ul className="mt-4 space-y-2 text-sm text-slate-700">
          {note.objectives.map((obj, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Section 3: Definitions (Glossary) */}
      <section className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 font-display">03. Definitions & Difficult Words</h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {note.definitions.map((def) => (
            <div key={def.term} className="p-4 rounded-xl bg-sky-50/70 border border-sky-100">
              <dt className="text-sm font-bold text-blue-950">{def.term}</dt>
              <dd className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">{def.simpleMeaning}</dd>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Simple Explanations */}
      <section className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm space-y-5">
        <h2 className="text-lg font-bold text-slate-900 font-display">04. Simple Explanations</h2>
        {note.explanations.map((exp, idx) => (
          <div key={idx} className={idx > 0 ? 'pt-4 border-t border-slate-100' : ''}>
            <h3 className="text-base font-bold text-blue-900">{exp.heading}</h3>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-700 leading-7">{exp.body}</p>
          </div>
        ))}
      </section>

      {/* Section 5: Simple Practical Examples */}
      <section className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-bold text-slate-900 font-display">05. Simple Practical Examples</h2>
        {note.examples.map((ex, idx) => (
          <div key={idx} className="p-5 rounded-xl bg-emerald-50/40 border border-emerald-200/80">
            <h3 className="text-sm font-bold text-slate-900">{ex.title}</h3>
            <p className="text-sm text-slate-700 mt-1.5 whitespace-pre-line">{ex.scenario}</p>
            <div className="mt-3 pt-3 border-t border-emerald-200/70">
              <p className="text-xs font-semibold text-emerald-800 mb-1">Worked Solution / Answer</p>
              <p className="text-sm text-slate-800 font-mono whitespace-pre-line leading-relaxed">
                {ex.solution}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Section 6: Pictures & Diagrams */}
      <section className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 font-display">06. Pictures & Diagrams</h2>
        {note.diagramImage ? (
          <figure className="mt-4">
            <div className="rounded-xl overflow-hidden border border-blue-100 bg-white">
              <img
                src={note.diagramImage}
                alt={note.diagramCaption || note.title}
                className="w-full max-h-96 object-contain mx-auto bg-white"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            {note.diagramCaption && (
              <figcaption className="text-xs text-slate-500 mt-2.5 text-center">
                {note.diagramCaption}
              </figcaption>
            )}
          </figure>
        ) : (
          <p className="text-sm text-slate-600 mt-3">
            Explore the interactive visual simulator below to see this concept in action.
          </p>
        )}

        {note.interactiveLabId && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-4 flex-wrap">
            <p className="text-xs text-slate-600">Want to change variables and observe live results?</p>
            <button
              onClick={() => onOpenLab(note.interactiveLabId)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 cursor-pointer whitespace-nowrap"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              Launch Interactive Activity
            </button>
          </div>
        )}
      </section>

      {/* Section 7: Important Points to Remember */}
      <section className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 font-display">07. Important Points to Remember</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
          {note.importantPoints.map((pt, i) => (
            <li key={i} className="leading-relaxed">
              {pt}
            </li>
          ))}
        </ul>
      </section>

      {/* Section 8: Summary */}
      <section className="bg-gradient-to-r from-blue-800 to-sky-700 text-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold font-display">08. Topic Summary</h2>
        <p className="mt-2 text-sm text-blue-50 leading-relaxed">{note.summary}</p>
      </section>

      {/* Section 9: Revision Questions */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-bold text-slate-900 font-display">09. Revision Questions</h2>
          {linkedQuizId && (
            <button
              onClick={() => onStartQuiz(linkedQuizId)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              Take Full Graded Quiz
            </button>
          )}
        </div>
        <div className="space-y-3">
          {note.revisionQuestions.map((rq, idx) => {
            const shown = Boolean(revealedAnswers[idx]);
            return (
              <div key={idx} className="border border-slate-200 rounded-xl p-4">
                <p className="text-sm font-medium text-slate-900">{rq.question}</p>
                <button
                  onClick={() => toggleAnswer(idx)}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                >
                  {shown ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  {shown ? 'Hide answer' : 'Check answer'}
                </button>
                {shown && (
                  <p className="mt-2 pt-2 border-t border-slate-100 text-sm text-emerald-800 leading-relaxed">
                    {rq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 10: References */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-slate-600" />
          10. References & Source Integrity
        </h2>
        <ul className="mt-4 divide-y divide-slate-100 text-sm">
          {note.references.map((ref, i) => (
            <li key={i} className="py-3">
              <p className="font-semibold text-slate-900">{ref.title}</p>
              <p className="text-xs text-slate-600 mt-0.5">
                {ref.publisherOrBody} · {ref.sourceCategory}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{ref.verificationStatus}</p>
              {ref.note && <p className="text-xs text-slate-500 mt-0.5 italic">{ref.note}</p>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
