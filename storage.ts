import {
  FormLevel,
  LessonPlan,
  MaterialReviewItem,
  Quiz,
  QuizAttempt,
  StudyProgressRecord,
  Subject,
  TopicNote,
  UserAccount,
} from '../types/app';
import { INITIAL_SUBJECTS } from '../data/curriculum';
import { SAMPLE_NOTES } from '../data/sampleNotes';
import { SAMPLE_QUIZZES } from '../data/sampleQuizzes';

const STORAGE_KEY = 'kufaulu_ni_lazima_state_v1';

export interface AppDatabaseState {
  users: UserAccount[];
  currentUserId: string | null;
  subjects: Subject[];
  notes: TopicNote[];
  quizzes: Quiz[];
  attempts: QuizAttempt[];
  lessonPlans: LessonPlan[];
  reviewQueue: MaterialReviewItem[];
  progressByUser: Record<string, StudyProgressRecord>;
}

// Lightweight deterministic hash for local demo accounts (not a substitute for backend bcrypt in production)
export function hashDemoPassword(raw: string): string {
  let hash = 2166136261;
  const salted = `kufaulu:${raw}`;
  for (let i = 0; i < salted.length; i++) {
    hash ^= salted.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `demo_${(hash >>> 0).toString(16)}`;
}

export function calculateNectaGrade(percent: number): 'A' | 'B' | 'C' | 'D' | 'F' {
  if (percent >= 75) return 'A';
  if (percent >= 65) return 'B';
  if (percent >= 45) return 'C';
  if (percent >= 30) return 'D';
  return 'F';
}

export function getInitialState(): AppDatabaseState {
  const demoStudentId = 'user-student-demo';
  const demoTeacherId = 'user-teacher-demo';
  const demoAdminId = 'user-admin-demo';

  return {
    users: [
      {
        id: demoStudentId,
        fullName: 'Amina Juma Mwanga',
        email: 'amina.student@demo.tz',
        passwordHash: hashDemoPassword('student123'),
        role: 'student',
        schoolName: 'Azania Secondary Demo School, Dar es Salaam',
        formLevel: 'Form 2',
        status: 'active',
        createdAt: '2026-10-01',
        isDemo: true,
      },
      {
        id: demoTeacherId,
        fullName: 'Mwalimu Baraka Kimaro',
        email: 'baraka.teacher@demo.tz',
        passwordHash: hashDemoPassword('teacher123'),
        role: 'teacher',
        schoolName: 'Kilimanjaro Day Secondary Demo School',
        subjectsTaught: ['physics', 'math', 'chemistry'],
        status: 'active',
        createdAt: '2026-09-15',
        isDemo: true,
      },
      {
        id: demoAdminId,
        fullName: 'Neema Mushi (Admin)',
        email: 'admin@demo.tz',
        passwordHash: hashDemoPassword('admin123'),
        role: 'admin',
        schoolName: 'KUFAULU NI LAZIMA Curriculum Desk',
        status: 'active',
        createdAt: '2026-09-01',
        isDemo: true,
      },
      {
        id: 'user-student-2',
        fullName: 'Juma Hassan Ally',
        email: 'juma.hassan@demo.tz',
        passwordHash: hashDemoPassword('student123'),
        role: 'student',
        schoolName: 'Mwanza Central Demo School',
        formLevel: 'Form 3',
        status: 'active',
        createdAt: '2026-10-12',
        isDemo: true,
      },
    ],
    currentUserId: null,
    subjects: INITIAL_SUBJECTS,
    notes: SAMPLE_NOTES,
    quizzes: SAMPLE_QUIZZES,
    attempts: [
      {
        id: 'att-seed-1',
        userId: demoStudentId,
        userName: 'Amina Juma Mwanga',
        quizId: 'quiz-bio-f1-cell',
        quizTitle: 'Plant & Animal Cell Checkup',
        subjectId: 'biology',
        subjectName: 'Biology',
        formLevel: 'Form 1',
        scorePercent: 75,
        earnedMarks: 6,
        totalMarks: 8,
        grade: 'A',
        weakSubtopics: ['Levels of Organisation'],
        answers: [],
        durationSeconds: 310,
        completedAt: '2026-12-15T14:20:00Z',
      },
      {
        id: 'att-seed-2',
        userId: demoStudentId,
        userName: 'Amina Juma Mwanga',
        quizId: 'quiz-phy-f2-current',
        quizTitle: 'Current Electricity & Ohm’s Law Practice',
        subjectId: 'physics',
        subjectName: 'Physics',
        formLevel: 'Form 2',
        scorePercent: 50,
        earnedMarks: 5,
        totalMarks: 10,
        grade: 'C',
        weakSubtopics: ['Ohm’s Law Calculations', 'Series vs Parallel'],
        answers: [],
        durationSeconds: 495,
        completedAt: '2026-12-17T10:15:00Z',
      },
      {
        id: 'att-seed-3',
        userId: 'user-student-2',
        userName: 'Juma Hassan Ally',
        quizId: 'quiz-math-f3-graphs',
        quizTitle: 'Linear & Quadratic Graphs Drill',
        subjectId: 'math',
        subjectName: 'Basic Mathematics',
        formLevel: 'Form 3',
        scorePercent: 67,
        earnedMarks: 4,
        totalMarks: 6,
        grade: 'B',
        weakSubtopics: ['Quadratic Shape'],
        answers: [],
        durationSeconds: 420,
        completedAt: '2026-12-16T09:00:00Z',
      },
    ],
    lessonPlans: [
      {
        id: 'lp-seed-1',
        teacherId: demoTeacherId,
        teacherName: 'Mwalimu Baraka Kimaro',
        subjectId: 'physics',
        subjectName: 'Physics',
        formLevel: 'Form 2',
        topicTitle: 'Ohm’s Law and Series Circuits',
        periodMinutes: 80,
        competence: 'Apply electrical circuit principles to solve simple domestic energy problems safely.',
        objectives: 'Students will connect a simple circuit, read ammeter/voltmeter dials, and verify V = I × R.',
        resources: 'Dry cells (1.5 V), torch bulbs, connecting wires, ammeter, voltmeter, interactive simulator.',
        introduction: 'Ask students why adding two batteries makes a torch shine brighter than one battery (10 min).',
        mainActivity: 'Group practical / virtual circuit lab: vary voltage and record current in a table (45 min).',
        assessment: 'Short 3-question exit quiz calculating I = V ÷ R with units (15 min).',
        reflection: 'Most groups mastered V = IR; revisit parallel circuit differences next lesson (10 min).',
        createdAt: '2026-12-14',
      },
    ],
    reviewQueue: [
      {
        id: 'rev-seed-1',
        title: 'Simple Ratios & Proportions for Form 1',
        subjectId: 'math',
        subjectName: 'Basic Mathematics',
        formLevel: 'Form 1',
        uploadedById: demoTeacherId,
        uploadedByName: 'Mwalimu Baraka Kimaro',
        materialType: 'Revision Sheet',
        summary: 'Short worked examples using market pricing and farm yield ratios in Tanzania.',
        referenceText: 'TIE Basic Mathematics Form 1 topic outline (teacher draft — awaiting school copy citation check).',
        status: 'pending',
        submittedAt: '2026-12-18',
      },
    ],
    progressByUser: {
      [demoStudentId]: {
        completedTopicIds: ['bio-f1-cell', 'geo-f2-tanzania'],
        offlineTopicIds: ['phy-f2-current', 'bio-f1-cell'],
        studyMinutes: 145,
        streakDays: 4,
        lastStudyDate: '2026-12-19',
      },
    },
  };
}

export function loadState(): AppDatabaseState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialState();
    const parsed = JSON.parse(raw) as AppDatabaseState;
    if (!parsed || !Array.isArray(parsed.users) || !Array.isArray(parsed.subjects)) {
      return getInitialState();
    }
    return parsed;
  } catch {
    return getInitialState();
  }
}

export function saveState(state: AppDatabaseState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Handle storage quota safely without crashing UI
  }
}

export function resetDemoState(): AppDatabaseState {
  const initial = getInitialState();
  saveState(initial);
  return initial;
}

export function getUserProgress(state: AppDatabaseState, userId: string): StudyProgressRecord {
  return (
    state.progressByUser[userId] ?? {
      completedTopicIds: [],
      offlineTopicIds: [],
      studyMinutes: 0,
      streakDays: 1,
      lastStudyDate: new Date().toISOString().slice(0, 10),
    }
  );
}

export function createEmptyFormProgress(): StudyProgressRecord {
  return {
    completedTopicIds: [],
    offlineTopicIds: [],
    studyMinutes: 0,
    streakDays: 1,
    lastStudyDate: new Date().toISOString().slice(0, 10),
  };
}

export function formatShortDate(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-TZ', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return iso;
  }
}

export function getFormLabelOptions(): FormLevel[] {
  return ['Form 1', 'Form 2', 'Form 3', 'Form 4'];
}
