import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  GraduationCap, 
  School, 
  BookOpen, 
  Settings, 
  Check, 
  AlertCircle,
  HelpCircle,
  Bell,
  Trash2,
  Lock,
  Mail,
  UserCheck
} from 'lucide-react';

import type { UserRole, AttendanceRecord, FeeInvoice, OnlineExam, CourseMaterial, EducationalEvent, NotificationItem } from './types';
import { MOCK_USERS, MOCK_ATTENDANCE, MOCK_INVOICES, MOCK_MATERIALS, MOCK_EXAMS, MOCK_TIMETABLE, MOCK_EVENTS, MOCK_NOTIFICATIONS } from './data/mockData';

// Component Imports

import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DashboardHome from './components/DashboardHome';
import AttendanceManager from './components/AttendanceManager';
import FeeManagement from './components/FeeManagement';
import OnlineExamComponent from './components/OnlineExam';
import CourseMaterials from './components/CourseMaterials';
import TimetablePage from './components/TimetablePage';
import EventCalendar from './components/EventCalendar';

export default function App() {
  // Authentication & Layout Orchestrators
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'login' | 'dashboard'>('landing');
  const [activeRole, setActiveRole] = useState<UserRole>('admin');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Core Data States
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(MOCK_ATTENDANCE);
  const [feeInvoices, setFeeInvoices] = useState<FeeInvoice[]>(MOCK_INVOICES);
  const [courseMaterials, setCourseMaterials] = useState<CourseMaterial[]>(MOCK_MATERIALS);
  const [classEvents, setClassEvents] = useState<EducationalEvent[]>(MOCK_EVENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);

  // Student specific quiz status tracker
  const [alexExamStatus, setAlexExamStatus] = useState<'pending' | 'submitted'>('pending');
  const [alexExamScore, setAlexExamScore] = useState<number | undefined>(undefined);

  // Profiles data based on logged-in role
  const getLoggedInProfile = () => {
    return MOCK_USERS[activeRole] || MOCK_USERS.admin;
  };

  const handleLoginSuccess = (role: UserRole) => {
    setActiveRole(role);
    setCurrentScreen('dashboard');
    setActiveTab('dashboard'); // reset tab on new login
  };

  const handleLogout = () => {
    setCurrentScreen('landing');
    setMobileSidebarOpen(false);
  };

  // Notification handlers
  const handleMarkNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  // Add notification simulator
  const injectSystemNotification = (title: string, message: string, type: 'info' | 'alert' | 'success') => {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      message,
      time: 'Just now',
      read: false,
      type
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Interactive core actions handlers
  const handleSaveAttendance = (updated: AttendanceRecord[]) => {
    setAttendanceRecords(updated);
    injectSystemNotification(
      'Homeroom attendance updated',
      `Grade 10-A attendance sheet containing ${updated.length} entries has been persisted.`,
      'success'
    );
  };

  const handleUpdateInvoiceStatus = (id: string, nextStatus: 'paid' | 'unpaid') => {
    setFeeInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status: nextStatus, paymentDate: nextStatus === 'paid' ? '2026-06-18' : undefined } : inv));
    const target = feeInvoices.find(i => i.id === id);
    if (target) {
      injectSystemNotification(
        'Fee payment completed',
        `Invoice payment of $${target.amount} was authenticated successfully.`,
        'success'
      );
    }
  };

  const handleAddInvoice = (category: string, studentName: string, amount: number, dueDate: string) => {
    const newInv: FeeInvoice = {
      id: `inv-${Date.now().toString().substring(7)}`,
      studentName,
      grade: 'Grade 10-A',
      amount,
      dueDate,
      status: 'unpaid',
      category
    };
    setFeeInvoices(prev => [newInv, ...prev]);
    injectSystemNotification(
      'New Invoice Issued',
      `Invoice for $${amount} issued to ${studentName} under category "${category}".`,
      'info'
    );
  };

  const handleUploadMaterial = (newMat: CourseMaterial) => {
    setCourseMaterials(prev => [newMat, ...prev]);
    injectSystemNotification(
      'New Material Shared',
      `"${newMat.title}" shared under ${newMat.subject} department folder.`,
      'info'
    );
  };

  const handleAddEvent = (newEv: EducationalEvent) => {
    setClassEvents(prev => [newEv, ...prev]);
    injectSystemNotification(
      'Special Event Scheduled',
      `"${newEv.title}" is officially logged on calendars for ${newEv.date}.`,
      'info'
    );
  };

  const handleQuizSubmitted = (examId: string, scorePct: number) => {
    if (examId === 'exam-1') {
      setAlexExamStatus('submitted');
      setAlexExamScore(scorePct);
    }
    injectSystemNotification(
      'Exam sheet submitted',
      `Alex Miller scored ${scorePct}% on his ${examId === 'exam-1' ? 'Quadratic Equations Speed Quiz' : 'academic assessment'}.`,
      'success'
    );
  };

  // Render secondary sidebar lists for maximum SaaS completeness
  const renderStudentsTable = () => (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 animate-fade-in text-brand-dark">
      <div className="flex justify-between items-center border-b border-slate-50 pb-5">
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-2">
            <Users className="text-brand-blue" size={20} />
            <h3 className="font-display font-bold text-lg text-slate-800">Active Students Roster</h3>
          </div>
          <p className="text-xs text-slate-450 font-medium">Global academic details, guardian designations, and stream indicators for high-school tiers.</p>
        </div>
      </div>

      <div className="overflow-x-auto text-left">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4">Student Name</th>
              <th className="py-3 px-4">Grade Pool</th>
              <th className="py-3 px-4">Contact Email</th>
              <th className="py-3 px-4">Guardian / Parent</th>
              <th className="py-3 px-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-medium">
            {[
              { name: 'Alex Miller', class: 'Grade 10-A', email: 'alex.miller@school.com', parent: 'Robert Miller' },
              { name: 'Emily Watson', class: 'Grade 10-A', email: 'emily.wats@school.com', parent: 'Alice Watson' },
              { name: 'Michael Brown', class: 'Grade 10-A', email: 'mike.brown@school.com', parent: 'Richard Brown' },
              { name: 'Sophia Martinez', class: 'Grade 10-A', email: 'sophia.m@school.com', parent: 'Carlos Martinez' },
              { name: 'Daniel Johnson', class: 'Grade 10-B', email: 'dan.johnson@school.com', parent: 'Pamela Johnson' }
            ].map((st, i) => (
              <tr key={i} className="hover:bg-slate-50/50">
                <td className="py-4 px-4 font-bold text-slate-800">{st.name}</td>
                <td className="py-4 px-4 text-slate-600">{st.class}</td>
                <td className="py-4 px-4 text-slate-500 font-mono">{st.email}</td>
                <td className="py-4 px-4 text-slate-605">{st.parent}</td>
                <td className="py-4 px-4 text-center">
                  <span className="inline-block px-2 py-0.5 rounded text-[9px] font-extrabold uppercase bg-emerald-50 text-brand-green border border-emerald-100">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTeachersTable = () => (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 animate-fade-in text-brand-dark">
      <div className="flex justify-between items-center border-b border-slate-50 pb-5">
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-2">
            <GraduationCap className="text-brand-purple" size={20} />
            <h3 className="font-display font-bold text-lg text-slate-800">Faculty & Instructors Directory</h3>
          </div>
          <p className="text-xs text-slate-450 font-medium font-sans">Credential specifications, structural departments, and homerooms assigned to advisors.</p>
        </div>
      </div>

      <div className="overflow-x-auto text-left">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4">Instructor Name</th>
              <th className="py-3 px-4">Subject stream</th>
              <th className="py-3 px-4">Homeroom Assigned</th>
              <th className="py-3 px-4">Workstation Email</th>
              <th className="py-3 px-4 text-center">Credentials Verification</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-medium">
            {[
              { name: 'Prof. David Miller', stream: 'Mathematics', homeroom: 'Grade 10-A', email: 'david.miller@school.com' },
              { name: 'Dr. Helen Carter', stream: 'Physics & Chemistry', homeroom: 'Grade 10-B', email: 'helen.carter@school.com' },
              { name: 'Ms. Clara Davis', stream: 'English Lit.', homeroom: 'Grade 11-A', email: 'clara.d@school.com' },
              { name: 'Prof. Alan Turing', stream: 'History & Computers', homeroom: 'Grade 11-B', email: 'alan.turing@school.com' }
            ].map((tch, i) => (
              <tr key={i} className="hover:bg-slate-50/50">
                <td className="py-4 px-4 font-bold text-slate-800">{tch.name}</td>
                <td className="py-4 px-4 text-slate-600">{tch.stream}</td>
                <td className="py-4 px-4 text-brand-purple font-bold">{tch.homeroom}</td>
                <td className="py-4 px-4 text-slate-500 font-mono">{tch.email}</td>
                <td className="py-4 px-4 text-center">
                  <span className="inline-block px-1.5 py-0.5 bg-blue-50 text-brand-blue rounded text-[9px] font-extrabold uppercase">
                    Verified
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderClassesList = () => (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 animate-fade-in text-brand-dark">
      <div className="flex justify-between items-center border-b border-slate-50 pb-5">
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-2">
            <School className="text-brand-blue" size={20} />
            <h3 className="font-display font-bold text-lg text-slate-800">Assigned Classroom Blocks</h3>
          </div>
          <p className="text-xs text-slate-450 font-medium font-sans">Physical capabilities registries, localized rooms locations, roster capacities.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        {[
          { name: 'Grade 10-A', advisor: 'David Miller', room: 'Room 304', capacity: '28 Students' },
          { name: 'Grade 10-B', advisor: 'Helen Carter', room: 'Room 205', capacity: '24 Students' },
          { name: 'Grade 11-A', advisor: 'Clara Davis', room: 'Room 102', capacity: '30 Students' },
          { name: 'Grade 11-B', advisor: 'Alan Turing', room: 'Lab 4', capacity: '25 Students' }
        ].map((cl, idx) => (
          <div key={idx} className="border border-slate-100 rounded-2xl p-5 hover:border-brand-blue/30 transition-all font-sans bg-slate-50/20">
            <h4 className="font-display font-bold text-sm text-slate-805">{cl.name}</h4>
            <div className="space-y-1.5 mt-3 text-xs text-slate-500">
              <p>Advisor: <strong className="text-slate-700">{cl.advisor}</strong></p>
              <p>Location: <strong className="text-slate-700">{cl.room}</strong></p>
              <p>Roster Count: <strong className="text-slate-700">{cl.capacity}</strong></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSubjectsList = () => (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 animate-fade-in text-brand-dark">
      <div className="flex justify-between items-center border-b border-slate-50 pb-5">
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-2">
            <BookOpen className="text-brand-purple" size={20} />
            <h3 className="font-display font-bold text-lg text-slate-800">Syllabus Subjects Catalogue</h3>
          </div>
          <p className="text-xs text-slate-450 font-medium font-sans">Syllabus progression registries and designated faculty streams.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {[
          { text: 'Mathematics stream', codes: 'MTH-401', dept: 'Stem faculties group', progress: '65%' },
          { text: 'Electromagnetic Physics', codes: 'PHY-302', dept: 'Stem faculties group', progress: '58%' },
          { text: 'Inorganic Chemistry', codes: 'CHM-301', dept: 'Chemical streams block', progress: '72%' },
          { text: 'Computer Science & SQL', codes: 'CSC-204', dept: 'Computing academy', progress: '84%' },
          { text: 'English Lit. Guides', codes: 'ENG-102', dept: 'Arts & Languages', progress: '90%' }
        ].map((sb, idx) => (
          <div key={idx} className="border border-slate-100 rounded-3xl p-5 hover:border-brand-purple/35 transition-all bg-white relative overflow-hidden">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase">{sb.codes}</span>
              <h4 className="font-display font-bold text-sm text-slate-800">{sb.text}</h4>
              <p className="text-xs text-slate-450 font-medium">{sb.dept}</p>
            </div>
            
            {/* Progress indicators */}
            <div className="mt-5 space-y-2.5">
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
                <span>Core Progress Block</span>
                <span>{sb.progress}</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-brand-purple h-full" style={{ width: sb.progress }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSettingsPage = () => (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-8 animate-fade-in text-brand-dark text-left">
      <div className="border-b border-slate-50 pb-5 space-y-1">
        <div className="flex items-center gap-2">
          <Settings className="text-brand-blue" size={20} />
          <h3 className="font-display font-bold text-lg text-slate-800">Workspace parameters</h3>
        </div>
        <p className="text-xs text-slate-450 font-medium">Configure account profiles credentials, regional structures, notification checkboxes.</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Profile Info block */}
        <div className="space-y-4">
          <h4 className="font-display font-bold text-sm text-slate-800">Personal metadata</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-440 uppercase">Instructor Profile Name</label>
              <input 
                type="text" 
                defaultValue={getLoggedInProfile().name}
                className="w-full bg-slate-50 border border-slate-205 py-2.5 px-3.5 rounded-xl text-xs text-slate-700 outline-none focus:border-brand-blue"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-440 uppercase">Registered Workplace Email</label>
              <input 
                type="email" 
                defaultValue={getLoggedInProfile().email}
                className="w-full bg-slate-50 border border-slate-205 py-2.5 px-3.5 rounded-xl text-xs text-slate-700 outline-none focus:border-brand-blue"
              />
            </div>
          </div>
        </div>

        {/* Security / password parameters */}
        <div className="space-y-4 pt-4 border-t border-slate-50">
          <h4 className="font-display font-bold text-sm text-slate-800">Database security</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-440 uppercase">Current login key</label>
              <input 
                type="password" 
                placeholder="••••••••••••"
                disabled
                className="w-full bg-slate-100 border border-slate-200 py-2.5 px-3.5 rounded-xl text-xs text-slate-500 outline-none cursor-not-allowed"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-440 uppercase">Set regional timezone</label>
              <select className="w-full bg-slate-50 border border-slate-205 py-2.5 px-3.5 rounded-xl text-xs text-slate-770 cursor-pointer outline-none focus:border-brand-blue">
                <option>Central Daylight (UTC-5)</option>
                <option>Greenwich London (UTC+0)</option>
                <option>Pakistan Karachi (UTC+5)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="pt-4">
          <button 
            type="button"
            onClick={() => alert("Personal workspace parameters successfully synchronized to central server config.")}
            className="bg-brand-blue hover:bg-blue-600 text-white font-bold text-xs py-3 px-6 rounded-xl cursor-pointer"
          >
            Save Parameter adjustments
          </button>
        </div>
      </div>
    </div>
  );

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardHome 
            role={activeRole} 
            userName={getLoggedInProfile().name}
            onNavigateToTab={(tab) => setActiveTab(tab)}
            attendanceCount={attendanceRecords.length}
            examStatus={alexExamStatus}
            examScore={alexExamScore}
          />
        );
      case 'students':
        return renderStudentsTable();
      case 'teachers':
        return renderTeachersTable();
      case 'classes':
        return renderClassesList();
      case 'subjects':
        return renderSubjectsList();
      case 'attendance':
        return (
          <AttendanceManager 
            initialRecords={attendanceRecords} 
            onSaveAttendance={handleSaveAttendance} 
            userRole={activeRole}
          />
        );
      case 'exams':
        return (
          <OnlineExamComponent 
            examsList={MOCK_EXAMS} 
            userRole={activeRole} 
            onGradeSubmitted={handleQuizSubmitted}
            examStatus={alexExamStatus}
            examScore={alexExamScore}
          />
        );
      case 'results':
        return (
          <OnlineExamComponent 
            examsList={MOCK_EXAMS} 
            userRole={activeRole} 
            onGradeSubmitted={handleQuizSubmitted}
            examStatus={alexExamStatus}
            examScore={alexExamScore}
          />
        );
      case 'fees':
        return (
          <FeeManagement 
            initialInvoices={feeInvoices} 
            userRole={activeRole} 
            onUpdateInvoiceStatus={handleUpdateInvoiceStatus}
            onAddInvoice={handleAddInvoice}
          />
        );
      case 'materials':
        return (
          <CourseMaterials 
            initialMaterials={courseMaterials} 
            userRole={activeRole} 
            onUploadMaterial={handleUploadMaterial}
          />
        );
      case 'timetable':
        return <TimetablePage slots={MOCK_TIMETABLE} />;
      case 'events':
        return (
          <EventCalendar 
            events={classEvents} 
            userRole={activeRole} 
            onAddEvent={handleAddEvent}
          />
        );
      case 'notifications':
        return (
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-left">
            <div className="flex justify-between items-center pb-5 border-b border-slate-100 mb-6">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg text-slate-800">Broadcast notification channels</h3>
                <p className="text-xs text-slate-400 font-medium">Track operational, grading, billing broadcasts synced down from administration.</p>
              </div>
              <button 
                onClick={handleClearNotifications}
                className="text-xs text-rose-500 hover:text-rose-600 font-bold flex items-center gap-1.5"
              >
                <Trash2 size={13} /> Clear Inbox
              </button>
            </div>

            {notifications.length === 0 ? (
              <div className="text-center py-16 space-y-2">
                <Bell size={32} className="mx-auto text-slate-100" />
                <p className="text-sm font-semibold text-slate-400">All caught up!</p>
                <p className="text-xs text-slate-405">No pending admin broadcasts exist.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {notifications.map((notif) => (
                  <div key={notif.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/20 flex justify-between items-center gap-4">
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-800 leading-snug">{notif.title}</h4>
                      <p className="text-xs text-slate-500 leading-normal">{notif.message}</p>
                      <span className="text-[10px] block text-zinc-400">{notif.time}</span>
                    </div>
                    {!notif.read && (
                      <button 
                        onClick={() => handleMarkNotificationRead(notif.id)}
                        className="text-[10px] font-extrabold text-brand-blue bg-blue-50 px-2.5 py-1 rounded-xl"
                      >
                        Read
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'settings':
        return renderSettingsPage();
      default:
        return <div>Roster Dashboard Home Portion</div>;
    }
  };

  return (
    <div className="font-sans antialiased bg-brand-bg text-brand-dark min-h-screen">
      <AnimatePresence mode="wait">
        
        {/* Landing Page Layer */}
        {currentScreen === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LandingPage onGetStartedClick={() => setCurrentScreen('login')} />
          </motion.div>
        )}

        {/* Login Page Layer */}
        {currentScreen === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LoginPage 
              onLoginSuccess={handleLoginSuccess}
              onBackToLanding={() => setCurrentScreen('landing')}
            />
          </motion.div>
        )}

        {/* Authenticated Dashboard Core Frame */}
        {currentScreen === 'dashboard' && (
          <motion.div
            key="dashboard-app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex h-screen overflow-hidden"
          >
            {/* Collapsible drawer sidebar */}
            <Sidebar 
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              role={activeRole}
              collapsed={sidebarCollapsed}
              setCollapsed={setSidebarCollapsed}
              mobileOpen={mobileSidebarOpen}
              setMobileOpen={setMobileSidebarOpen}
              onLogout={handleLogout}
            />

            {/* Central app stream */}
            <div className="flex-grow flex flex-col min-w-0 h-full overflow-hidden">
              <Navbar 
                onToggleMobileMenu={() => setMobileSidebarOpen(!mobileSidebarOpen)}
                activeRole={activeRole}
                userProfile={getLoggedInProfile()}
                notifications={notifications}
                onMarkNotificationRead={handleMarkNotificationRead}
                onClearNotifications={handleClearNotifications}
              />

              {/* Multi-view body scroll canvas */}
              <main className="flex-grow p-4 md:p-8 overflow-y-auto bg-brand-bg relative">
                {renderActiveTabContent()}
              </main>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
