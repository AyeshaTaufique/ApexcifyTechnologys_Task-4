import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  GraduationCap, 
  CreditCard, 
  ClipboardCheck, 
  FileText, 
  AlertCircle,
  TrendingUp, 
  Award,
  ArrowRight,
  BookOpen,
  Calendar,
  MessageSquare,
  Activity,
  CheckCircle,
  Bell,
  School,
  Clock
} from 'lucide-react';
import type { UserRole } from '../types';

interface DashboardHomeProps {
  role: UserRole;
  userName: string;
  onNavigateToTab: (tab: string) => void;
  attendanceCount: number; // For real-time updates and stats
  examStatus: 'pending' | 'submitted';
  examScore?: number;
}

export default function DashboardHome({ 
  role, 
  userName, 
  onNavigateToTab,
  attendanceCount,
  examStatus,
  examScore
}: DashboardHomeProps) {
  // Chart hovered values state for dynamic feedback!
  const [hoveredPointAtt, setHoveredPointAtt] = useState<number | null>(null);
  const [hoveredBarFee, setHoveredBarFee] = useState<number | null>(null);

  // SVG Chart Mock Data - Attendance Trend (Mon - Fri)
  const attData = [
    { day: 'Mon', rate: 92 },
    { day: 'Tue', rate: 94 },
    { day: 'Wed', rate: 96 },
    { day: 'Thu', rate: 95 },
    { day: 'Fri', rate: 93 },
  ];

  // SVG Chart Mock Data - Fee collection monthly in thousand USD
  const feeData = [
    { month: 'Feb', amount: 48 },
    { month: 'Mar', amount: 55 },
    { month: 'Apr', amount: 62 },
    { month: 'May', amount: 72 },
    { month: 'Jun', amount: 82 },
  ];

  // SVG Chart Mock Data - Student Growth accumulation count
  const growthData = [
    { year: '2022', count: 8500 },
    { year: '2023', count: 10200 },
    { year: '2024', count: 11900 },
    { year: '2025', count: 13150 },
    { year: '2026', count: 14250 },
  ];

  const renderAdminDashboard = () => (
    <div className="space-y-8 animate-fade-in text-brand-dark">
      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-[#2563EB] shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-400 block tracking-wide uppercase">Total Students</span>
            <span className="text-2xl font-extrabold text-slate-800 tracking-tight block">14,250</span>
            <span className="text-[10px] text-brand-green font-bold bg-emerald-50 px-2 py-0.5 rounded leading-none inline-block">+4.2% from last term</span>
          </div>
          <div className="p-4 bg-blue-50 text-brand-blue rounded-xl">
            <Users size={22} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-[#7C3AED] shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-400 block tracking-wide uppercase">Total Teachers</span>
            <span className="text-2xl font-extrabold text-slate-800 tracking-tight block">840</span>
            <span className="text-[10px] text-brand-blue font-bold bg-blue-50 px-2 py-0.5 rounded leading-none inline-block">16 new onboarding</span>
          </div>
          <div className="p-4 bg-purple-50 text-brand-purple rounded-xl">
            <GraduationCap size={22} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-[#10B981] shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-400 block tracking-wide uppercase">Monthly Revenue</span>
            <span className="text-2xl font-extrabold text-slate-800 tracking-tight block">$82,450</span>
            <span className="text-[10px] text-brand-green font-bold bg-emerald-50 px-2 py-0.5 rounded leading-none inline-block">92% Invoices Settle</span>
          </div>
          <div className="p-4 bg-emerald-50 text-brand-green rounded-xl">
            <CreditCard size={22} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-amber-400 shadow-sm flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-400 block tracking-wide uppercase">Attendance Avg</span>
            <span className="text-2xl font-extrabold text-slate-800 tracking-tight block">94.8%</span>
            <span className="text-[10px] text-brand-blue font-bold bg-blue-50 px-2 py-0.5 rounded leading-none inline-block">Stable this week</span>
          </div>
          <div className="p-4 bg-amber-50 text-amber-500 rounded-xl">
            <ClipboardCheck size={22} />
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Trend Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-display font-bold text-sm text-slate-800">Attendance trend</h3>
              <span className="text-[11px] text-slate-400 block font-medium">Daily average percentage</span>
            </div>
            <Users size={16} className="text-brand-blue" />
          </div>
          
          <div className="h-56 relative w-full pt-4 flex flex-col justify-between">
            {/* Custom SVG Line Chart */}
            <svg viewBox="0 0 100 50" className="w-full h-40 overflow-visible">
              <defs>
                <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="45" x2="100" y2="45" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="25" x2="100" y2="25" stroke="#f1f5f9" strokeWidth="0.5" strokeDasharray="2" />
              <line x1="0" y1="5" x2="100" y2="5" stroke="#f1f5f9" strokeWidth="0.5" strokeDasharray="2" />
              
              {/* Plot spline path */}
              <path 
                d="M 10 17 L 30 13 L 50 5 L 70 9 L 90 15" 
                fill="none" 
                stroke="#2563EB" 
                strokeWidth="2.5" 
                strokeLinecap="round"
              />
              <path 
                d="M 10 17 L 30 13 L 50 5 L 70 9 L 90 15 L 90 45 L 10 45 Z" 
                fill="url(#attGrad)" 
              />
              
              {/* Interaction points */}
              {attData.map((d, i) => {
                const xCoord = 10 + i * 20;
                let yCoord = 17;
                if (i===1) yCoord = 13;
                if (i===2) yCoord = 5;
                if (i===3) yCoord = 9;
                if (i===4) yCoord = 15;
                
                return (
                  <g key={i} className="cursor-pointer" onMouseEnter={() => setHoveredPointAtt(i)} onMouseLeave={() => setHoveredPointAtt(null)}>
                    <circle 
                      cx={xCoord} 
                      cy={yCoord} 
                      r={hoveredPointAtt === i ? 4 : 2} 
                      fill="#ffffff" 
                      stroke="#2563EB" 
                      strokeWidth="2" 
                    />
                  </g>
                );
              })}
            </svg>
            
            <div className="flex justify-between px-2 text-[10px] text-slate-400 font-bold border-t border-slate-50 pt-2">
              {attData.map((d, i) => (
                <div key={i} className={hoveredPointAtt === i ? 'text-brand-blue' : ''}>
                  {d.day} ({hoveredPointAtt === i ? `${d.rate}%` : d.day === 'Wed' ? '96%' : ''})
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fee Collection Trend */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-display font-bold text-sm text-slate-800">Fee Collection Trend</h3>
              <span className="text-[11px] text-slate-400 block font-medium">Monthly amount settled in USD</span>
            </div>
            <CreditCard size={16} className="text-emerald-500" />
          </div>

          <div className="h-56 relative w-full pt-4 flex flex-col justify-between">
            {/* Custom SVG Bar Chart */}
            <svg viewBox="0 0 100 50" className="w-full h-40 overflow-visible">
              <line x1="0" y1="45" x2="100" y2="45" stroke="#f1f5f9" strokeWidth="1" />
              {feeData.map((d, i) => {
                const xCoord = 8 + i * 19;
                const barHeight = (d.amount / 95) * 40;
                const yCoord = 45 - barHeight;
                return (
                  <g key={i} className="cursor-pointer" onMouseEnter={() => setHoveredBarFee(i)} onMouseLeave={() => setHoveredBarFee(null)}>
                    <rect 
                      x={xCoord} 
                      y={yCoord} 
                      width="8" 
                      height={barHeight} 
                      rx="2"
                      fill={hoveredBarFee === i ? '#7C3AED' : '#c084fc'} 
                      className="transition-all duration-150"
                    />
                  </g>
                );
              })}
            </svg>

            <div className="flex justify-between px-2 text-[10px] text-slate-400 font-bold border-t border-slate-50 pt-2">
              {feeData.map((d, i) => (
                <div key={i} className={hoveredBarFee === i ? 'text-brand-purple' : ''}>
                  {d.month} {hoveredBarFee === i ? `$${d.amount}k` : ''}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Student Growth */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-display font-bold text-sm text-slate-800">Student Growth</h3>
              <span className="text-[11px] text-slate-400 block font-medium">Total active student roster</span>
            </div>
            <TrendingUp size={16} className="text-brand-green" />
          </div>

          <div className="h-56 relative w-full pt-4 flex flex-col justify-between">
            {/* Custom Area Chart SVG */}
            <svg viewBox="0 0 100 50" className="w-full h-40 overflow-visible">
              <defs>
                <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="45" x2="100" y2="45" stroke="#f1f5f9" strokeWidth="1" />
              
              <polygon 
                points="10,32 30,26 50,22 70,16 90,10 90,45 10,45" 
                fill="url(#growthGrad)" 
              />
              <path 
                d="M 10 32 L 30 26 L 50 22 L 70 16 L 90 10" 
                fill="none" 
                stroke="#10B981" 
                strokeWidth="2" 
              />
              <circle cx="90" cy="10" r="3" fill="#10B981" />
            </svg>

            <div className="flex justify-between px-2 text-[10px] text-slate-400 font-bold border-t border-slate-50 pt-2">
              {growthData.map((d, i) => (
                <div key={i} className={i === 4 ? 'text-brand-green' : ''}>
                  {d.year}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Admin Action Deck Activities */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2.5">
            <Activity className="text-slate-400" size={18} />
            <h3 className="font-display font-bold text-base text-slate-800">Admin Live Workspace Activity Log</h3>
          </div>
          <span className="text-[11px] font-semibold text-brand-blue bg-blue-50 px-3 py-1 rounded-full">Secure SSL Logging</span>
        </div>

        <div className="space-y-4">
          <div className="flex items-start justify-between text-xs p-3.5 hover:bg-slate-50 rounded-2xl border border-slate-50 transition-colors">
            <div className="flex items-start gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-blue mt-1 shrink-0" />
              <div>
                <p className="font-bold text-slate-800">David Miller posted introduction checklist</p>
                <p className="text-slate-500 text-[11px] mt-0.5">Assigned subject material calculus notes in Math Category Grade 10-A.</p>
              </div>
            </div>
            <span className="text-[10px] text-zinc-400 whitespace-nowrap">2 hours ago</span>
          </div>

          <div className="flex items-start justify-between text-xs p-3.5 hover:bg-slate-50 rounded-2xl border border-slate-50 transition-colors">
            <div className="flex items-start gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-purple mt-1 shrink-0" />
              <div>
                <p className="font-bold text-slate-800">PTA Assembly Notification distributed</p>
                <p className="text-slate-500 text-[11px] mt-0.5">Automated SMS messages shot referencing mid-term PTA event for June 24th.</p>
              </div>
            </div>
            <span className="text-[10px] text-zinc-400 whitespace-nowrap">5 hours ago</span>
          </div>

          <div className="flex items-start justify-between text-xs p-3.5 hover:bg-slate-50 rounded-2xl border border-slate-50 transition-colors">
            <div className="flex items-start gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-green mt-1 shrink-0" />
              <div>
                <p className="font-bold text-slate-800">Alex Miller settled invoice amount</p>
                <p className="text-slate-500 text-[11px] mt-0.5">Cambridge Registration Invoice #inv-104 ($1500) logged as settled. Stripe API responded: SUCCESS.</p>
              </div>
            </div>
            <span className="text-[10px] text-zinc-400 whitespace-nowrap">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTeacherDashboard = () => (
    <div className="space-y-8 animate-fade-in text-brand-dark">
      {/* Intro block */}
      <div className="p-7 bg-gradient-to-tr from-slate-900 to-indigo-950 text-white rounded-3xl relative overflow-hidden">
        <div className="absolute right-10 bottom-0 select-none opacity-10 font-display font-extrabold text-9xl">10-A</div>
        <div className="space-y-2 max-w-xl z-20">
          <span className="text-xs font-extrabold tracking-widest text-[#a5b4fc] uppercase">Homeroom Advisor desk</span>
          <h2 className="font-display font-bold text-2xl">Good Morning, {userName}!</h2>
          <p className="text-slate-300 text-sm">
            You are managing Grade 10-A stream today. Review outstanding exam answers, complete morning classroom mark sheets, and share curriculum handouts instantly.
          </p>
        </div>
      </div>

      {/* Classroom stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-[#2563EB] shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Assigned Classes</span>
            <span className="text-2xl font-extrabold text-slate-800 block mt-1">4 Stream Blocks</span>
            <span className="text-[10px] text-brand-blue font-bold bg-blue-50 px-2 py-0.5 rounded block mt-2 w-fit">10-A, 10-B, 11-A, CS Lab</span>
          </div>
          <div className="p-4 bg-blue-50 text-brand-blue rounded-xl">
            <School size={20} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-amber-400 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Pending Test Papers</span>
            <span className="text-2xl font-extrabold text-slate-800 block mt-1">1 Mathematics paper</span>
            <span className="text-[10px] text-amber-500 font-bold bg-amber-50 px-2 py-0.5 rounded block mt-2 w-fit">Ongoing: Quadratic quiz</span>
          </div>
          <div className="p-4 bg-amber-50 text-amber-500 rounded-xl">
            <FileText size={20} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-[#10B981] shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Attendance Register</span>
            <span className="text-2xl font-extrabold text-slate-800 block mt-1">{attendanceCount} Students Logged</span>
            <span className="text-[10px] text-brand-green font-bold bg-emerald-50 px-2 py-0.5 rounded block mt-2 w-fit">Updated for 2026-06-18</span>
          </div>
          <div className="p-4 bg-emerald-50 text-brand-green rounded-xl">
            <Users size={20} />
          </div>
        </div>
      </div>

      {/* Trigger links mapping to pages */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h3 className="font-display font-bold text-sm text-slate-800 mb-6 flex items-center gap-2">
          <Activity size={16} className="text-brand-purple" /> Advisor Core Macro Procedures
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-slate-100 hover:border-brand-purple/40 p-5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between" onClick={() => onNavigateToTab('attendance')}>
            <main className="space-y-3">
              <div className="p-3 bg-indigo-50 text-brand-purple rounded-xl w-fit">
                <ClipboardCheck size={20} />
              </div>
              <h4 className="font-bold text-sm text-slate-800">Mark Homeroom Attendance</h4>
              <p className="text-[11px] text-slate-400 leading-normal">Instantly mark, update status modifiers (Present, Absent, Late) for active pupils.</p>
            </main>
            <div className="pt-4 flex items-center gap-1.5 text-xs font-semibold text-brand-purple">
              Access Register &rarr;
            </div>
          </div>

          <div className="border border-slate-100 hover:border-brand-blue/40 p-5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between" onClick={() => onNavigateToTab('materials')}>
            <main className="space-y-3">
              <div className="p-3 bg-blue-50 text-brand-blue rounded-xl w-fit">
                <BookOpen size={20} />
              </div>
              <h4 className="font-bold text-sm text-slate-800">Upload Learning Materials</h4>
              <p className="text-[11px] text-slate-400 leading-normal">Distribute textbooks, homework question packets, PDF resources, and zip archives.</p>
            </main>
            <div className="pt-4 flex items-center gap-1.5 text-xs font-semibold text-brand-blue">
              Post Resources &rarr;
            </div>
          </div>

          <div className="border border-slate-100 hover:border-brand-green/40 p-5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between" onClick={() => onNavigateToTab('exams')}>
            <main className="space-y-3">
              <div className="p-3 bg-emerald-50 text-brand-green rounded-xl w-fit">
                <Award size={20} />
              </div>
              <h4 className="font-bold text-sm text-slate-800">Configure Examinations</h4>
              <p className="text-[11px] text-slate-400 leading-normal">Draft quiz parameters, question prompts, set timings, publish online exams.</p>
            </main>
            <div className="pt-4 flex items-center gap-1.5 text-xs font-semibold text-brand-green">
              Draft Test &rarr;
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStudentDashboard = () => (
    <div className="space-y-8 animate-fade-in text-brand-dark">
      {/* Intro block */}
      <div className="p-7 bg-gradient-to-tr from-brand-blue to-purple-800 text-white rounded-3xl relative overflow-hidden">
        <div className="space-y-2 max-w-xl z-20">
          <span className="text-xs font-extrabold tracking-widest text-[#c7d2fe] uppercase">Grade 10-A Scholar Feed</span>
          <h2 className="font-display font-bold text-2xl">Welcome back, {userName}!</h2>
          <p className="text-slate-250 text-sm">
            Keep track of outstanding class handouts, review online exam portals, examine pending quarterly tuition statements, and consult the weekly class roster.
          </p>
        </div>
      </div>

      {/* Metrics of student */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-[#10B981] shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Attendance Rate</span>
            <span className="text-2xl font-extrabold text-slate-800 block mt-1">92.5% Approved</span>
            <span className="text-[10px] text-brand-green font-bold bg-emerald-50 px-2 py-0.5 rounded block mt-2 w-fit">No unexcused absentees</span>
          </div>
          <div className="p-4 bg-emerald-50 text-brand-green rounded-xl">
            <ClipboardCheck size={20} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-amber-400 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Upcoming tests</span>
            {examStatus === 'pending' ? (
              <>
                <span className="text-2xl font-extrabold text-slate-800 block mt-1">2 Tests Due</span>
                <span className="text-[10px] text-amber-500 font-bold bg-amber-50 px-2 py-0.5 rounded block mt-2 w-fit">Mathematics quiz ends in 7 days</span>
              </>
            ) : (
              <>
                <span className="text-2xl font-extrabold text-slate-800 block mt-1">1 Test Due</span>
                <span className="text-[10px] text-brand-green font-bold bg-emerald-50 px-2 py-0.5 rounded block mt-2 w-fit">Completed: Quadratic (Score: {examScore}/100)</span>
              </>
            )}
          </div>
          <div className="p-4 bg-amber-50 text-amber-500 rounded-xl">
            <Award size={20} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-rose-400 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Pending fees status</span>
            <span className="text-2xl font-extrabold text-slate-800 block mt-1">$1,250 Outstanding</span>
            <span className="text-[10px] text-rose-500 font-bold bg-rose-50 px-2 py-0.5 rounded block mt-2 w-fit">Tuition Invoice due June 25th</span>
          </div>
          <div className="p-4 bg-rose-50 text-rose-500 rounded-xl">
            <CreditCard size={20} />
          </div>
        </div>
      </div>

      {/* Practical Action Blocks */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h3 className="font-display font-bold text-sm text-slate-800 mb-6 flex items-center gap-2">
          <BookOpen className="text-brand-blue" size={16} /> Quick Student Operations
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-slate-100 hover:border-brand-blue/45 p-5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between" onClick={() => onNavigateToTab('materials')}>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 text-brand-blue rounded-xl w-fit">
                <FileText size={18} />
              </div>
              <h4 className="font-bold text-sm text-slate-800 text-left">View Learning Materials</h4>
              <p className="text-[11px] text-slate-400 leading-normal text-left">Acquire lesson syllabi, study guides, worksheets from classes Grade 10-A in Math or Computer Science.</p>
            </div>
            <span className="text-[11px] font-bold text-brand-blue mt-4 inline-block text-left">Browse handout library &rarr;</span>
          </div>

          <div className="border border-slate-100 hover:border-brand-purple/45 p-5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between" onClick={() => onNavigateToTab('exams')}>
            <div className="space-y-3">
              <div className="p-3 bg-purple-50 text-brand-purple rounded-xl w-fit">
                <Award size={18} />
              </div>
              <h4 className="font-bold text-sm text-slate-800 text-left">Take Online Examination</h4>
              <p className="text-[11px] text-slate-400 leading-normal text-left">Participate in auto-timed classroom tests, view immediate metrics, and review historic exam papers.</p>
            </div>
            <span className="text-[11px] font-bold text-brand-purple mt-4 inline-block text-left">Enter exam lobby &rarr;</span>
          </div>

          <div className="border border-slate-100 hover:border-brand-green/45 p-5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between" onClick={() => onNavigateToTab('timetable')}>
            <div className="space-y-3">
              <div className="p-3 bg-emerald-50 text-brand-green rounded-xl w-fit">
                <Clock size={18} />
              </div>
              <h4 className="font-bold text-sm text-slate-800 text-left">Consult Math Timetable</h4>
              <p className="text-[11px] text-slate-400 leading-normal text-left">Learn hours, specific locations, assigned advisors of upcoming classes.</p>
            </div>
            <span className="text-[11px] font-bold text-brand-green mt-4 inline-block text-left">Check calendar timetable &rarr;</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderParentDashboard = () => (
    <div className="space-y-8 animate-fade-in text-brand-dark">
      {/* Intro block */}
      <div className="p-7 bg-gradient-to-tr from-[#1e1b4b] to-indigo-950 text-white rounded-3xl space-y-3">
        <span className="bg-brand-blue/30 text-blue-300 font-extrabold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full border border-blue-500/20">Active Guardian Feed</span>
        <h2 className="font-display font-bold text-2xl">Roster guardian report: {userName}</h2>
        <p className="text-slate-300 text-sm max-w-xl">
          Consult real-time benchmarks regarding your ward <strong className="text-white">Alex Miller</strong> (Grade 10-A). Access attendance logs, settlement status of quarterly fees, and connect with advisors.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-[#10B981] shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Alex Attendance rate</span>
            <span className="text-2xl font-extrabold text-slate-800 block mt-1">94% Present Avg</span>
            <span className="text-[10px] text-brand-green font-bold bg-emerald-50 px-2 py-0.5 rounded block mt-2 w-fit">Meets academic benchmarks</span>
          </div>
          <div className="p-4 bg-emerald-50 text-brand-green rounded-xl">
            <ClipboardCheck size={20} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-rose-400 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Outstanding school fees</span>
            <span className="text-2xl font-extrabold text-slate-800 block mt-1">$1,250 Pending</span>
            <span className="text-[10px] text-rose-500 font-bold bg-rose-50 px-2 py-0.5 rounded block mt-2 w-fit">Quarterly Tuition Invoice</span>
          </div>
          <div className="p-4 bg-rose-50 text-rose-500 rounded-xl">
            <CreditCard size={20} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 border-l-4 border-l-amber-400 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">latest quiz scores</span>
            {examStatus === 'pending' ? (
              <>
                <span className="text-2xl font-extrabold text-slate-800 block mt-1">Pending math quiz</span>
                <span className="text-[10px] text-amber-500 font-bold bg-amber-50 px-2 py-0.5 rounded block mt-2 w-fit">Quadratic homework due soon</span>
              </>
            ) : (
              <>
                <span className="text-2xl font-extrabold text-slate-800 block mt-1">Grade: A ({examScore}%)</span>
                <span className="text-[10px] text-brand-green font-bold bg-emerald-50 px-2 py-0.5 rounded block mt-2 w-fit">Excellent mathematical logic</span>
              </>
            )}
          </div>
          <div className="p-4 bg-purple-50 text-brand-purple rounded-xl">
            <Award size={20} />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <h3 className="font-display font-bold text-sm text-slate-800 flex items-center gap-2">
          <MessageSquare className="text-brand-purple" size={16} /> Parental Operations Matrix
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-slate-100 hover:border-brand-purple/45 p-5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between" onClick={() => onNavigateToTab('fees')}>
            <main className="space-y-3">
              <div className="p-3 bg-purple-50 text-brand-purple rounded-xl w-fit">
                <CreditCard size={18} />
              </div>
              <h4 className="font-bold text-sm text-slate-800">Settle Tuition Invoices</h4>
              <p className="text-[11px] text-slate-400 leading-normal">View outstanding balances, browse payments history ledger, download PDF invoice proofs.</p>
            </main>
            <span className="text-[11px] font-bold text-brand-purple mt-4 block">Fees Settlement Console &rarr;</span>
          </div>

          <div className="border border-slate-100 hover:border-brand-blue/45 p-5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between" onClick={() => alert("Simulating download of Academic Benchmark Roster Report. Transmitted smoothly.")}>
            <main className="space-y-3">
              <div className="p-3 bg-blue-50 text-brand-blue rounded-xl w-fit">
                <FileText size={18} />
              </div>
              <h4 className="font-bold text-sm text-slate-800">Download Semester Report</h4>
              <p className="text-[11px] text-slate-400 leading-normal">Retrieve comprehensive evaluations including subject teacher feedback notes and attendance rates.</p>
            </main>
            <span className="text-[11px] font-bold text-brand-blue mt-4 block">Generate PDF Report &rarr;</span>
          </div>

          <div className="border border-slate-100 hover:border-brand-green/45 p-5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between" onClick={() => alert("Message channel activated. You can dispatch mail queries to homeroom teacher David Miller directly at david.miller@school.com.")}>
            <main className="space-y-3">
              <div className="p-3 bg-emerald-50 text-brand-green rounded-xl w-fit">
                <MessageSquare size={18} />
              </div>
              <h4 className="font-bold text-sm text-slate-800">Contact Homeroom Teacher</h4>
              <p className="text-[11px] text-slate-400 leading-normal">Deliver real-time internal messages referencing special health notifications or scheduling anomalies.</p>
            </main>
            <span className="text-[11px] font-bold text-brand-green mt-4 block">Send Message &rarr;</span>
          </div>
        </div>
      </div>
    </div>
  );

  switch (role) {
    case 'admin': return renderAdminDashboard();
    case 'teacher': return renderTeacherDashboard();
    case 'student': return renderStudentDashboard();
    case 'parent': return renderParentDashboard();
    default: return renderAdminDashboard();
  }
}
