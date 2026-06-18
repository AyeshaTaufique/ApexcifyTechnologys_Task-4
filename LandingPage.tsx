import { motion } from 'framer-motion';
import { 
  Users, 
  GraduationCap, 
  Calendar, 
  BookOpen, 
  CreditCard, 
  Bell, 
  TrendingUp, 
  CheckCircle, 
  ArrowRight,
  ShieldAlert,
  Award,
  Clock
} from 'lucide-react';

interface LandingPageProps {
  onGetStartedClick: () => void;
}

export default function LandingPage({ onGetStartedClick }: LandingPageProps) {
  // Animated statistics cards data
  const stats = [
    { label: 'Active Students', value: '14,250+', icon: Users, color: 'text-brand-blue bg-blue-50' },
    { label: 'Expert Teachers', value: '840+', icon: GraduationCap, color: 'text-brand-purple bg-purple-50' },
    { label: 'Classes Conducted', value: '112K+', icon: BookOpen, color: 'text-brand-green bg-emerald-50' },
    { label: 'Result Improvement', value: '98.4%', icon: TrendingUp, color: 'text-amber-500 bg-amber-50' },
  ];

  // Core features with details
  const features = [
    {
      title: 'Smart Attendance',
      description: 'Mark digital attendance in seconds. Instantly alert parents regarding absentees or lates via automatic notifications.',
      icon: Users,
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Fee Management',
      description: 'Streamline invoicing, billing, online receipts, and collection statements with multi-state filters (Paid, Unpaid, Overdue).',
      icon: CreditCard,
      color: 'from-purple-500 to-pink-600',
    },
    {
      title: 'Online Exams & Quizzes',
      description: 'Rich exam testing framework including countdown timers, live navigation grids, auto-save states, and instant grading hubs.',
      icon: Award,
      color: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'Course Materials Grid',
      description: 'Direct files uploads (PDF, DOCX, ZIP files) with simple storage grids. Seamless curriculum distribution for students and teachers.',
      icon: BookOpen,
      color: 'from-amber-400 to-orange-500',
    },
    {
      title: 'Weekly Timetable Matrix',
      description: 'Optimized calendars linking day slots, subject streams, teachers, and classroom locations in one clean responsive layout.',
      icon: Clock,
      color: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'Unified Notifications',
      description: 'Real-time broadcast lists to notify students, teachers, and parents of key deadlines, PTA discussions, and campus events.',
      icon: Bell,
      color: 'from-rose-500 to-red-600',
    }
  ];

  // Professional reviews/testimonials
  const testimonials = [
    {
      quote: "Managing fee structures across 4 campuses was a logistical puzzle until we adopted this platform. Now, invoicing is fully automated.",
      author: "Sarah Jenkins",
      role: "SaaS Administrator",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120",
    },
    {
      quote: "Marking daily homeroom attendance and uploading course handouts is incredibly fast. I can spend more time working with my students.",
      author: "David Miller",
      role: "High School Teacher",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
    },
    {
      quote: "Checking my child's latest exam grades, outstanding tuition balances, and contacting support is all available directly in my feed.",
      author: "Robert Miller",
      role: "Parent of Alex Miller",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120",
    },
  ];

  return (
    <div id="landing-container" className="bg-brand-bg min-h-screen text-brand-dark overflow-x-hidden">
      {/* Top Header Bar */}
      <header className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-brand-blue to-brand-purple rounded-xl shadow-md text-white">
            <GraduationCap size={28} />
          </div>
          <div>
            <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">EduSaaS</span>
            <span className="font-sans text-[10px] block text-slate-500 tracking-wider uppercase font-semibold leading-none">Smart School Hub</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            id="btn-login-header" 
            onClick={onGetStartedClick}
            className="text-sm font-medium text-slate-600 hover:text-brand-blue transition-colors px-3 py-2 cursor-pointer"
          >
            Sign In
          </button>
          <button 
            id="btn-cta-header" 
            onClick={onGetStartedClick}
            className="text-sm font-medium bg-brand-blue text-white hover:bg-blue-600 transition-colors px-5 py-2.5 rounded-xl shadow-sm hover:shadow cursor-pointer flex items-center gap-2"
          >
            Activate Platform <ArrowRight size={16} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left column text content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-brand-blue text-xs font-semibold px-3.5 py-1.5 rounded-full">
            <span className="inline-block w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
            Empowering Modern Academic Workflows
          </div>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-slate-900 leading-tight">
            Smart School <br />
            <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">
              Management
            </span> <br />
            for the Digital Era
          </h1>
          <p className="text-slate-600 text-base md:text-lg max-w-xl leading-relaxed">
            The ultimate academic software interface for admins, educators, students, and active guardians. Track real-time attendance, upload learning materials, run auto-graded examinations, and settle billing invoices within a modern single-workspace framework.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              id="active-demo-btn"
              onClick={onGetStartedClick}
              className="text-base font-semibold bg-gradient-to-r from-brand-blue to-brand-purple text-white hover:opacity-95 transition-opacity px-8 py-4 rounded-2xl shadow-lg ring-4 ring-blue-100 flex items-center justify-center gap-3 cursor-pointer"
            >
              Get Started Free <ArrowRight size={18} />
            </button>
            <button 
              id="request-demo-btn"
              onClick={onGetStartedClick}
              className="text-base font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors px-8 py-4 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
            >
              Request Live Demo
            </button>
          </div>
          
          <div className="flex items-center gap-6 pt-6 border-t border-slate-200">
            <div className="flex -space-x-3">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=64" alt="user 1" className="w-9 h-9 rounded-full object-cover border-2 border-white" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=64" alt="user 2" className="w-9 h-9 rounded-full object-cover border-2 border-white" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=64" alt="user 3" className="w-9 h-9 rounded-full object-cover border-2 border-white" referrerPolicy="no-referrer" />
            </div>
            <div className="text-xs text-slate-500">
              Approved by <strong className="text-slate-800">12,000+ educators</strong> and <strong className="text-slate-800">50+ global acadamies</strong>.
            </div>
          </div>
        </motion.div>

        {/* Right column: 3D School Dashboard Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative lg:ml-6 flex items-center justify-center"
        >
          {/* Main Visual Frame representing 3D Interactive Dashboard Container */}
          <div className="relative w-full max-w-lg aspect-square bg-gradient-to-tr from-blue-100 to-purple-100 rounded-[2.5rem] p-6 shadow-2xl flex items-center justify-center overflow-hidden">
            
            {/* Background elements to provide depth */}
            <div className="absolute top-10 left-10 w-24 h-24 bg-brand-blue/10 blur-2xl rounded-full" />
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-brand-purple/10 blur-3xl rounded-full" />

            {/* Dashboard Mock Grid Inside Frame */}
            <div className="w-full h-full relative border border-white/60 bg-white/45 backdrop-blur-md rounded-[2rem] p-5 shadow-inner flex flex-col justify-between">
              
              {/* Fake Dashboard Top Header */}
              <div className="flex items-center justify-between border-b border-white/40 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="h-4 w-28 bg-slate-300/60 rounded-full animate-pulse" />
                <div className="w-6 h-6 bg-brand-purple/20 rounded-full" />
              </div>

              {/* Fake Widget Grid */}
              <div className="grid grid-cols-2 gap-3 my-4 flex-grow">
                {/* Simulated Attendance Bar Chart Card */}
                <div className="bg-white/90 p-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-bold tracking-wide uppercase">Attendance Status</span>
                    <Users size={12} className="text-brand-blue" />
                  </div>
                  <div className="flex items-end gap-1.5 h-14 mt-2">
                    <div className="bg-brand-blue/30 w-full h-[60%] rounded-md" />
                    <div className="bg-brand-blue/30 w-full h-[85%] rounded-md" />
                    <div className="bg-brand-blue w-full h-[95%] rounded-md" />
                    <div className="bg-brand-blue/30 w-full h-[40%] rounded-md" />
                    <div className="bg-brand-blue/80 w-full h-[75%] rounded-md" />
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-2">94.8% Present</div>
                </div>

                {/* Simulated Revenue / Fees Card */}
                <div className="bg-white/90 p-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-bold tracking-wide uppercase">Billing Settlement</span>
                    <CreditCard size={12} className="text-emerald-500" />
                  </div>
                  <div className="flex flex-col gap-1 mt-2">
                    <div className="text-[10px] text-slate-400">Quarterly Intake</div>
                    <div className="text-lg font-extrabold text-slate-800 tracking-tight">$82,450</div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2 bg-emerald-50 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-md">
                    <CheckCircle size={10} /> Fully Verified
                  </div>
                </div>

                {/* Simulated Student List Class Schedule Card */}
                <div className="bg-white/90 p-3 rounded-2xl shadow-sm border border-slate-100 col-span-2 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-purple-50 text-brand-purple rounded-xl">
                      <Calendar size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-800">Quadratic Quiz</div>
                      <div className="text-[10px] text-slate-400">Grade 10-A Math stream</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-brand-purple bg-purple-50 px-2 py-1 rounded">
                      June 25
                    </span>
                  </div>
                </div>
              </div>

              {/* Fake Dashboard Footer bar */}
              <div className="flex items-center justify-between bg-slate-50/50 p-2 rounded-xl border border-white/60">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-slate-200" />
                  <div className="h-2 w-16 bg-slate-300 rounded" />
                </div>
                <div className="flex gap-2">
                  <div className="w-4 h-4 bg-slate-200 rounded" />
                  <div className="w-4 h-4 bg-slate-200 rounded" />
                </div>
              </div>
            </div>

            {/* Glowing accents around illustration */}
            <div className="absolute -right-5 bottom-12 bg-brand-purple text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 border border-purple-400/30 animate-bounce">
              <Award size={14} className="text-yellow-300" />
              EduSaaS Platform V2.0
            </div>
            
            <div className="absolute -left-5 top-20 bg-white text-brand-blue text-xs font-bold px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 border border-slate-100">
              <CheckCircle size={14} className="text-emerald-500" />
              99.9% Server Uptime
            </div>
          </div>
        </motion.div>
      </section>

      {/* Live Animated Counters / Statistics Section */}
      <section className="bg-white border-y border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors"
            >
              <div className={`p-3.5 rounded-xl ${item.color}`}>
                <item.icon size={22} />
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-slate-800 tracking-tight leading-none mb-1">
                  {item.value}
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  {item.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Structured Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-xs text-brand-blue font-bold tracking-wider uppercase">Unparalleled Capabilities</span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900">
            A Unified Hub for All School Roles
          </h2>
          <p className="text-slate-600">
            Ditch fragile excel templates and disconnected emails. Our comprehensive SaaS tools optimize the educational journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className={`p-3 bg-gradient-to-tr ${feat.color} text-white rounded-2xl w-12 h-12 flex items-center justify-center shadow`}>
                  <feat.icon size={20} />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800">
                  {feat.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {feat.description}
                </p>
              </div>
              <div className="pt-6 border-t border-slate-50 mt-6 flex items-center text-brand-blue text-xs font-semibold gap-1.5 cursor-pointer hover:underline" onClick={onGetStartedClick}>
                Explore Module <ArrowRight size={13} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Role-Specific Showcase Feature Section (Tab Simulation for confidence) */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs text-brand-green font-bold tracking-wider uppercase">Enterprise Standards</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl leading-tight">
              Role-Based Portals <br />
              Specially Coded for Accountability
            </h2>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              Say goodbye to interface clutter. When parents, teachers, high-school students, or administrative executives login, they access unique dashboards housing precisely the indicators they need.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex gap-3">
                <div className="p-1.5 bg-brand-blue/30 text-brand-blue border border-brand-blue/20 rounded-lg h-fit">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-100">Admin Operations</h4>
                  <p className="text-xs text-slate-400">Handle billing structures, configure databases, view global attendance matrices.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="p-1.5 bg-brand-purple/30 text-brand-purple border border-brand-purple/20 rounded-lg h-fit">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-100">Teacher Classrooms</h4>
                  <p className="text-xs text-slate-400">Take roll attendance, upload materials, schedule quizzes, manage learning handouts.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="p-1.5 bg-brand-green/30 text-brand-green border border-brand-green/20 rounded-lg h-fit">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-100">Student & Guardian Access</h4>
                  <p className="text-xs text-slate-400">Review outstanding fees, take examinations, view calendars and class schedules.</p>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <button 
                id="cta-dark-section"
                onClick={onGetStartedClick}
                className="bg-brand-blue hover:bg-blue-600 text-white font-medium text-sm px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-900/30 cursor-pointer"
              >
                Access Demo Portions
              </button>
            </div>
          </div>
          <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700 shadow-2xl space-y-4">
            <div className="flex justify-between items-center bg-slate-900/80 p-3 rounded-2xl border border-slate-700">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-green animate-ping" />
                <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-widest leading-none">Simulated System Logs</span>
              </div>
              <span className="text-[10px] font-mono text-slate-500">NodeJS Express Ready</span>
            </div>
            <div className="font-mono text-xs text-slate-350 space-y-2 h-72 overflow-y-auto bg-slate-950 p-4 rounded-xl">
              <div className="text-slate-500">[2026-06-18 03:33] initializing database driver...</div>
              <div className="text-teal-400">[info] connected to safe session pool successfully.</div>
              <div className="text-slate-500">[2026-06-18 03:34] routing JWT authentication controllers...</div>
              <div className="text-brand-purple font-semibold">&gt; GET /api/v1/auth/session [200 OK]</div>
              <div className="text-slate-400">User sara_jenkins logged into role [admin]</div>
              <div className="text-brand-blue font-semibold">&gt; GET /api/v1/attendance/stat-trend [200 OK]</div>
              <div className="text-brand-green font-semibold">&gt; PATCH /api/v1/exams/results/submit-exam-1 [201 Created]</div>
              <div className="text-slate-500">[2026-06-18 03:34] automatic cloud cron backup complete.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <span className="text-xs text-brand-purple font-bold tracking-wider uppercase font-display">User Reviews</span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900">
            Unbiased Satisfaction
          </h2>
          <p className="text-slate-600">
            What our school systems, educators, and guardians are saying in active usage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-slate-200/50 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-500">
                  <span className="text-lg">★</span>
                  <span className="text-lg">★</span>
                  <span className="text-lg">★</span>
                  <span className="text-lg">★</span>
                  <span className="text-lg">★</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed italic">
                  "{test.quote}"
                </p>
              </div>
              <div className="flex items-center gap-3.5 mt-8 pt-6 border-t border-slate-50">
                <img 
                  src={test.avatar} 
                  alt={test.author} 
                  className="w-10 h-10 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-sm text-slate-800 leading-none">{test.author}</h4>
                  <span className="text-[11px] text-slate-400 font-medium">{test.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer Block */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="p-1.5 bg-brand-blue rounded-lg">
                <GraduationCap size={18} />
              </div>
              <span className="font-display font-bold text-lg">EduSaaS Platform</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              Optimized administrative cloud workflows for the futuristic academy. Digitalize rosters, class structures, exam scoring frameworks, resources uploading, and billing ledger audits.
            </p>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">Modules</h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={onGetStartedClick} className="hover:text-white transition-colors cursor-pointer">Attendance Hub</button></li>
              <li><button onClick={onGetStartedClick} className="hover:text-white transition-colors cursor-pointer">Invoice Settles</button></li>
              <li><button onClick={onGetStartedClick} className="hover:text-white transition-colors cursor-pointer">Online Examinations</button></li>
              <li><button onClick={onGetStartedClick} className="hover:text-white transition-colors cursor-pointer">Course Materials Archive</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">Roles Context</h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={onGetStartedClick} className="hover:text-white transition-colors cursor-pointer">Admin Controller Dashboard</button></li>
              <li><button onClick={onGetStartedClick} className="hover:text-white transition-colors cursor-pointer">Teacher Homeroom Desk</button></li>
              <li><button onClick={onGetStartedClick} className="hover:text-white transition-colors cursor-pointer">Student Class Feed</button></li>
              <li><button onClick={onGetStartedClick} className="hover:text-white transition-colors cursor-pointer">Guardian Roster View</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">Privacy & Standard FAQs</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy Agreement</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Educational SaaS Usage</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Developer Documentations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support Channels</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-6 border-t border-slate-800 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Smart School Management. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
