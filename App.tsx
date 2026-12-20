import { useEffect, useState } from 'react';
import {
  AppScreen,
  FormLevel,
  LabId,
  LessonPlan,
  MaterialReviewItem,
  Quiz,
  QuizAttempt,
  Subject,
  TopicNote,
  UserAccount,
  UserRole,
} from './types/app';
import {
  AppDatabaseState,
  createEmptyFormProgress,
  getUserProgress,
  loadState,
  resetDemoState,
  saveState,
} from './services/storage';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LoginScreen, RegisterScreen } from './components/AuthScreens';
import { AppShell } from './components/AppShell';
import { AdminDashboard, StudentDashboard, TeacherDashboard } from './components/Dashboards';
import { ClassSelectionScreen, SubjectsScreen, TopicsScreen } from './components/CurriculumViews';
import { NotesScreen } from './components/NotesScreen';
import { InteractiveLessonScreen } from './components/InteractiveLessonScreen';
import { AITutorScreen } from './components/AITutorScreen';
import { QuizScreen, ResultsScreen } from './components/QuizAndResults';
import { ProgressScreen } from './components/ProgressScreen';
import { TeacherCMSScreen } from './components/TeacherCMSScreen';

export default function App() {
  const [db, setDb] = useState<AppDatabaseState>(() => loadState());
  const [screen, setScreen] = useState<AppScreen>('welcome');
  const [selectedForm, setSelectedForm] = useState<FormLevel>('Form 2');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('physics');
  const [selectedNoteId, setSelectedNoteId] = useState<string>('phy-f2-current');
  const [selectedLabId, setSelectedLabId] = useState<LabId>('physics_circuit');
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [latestAttempt, setLatestAttempt] = useState<QuizAttempt | null>(null);
  const [tutorContext, setTutorContext] = useState<{ subject: string; topic: string }>({
    subject: 'Physics',
    topic: '',
  });

  // Persist state automatically to localStorage for seamless offline-ready experience
  useEffect(() => {
    saveState(db);
  }, [db]);

  const currentUser = db.users.find((u) => u.id === db.currentUserId) || null;

  // Redirect to appropriate home screen if logged in on initial load
  useEffect(() => {
    if (currentUser && (screen === 'welcome' || screen === 'login' || screen === 'register')) {
      if (currentUser.formLevel) setSelectedForm(currentUser.formLevel);
      setScreen(
        currentUser.role === 'admin'
          ? 'admin_dashboard'
          : currentUser.role === 'teacher'
          ? 'teacher_dashboard'
          : 'student_dashboard'
      );
    }
  }, [currentUser?.id]);

  const updateUserProgress = (
    userId: string,
    updater: (prev: ReturnType<typeof getUserProgress>) => ReturnType<typeof getUserProgress>
  ) => {
    setDb((prev) => {
      const current = getUserProgress(prev, userId);
      return {
        ...prev,
        progressByUser: {
          ...prev.progressByUser,
          [userId]: updater(current),
        },
      };
    });
  };

  const handleLoginSuccess = (userId: string) => {
    const found = db.users.find((u) => u.id === userId);
    if (!found) return;
    setDb((prev) => ({ ...prev, currentUserId: userId }));
    if (found.formLevel) setSelectedForm(found.formLevel);
    setScreen(
      found.role === 'admin'
        ? 'admin_dashboard'
        : found.role === 'teacher'
        ? 'teacher_dashboard'
        : 'student_dashboard'
    );
  };

  const handleQuickDemo = (role: UserRole) => {
    const found = db.users.find((u) => u.role === role && u.isDemo) || db.users.find((u) => u.role === role);
    if (found) {
      handleLoginSuccess(found.id);
    }
  };

  const handleRegister = (newUser: UserAccount) => {
    setDb((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      currentUserId: newUser.id,
      progressByUser: {
        ...prev.progressByUser,
        [newUser.id]: createEmptyFormProgress(),
      },
    }));
    if (newUser.formLevel) setSelectedForm(newUser.formLevel);
    setScreen(
      newUser.role === 'admin'
        ? 'admin_dashboard'
        : newUser.role === 'teacher'
        ? 'teacher_dashboard'
        : 'student_dashboard'
    );
  };

  const handleLogout = () => {
    setDb((prev) => ({ ...prev, currentUserId: null }));
    setScreen('welcome');
  };

  const handleSelectForm = (form: FormLevel) => {
    setSelectedForm(form);
    if (currentUser?.role === 'student') {
      setDb((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, formLevel: form } : u)),
      }));
    }
    setScreen('subjects');
  };

  const handleOpenSubject = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    setScreen('topics');
  };

  const handleOpenNote = (noteId: string) => {
    setSelectedNoteId(noteId);
    setScreen('notes');
  };

  const handleToggleOffline = (noteId: string) => {
    if (!currentUser) return;
    updateUserProgress(currentUser.id, (p) => {
      const exists = p.offlineTopicIds.includes(noteId);
      return {
        ...p,
        offlineTopicIds: exists
          ? p.offlineTopicIds.filter((id) => id !== noteId)
          : [...p.offlineTopicIds, noteId],
      };
    });
  };

  const handleToggleComplete = (noteId: string) => {
    if (!currentUser) return;
    updateUserProgress(currentUser.id, (p) => {
      const exists = p.completedTopicIds.includes(noteId);
      return {
        ...p,
        completedTopicIds: exists
          ? p.completedTopicIds.filter((id) => id !== noteId)
          : [...p.completedTopicIds, noteId],
      };
    });
  };

  const handleOpenLab = (labId?: LabId) => {
    if (labId) setSelectedLabId(labId);
    setScreen('interactive_lesson');
  };

  const handleAskTutor = (subject: string, topic?: string) => {
    setTutorContext({ subject, topic: topic || '' });
    setScreen('ai_tutor');
  };

  const handleStartQuiz = (quizId: string) => {
    setActiveQuizId(quizId);
    setScreen('quiz');
  };

  const handleFinishQuiz = (attempt: QuizAttempt) => {
    setDb((prev) => ({
      ...prev,
      attempts: [attempt, ...prev.attempts],
    }));
    setLatestAttempt(attempt);
    setScreen('results');
  };

  // Teacher actions
  const handleAddLessonPlan = (plan: LessonPlan) => {
    setDb((prev) => ({ ...prev, lessonPlans: [plan, ...prev.lessonPlans] }));
  };

  const handleAddNoteAndReview = (note: TopicNote, reviewItem: MaterialReviewItem) => {
    setDb((prev) => ({
      ...prev,
      notes: [note, ...prev.notes],
      reviewQueue: [reviewItem, ...prev.reviewQueue],
    }));
  };

  const handleAddQuiz = (quiz: Quiz) => {
    setDb((prev) => ({ ...prev, quizzes: [quiz, ...prev.quizzes] }));
  };

  // Admin actions
  const handleReviewDecision = (
    itemId: string,
    status: 'approved' | 'needs_revision',
    feedback: string
  ) => {
    setDb((prev) => {
      const item = prev.reviewQueue.find((r) => r.id === itemId);
      return {
        ...prev,
        reviewQueue: prev.reviewQueue.map((r) =>
          r.id === itemId ? { ...r, status, reviewFeedback: feedback } : r
        ),
        notes: prev.notes.map((n) =>
          item && n.title === item.title && status === 'approved'
            ? { ...n, contentStatus: 'approved', approvedByAdmin: true }
            : n
        ),
      };
    });
  };

  const handleToggleSubjectEnabled = (subjectId: string) => {
    setDb((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) =>
        s.id === subjectId ? { ...s, enabled: !s.enabled } : s
      ),
    }));
  };

  const handleToggleUserStatus = (userId: string) => {
    setDb((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u
      ),
    }));
  };

  const handleChangeUserRole = (userId: string, role: UserRole) => {
    setDb((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, role } : u)),
    }));
  };

  const handleAddSubject = (subject: Subject) => {
    setDb((prev) => ({ ...prev, subjects: [...prev.subjects, subject] }));
  };

  const handleResetDemo = () => {
    const fresh = resetDemoState();
    setDb(fresh);
    setScreen('welcome');
  };

  // Unauthenticated Screens
  if (!currentUser) {
    if (screen === 'login') {
      return (
        <LoginScreen
          users={db.users}
          onLoginSuccess={handleLoginSuccess}
          onGoRegister={() => setScreen('register')}
          onBackWelcome={() => setScreen('welcome')}
          onQuickDemo={handleQuickDemo}
        />
      );
    }
    if (screen === 'register') {
      return (
        <RegisterScreen
          existingUsers={db.users}
          subjects={db.subjects}
          onRegister={handleRegister}
          onGoLogin={() => setScreen('login')}
          onBackWelcome={() => setScreen('welcome')}
        />
      );
    }
    return (
      <WelcomeScreen
        onGoLogin={() => setScreen('login')}
        onGoRegister={() => setScreen('register')}
        onQuickDemo={handleQuickDemo}
      />
    );
  }

  const progress = getUserProgress(db, currentUser.id);
  const selectedSubject = db.subjects.find((s) => s.id === selectedSubjectId) || db.subjects[0];
  const selectedNote = db.notes.find((n) => n.id === selectedNoteId) || db.notes[0];
  const pendingReviewCount = db.reviewQueue.filter((r) => r.status === 'pending').length;
  const linkedQuizForNote = db.quizzes.find((q) => q.topicId === selectedNote?.id);
  const resultQuiz = latestAttempt ? db.quizzes.find((q) => q.id === latestAttempt.quizId) : null;

  return (
    <AppShell
      currentUser={currentUser}
      activeScreen={screen}
      selectedForm={selectedForm}
      offlineCount={progress.offlineTopicIds.length}
      pendingReviewCount={pendingReviewCount}
      onNavigate={(next) => {
        if (next === 'quiz') setActiveQuizId(null);
        setScreen(next);
      }}
      onLogout={handleLogout}
    >
      {screen === 'student_dashboard' && (
        <StudentDashboard
          user={currentUser}
          selectedForm={selectedForm}
          subjects={db.subjects}
          notes={db.notes}
          quizzes={db.quizzes}
          attempts={db.attempts}
          progress={progress}
          onSelectSubject={handleOpenSubject}
          onOpenNote={handleOpenNote}
          onStartQuiz={handleStartQuiz}
          onNavigate={setScreen}
        />
      )}

      {screen === 'teacher_dashboard' && (
        <TeacherDashboard
          user={currentUser}
          subjects={db.subjects}
          notes={db.notes}
          quizzes={db.quizzes}
          attempts={db.attempts}
          lessonPlans={db.lessonPlans}
          reviewQueue={db.reviewQueue}
          onNavigate={setScreen}
        />
      )}

      {screen === 'admin_dashboard' && (
        <AdminDashboard
          users={db.users}
          subjects={db.subjects}
          notes={db.notes}
          quizzes={db.quizzes}
          attempts={db.attempts}
          reviewQueue={db.reviewQueue}
          onReviewDecision={handleReviewDecision}
          onToggleSubjectEnabled={handleToggleSubjectEnabled}
          onToggleUserStatus={handleToggleUserStatus}
          onChangeUserRole={handleChangeUserRole}
          onAddSubject={handleAddSubject}
          onResetDemo={handleResetDemo}
        />
      )}

      {screen === 'class_selection' && (
        <ClassSelectionScreen
          selectedForm={selectedForm}
          subjects={db.subjects}
          onSelectForm={handleSelectForm}
        />
      )}

      {screen === 'subjects' && (
        <SubjectsScreen
          selectedForm={selectedForm}
          subjects={db.subjects}
          notes={db.notes}
          progress={progress}
          onChangeForm={handleSelectForm}
          onOpenSubject={handleOpenSubject}
        />
      )}

      {screen === 'topics' && selectedSubject && (
        <TopicsScreen
          subject={selectedSubject}
          selectedForm={selectedForm}
          notes={db.notes}
          quizzes={db.quizzes}
          progress={progress}
          onBack={() => setScreen('subjects')}
          onOpenNote={handleOpenNote}
          onToggleOffline={handleToggleOffline}
          onToggleComplete={handleToggleComplete}
          onOpenLab={handleOpenLab}
          onStartQuiz={handleStartQuiz}
          onAskTutor={handleAskTutor}
        />
      )}

      {screen === 'notes' && selectedNote && (
        <NotesScreen
          note={selectedNote}
          isCompleted={progress.completedTopicIds.includes(selectedNote.id)}
          isOffline={progress.offlineTopicIds.includes(selectedNote.id)}
          linkedQuizId={linkedQuizForNote?.id}
          onBack={() => setScreen('topics')}
          onToggleComplete={() => handleToggleComplete(selectedNote.id)}
          onToggleOffline={() => handleToggleOffline(selectedNote.id)}
          onOpenLab={handleOpenLab}
          onStartQuiz={handleStartQuiz}
          onAskTutor={handleAskTutor}
        />
      )}

      {screen === 'interactive_lesson' && (
        <InteractiveLessonScreen initialLab={selectedLabId} />
      )}

      {screen === 'ai_tutor' && (
        <AITutorScreen
          defaultForm={selectedForm}
          defaultSubject={tutorContext.subject}
          defaultTopic={tutorContext.topic}
          subjects={db.subjects}
        />
      )}

      {screen === 'quiz' && (
        <QuizScreen
          quizzes={db.quizzes}
          activeQuizId={activeQuizId}
          userId={currentUser.id}
          userName={currentUser.fullName}
          onSelectQuiz={setActiveQuizId}
          onFinishQuiz={handleFinishQuiz}
        />
      )}

      {screen === 'results' && latestAttempt && resultQuiz && (
        <ResultsScreen
          attempt={latestAttempt}
          quiz={resultQuiz}
          onRetry={() => handleStartQuiz(resultQuiz.id)}
          onBackQuizzes={() => {
            setActiveQuizId(null);
            setScreen('quiz');
          }}
          onAskTutor={handleAskTutor}
        />
      )}

      {screen === 'progress' && (
        <ProgressScreen
          subjects={db.subjects}
          notes={db.notes}
          attempts={db.attempts.filter((a) => a.userId === currentUser.id)}
          progress={progress}
          onOpenNote={handleOpenNote}
          onRemoveOffline={handleToggleOffline}
        />
      )}

      {screen === 'teacher_cms' && (
        <TeacherCMSScreen
          user={currentUser}
          subjects={db.subjects}
          lessonPlans={db.lessonPlans}
          onAddLessonPlan={handleAddLessonPlan}
          onAddNoteAndReview={handleAddNoteAndReview}
          onAddQuiz={handleAddQuiz}
        />
      )}
    </AppShell>
  );
}
