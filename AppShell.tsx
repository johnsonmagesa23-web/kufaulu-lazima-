import React, { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Download,
  FilePlus2,
  FlaskConical,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  ShieldCheck,
  WifiOff,
  X,
} from 'lucide-react';
import { AppScreen, FormLevel, UserAccount } from '../types/app';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWA';

interface AppShellProps {
  currentUser: UserAccount;
  activeScreen: AppScreen;
  selectedForm: FormLevel;
  offlineCount: number;
  pendingReviewCount: number;
  onNavigate: (screen: AppScreen) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

interface NavItem {
  id: AppScreen;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export const AppShell: React.FC<AppShellProps> = ({
  currentUser,
  activeScreen,
  selectedForm,
  offlineCount,
  pendingReviewCount,
  onNavigate,
  onLogout,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const studentNav: NavItem[] = [
    { id: 'student_dashboard', label: 'Dashboard', shortLabel: 'Home', icon: LayoutDashboard },
    { id: 'class_selection', label: 'Classes & Forms', shortLabel: 'Forms', icon: GraduationCap },
    { id: 'subjects', label: 'Subjects & Notes', shortLabel: 'Subjects', icon: BookOpen },
    { id: 'interactive_lesson', label: 'Interactive Labs', shortLabel: 'Labs', icon: FlaskConical },
    { id: 'quiz', label: 'Practice Quizzes', shortLabel: 'Quizzes', icon: ClipboardCheck },
    { id: 'ai_tutor', label: 'AI Tutor', shortLabel: 'AI Tutor', icon: MessageSquare },
    { id: 'progress', label: 'Progress & Offline', shortLabel: 'Progress', icon: BarChart3, badge: offlineCount || undefined },
  ];

  const teacherNav: NavItem[] = [
    { id: 'teacher_dashboard', label: 'Teacher Dashboard', shortLabel: 'Home', icon: LayoutDashboard },
    { id: 'teacher_cms', label: 'Content & Lesson Plans', shortLabel: 'Manage', icon: FilePlus2 },
    { id: 'subjects', label: 'Curriculum Library', shortLabel: 'Library', icon: BookOpen },
    { id: 'interactive_lesson', label: 'Interactive Labs', shortLabel: 'Labs', icon: FlaskConical },
    { id: 'quiz', label: 'Preview Quizzes', shortLabel: 'Quizzes', icon: ClipboardCheck },
    { id: 'ai_tutor', label: 'AI Tutor Helper', shortLabel: 'AI Tutor', icon: MessageSquare },
  ];

  const adminNav: NavItem[] = [
    { id: 'admin_dashboard', label: 'Admin Console', shortLabel: 'Admin', icon: ShieldCheck, badge: pendingReviewCount || undefined },
    { id: 'subjects', label: 'Subjects & Classes', shortLabel: 'Subjects', icon: BookOpen },
    { id: 'teacher_cms', label: 'Content Workspace', shortLabel: 'Content', icon: FilePlus2 },
    { id: 'interactive_lesson', label: 'Interactive Labs', shortLabel: 'Labs', icon: FlaskConical },
    { id: 'ai_tutor', label: 'AI Tutor', shortLabel: 'AI Tutor', icon: MessageSquare },
  ];

  const navItems =
    currentUser.role === 'admin'
      ? adminNav
      : currentUser.role === 'teacher'
      ? teacherNav
      : studentNav;

  const mobileTabs = navItems.slice(0, 5);

  const isActive = (id: AppScreen) => {
    if (activeScreen === id) return true;
    if (id === 'subjects' && (activeScreen === 'topics' || activeScreen === 'notes')) return true;
    if (id === 'quiz' && activeScreen === 'results') return true;
    return false;
  };

  const handleNav = (screen: AppScreen) => {
    onNavigate(screen);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f4f8fd] text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-blue-100 sticky top-0 h-screen">
        <div className="h-16 px-5 flex items-center gap-2.5 border-b border-blue-100 bg-gradient-to-r from-blue-50/80 to-white">
          <img
            src="/src/assets/images/app_logo_icon_1797709998494.jpg"
            alt="Kufaulu Ni Lazima"
            className="w-8 h-8 rounded-lg object-cover shrink-0 shadow-sm"
            referrerPolicy="no-referrer"
          />
          <span className="font-bold text-sm tracking-tight text-blue-900 font-display truncate">
            KUFAULU NI LAZIMA
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.id);
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-blue-50 hover:text-blue-900'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-blue-600/80'}`} />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className={`text-xs font-semibold tabular-nums ${active ? 'text-emerald-200' : 'text-emerald-700'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-3">
          {!isInstalled && (isInstallable || isIOS) && (
            <button
              onClick={() => (isInstallable ? install() : setShowIOSGuide(true))}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-blue-800 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Install Android / Web App
            </button>
          )}

          <div className="text-xs">
            <p className="font-semibold text-slate-900 truncate">{currentUser.fullName}</p>
            <p className="text-slate-500 capitalize">
              {currentUser.role}
              {currentUser.role === 'student' ? ` · ${selectedForm}` : ''}
            </p>
          </div>

          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Compact Mobile / Tablet Header */}
        <header className="lg:hidden sticky top-0 z-30 h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="/src/assets/images/app_logo_icon_1797709998494.jpg"
              alt="Kufaulu"
              className="w-7 h-7 rounded-md object-cover shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="font-bold text-sm text-blue-900 font-display truncate">
              KUFAULU NI LAZIMA
            </span>
          </div>
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-14 bottom-0 z-40 bg-white overflow-y-auto p-4 space-y-2 border-t border-slate-200">
            <div className="pb-3 mb-3 border-b border-slate-200">
              <p className="text-sm font-semibold text-slate-900">{currentUser.fullName}</p>
              <p className="text-xs text-slate-500 capitalize">
                {currentUser.role} · {currentUser.schoolName}
              </p>
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium cursor-pointer ${
                    active ? 'bg-blue-50 text-blue-800' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="text-xs font-semibold tabular-nums text-emerald-700">{item.badge}</span>
                  )}
                </button>
              );
            })}
            <div className="pt-4 mt-4 border-t border-slate-200 space-y-2">
              {!isInstalled && (isInstallable || isIOS) && (
                <button
                  onClick={() => (isInstallable ? install() : setShowIOSGuide(true))}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-blue-800 bg-blue-50 rounded-lg cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Install App
                </button>
              )}
              <button
                onClick={onLogout}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-slate-700 border border-slate-300 rounded-lg cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Log Out
              </button>
            </div>
          </div>
        )}

        {/* Offline Connectivity Banner (only appears when genuinely offline) */}
        {!isOnline && (
          <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-xs text-amber-900 flex items-center justify-center gap-2">
            <WifiOff className="w-3.5 h-3.5 shrink-0" />
            <span>You are offline. Downloaded notes and saved quizzes remain available. AI Tutor needs internet.</span>
          </div>
        )}

        {/* Page Container */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation (compact single-row <= 64px) */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-white border-t border-slate-200 grid grid-cols-5">
        {mobileTabs.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.id);
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer ${
                active ? 'text-blue-700' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="truncate max-w-full px-1">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* iOS Install Guide Modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 border border-slate-200">
            <h3 className="text-base font-semibold text-slate-900 font-display">Install on iPhone or iPad</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              1. Tap the <strong>Share</strong> icon in Safari.<br />
              2. Scroll down and select <strong>Add to Home Screen</strong>.
            </p>
            <button
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
