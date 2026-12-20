export type UserRole = 'student' | 'teacher' | 'admin';

export type FormLevel = 'Form 1' | 'Form 2' | 'Form 3' | 'Form 4';

export type SubjectCategory =
  | 'Core'
  | 'Sciences & Maths'
  | 'Languages'
  | 'Humanities'
  | 'Business & Technical';

export type AppScreen =
  | 'welcome'
  | 'register'
  | 'login'
  | 'student_dashboard'
  | 'teacher_dashboard'
  | 'admin_dashboard'
  | 'class_selection'
  | 'subjects'
  | 'topics'
  | 'notes'
  | 'interactive_lesson'
  | 'ai_tutor'
  | 'quiz'
  | 'results'
  | 'progress'
  | 'teacher_cms';

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  schoolName: string;
  formLevel?: FormLevel;
  subjectsTaught?: string[];
  status: 'active' | 'suspended';
  createdAt: string;
  isDemo?: boolean;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  category: SubjectCategory;
  forms: FormLevel[];
  coreInForms: FormLevel[];
  description: string;
  iconName:
    | 'calculator'
    | 'flask'
    | 'atom'
    | 'leaf'
    | 'globe'
    | 'landmark'
    | 'book'
    | 'languages'
    | 'scale'
    | 'briefcase'
    | 'monitor'
    | 'sprout'
    | 'palette'
    | 'wrench';
  colorHex: string;
  enabled: boolean;
}

export interface GlossaryItem {
  term: string;
  simpleMeaning: string;
}

export interface CompareExplanation {
  sourceLabel: string;
  sourceType: 'TIE-Aligned Summary' | 'Approved Secondary Reference Style' | 'Simple Analogy & Exam Focus';
  verificationNote: string;
  explanation: string;
  keyTakeaway: string;
}

export interface ReferenceItem {
  title: string;
  publisherOrBody: string;
  sourceCategory: 'TIE Curriculum / Textbook' | 'Approved Secondary Textbook' | 'Educational Publication';
  verificationStatus: 'General reference — verify edition/year in your school copy' | 'Syllabus topic aligned';
  note?: string;
}

export interface RevisionQuestion {
  question: string;
  answer: string;
}

export interface TopicNote {
  id: string;
  subjectId: string;
  subjectName: string;
  formLevel: FormLevel;
  topicNumber: number;
  title: string;
  subtopics: string[];
  estimatedMinutes: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Exam Focus';
  contentStatus: 'sample_demo' | 'teacher_uploaded' | 'approved';
  authorName?: string;
  approvedByAdmin?: boolean;
  objectives: string[];
  definitions: GlossaryItem[];
  explanations: { heading: string; body: string }[];
  examples: { title: string; scenario: string; solution: string }[];
  diagramImage?: string;
  diagramCaption?: string;
  interactiveLabId?: LabId;
  importantPoints: string[];
  summary: string;
  revisionQuestions: RevisionQuestion[];
  compareExplanations: CompareExplanation[];
  references: ReferenceItem[];
  updatedAt: string;
}

export type LabId =
  | 'physics_circuit'
  | 'biology_cell'
  | 'chemistry_ph'
  | 'maths_graph'
  | 'geography_map'
  | 'history_timeline'
  | 'language_studio'
  | 'video_walkthrough';

export type QuestionType = 'mcq' | 'true_false' | 'short_answer' | 'structured';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  subtopic: string;
  marks: number;
  options?: string[];
  correctAnswer: string;
  acceptedKeywords?: string[];
  markingGuide?: string[];
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  subjectId: string;
  subjectName: string;
  formLevel: FormLevel;
  topicId?: string;
  durationMinutes: number;
  description: string;
  sourceLabel: 'Sample NECTA-Style Practice' | 'Teacher Created';
  createdBy?: string;
  questions: QuizQuestion[];
}

export interface QuizAttemptAnswer {
  questionId: string;
  userAnswer: string;
  isCorrect: boolean;
  earnedMarks: number;
  maxMarks: number;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  userName: string;
  quizId: string;
  quizTitle: string;
  subjectId: string;
  subjectName: string;
  formLevel: FormLevel;
  scorePercent: number;
  earnedMarks: number;
  totalMarks: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  weakSubtopics: string[];
  answers: QuizAttemptAnswer[];
  durationSeconds: number;
  completedAt: string;
}

export interface LessonPlan {
  id: string;
  teacherId: string;
  teacherName: string;
  subjectId: string;
  subjectName: string;
  formLevel: FormLevel;
  topicTitle: string;
  periodMinutes: number;
  competence: string;
  objectives: string;
  resources: string;
  introduction: string;
  mainActivity: string;
  assessment: string;
  reflection: string;
  createdAt: string;
}

export interface MaterialReviewItem {
  id: string;
  title: string;
  subjectId: string;
  subjectName: string;
  formLevel: FormLevel;
  uploadedById: string;
  uploadedByName: string;
  materialType: 'Topic Note' | 'Lesson Plan' | 'Revision Sheet' | 'Diagram Pack';
  summary: string;
  referenceText: string;
  status: 'pending' | 'approved' | 'needs_revision';
  reviewFeedback?: string;
  submittedAt: string;
}

export interface StudyProgressRecord {
  completedTopicIds: string[];
  offlineTopicIds: string[];
  studyMinutes: number;
  streakDays: number;
  lastStudyDate: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  mode?: TutorMode;
  timestamp: string;
}

export type TutorMode =
  | 'ask'
  | 'explain_simply'
  | 'step_by_step'
  | 'practice_questions'
  | 'check_answer'
  | 'quiz_feedback';
