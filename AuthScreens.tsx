import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { FormLevel, Subject, UserAccount, UserRole } from '../types/app';
import { ALL_FORMS } from '../data/curriculum';
import { hashDemoPassword } from '../services/storage';

interface LoginScreenProps {
  users: UserAccount[];
  onLoginSuccess: (userId: string) => void;
  onGoRegister: () => void;
  onBackWelcome: () => void;
  onQuickDemo: (role: UserRole) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  users,
  onLoginSuccess,
  onGoRegister,
  onBackWelcome,
  onQuickDemo,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const trimmedEmail = email.trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === trimmedEmail);
    if (!user) {
      setError('No account found with that email address. Please register or use a demo account below.');
      return;
    }
    if (user.status === 'suspended') {
      setError('This account is currently suspended. Please contact the administrator.');
      return;
    }
    if (user.passwordHash !== hashDemoPassword(password)) {
      setError('Incorrect password. Please try again.');
      return;
    }
    onLoginSuccess(user.id);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center px-4 py-10">
      <div className="w-full max-w-md mx-auto">
        <button
          onClick={onBackWelcome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Welcome
        </button>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <img
              src="/src/assets/images/app_logo_icon_1797709998494.jpg"
              alt="Kufaulu Ni Lazima"
              className="w-10 h-10 rounded-lg object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <h1 className="text-xl font-bold text-slate-900 font-display">Log in to your account</h1>
              <p className="text-xs text-slate-500">KUFAULU NI LAZIMA · Learn Today, Succeed Tomorrow</p>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="login-email">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. amina.student@demo.tz"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              Log In
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-200">
            <p className="text-xs font-medium text-slate-600 mb-3">Quick demo access (stored locally on this device):</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onQuickDemo('student')}
                className="py-2 px-2 text-xs font-semibold text-blue-800 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => onQuickDemo('teacher')}
                className="py-2 px-2 text-xs font-semibold text-emerald-800 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                Teacher
              </button>
              <button
                type="button"
                onClick={() => onQuickDemo('admin')}
                className="py-2 px-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                Admin
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to Kufaulu Ni Lazima?{' '}
            <button onClick={onGoRegister} className="font-semibold text-blue-700 hover:underline cursor-pointer">
              Create an account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

interface RegisterScreenProps {
  existingUsers: UserAccount[];
  subjects: Subject[];
  onRegister: (newUser: UserAccount) => void;
  onGoLogin: () => void;
  onBackWelcome: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  existingUsers,
  subjects,
  onRegister,
  onGoLogin,
  onBackWelcome,
}) => {
  const [role, setRole] = useState<UserRole>('student');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [password, setPassword] = useState('');
  const [formLevel, setFormLevel] = useState<FormLevel>('Form 2');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['physics', 'math']);
  const [error, setError] = useState('');

  const toggleSubject = (id: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanEmail = email.trim().toLowerCase();
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (password.length < 6) {
      setError('Please choose a password with at least 6 characters.');
      return;
    }
    if (existingUsers.some((u) => u.email.toLowerCase() === cleanEmail)) {
      setError('An account with this email already exists. Try logging in instead.');
      return;
    }
    if (role === 'teacher' && selectedSubjects.length === 0) {
      setError('Please select at least one subject you teach.');
      return;
    }

    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      fullName: fullName.trim(),
      email: cleanEmail,
      passwordHash: hashDemoPassword(password),
      role,
      schoolName: schoolName.trim() || 'Tanzania Secondary School',
      formLevel: role === 'student' ? formLevel : undefined,
      subjectsTaught: role === 'teacher' ? selectedSubjects : undefined,
      status: 'active',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onRegister(newUser);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center px-4 py-10">
      <div className="w-full max-w-lg mx-auto">
        <button
          onClick={onBackWelcome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Welcome
        </button>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-slate-900 font-display">Create your account</h1>
          <p className="mt-1 text-sm text-slate-600">
            Accounts are saved locally in this browser for immediate offline-ready access.
          </p>

          {/* Role selector segmented tabs */}
          <div className="mt-5 grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
            {(['student', 'teacher', 'admin'] as UserRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`py-2 text-xs font-semibold rounded-md capitalize transition-colors cursor-pointer whitespace-nowrap ${
                  role === r ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          {error && (
            <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="reg-name">
                Full name
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Baraka Musa"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="reg-email">
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@school.tz"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="reg-school">
                  School name
                </label>
                <input
                  id="reg-school"
                  type="text"
                  required
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="e.g. Tambaza Secondary"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            {role === 'student' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Select your class (Form)</label>
                <div className="grid grid-cols-4 gap-2">
                  {ALL_FORMS.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFormLevel(f)}
                      className={`py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        formLevel === f
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {role === 'teacher' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Subjects you teach</label>
                <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto p-2 border border-slate-200 rounded-lg bg-slate-50">
                  {subjects.filter((s) => s.enabled).map((s) => {
                    const active = selectedSubjects.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => toggleSubject(s.id)}
                        className={`flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium rounded-md text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-emerald-600' : 'text-slate-300'}`} />
                        <span className="truncate">{s.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {role === 'admin' && (
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-900">
                Administrator accounts can manage classes, subjects, teacher content reviews, and demo users within this workspace.
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="reg-password">
                Password (min. 6 characters)
              </label>
              <input
                id="reg-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              Register as {role.charAt(0).toUpperCase() + role.slice(1)}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <button onClick={onGoLogin} className="font-semibold text-blue-700 hover:underline cursor-pointer">
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
