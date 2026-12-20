import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  FlaskConical,
  Globe,
  Landmark,
  Languages,
  Leaf,
  Lightbulb,
  LineChart,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  XCircle,
  Zap,
} from 'lucide-react';
import { LabId } from '../types/app';

interface InteractiveLessonScreenProps {
  initialLab?: LabId;
}

const LAB_TABS: { id: LabId; label: string; subject: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'physics_circuit', label: 'Ohm’s Law Lab', subject: 'Physics', icon: Zap },
  { id: 'biology_cell', label: 'Cell & Photosynthesis', subject: 'Biology', icon: Leaf },
  { id: 'chemistry_ph', label: 'Acid-Base pH Lab', subject: 'Chemistry', icon: FlaskConical },
  { id: 'maths_graph', label: 'Graph Plotter', subject: 'Mathematics', icon: LineChart },
  { id: 'geography_map', label: 'Tanzania Map', subject: 'Geography', icon: Globe },
  { id: 'history_timeline', label: 'History Timeline', subject: 'History', icon: Landmark },
  { id: 'language_studio', label: 'Speaking Studio', subject: 'Languages', icon: Languages },
  { id: 'video_walkthrough', label: 'Video Walkthrough', subject: 'Guided Lesson', icon: Play },
];

export const InteractiveLessonScreen: React.FC<InteractiveLessonScreenProps> = ({
  initialLab = 'physics_circuit',
}) => {
  const [activeLab, setActiveLab] = useState<LabId>(initialLab);

  useEffect(() => {
    setActiveLab(initialLab);
  }, [initialLab]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 rounded-2xl p-6 text-white">
        <p className="text-xs font-semibold text-sky-100">Interactive Simulations, Virtual Labs & Activities</p>
        <h1 className="text-2xl sm:text-3xl font-bold mt-1 font-display">
          Interactive Learning Studio
        </h1>
        <p className="text-sm text-blue-50 mt-1.5 max-w-2xl">
          Change values, test experiments, click maps, listen to pronunciation, and observe real concepts come alive.
        </p>
      </div>

      {/* Lab Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {LAB_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeLab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveLab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-xl border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                  : 'bg-white text-slate-700 border-blue-100 hover:bg-blue-50 hover:border-blue-300'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active Interactive Stage */}
      {activeLab === 'physics_circuit' && <PhysicsCircuitLab />}
      {activeLab === 'biology_cell' && <BiologyCellLab />}
      {activeLab === 'chemistry_ph' && <ChemistryPhLab />}
      {activeLab === 'maths_graph' && <MathsGraphLab />}
      {activeLab === 'geography_map' && <GeographyMapLab />}
      {activeLab === 'history_timeline' && <HistoryTimelineLab />}
      {activeLab === 'language_studio' && <LanguageStudioLab />}
      {activeLab === 'video_walkthrough' && <VideoWalkthroughLab />}
    </div>
  );
};

/* ---------------- 1. PHYSICS: ENHANCED OHM'S LAW CIRCUIT LAB ---------------- */
interface OhmExperiment {
  id: string;
  title: string;
  voltage: number;
  resistance: number;
  goal: string;
  observation: string;
}

const OHM_EXPERIMENTS: OhmExperiment[] = [
  {
    id: 'exp-1',
    title: 'Standard Classroom Circuit',
    voltage: 12,
    resistance: 6,
    goal: 'Find the current when a 12 V battery pushes charge through a 6 Ω resistor.',
    observation: 'I = 12 ÷ 6 = 2.00 A and Power P = 12 × 2 = 24.0 W. The bulb glows brightly and steadily.',
  },
  {
    id: 'exp-2',
    title: 'Double the Voltage (Keep R = 10 Ω)',
    voltage: 20,
    resistance: 10,
    goal: 'Compare V = 10 V vs V = 20 V across the same 10 Ω resistor.',
    observation: 'When voltage doubles from 10 V to 20 V, current doubles from 1.00 A to 2.00 A. Power becomes 4× bigger (40 W)!',
  },
  {
    id: 'exp-3',
    title: 'High Resistance Safety Test',
    voltage: 12,
    resistance: 100,
    goal: 'Set resistance to its maximum (100 Ω) with a 12 V supply.',
    observation: 'High resistance sharply slows electrons: I drops to 0.12 A (120 mA) and P drops to 1.44 W — bulb becomes very dim.',
  },
  {
    id: 'exp-4',
    title: 'Low Voltage Torch Cell',
    voltage: 1.5,
    resistance: 5,
    goal: 'Model a single AA/D dry cell powering a 5 Ω torch bulb.',
    observation: 'I = 1.5 ÷ 5 = 0.30 A (300 mA) and P = 0.45 W — gentle safe glow for a pocket torch.',
  },
];

interface LabPracticeQ {
  id: string;
  prompt: string;
  voltage: number;
  resistance: number;
  options: string[];
  correct: string;
  working: string;
}

const OHM_PRACTICE_QUESTIONS: LabPracticeQ[] = [
  {
    id: 'op-1',
    prompt: 'A 12 V battery is connected to a 4 Ω resistor. What is the electric current I?',
    voltage: 12,
    resistance: 4,
    options: ['2 A', '3 A', '8 A', '48 A'],
    correct: '3 A',
    working: 'Step 1: I = V ÷ R\nStep 2: I = 12 V ÷ 4 Ω\nStep 3: I = 3.00 A (Power P = 12 × 3 = 36 W).',
  },
  {
    id: 'op-2',
    prompt: 'When V = 24 V and R = 100 Ω, how much current flows through the circuit?',
    voltage: 24,
    resistance: 100,
    options: ['0.24 A', '2.40 A', '4.17 A', '76 A'],
    correct: '0.24 A',
    working: 'Step 1: I = V ÷ R\nStep 2: I = 24 V ÷ 100 Ω = 0.24 A (which equals 240 mA).',
  },
  {
    id: 'op-3',
    prompt: 'A 10 V power source supplies 2 A to a lamp. What is the electrical power P used?',
    voltage: 10,
    resistance: 5,
    options: ['5 W', '12 W', '20 W', '200 W'],
    correct: '20 W',
    working: 'Step 1: P = V × I\nStep 2: P = 10 V × 2 A = 20.0 W (Resistance R = 10 ÷ 2 = 5 Ω).',
  },
];

