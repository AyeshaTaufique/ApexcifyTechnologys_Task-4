import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  School, 
  BookOpen, 
  ClipboardCheck, 
  FileQuestion, 
  Award, 
  CreditCard, 
  FileText, 
  Clock, 
  Calendar, 
  Bell, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import type { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: UserRole;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  onLogout: () => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  role,
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
  onLogout
}: SidebarProps) {

  // All sidebar items with their icons
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'teachers', label: 'Teachers', icon: GraduationCap },
    { id: 'classes', label: 'Classes', icon: School },
    { id: 'subjects', label: 'Subjects', icon: BookOpen },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
    { id: 'exams', label: 'Exams', icon: FileQuestion },
    { id: 'results', label: 'Results', icon: Award },
    { id: 'fees', label: 'Fees', icon: CreditCard },
    { id: 'materials', label: 'Materials', icon: FileText },
    { id: 'timetable', label: 'Timetable', icon: Clock },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Helper to close on mobile click selection
  const handleItemClick = (id: string) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#2563EB] to-[#7C3AED] text-white select-none border-r border-white/10">
      
      {/* Brand Logo with dynamic collapsed scaling */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white text-[#2563EB] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/10">
            <GraduationCap size={22} className="text-[#2563EB]" />
          </div>
          {!collapsed && (
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-white block">EduCore</span>
              <span className="text-[9px] uppercase block tracking-widest text-white/60 font-bold leading-none mt-0.5 font-sans">Workspace</span>
            </div>
          )}
        </div>
        
        {/* Mobile close button drawer */}
        <button 
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 hover:bg-white/10 rounded-lg text-white cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      {/* Role Indicator Banner */}
      {!collapsed && (
        <div className="px-6 py-3 bg-white/10 border-b border-white/10 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <div className="text-[10px] tracking-wide uppercase font-extrabold text-white/80 font-sans">
            Active Role: <span className="text-white bg-white/20 px-2 py-0.5 rounded ml-1 font-semibold">{role}</span>
          </div>
        </div>
      )}

      {/* Navigation menu items */}
      <nav className="flex-grow py-5 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              title={collapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                isActive 
                  ? 'bg-white/20 text-white shadow-lg border-l-4 border-l-white font-medium' 
                  : 'hover:bg-white/10 opacity-80 hover:opacity-100 text-white'
              }`}
            >
              <item.icon size={18} className="text-white" />
              {(!collapsed || mobileOpen) && (
                <span className="truncate">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer / Toggle & Logout */}
      <div className="p-4 border-t border-white/10 bg-white/5 space-y-2">
        {/* Collapse button for Desktop only */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex w-full items-center justify-center gap-2 py-2 hover:bg-white/10 rounded-xl text-xs font-semibold text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          {collapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /> Collapse Sidebar</>}
        </button>

        {/* Clear Log out triggering action */}
        <button
          onClick={() => {
            const confirmLogout = window.confirm("Are you sure you want to sign out from the Educational Workspace?");
            if (confirmLogout) onLogout();
          }}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-bold text-red-200 hover:bg-red-500/20 hover:text-white transition-colors cursor-pointer"
        >
          <LogOut size={18} />
          {(!collapsed || mobileOpen) && <span className="truncate">Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Drawer Slide-in */}
      <div className={`fixed inset-0 z-40 lg:hidden transform ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out`}>
        {/* Drawer overlay */}
        <div 
          onClick={() => setMobileOpen(false)}
          className={`fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        />
        <div className="relative w-72 h-full z-50">
          {sidebarContent}
        </div>
      </div>

      {/* Desktop Responsive Sidebar Container */}
      <aside className={`hidden lg:block shrink-0 h-full transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
        {sidebarContent}
      </aside>
    </>
  );
}
