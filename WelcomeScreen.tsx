import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  FlaskConical,
  MessageSquare,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { UserRole } from '../types/app';

interface WelcomeScreenProps {
  onGoLogin: () => void;
  onGoRegister: () => void;
  onQuickDemo: (role: UserRole) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onGoLogin,
  onGoRegister,
  onQuickDemo,
}) => {
  return (
    <div className="min-h-screen bg-[#f4f8fd] text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-blue-900 whitespace-nowrap shrink-0 font-display"
          >
            <img
              src="/src/assets/images/app_logo_icon_1797709998494.jpg"
              alt="Kufaulu Ni Lazima logo"
              className="w-8 h-8 rounded-lg object-cover shrink-0"
              referrerPolicy="no-referrer"
            />
            KUFAULU NI LAZIMA
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0">
              Features
            </a>
            <a href="#curriculum" className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0">
              Curriculum
            </a>
            <a href="#roles" className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0">
              For Schools
            </a>
            <button
              onClick={onGoLogin}
              className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onGoRegister}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-emerald-700 mb-3">
                Learn Today, Succeed Tomorrow.
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] font-display">
                Interactive O-Level learning built for Tanzania.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Study Form One to Form Four subjects in simple English with clear notes, side-by-side textbook comparisons, interactive science labs, quizzes, an AI Tutor, and offline downloads.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={onGoRegister}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Create Free Account
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onGoLogin}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Log In
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
                <span>Form 1 to Form 4</span>
                <span aria-hidden="true">·</span>
                <span>TIE Syllabus Aligned</span>
                <span aria-hidden="true">·</span>
                <span>Works Offline</span>
                <span aria-hidden="true">·</span>
                <span>Android & Web Ready</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-blue-100 bg-gradient-to-br from-blue-800 to-sky-600 h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[420px] shadow-md">
                <img
                  src="/src/assets/images/hero_tanzania_students_1797709998934.jpg"
                  alt="Tanzanian secondary school students studying together with textbooks and a tablet"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.opacity = '0';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-sm font-semibold">Built for Form One through Form Four</p>
                  <p className="mt-1 text-xs text-slate-200 max-w-md">
                    Simple explanations, Tanzanian examples, virtual labs, and past-paper style practice for FTNA and CSEE preparation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width quick demo strip */}
          <div className="mt-10 bg-white border border-blue-100 rounded-2xl p-5 sm:p-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Try a live demonstration workspace</h2>
                <p className="text-xs text-slate-600 mt-1">
                  Explore sample content immediately using any role below. Data is saved locally in your browser.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => onQuickDemo('student')}
                  className="px-4 py-2 text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open Student Demo (Form 2)
                </button>
                <button
                  onClick={() => onQuickDemo('teacher')}
                  className="px-4 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open Teacher Demo
                </button>
                <button
                  onClick={() => onQuickDemo('admin')}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open Admin Demo
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section id="features" className="bg-white border-y border-blue-100 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
                Everything needed to understand, practise, and pass
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Designed specifically for Tanzanian O-Level classrooms with clear English and low-data efficiency.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: BookOpen,
                  title: '10-Part Notes & Compare Sources',
                  desc: 'Read structured notes with definitions, local examples, and compare TIE-aligned summaries beside alternative textbook explanations.',
                },
                {
                  icon: FlaskConical,
                  title: 'Interactive Labs & Maps',
                  desc: 'Experiment with Ohm’s Law circuits, plant cells, pH tests, quadratic graphs, a clickable Tanzania map, and historical timelines.',
                },
                {
                  icon: MessageSquare,
                  title: 'Curriculum-Aligned AI Tutor',
                  desc: 'Ask academic questions, get step-by-step solutions, generate practice drills, and receive honest feedback in simple English.',
                },
                {
                  icon: Download,
                  title: 'Offline Note Downloads',
                  desc: 'Save selected topic notes directly to your device so revision continues smoothly even when internet access is limited.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-6 rounded-2xl border border-blue-100 bg-[#f4f8fd]/70">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Real Learning Environments Photo Trio */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  src: '/src/assets/images/photo_library_reading_books_1797716195977.jpg',
                  alt: 'Tanzanian secondary school students reading textbooks and taking notes in a sunlit library',
                  title: 'Focused Library Study',
                  caption: 'Clear notes and textbooks structured for Form 1–4 revision.',
                  position: 'object-center',
                },
                {
                  src: '/src/assets/images/photo_students_computers_1797716194855.jpg',
                  alt: 'Tanzanian students collaborating on laptops and desktop computers in a bright school lab',
                  title: 'Modern Digital Learning',
                  caption: 'Interactive labs, quizzes, and study support on web and Android.',
                  position: 'object-top',
                },
                {
                  src: '/src/assets/images/photo_students_celebrating_1797716192663.jpg',
                  alt: 'Joyful Tanzanian secondary school students celebrating academic exam success outdoors',
                  title: 'Built for Exam Success',
                  caption: 'Track weak subtopics early and prepare confidently for FTNA and CSEE.',
                  position: 'object-top',
                },
              ].map((photo) => (
                <figure key={photo.title} className="bg-white border border-blue-100 rounded-2xl overflow-hidden shadow-sm">
                  <div className="aspect-[4/3] w-full bg-gradient-to-br from-blue-800 to-sky-600 overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className={`w-full h-full object-cover ${photo.position}`}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.style.opacity = '0';
                      }}
                    />
                  </div>
                  <figcaption className="p-5">
                    <h3 className="text-sm font-bold text-slate-900 font-display">{photo.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{photo.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum Integrity Section */}
        <section id="curriculum" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-blue-100 bg-gradient-to-br from-emerald-700 to-sky-700 shadow-sm">
                <img
                  src="/src/assets/images/geography_tanzania_landscape_1797710000025.jpg"
                  alt="Mount Kilimanjaro and green highlands in Tanzania"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.opacity = '0';
                  }}
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
                Multi-source learning grounded in the TIE syllabus
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Subjects are mapped accurately across Form One, Form Two, Form Three, and Form Four. Core and optional subjects follow actual class availability — for example, Literature in English and Additional Mathematics start in Form Three.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Demonstration notes are clearly labelled separately from verified official publications.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>No invented page numbers, fabricated quotes, or unverified editions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Supports FTNA (Form 2) and CSEE (Form 4) grade bands (A to F) and weak-topic revision.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Roles Section */}
        <section id="roles" className="bg-slate-900 text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold font-display">Built for the whole school community</h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-slate-800/80 border border-slate-700">
                <BookOpen className="w-5 h-5 text-blue-300 mb-3" />
                <h3 className="text-base font-semibold">Students</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Select your Form, read simple notes, download lessons for offline study, practise NECTA-style quizzes, and track mastery.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-slate-800/80 border border-slate-700">
                <Users className="w-5 h-5 text-emerald-300 mb-3" />
                <h3 className="text-base font-semibold">Teachers</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Create competence-based lesson plans, build quizzes, upload notes for review, and spot difficult topics across classes.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-slate-800/80 border border-slate-700">
                <ShieldCheck className="w-5 h-5 text-blue-200 mb-3" />
                <h3 className="text-base font-semibold">Administrators</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Manage subjects per Form, review and approve teacher-submitted content, oversee user accounts, and monitor activity.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            <strong className="text-slate-700">KUFAULU NI LAZIMA</strong> · Learn Today, Succeed Tomorrow.
          </p>
          <p>Sample educational content is for demonstration and is not officially endorsed by TIE.</p>
        </div>
      </footer>
    </div>
  );
};
