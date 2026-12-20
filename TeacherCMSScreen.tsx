import React, { useState } from 'react';
import { CheckCircle2, FilePlus2, Plus, Trash2 } from 'lucide-react';
import {
  FormLevel,
  LessonPlan,
  MaterialReviewItem,
  QuestionType,
  Quiz,
  QuizQuestion,
  Subject,
  TopicNote,
  UserAccount,
} from '../types/app';
import { ALL_FORMS } from '../data/curriculum';

interface TeacherCMSScreenProps {
  user: UserAccount;
  subjects: Subject[];
  lessonPlans: LessonPlan[];
  onAddLessonPlan: (plan: LessonPlan) => void;
  onAddNoteAndReview: (note: TopicNote, reviewItem: MaterialReviewItem) => void;
  onAddQuiz: (quiz: Quiz) => void;
}

export const TeacherCMSScreen: React.FC<TeacherCMSScreenProps> = ({
  user,
  subjects,
  lessonPlans,
  onAddLessonPlan,
  onAddNoteAndReview,
  onAddQuiz,
}) => {
  const [tab, setTab] = useState<'lesson_plans' | 'upload_note' | 'create_quiz'>('lesson_plans');
  const [savedMessage, setSavedMessage] = useState('');

  // Lesson Plan Form
  const [lpSubjectId, setLpSubjectId] = useState(subjects[0]?.id || 'physics');
  const [lpForm, setLpForm] = useState<FormLevel>('Form 2');
  const [lpTopic, setLpTopic] = useState('');
  const [lpCompetence, setLpCompetence] = useState('');
  const [lpObjectives, setLpObjectives] = useState('');
  const [lpResources, setLpResources] = useState('');
  const [lpIntro, setLpIntro] = useState('');
  const [lpActivity, setLpActivity] = useState('');
  const [lpAssessment, setLpAssessment] = useState('');

  // Upload Note Form
  const [nSubjectId, setNSubjectId] = useState(subjects[0]?.id || 'physics');
  const [nForm, setNForm] = useState<FormLevel>('Form 2');
  const [nTitle, setNTitle] = useState('');
  const [nObjectives, setNObjectives] = useState('');
  const [nExplanation, setNExplanation] = useState('');
  const [nExample, setNExample] = useState('');
  const [nReference, setNReference] = useState('');

  // Create Quiz Form
  const [qSubjectId, setQSubjectId] = useState(subjects[0]?.id || 'physics');
  const [qForm, setQForm] = useState<FormLevel>('Form 2');
  const [qTitle, setQTitle] = useState('');
  const [qPrompt, setQPrompt] = useState('');
  const [qType, setQType] = useState<QuestionType>('mcq');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qCorrect, setQCorrect] = useState('');
  const [qExplanation, setQExplanation] = useState('');
  const [draftQuestions, setDraftQuestions] = useState<QuizQuestion[]>([]);

  const flashSuccess = (msg: string) => {
    setSavedMessage(msg);
    setTimeout(() => setSavedMessage(''), 4000);
  };

  const handleSaveLessonPlan = (e: React.FormEvent) => {
    e.preventDefault();
    const subj = subjects.find((s) => s.id === lpSubjectId);
    if (!subj || !lpTopic.trim()) return;
    onAddLessonPlan({
      id: `lp-${Date.now()}`,
      teacherId: user.id,
      teacherName: user.fullName,
      subjectId: subj.id,
      subjectName: subj.name,
      formLevel: lpForm,
      topicTitle: lpTopic.trim(),
      periodMinutes: 80,
      competence: lpCompetence.trim() || 'Apply key concepts to everyday problems.',
      objectives: lpObjectives.trim(),
      resources: lpResources.trim() || 'Textbook, chalkboard, interactive diagrams.',
      introduction: lpIntro.trim(),
      mainActivity: lpActivity.trim(),
      assessment: lpAssessment.trim(),
      reflection: 'To be completed after delivering the lesson.',
      createdAt: new Date().toISOString().slice(0, 10),
    });
    setLpTopic('');
    setLpCompetence('');
    setLpObjectives('');
    setLpResources('');
    setLpIntro('');
    setLpActivity('');
    setLpAssessment('');
    flashSuccess('Lesson plan saved successfully.');
  };

  const handleUploadNote = (e: React.FormEvent) => {
    e.preventDefault();
    const subj = subjects.find((s) => s.id === nSubjectId);
    if (!subj || !nTitle.trim() || !nExplanation.trim()) return;
    const noteId = `note-t-${Date.now()}`;
    const newNote: TopicNote = {
      id: noteId,
      subjectId: subj.id,
      subjectName: subj.name,
      formLevel: nForm,
      topicNumber: 1,
      title: nTitle.trim(),
      subtopics: [nTitle.trim()],
      estimatedMinutes: 12,
      difficulty: 'Intermediate',
      contentStatus: 'teacher_uploaded',
      authorName: user.fullName,
      approvedByAdmin: false,
      objectives: nObjectives
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      definitions: [{ term: nTitle.trim(), simpleMeaning: 'Key concept introduced in this teacher note.' }],
      explanations: [{ heading: 'Main Explanation', body: nExplanation.trim() }],
      examples: nExample.trim()
        ? [{ title: 'Classroom Example', scenario: nExample.trim(), solution: 'Discuss steps together in class.' }]
        : [],
      importantPoints: ['Review key terms and ask your teacher if any step is unclear.'],
      summary: nExplanation.trim().slice(0, 220),
      revisionQuestions: [{ question: `Explain the main idea of ${nTitle.trim()} in your own words.`, answer: 'Use your own clear summary aligned to the notes above.' }],
      compareExplanations: [
        {
          sourceLabel: `Teacher Note (${user.fullName})`,
          sourceType: 'TIE-Aligned Summary',
          verificationNote: 'Submitted by teacher — pending admin verification.',
          explanation: nExplanation.trim(),
          keyTakeaway: 'Compare this note with your approved school textbook.',
        },
      ],
      references: [
        {
          title: nReference.trim() || `${subj.name} for Secondary Schools (${nForm})`,
          publisherOrBody: 'Teacher Reference Submission',
          sourceCategory: 'TIE Curriculum / Textbook',
          verificationStatus: 'General reference — verify edition/year in your school copy',
        },
      ],
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    const reviewItem: MaterialReviewItem = {
      id: `rev-${Date.now()}`,
      title: nTitle.trim(),
      subjectId: subj.id,
      subjectName: subj.name,
      formLevel: nForm,
      uploadedById: user.id,
      uploadedByName: user.fullName,
      materialType: 'Topic Note',
      summary: nExplanation.trim().slice(0, 160),
      referenceText: nReference.trim() || 'Pending citation verification',
      status: 'pending',
      submittedAt: new Date().toISOString().slice(0, 10),
    };

    onAddNoteAndReview(newNote, reviewItem);
    setNTitle('');
    setNObjectives('');
    setNExplanation('');
    setNExample('');
    setNReference('');
    flashSuccess('Teaching note saved and submitted to Admin Review Queue.');
  };

  const handleAddDraftQuestion = () => {
    if (!qPrompt.trim() || !qCorrect.trim()) return;
    const options =
      qType === 'mcq'
        ? [qOptA, qOptB, qOptC, qOptD].filter((o) => o.trim().length > 0)
        : qType === 'true_false'
        ? ['True', 'False']
        : undefined;

    setDraftQuestions((prev) => [
      ...prev,
      {
        id: `dq-${Date.now()}`,
        type: qType,
        prompt: qPrompt.trim(),
        subtopic: qTitle.trim() || 'General',
        marks: qType === 'structured' ? 4 : 2,
        options,
        correctAnswer: qCorrect.trim(),
        acceptedKeywords: qType === 'short_answer' ? [qCorrect.trim().toLowerCase()] : undefined,
        explanation: qExplanation.trim() || 'Review the lesson notes for full steps.',
      },
    ]);
    setQPrompt('');
    setQOptA('');
    setQOptB('');
    setQOptC('');
    setQOptD('');
    setQCorrect('');
    setQExplanation('');
  };

  const handlePublishQuiz = () => {
    const subj = subjects.find((s) => s.id === qSubjectId);
    if (!subj || !qTitle.trim() || draftQuestions.length === 0) return;
    onAddQuiz({
      id: `quiz-t-${Date.now()}`,
      title: qTitle.trim(),
      subjectId: subj.id,
      subjectName: subj.name,
      formLevel: qForm,
      durationMinutes: Math.max(5, draftQuestions.length * 2),
      description: `Teacher-created practice quiz by ${user.fullName}.`,
      sourceLabel: 'Teacher Created',
      createdBy: user.fullName,
      questions: draftQuestions,
    });
    setQTitle('');
    setDraftQuestions([]);
    flashSuccess('Quiz published! Students can take it immediately.');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <p className="text-xs font-medium text-slate-500">Teacher Content Management</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 font-display">
          Lesson Plans, Notes & Quiz Builder
        </h1>
      </div>

      {savedMessage && (
        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          {savedMessage}
        </div>
      )}

      <div className="flex flex-wrap gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
        {[
          { id: 'lesson_plans', label: `Lesson Plans (${lessonPlans.length})` },
          { id: 'upload_note', label: 'Upload Teaching Note' },
          { id: 'create_quiz', label: 'Create Quiz' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
              tab === t.id ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'lesson_plans' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleSaveLessonPlan} className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <FilePlus2 className="w-4 h-4 text-blue-700" />
              New Competence-Based Lesson Plan
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <select value={lpSubjectId} onChange={(e) => setLpSubjectId(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                {subjects.filter((s) => s.enabled).map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
              <select value={lpForm} onChange={(e) => setLpForm(e.target.value as FormLevel)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
                {ALL_FORMS.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <input required type="text" value={lpTopic} onChange={(e) => setLpTopic(e.target.value)} placeholder="Topic / Subtopic title" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            <input type="text" value={lpCompetence} onChange={(e) => setLpCompetence(e.target.value)} placeholder="Main competence to develop" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            <textarea rows={2} required value={lpObjectives} onChange={(e) => setLpObjectives(e.target.value)} placeholder="Specific learning objectives" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            <input type="text" value={lpResources} onChange={(e) => setLpResources(e.target.value)} placeholder="Teaching / learning resources" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            <textarea rows={2} value={lpIntro} onChange={(e) => setLpIntro(e.target.value)} placeholder="Introduction (hook & prior knowledge)" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            <textarea rows={2} value={lpActivity} onChange={(e) => setLpActivity(e.target.value)} placeholder="Main learner activity" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            <textarea rows={2} value={lpAssessment} onChange={(e) => setLpAssessment(e.target.value)} placeholder="Assessment / exit check" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            <button type="submit" className="w-full py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer">
              Save Lesson Plan
            </button>
          </form>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">Saved Lesson Plans</h2>
            {lessonPlans.map((lp) => (
              <div key={lp.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                <p className="text-xs text-slate-500">
                  {lp.subjectName} · {lp.formLevel} · {lp.periodMinutes} min · {lp.createdAt}
                </p>
                <h3 className="text-base font-semibold text-slate-900">{lp.topicTitle}</h3>
                <p className="text-xs text-slate-700"><strong>Competence:</strong> {lp.competence}</p>
                <p className="text-xs text-slate-700"><strong>Objectives:</strong> {lp.objectives}</p>
                <p className="text-xs text-slate-600"><strong>Resources:</strong> {lp.resources}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'upload_note' && (
        <form onSubmit={handleUploadNote} className="max-w-2xl bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900">Upload Structured Topic Note</h2>
          <p className="text-xs text-slate-500">
            Notes submitted here are published as teacher drafts and sent to the Admin Review Queue for approval.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <select value={nSubjectId} onChange={(e) => setNSubjectId(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
              {subjects.filter((s) => s.enabled).map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <select value={nForm} onChange={(e) => setNForm(e.target.value as FormLevel)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
              {ALL_FORMS.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <input required type="text" value={nTitle} onChange={(e) => setNTitle(e.target.value)} placeholder="Topic title" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          <textarea rows={2} value={nObjectives} onChange={(e) => setNObjectives(e.target.value)} placeholder="Learning objectives (one per line)" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          <textarea rows={5} required value={nExplanation} onChange={(e) => setNExplanation(e.target.value)} placeholder="Simple English explanation (short, clear, student-friendly)" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          <textarea rows={2} value={nExample} onChange={(e) => setNExample(e.target.value)} placeholder="Practical everyday example (optional)" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          <input type="text" value={nReference} onChange={(e) => setNReference(e.target.value)} placeholder="Verified source / textbook reference (do not invent page numbers)" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
          <button type="submit" className="w-full py-2.5 text-sm font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 cursor-pointer">
            Upload & Submit for Admin Review
          </button>
        </form>
      )}

      {tab === 'create_quiz' && (
        <div className="max-w-2xl bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <h2 className="text-base font-semibold text-slate-900">Build a Practice Quiz</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select value={qSubjectId} onChange={(e) => setQSubjectId(e.target.value)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
              {subjects.filter((s) => s.enabled).map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <select value={qForm} onChange={(e) => setQForm(e.target.value as FormLevel)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
              {ALL_FORMS.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
            <select value={qType} onChange={(e) => setQType(e.target.value as QuestionType)} className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
              <option value="mcq">Multiple Choice</option>
              <option value="true_false">True / False</option>
              <option value="short_answer">Short Answer</option>
            </select>
          </div>

          <input type="text" value={qTitle} onChange={(e) => setQTitle(e.target.value)} placeholder="Quiz title (e.g. Form 2 Force & Pressure Checkup)" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <p className="text-xs font-semibold text-slate-700">Add Question</p>
            <input type="text" value={qPrompt} onChange={(e) => setQPrompt(e.target.value)} placeholder="Question text" className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
            {qType === 'mcq' && (
              <div className="grid grid-cols-2 gap-2">
                <input type="text" value={qOptA} onChange={(e) => setQOptA(e.target.value)} placeholder="Option A" className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg" />
                <input type="text" value={qOptB} onChange={(e) => setQOptB(e.target.value)} placeholder="Option B" className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg" />
                <input type="text" value={qOptC} onChange={(e) => setQOptC(e.target.value)} placeholder="Option C" className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg" />
                <input type="text" value={qOptD} onChange={(e) => setQOptD(e.target.value)} placeholder="Option D" className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg" />
              </div>
            )}
            <input type="text" value={qCorrect} onChange={(e) => setQCorrect(e.target.value)} placeholder={qType === 'true_false' ? 'Correct answer: True or False' : 'Exact correct answer text'} className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg" />
            <input type="text" value={qExplanation} onChange={(e) => setQExplanation(e.target.value)} placeholder="Short explanation shown after quiz" className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg" />
            <button type="button" onClick={handleAddDraftQuestion} className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer">
              <Plus className="w-3.5 h-3.5" />
              Add Question to Quiz
            </button>
          </div>

          {draftQuestions.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">Questions ready ({draftQuestions.length})</p>
              {draftQuestions.map((dq, i) => (
                <div key={dq.id} className="flex items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs">
                  <span className="truncate">
                    <strong>{i + 1}.</strong> {dq.prompt}
                  </span>
                  <button onClick={() => setDraftQuestions((p) => p.filter((x) => x.id !== dq.id))} className="text-slate-400 hover:text-red-600 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button type="button" onClick={handlePublishQuiz} className="w-full py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer">
                Publish Quiz for Students
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