const PhysicsCircuitLab: React.FC = () => {
  const [voltage, setVoltage] = useState(12); // Range: 1V to 24V
  const [resistance, setResistance] = useState(6); // Range: 1Ω to 100Ω
  const [switchClosed, setSwitchClosed] = useState(true);
  const [activeExpId, setActiveExpId] = useState<string>('exp-1');
  const [completedExps, setCompletedExps] = useState<string[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  // Live physics calculations
  const current = switchClosed ? voltage / resistance : 0; // I = V / R (Amperes)
  const currentMilliAmps = current * 1000;
  const power = switchClosed ? voltage * current : 0; // P = V * I (Watts)
  const voltmeterReading = switchClosed ? voltage : 0;

  // Dynamic visual mappings
  const animDuration = current > 0 ? Math.max(0.22, Math.min(4.5, 1.8 / Math.max(0.15, current))) : 0;
  const brightnessRatio = switchClosed ? Math.min(1, Math.pow(power / 36, 0.45)) : 0;
  const bulbFill = !switchClosed
    ? '#E2E8F0'
    : brightnessRatio > 0.85
    ? '#FEF9C3'
    : brightnessRatio > 0.45
    ? '#FEF08A'
    : brightnessRatio > 0.15
    ? '#FDE68A'
    : '#E5E7EB';
  const filamentColor = !switchClosed
    ? '#64748B'
    : brightnessRatio > 0.75
    ? '#FFFFFF'
    : brightnessRatio > 0.35
    ? '#F59E0B'
    : '#92400E';

  // Analog ammeter needle angle (-60 deg at 0 A to +60 deg at 6 A+)
  const maxDialA = 6;
  const ammeterAngle = -60 + (Math.min(current, maxDialA) / maxDialA) * 120;

  const brightnessLabel = !switchClosed
    ? 'Off (Open Switch)'
    : power >= 48
    ? 'Very Bright · High Heat'
    : power >= 18
    ? 'Bright Glow'
    : power >= 4
    ? 'Warm Steady Glow'
    : power >= 0.6
    ? 'Dim Glow'
    : 'Very Faint / Barely Lit';

  const activeExperiment = OHM_EXPERIMENTS.find((e) => e.id === activeExpId) || OHM_EXPERIMENTS[0];

  const handleLoadExperiment = (exp: OhmExperiment) => {
    setActiveExpId(exp.id);
    setVoltage(exp.voltage);
    setResistance(exp.resistance);
    setSwitchClosed(true);
    setCompletedExps((prev) => (prev.includes(exp.id) ? prev : [...prev, exp.id]));
  };

  // Build V-I graph curve points for current R
  const graphW = 240;
  const graphH = 150;
  const padL = 34;
  const padB = 26;
  const padT = 14;
  const padR = 14;
  const plotW = graphW - padL - padR;
  const plotH = graphH - padT - padB;
  const maxGraphV = 24;
  const maxGraphI = Math.max(1, Math.ceil(Math.max(maxGraphV / resistance, current) * 1.1));
  const xForV = (v: number) => padL + (v / maxGraphV) * plotW;
  const yForI = (iVal: number) => padT + plotH - (Math.min(iVal, maxGraphI) / maxGraphI) * plotH;

  const currentLineEndI = maxGraphV / resistance;

  return (
    <div className="space-y-6">
      {/* Main Interactive Two-Zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Stage: Enhanced Animated Circuit + Live Analog/Digital Readouts */}
        <div className="lg:col-span-7 bg-white border border-blue-100 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 font-display">
                  Ohm’s Law Virtual Circuit Lab
                </h2>
                <p className="text-xs text-slate-500">
                  Voltage: 1 V–24 V · Resistance: 1 Ω–100 Ω · Live Formula Engine
                </p>
              </div>
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-lg ${
                  !switchClosed
                    ? 'bg-amber-50 text-amber-800 border border-amber-200'
                    : power >= 60
                    ? 'bg-red-50 text-red-700 border border-red-200'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}
              >
                {!switchClosed ? 'Open Switch · 0 A' : power >= 60 ? 'High Power Load' : 'Circuit Active'}
              </span>
            </div>

            {/* Upgraded Animated SVG Circuit */}
            <svg viewBox="0 0 560 320" className="w-full h-auto bg-gradient-to-b from-sky-50 to-white rounded-2xl border border-blue-100">
              <defs>
                <radialGradient id="bulbGlowGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FEF08A" stopOpacity={brightnessRatio * 0.95} />
                  <stop offset="55%" stopColor="#FDE047" stopOpacity={brightnessRatio * 0.45} />
                  <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Main Series Wire Loop */}
              <path
                d="M 88 76 H 460 V 250 H 88 Z"
                fill="none"
                stroke="#1E293B"
                strokeWidth="7"
                strokeLinejoin="round"
              />
              {/* Animated Electron Charge Flow */}
              {switchClosed && current > 0 && (
                <path
                  d="M 88 76 H 460 V 250 H 88 Z"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="4"
                  strokeDasharray="9 15"
                  className="animate-electron-flow"
                  style={{ animationDuration: `${animDuration}s` }}
                />
              )}

              {/* Voltmeter Branch (Parallel across bulb) */}
              <path
                d="M 460 112 H 525 V 214 H 460"
                fill="none"
                stroke="#059669"
                strokeWidth="2.5"
                strokeDasharray={switchClosed ? 'none' : '4 4'}
              />
              <circle cx="525" cy="163" r="24" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
              <text x="525" y="160" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="bold">V</text>
              <text x="525" y="173" textAnchor="middle" fill="#0F172A" fontSize="8.5" fontWeight="bold">
                {voltmeterReading.toFixed(1)}V
              </text>

              {/* Battery Pack (Left) */}
              <rect x="52" y="114" width="72" height="98" rx="10" fill="#1E3A8A" stroke="#1D4ED8" strokeWidth="2" />
              <rect x="74" y="104" width="28" height="10" rx="3" fill="#60A5FA" />
              <text x="88" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">+</text>
              <text x="88" y="166" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="bold">
                {voltage.toFixed(1)}V
              </text>
              <text x="88" y="186" textAnchor="middle" fill="#BFDBFE" fontSize="9">
                DC Supply
              </text>
              <text x="88" y="203" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="bold">−</text>

              {/* Analog + Digital Ammeter (Top) */}
              <rect x="210" y="34" width="120" height="82" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
              <path d="M 228 84 A 42 42 0 0 1 312 84" fill="none" stroke="#CBD5E1" strokeWidth="4" />
              <path d="M 228 84 A 42 42 0 0 1 312 84" fill="none" stroke="#0284C7" strokeWidth="2" strokeDasharray="3 7" />
              {/* Needle */}
              <g transform={`translate(270, 86) rotate(${ammeterAngle})`} style={{ transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)' }}>
                <line x1="0" y1="0" x2="0" y2="-36" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="0" cy="0" r="4" fill="#0F172A" />
              </g>
              <text x="270" y="106" textAnchor="middle" fill="#0369A1" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
                {current < 0.1 && current > 0 ? `${currentMilliAmps.toFixed(0)} mA` : `${current.toFixed(2)} A`}
              </text>
              <text x="270" y="25" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="bold">
                Ammeter (Series)
              </text>

              {/* Light Bulb + Dynamic Brightness Glow (Right) */}
              {switchClosed && brightnessRatio > 0.05 && (
                <circle cx="460" cy="163" r={36 + brightnessRatio * 34} fill="url(#bulbGlowGrad)" className="animate-filament" />
              )}
              {/* Light rays when bright */}
              {switchClosed && brightnessRatio > 0.35 && (
                <g stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" opacity={brightnessRatio * 0.8}>
                  <line x1="460" y1="108" x2="460" y2="96" />
                  <line x1="418" y1="130" x2="408" y2="122" />
                  <line x1="418" y1="196" x2="408" y2="204" />
                </g>
              )}
              <circle cx="460" cy="163" r="29" fill={bulbFill} stroke="#475569" strokeWidth="2.5" />
              {/* Bulb filament */}
              <path
                d="M 450 176 L 453 158 Q 460 148 467 158 L 470 176"
                fill="none"
                stroke={filamentColor}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <rect x="448" y="189" width="24" height="12" rx="3" fill="#64748B" />
              <text x="460" y="220" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="bold">
                R = {resistance} Ω
              </text>

              {/* Switch (Bottom) */}
              <rect x="215" y="232" width="110" height="36" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
              <circle cx="235" cy="250" r="5.5" fill="#1E293B" />
              <circle cx="305" cy="250" r="5.5" fill="#1E293B" />
              <line
                x1="235"
                y1="250"
                x2={switchClosed ? '305' : '295'}
                y2={switchClosed ? '250' : '216'}
                stroke={switchClosed ? '#059669' : '#DC2626'}
                strokeWidth="4.5"
                strokeLinecap="round"
                style={{ transition: 'all 180ms ease' }}
              />
              <text x="270" y="286" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="bold">
                Switch: {switchClosed ? 'CLOSED (Current Flows)' : 'OPEN (Circuit Broken)'}
              </text>

              {/* Direction hint */}
              <text x="155" y="64" fill="#0369A1" fontSize="9.5" fontWeight="bold">
                {switchClosed ? 'Charge Flow →' : 'Paused'}
              </text>
            </svg>
          </div>

          {/* 4 Instant Digital Readout Tiles */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100">
              <p className="text-[11px] font-medium text-blue-800">Voltage (V)</p>
              <p className="text-xl font-bold text-blue-900 tabular-nums font-mono mt-0.5">{voltage.toFixed(1)} V</p>
            </div>
            <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-100">
              <p className="text-[11px] font-medium text-sky-800">Current (I = V/R)</p>
              <p className="text-xl font-bold text-sky-900 tabular-nums font-mono mt-0.5">
                {current.toFixed(2)} A
              </p>
              {switchClosed && current < 1 && (
                <p className="text-[10px] text-sky-700 font-mono tabular-nums">{currentMilliAmps.toFixed(0)} mA</p>
              )}
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-100">
              <p className="text-[11px] font-medium text-emerald-800">Power (P = V×I)</p>
              <p className="text-xl font-bold text-emerald-900 tabular-nums font-mono mt-0.5">{power.toFixed(2)} W</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-[11px] font-medium text-slate-600">Bulb Status</p>
              <p className="text-xs font-bold text-slate-900 mt-1.5 leading-snug">{brightnessLabel}</p>
            </div>
          </div>
        </div>

        {/* Right Control Deck + Live Step-by-Step Math + V-I Graph */}
        <div className="lg:col-span-5 bg-white border border-blue-100 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-5">
          <div className="space-y-5">
            <h3 className="text-base font-bold text-slate-900 font-display">Adjust Circuit Controls</h3>

            {/* Voltage Slider (1V to 24V) */}
            <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100">
              <div className="flex justify-between text-xs font-semibold mb-2">
                <label htmlFor="ohm-voltage-slider" className="text-blue-950">Battery Voltage (V)</label>
                <span className="font-mono tabular-nums text-blue-700">{voltage.toFixed(1)} V</span>
              </div>
              <input
                id="ohm-voltage-slider"
                type="range"
                min="1"
                max="24"
                step="0.5"
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full accent-blue-700 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>1 V</span>
                <span>12 V</span>
                <span>24 V</span>
              </div>
            </div>

            {/* Resistance Slider (1Ω to 100Ω) */}
            <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100">
              <div className="flex justify-between text-xs font-semibold mb-2">
                <label htmlFor="ohm-resistance-slider" className="text-emerald-950">Resistance (R)</label>
                <span className="font-mono tabular-nums text-emerald-700">{resistance} Ω</span>
              </div>
              <input
                id="ohm-resistance-slider"
                type="range"
                min="1"
                max="100"
                step="1"
                value={resistance}
                onChange={(e) => setResistance(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>1 Ω</span>
                <span>50 Ω</span>
                <span>100 Ω</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setSwitchClosed((v) => !v)}
                className={`flex-1 py-2.5 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                  switchClosed
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-blue-700 text-white hover:bg-blue-800'
                }`}
              >
                {switchClosed ? 'Open Switch' : 'Close Switch'}
              </button>
              <button
                onClick={() => {
                  setVoltage(12);
                  setResistance(6);
                  setSwitchClosed(true);
                }}
                className="px-4 py-2.5 text-xs font-semibold text-slate-700 border border-slate-300 rounded-xl hover:bg-slate-50 cursor-pointer inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            {/* Live Step-by-Step Calculation Box */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <p className="text-xs font-bold text-slate-900">Step-by-Step Calculations</p>
              {switchClosed ? (
                <div className="text-xs font-mono text-slate-700 space-y-1.5 leading-relaxed">
                  <p>
                    <strong className="text-blue-700">Current:</strong> I = V ÷ R = {voltage.toFixed(1)} ÷ {resistance} ={' '}
                    <strong>{current.toFixed(3)} A</strong> ({currentMilliAmps.toFixed(0)} mA)
                  </p>
                  <p>
                    <strong className="text-emerald-700">Power:</strong> P = V × I = {voltage.toFixed(1)} × {current.toFixed(3)} ={' '}
                    <strong>{power.toFixed(2)} W</strong>
                  </p>
                </div>
              ) : (
                <p className="text-xs text-amber-800">
                  The switch is open, so the wire path is broken. Current = 0 A and Power = 0 W. Close the switch to restart charge flow.
                </p>
              )}
              <p className="text-xs text-slate-600 pt-2 border-t border-slate-200 leading-relaxed">
                <strong>In simple English:</strong>{' '}
                {!switchClosed
                  ? 'Charges need a closed loop to flow from the battery through the bulb.'
                  : resistance >= 50
                  ? `Because resistance (${resistance} Ω) is high, it strongly slows the electric charges down, giving a small current and a dim bulb.`
                  : power >= 48
                  ? `High voltage with low resistance sends a large current through the bulb, producing lots of light and heat!`
                  : `The ${voltage.toFixed(1)} V battery pushes ${current.toFixed(2)} A steadily around the circuit, converting electrical energy into light and heat.`}
              </p>
            </div>

            {/* Mini Live I-V Curve */}
            <div className="p-3.5 rounded-xl bg-white border border-blue-100">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 mb-1.5">
                <span>Live I–V Graph (Current vs Voltage)</span>
                <span className="font-mono text-blue-700">R = {resistance} Ω</span>
              </div>
              <svg viewBox={`0 0 ${graphW} ${graphH}`} className="w-full h-auto bg-sky-50/40 rounded-lg">
                {/* Axes */}
                <line x1={padL} y1={padT} x2={padL} y2={graphH - padB} stroke="#475569" strokeWidth="1.5" />
                <line x1={padL} y1={graphH - padB} x2={graphW - padR} y2={graphH - padB} stroke="#475569" strokeWidth="1.5" />
                {/* Linear Ohm's Law line */}
                <line
                  x1={xForV(0)}
                  y1={yForI(0)}
                  x2={xForV(maxGraphV)}
                  y2={yForI(currentLineEndI)}
                  stroke="#2563EB"
                  strokeWidth="2.5"
                />
                {/* Current live point */}
                {switchClosed && (
                  <>
                    <line
                      x1={xForV(voltage)}
                      y1={yForI(current)}
                      x2={xForV(voltage)}
                      y2={graphH - padB}
                      stroke="#059669"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />
                    <circle cx={xForV(voltage)} cy={yForI(current)} r="5" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
                  </>
                )}
                <text x={graphW / 2} y={graphH - 6} textAnchor="middle" fontSize="9" fill="#475569">Voltage (V)</text>
                <text x={11} y={graphH / 2} textAnchor="middle" fontSize="9" fill="#475569" transform={`rotate(-90 11 ${graphH / 2})`}>Current (A)</text>
                <text x={padL - 4} y={padT + 4} textAnchor="end" fontSize="8" fill="#64748B">{maxGraphI}A</text>
                <text x={graphW - padR} y={graphH - padB + 11} textAnchor="end" fontSize="8" fill="#64748B">24V</text>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Guided Experiments */}
      <section className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Lightbulb className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 font-display">Guided Mini-Experiments</h3>
              <p className="text-xs text-slate-500">Tap any experiment to load it straight into the circuit above</p>
            </div>
          </div>
          <span className="text-xs font-semibold text-emerald-700 tabular-nums">
            {completedExps.length}/{OHM_EXPERIMENTS.length} tried
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {OHM_EXPERIMENTS.map((exp) => {
            const tried = completedExps.includes(exp.id);
            const active = activeExpId === exp.id;
            return (
              <button
                key={exp.id}
                onClick={() => handleLoadExperiment(exp)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer card-lift ${
                  active
                    ? 'bg-blue-50 border-blue-600'
                    : 'bg-slate-50/70 border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-blue-700">
                    {exp.voltage}V · {exp.resistance}Ω
                  </span>
                  {tried && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
                <p className="text-sm font-semibold text-slate-900 mt-1.5">{exp.title}</p>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{exp.goal}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950">
          <strong>What to notice ({activeExperiment.title}):</strong> {activeExperiment.observation}
        </div>
      </section>

      {/* Interactive Practice Questions inside the Lab */}
      <section className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 font-display">Practice Questions (Check Instantly)</h3>
          <p className="text-xs text-slate-500">Solve each question and test it in the simulator above.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {OHM_PRACTICE_QUESTIONS.map((q) => {
            const chosen = selectedAnswers[q.id];
            const isCorrect = chosen === q.correct;
            return (
              <div key={q.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900 leading-snug">{q.prompt}</p>
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    {q.options.map((opt) => {
                      const picked = chosen === opt;
                      const correctOpt = opt === q.correct;
                      let style = 'bg-white border-slate-200 text-slate-700 hover:bg-blue-50';
                      if (chosen) {
                        if (correctOpt) style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (picked) style = 'bg-red-50 border-red-400 text-red-800';
                      }
                      return (
                        <button
                          key={opt}
                          onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                          className={`py-2 px-2 text-xs rounded-lg border transition-colors cursor-pointer tabular-nums ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {chosen && (
                  <div className={`p-3 rounded-lg text-xs whitespace-pre-line leading-relaxed ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-950'}`}>
                    <p className="font-semibold flex items-center gap-1 mb-1">
                      {isCorrect ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <XCircle className="w-3.5 h-3.5 text-red-600" />}
                      {isCorrect ? 'Correct!' : `Not quite — Answer is ${q.correct}`}
                    </p>
                    {q.working}
                  </div>
                )}

                <button
                  onClick={() => {
                    setVoltage(q.voltage);
                    setResistance(q.resistance);
                    setSwitchClosed(true);
                  }}
                  className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer text-left"
                >
                  Load {q.voltage}V / {q.resistance}Ω in simulator →
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

/* ---------------- 2. BIOLOGY: CELL & PHOTOSYNTHESIS ---------------- */
const ORGANELLES = [
  { name: 'Cell Wall', plantOnly: true, role: 'Thick outer cellulose layer that protects the plant cell and keeps its box-like shape.' },
  { name: 'Chloroplast', plantOnly: true, role: 'Green structure containing chlorophyll. Absorbs sunlight to make food (photosynthesis).' },
  { name: 'Large Central Vacuole', plantOnly: true, role: 'Stores water and cell sap. Pushes against the wall to keep leaves firm and upright.' },
  { name: 'Nucleus', plantOnly: false, role: 'Control centre of the cell. Holds DNA instructions for growth and reproduction.' },
  { name: 'Mitochondria', plantOnly: false, role: 'Releases usable energy from food through cellular respiration (powerhouse).' },
  { name: 'Cell Membrane', plantOnly: false, role: 'Thin flexible gate controlling which substances enter and leave the cell.' },
];

const BiologyCellLab: React.FC = () => {
  const [selected, setSelected] = useState(ORGANELLES[1]);
  const [lightLevel, setLightLevel] = useState(70);
  const [co2Level, setCo2Level] = useState(60);

  const photoRate = Math.min(100, Math.round(lightLevel * 0.55 + co2Level * 0.45));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 font-display mb-3">Plant Cell Explorer</h2>
        <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
          <img
            src="/src/assets/images/diagram_plant_cell_1797709996989.jpg"
            alt="Cross section of a plant cell"
            className="w-full h-64 object-contain"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {ORGANELLES.map((org) => (
            <button
              key={org.name}
              onClick={() => setSelected(org)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                selected.name === org.name
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50'
              }`}
            >
              {org.name}
            </button>
          ))}
        </div>
        <div className="mt-4 p-4 bg-emerald-50/70 border border-emerald-100 rounded-xl">
          <p className="text-sm font-bold text-emerald-950">
            {selected.name} ·{' '}
            <span className="font-normal text-xs text-emerald-800">
              {selected.plantOnly ? 'Plant cell only' : 'Both plant & animal cells'}
            </span>
          </p>
          <p className="text-sm text-slate-700 mt-1">{selected.role}</p>
        </div>
      </div>

      <div className="lg:col-span-6 bg-white border border-blue-100 rounded-2xl p-6 shadow-sm space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 font-display">Photosynthesis Rate Simulator</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            6CO₂ + 6H₂O + Sunlight → C₆H₁₂O₆ (Glucose) + 6O₂ (Oxygen)
          </p>
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <label htmlFor="light-slider">Sunlight Intensity</label>
            <span className="tabular-nums font-mono text-emerald-700">{lightLevel}%</span>
          </div>
          <input
            id="light-slider"
            type="range"
            min="0"
            max="100"
            value={lightLevel}
            onChange={(e) => setLightLevel(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <label htmlFor="co2-slider">Carbon Dioxide (CO₂) Supply</label>
            <span className="tabular-nums font-mono text-emerald-700">{co2Level}%</span>
          </div>
          <input
            id="co2-slider"
            type="range"
            min="0"
            max="100"
            value={co2Level}
            onChange={(e) => setCo2Level(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-semibold text-slate-700">Estimated Oxygen Bubble Output</span>
            <span className="font-bold text-emerald-700 tabular-nums font-mono">{photoRate}%</span>
          </div>
          <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 rounded-full transition-all duration-200"
              style={{ width: `${photoRate}%` }}
            />
          </div>
          <p className="text-xs text-slate-600 mt-3">
            {photoRate < 25
              ? 'Very slow: too little sunlight or CO₂ for chloroplasts to make much glucose.'
              : photoRate < 65
              ? 'Moderate rate: increasing sunlight or CO₂ speeds up oxygen release.'
              : 'High rate: maize and banana leaves produce glucose rapidly in bright daylight.'}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 3. CHEMISTRY: ACID-BASE pH LAB ---------------- */
const PH_SAMPLES = [
  { name: 'Battery Acid (H₂SO₄)', ph: 1, color: '#DC2626', type: 'Strong Acid', litmus: 'Blue → Red' },
  { name: 'Lemon / Lime Juice (Ndimu)', ph: 2, color: '#EA580C', type: 'Weak/Moderate Acid', litmus: 'Blue → Red' },
  { name: 'Rainwater', ph: 5.5, color: '#D97706', type: 'Slightly Acidic', litmus: 'Slight Red tint' },
  { name: 'Pure Distilled Water', ph: 7, color: '#16A34A', type: 'Neutral', litmus: 'No change' },
  { name: 'Baking Soda Water', ph: 8.5, color: '#0891B2', type: 'Weak Base', litmus: 'Red → Blue' },
  { name: 'Soap Water', ph: 10, color: '#2563EB', type: 'Moderate Base', litmus: 'Red → Blue' },
  { name: 'Sodium Hydroxide (NaOH)', ph: 13.5, color: '#4338CA', type: 'Strong Alkali', litmus: 'Red → Blue' },
];

const ChemistryPhLab: React.FC = () => {
  const [selected, setSelected] = useState(PH_SAMPLES[1]);

  return (
    <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm space-y-6">
      <div>
        <h2 className="text-base font-bold text-slate-900 font-display">Interactive pH Scale & Litmus Test</h2>
        <p className="text-xs text-slate-500 mt-0.5">Select a substance to test its pH value and indicator colour.</p>
      </div>

      <div>
        <div className="relative h-8 rounded-lg overflow-hidden flex">
          <div className="flex-1" style={{ background: 'linear-gradient(to right, #dc2626, #f59e0b, #16a34a, #0891b2, #1d4ed8, #4338ca)' }} />
          <div
            className="absolute top-0 bottom-0 w-1.5 bg-slate-950 ring-2 ring-white transition-all duration-200"
            style={{ left: `${(selected.ph / 14) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1">
          <span>0 (Acidic)</span>
          <span>7 (Neutral)</span>
          <span>14 (Basic)</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {PH_SAMPLES.map((s) => (
          <button
            key={s.name}
            onClick={() => setSelected(s)}
            className={`px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
              selected.name === s.name
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-blue-50'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-slate-50 border border-slate-200 rounded-xl">
        <div>
          <p className="text-xs text-slate-500">pH Reading</p>
          <p className="text-3xl font-bold tabular-nums font-mono mt-1" style={{ color: selected.color }}>
            {selected.ph}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Classification</p>
          <p className="text-base font-bold text-slate-900 mt-2">{selected.type}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Litmus Paper Result</p>
          <p className="text-base font-bold text-slate-900 mt-2">{selected.litmus}</p>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 4. MATHEMATICS: GRAPH PLOTTER ---------------- */
const MathsGraphLab: React.FC = () => {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [c, setC] = useState(-4);

  const width = 420;
  const height = 280;
  const scaleX = 28;
  const scaleY = 18;
  const ox = width / 2;
  const oy = height / 2;

  const toSvg = (x: number, y: number) => `${(ox + x * scaleX).toFixed(1)},${(oy - y * scaleY).toFixed(1)}`;
  const points: string[] = [];
  for (let x = -7; x <= 7; x += 0.25) {
    const y = a * x * x + b * x + c;
    if (y >= -9 && y <= 9) {
      points.push(toSvg(x, y));
    }
  }

  const disc = b * b - 4 * a * c;
  const vertexX = a !== 0 ? -b / (2 * a) : 0;
  const vertexY = a * vertexX * vertexX + b * vertexX + c;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-base font-bold text-slate-900 font-display">Interactive Quadratic & Linear Plotter</h2>
          <span className="font-mono text-xs font-semibold text-blue-700">
            y = {a !== 0 ? `${a}x²` : ''} {b >= 0 ? '+' : '−'} {Math.abs(b)}x {c >= 0 ? '+' : '−'} {Math.abs(c)}
          </span>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto bg-sky-50/40 border border-blue-100 rounded-xl">
          {Array.from({ length: 15 }, (_, i) => i - 7).map((gx) => (
            <line key={`gx-${gx}`} x1={ox + gx * scaleX} y1={0} x2={ox + gx * scaleX} y2={height} stroke="#E0F2FE" strokeWidth="1" />
          ))}
          {Array.from({ length: 15 }, (_, i) => i - 7).map((gy) => (
            <line key={`gy-${gy}`} x1={0} y1={oy - gy * scaleY} x2={width} y2={oy - gy * scaleY} stroke="#E0F2FE" strokeWidth="1" />
          ))}
          <line x1={0} y1={oy} x2={width} y2={oy} stroke="#334155" strokeWidth="1.5" />
          <line x1={ox} y1={0} x2={ox} y2={height} stroke="#334155" strokeWidth="1.5" />
          <polyline fill="none" stroke="#1D4ED8" strokeWidth="3" points={points.join(' ')} />
          {c >= -7 && c <= 7 && (
            <circle cx={ox} cy={oy - c * scaleY} r="5" fill="#059669" />
          )}
        </svg>
      </div>

      <div className="lg:col-span-5 bg-white border border-blue-100 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-base font-semibold text-slate-900">Adjust Equation Coefficients</h3>
        {[
          { label: 'a (curve shape / x²)', val: a, set: setA, min: -2, max: 2, step: 0.5 },
          { label: 'b (horizontal tilt / x)', val: b, set: setB, min: -6, max: 6, step: 1 },
          { label: 'c (y-intercept)', val: c, set: setC, min: -6, max: 6, step: 1 },
        ].map((ctrl) => (
          <div key={ctrl.label}>
            <div className="flex justify-between text-xs font-medium mb-1">
              <span>{ctrl.label}</span>
              <span className="font-mono tabular-nums text-blue-700">{ctrl.val}</span>
            </div>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={ctrl.val}
              onChange={(e) => ctrl.set(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </div>
        ))}

        <div className="p-4 bg-blue-50/60 border border-blue-100 rounded-xl text-xs space-y-1.5 font-mono">
          <p className="font-sans font-semibold text-slate-900">Live Graph Properties</p>
          <p>Shape: {a === 0 ? 'Straight Line' : a > 0 ? 'Opens UP (minimum)' : 'Opens DOWN (maximum)'}</p>
          <p>y-intercept: (0, {c})</p>
          {a !== 0 && (
            <>
              <p>Turning Point: ({vertexX.toFixed(2)}, {vertexY.toFixed(2)})</p>
              <p>
                Real Roots:{' '}
                {disc < 0
                  ? 'None'
                  : disc === 0
                  ? `x = ${vertexX.toFixed(2)}`
                  : `x = ${((-b - Math.sqrt(disc)) / (2 * a)).toFixed(2)}, ${((-b + Math.sqrt(disc)) / (2 * a)).toFixed(2)}`}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 5. GEOGRAPHY: INTERACTIVE TANZANIA MAP ---------------- */
const TZ_PLACES = [
  { id: 'kili', name: 'Mount Kilimanjaro', x: 315, y: 85, altitude: '5,895 m', climate: 'Highland / Alpine', rain: 'High (1,200–2,000 mm)', economy: 'Coffee, bananas, tourism' },
  { id: 'victoria', name: 'Lake Victoria (Mwanza)', x: 155, y: 78, altitude: '1,134 m', climate: 'Lake Basin Tropical', rain: 'Moderate–High (1,000 mm)', economy: 'Fishing, cotton, trade' },
  { id: 'serengeti', name: 'Serengeti Plains', x: 225, y: 95, altitude: '920–1,850 m', climate: 'Savanna', rain: 'Seasonal (600–900 mm)', economy: 'Wildlife conservation, tourism' },
  { id: 'tanganyika', name: 'Lake Tanganyika (Kigoma)', x: 78, y: 175, altitude: '773 m', climate: 'Rift Valley Tropical', rain: 'Moderate (950 mm)', economy: 'Fishing, palm oil, transport' },
  { id: 'dodoma', name: 'Dodoma (Capital)', x: 248, y: 185, altitude: '1,120 m', climate: 'Semi-Arid Central Plateau', rain: 'Low (550–650 mm)', economy: 'Government, grapes, sorghum' },
  { id: 'dar', name: 'Dar es Salaam', x: 358, y: 205, altitude: 'Sea level', climate: 'Hot Humid Coastal', rain: 'High (1,100 mm)', economy: 'Port trade, industry, services' },
  { id: 'zanzibar', name: 'Zanzibar', x: 378, y: 162, altitude: 'Sea level', climate: 'Tropical Maritime', rain: 'High (1,600 mm)', economy: 'Cloves, spices, tourism' },
  { id: 'mbeya', name: 'Mbeya Highlands', x: 175, y: 270, altitude: '1,700+ m', climate: 'Cool Highland', rain: 'High (1,200+ mm)', economy: 'Tea, coffee, maize, rice' },
];

const GeographyMapLab: React.FC = () => {
  const [place, setPlace] = useState(TZ_PLACES[0]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 font-display mb-3">Interactive Map of Tanzania</h2>
        <svg viewBox="0 0 440 340" className="w-full h-auto bg-sky-50 border border-blue-100 rounded-xl">
          <path
            d="M 105 48 L 220 42 L 348 92 L 368 180 L 352 292 L 260 318 L 178 292 L 105 245 L 68 175 L 90 100 Z"
            fill="#ECFDF5"
            stroke="#059669"
            strokeWidth="2.5"
          />
          <ellipse cx="155" cy="58" rx="34" ry="20" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          <path d="M 65 135 Q 60 185 78 232" fill="none" stroke="#0284C7" strokeWidth="12" strokeLinecap="round" opacity="0.6" />
          <ellipse cx="382" cy="162" rx="9" ry="18" fill="#D1FAE5" stroke="#059669" strokeWidth="1.5" />
          {TZ_PLACES.map((p) => {
            const active = place.id === p.id;
            return (
              <g key={p.id} onClick={() => setPlace(p)} className="cursor-pointer">
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={active ? 10 : 7}
                  fill={active ? '#1D4ED8' : '#FFFFFF'}
                  stroke="#1D4ED8"
                  strokeWidth="2.5"
                />
                <text
                  x={p.x}
                  y={p.y - 13}
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="10"
                  fontWeight={active ? 'bold' : 'normal'}
                >
                  {p.name.split(' ')[0]}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="text-[11px] text-slate-500 mt-2">
          Simplified educational schematic map — click any pin to inspect regional climate and economy.
        </p>
      </div>

      <div className="lg:col-span-5 bg-white border border-blue-100 rounded-2xl p-6 shadow-sm space-y-4">
        <p className="text-xs font-semibold text-emerald-700">Selected Region / Feature</p>
        <h3 className="text-xl font-bold text-slate-900 font-display">{place.name}</h3>
        <div className="divide-y divide-slate-100 text-sm">
          <div className="py-2.5 flex justify-between gap-2">
            <span className="text-slate-500">Altitude</span>
            <span className="font-semibold text-slate-900 tabular-nums">{place.altitude}</span>
          </div>
          <div className="py-2.5 flex justify-between gap-2">
            <span className="text-slate-500">Climate Zone</span>
            <span className="font-semibold text-slate-900 text-right">{place.climate}</span>
          </div>
          <div className="py-2.5 flex justify-between gap-2">
            <span className="text-slate-500">Typical Rainfall</span>
            <span className="font-semibold text-slate-900 text-right">{place.rain}</span>
          </div>
          <div className="py-2.5 flex justify-between gap-2">
            <span className="text-slate-500">Main Activities</span>
            <span className="font-semibold text-slate-900 text-right">{place.economy}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-2">
          {TZ_PLACES.map((p) => (
            <button
              key={p.id}
              onClick={() => setPlace(p)}
              className={`px-2.5 py-1 text-xs rounded-md border cursor-pointer ${
                place.id === p.id
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 6. HISTORY: INTERACTIVE TIMELINE ---------------- */
const HISTORY_EVENTS = [
  { year: '1905–1907', title: 'Maji Maji War', summary: 'Southern Tanzanian communities united against harsh German colonial cotton schemes, heavy taxes, and forced labour.' },
  { year: '1954', title: 'Formation of TANU (7 July)', summary: 'Tanganyika African National Union (TANU) was founded to unite citizens across the territory and peacefully demand self-rule.' },
  { year: '1961', title: 'Tanganyika Independence (9 Dec)', summary: 'Tanganyika achieved independence peacefully under the leadership of Mwalimu Julius K. Nyerere.' },
  { year: '1964', title: 'Zanzibar Revolution & Union', summary: 'Following the Zanzibar Revolution (12 Jan), Tanganyika and Zanzibar united on 26 April 1964 to form the United Republic of Tanzania.' },
  { year: '1967', title: 'Arusha Declaration', summary: 'Introduced the policy of Ujamaa and Self-Reliance (Kujitegemea), emphasising education, health, and national unity.' },
  { year: '1992', title: 'Return to Multiparty Politics', summary: 'Tanzania amended its constitution to allow multiple registered political parties to participate in elections.' },
];

const HistoryTimelineLab: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const current = HISTORY_EVENTS[idx];

  return (
    <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm space-y-6">
      <h2 className="text-base font-bold text-slate-900 font-display">Interactive Timeline of Modern Tanzania</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {HISTORY_EVENTS.map((ev, i) => (
          <button
            key={ev.year}
            onClick={() => setIdx(i)}
            className={`p-3 rounded-xl border text-left cursor-pointer transition-colors ${
              idx === i
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-sky-50/50 text-slate-800 border-blue-100 hover:bg-blue-50'
            }`}
          >
            <p className="font-mono text-xs font-bold">{ev.year}</p>
            <p className="text-[11px] mt-1 line-clamp-2 opacity-90">{ev.title}</p>
          </button>
        ))}
      </div>

      <div className="p-6 bg-blue-50/60 border border-blue-100 rounded-xl">
        <p className="font-mono text-sm font-bold text-blue-700">{current.year}</p>
        <h3 className="text-xl font-bold text-slate-900 mt-1 font-display">{current.title}</h3>
        <p className="text-sm text-slate-700 mt-2 leading-relaxed max-w-2xl">{current.summary}</p>
        <div className="mt-5 flex gap-2">
          <button
            disabled={idx === 0}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            className="px-3.5 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg bg-white disabled:opacity-40 cursor-pointer"
          >
            Previous Milestone
          </button>
          <button
            disabled={idx === HISTORY_EVENTS.length - 1}
            onClick={() => setIdx((i) => Math.min(HISTORY_EVENTS.length - 1, i + 1))}
            className="px-3.5 py-1.5 text-xs font-semibold bg-blue-700 text-white rounded-lg disabled:opacity-40 cursor-pointer"
          >
            Next Milestone
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 7. LANGUAGE: LISTENING & SPEAKING STUDIO ---------------- */
const PHRASES = [
  { lang: 'English', text: 'Photosynthesis allows green plants to make food using sunlight, water, and carbon dioxide.', tip: 'Stress the syllables: pho-to-SYN-the-sis.' },
  { lang: 'English', text: 'Good evening, madam. Could you please explain how to calculate electric current?', tip: 'Keep a polite rising tone at the end of the question.' },
  { lang: 'Kiswahili', text: 'Elimu ni ufunguo wa maisha, na bidii shuleni hujenga msingi imara wa mafanikio.', tip: 'Pause briefly at the comma to keep clear rhythm.' },
];

const LanguageStudioLab: React.FC = () => {
  const [rate, setRate] = useState(1);

  const speak = (text: string, lang: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'Kiswahili' ? 'sw-TZ' : 'en-GB';
    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 font-display">Listening & Speaking Studio</h2>
          <p className="text-xs text-slate-500">Tap Play Audio to hear each sentence clearly, then repeat it aloud.</p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-blue-50 rounded-lg w-fit">
          {[
            { label: 'Slow (0.75×)', val: 0.75 },
            { label: 'Normal (1×)', val: 1 },
          ].map((opt) => (
            <button
              key={opt.label}
              onClick={() => setRate(opt.val)}
              className={`px-3 py-1 text-xs font-semibold rounded cursor-pointer ${
                rate === opt.val ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {PHRASES.map((p, i) => (
          <div key={i} className="p-4 border border-blue-100 rounded-xl bg-sky-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-blue-700">{p.lang}</p>
              <p className="text-sm font-medium text-slate-900 mt-1">{p.text}</p>
              <p className="text-xs text-slate-500 mt-1">{p.tip}</p>
            </div>
            <button
              onClick={() => speak(p.text, p.lang)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Volume2 className="w-3.5 h-3.5" />
              Play Audio
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 8. GUIDED VIDEO LESSON WALKTHROUGH ---------------- */
const WALKTHROUGH_SLIDES = [
  {
    title: '1. Why Every Citizen Matters',
    caption: 'A country grows peacefully when citizens understand both their rights and their daily responsibilities.',
    takeaway: 'Rights and duties always walk together.',
  },
  {
    title: '2. Understanding Rights',
    caption: 'Every student has the right to learn safely, receive fair guidance, and be treated with respect.',
    takeaway: 'Rights protect your dignity and opportunity.',
  },
  {
    title: '3. Showing Civic Duty at School',
    caption: 'Protecting desks, keeping classrooms clean, arriving on time, and helping classmates are real acts of citizenship.',
    takeaway: 'Small responsible actions build strong schools and communities.',
  },
];

const VideoWalkthroughLab: React.FC = () => {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setSlide((s) => {
        if (s >= WALKTHROUGH_SLIDES.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 4500);
    return () => clearInterval(t);
  }, [playing]);

  const active = WALKTHROUGH_SLIDES[slide];

  return (
    <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900 font-display">Interactive Lesson Walkthrough: Responsible Citizenship</h2>
        <span className="text-xs text-slate-500 tabular-nums">
          Slide {slide + 1} / {WALKTHROUGH_SLIDES.length}
        </span>
      </div>

      <div className="relative rounded-xl bg-gradient-to-br from-blue-900 via-blue-800 to-sky-700 text-white p-8 sm:p-12 min-h-[240px] flex flex-col justify-between overflow-hidden">
        <div>
          <p className="text-xs text-emerald-300 font-semibold">Guided Audio-Visual Summary</p>
          <h3 className="text-2xl font-bold mt-2 font-display">{active.title}</h3>
          <p className="text-sm sm:text-base text-blue-50 mt-3 max-w-2xl leading-relaxed">{active.caption}</p>
        </div>
        <div className="mt-6 pt-4 border-t border-blue-600/60 text-xs text-sky-100">
          Key Takeaway: {active.takeaway}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause Walkthrough' : 'Auto-Play Slides'}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setSlide(0);
            }}
            className="px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            Restart
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {WALKTHROUGH_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                slide === i ? 'bg-blue-700 text-white' : 'bg-blue-50 text-blue-800'
              }`}
            >
              Part {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
