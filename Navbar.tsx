import { useState } from 'react';
import { 
  Search, 
  Bell, 
  Menu, 
  Sparkles, 
  User, 
  Check, 
  ChevronDown 
} from 'lucide-react';
import type{ UserRole, NotificationItem } from '../types';

interface NavbarProps {
  onToggleMobileMenu: () => void;
  activeRole: UserRole;
  userProfile: {
    name: string;
    email: string;
    avatar: string;
    className?: string;
  };
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
  onClearNotifications: () => void;
}

export default function Navbar({
  onToggleMobileMenu,
  activeRole,
  userProfile,
  notifications,
  onMarkNotificationRead,
  onClearNotifications
}: NavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Filter unread notifications
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between sticky top-0 z-30 select-none">
      
      {/* Mobile Burger & Sidebar trigger */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleMobileMenu}
          className="lg:hidden p-2 hover:bg-slate-50 border border-slate-100 rounded-xl text-slate-500 cursor-pointer"
        >
          <Menu size={20} />
        </button>

        {/* Global Search Interface */}
        <div className="hidden md:flex items-center gap-2.5 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-2 w-72 focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-blue-100 transition-all">
          <Search size={16} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search roster, classes, invoices..." 
            className="bg-transparent border-0 ring-0 outline-none w-full text-xs text-slate-700 placeholder-slate-400"
          />
        </div>
      </div>

      {/* Right Tools: Bell / Profiles */}
      <div className="flex items-center gap-4">
        
        {/* Mock Badge Trigger for Quick Context Help */}
        <div className="hidden lg:flex items-center gap-1.5 bg-indigo-50 border border-indigo-100/50 text-brand-purple text-xs font-semibold px-3 py-1.5 rounded-full">
          <Sparkles size={13} />
          <span>Live Session Sandbox API-Ready</span>
        </div>

        {/* Notification Bell Dropdown Container */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl text-slate-600 transition-colors cursor-pointer relative"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white font-sans text-[9px] font-extrabold flex items-center justify-center rounded-full border border-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Quick Notifications Panel Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 py-2.5 z-50">
              <div className="flex items-center justify-between px-4 pb-2.5 border-b border-slate-50">
                <span className="font-display font-bold text-sm text-slate-800">Workspace Broadcasts</span>
                {notifications.length > 0 && (
                  <button 
                    onClick={onClearNotifications}
                    className="text-[10px] uppercase font-bold text-slate-400 hover:text-brand-blue cursor-pointer"
                  >
                    Dismiss All
                  </button>
                )}
              </div>

              <div className="max-h-64 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="px-4 py-8 text-center space-y-1.5">
                    <p className="text-sm font-semibold text-slate-400">All caught up!</p>
                    <p className="text-[11px] text-slate-400">No pending academic updates found.</p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      onClick={() => onMarkNotificationRead(notif.id)}
                      className={`px-4 py-3 border-b border-slate-50 hover:bg-slate-50 cursor-pointer flex gap-3 transition-colors ${!notif.read ? 'bg-blue-50/20' : ''}`}
                    >
                      <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        notif.type === 'alert' ? 'bg-rose-400' :
                        notif.type === 'success' ? 'bg-emerald-400' : 'bg-brand-blue'
                      }`} />
                      <div className="space-y-1">
                        <h4 className={`text-xs font-bold leading-tight ${!notif.read ? 'text-slate-900' : 'text-slate-500'}`}>
                          {notif.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 leading-normal">{notif.message}</p>
                        <span className="text-[9px] block text-slate-400">{notif.time}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Card / Dropdown controls */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2.5 text-left bg-slate-50 border border-slate-100 hover:bg-slate-100 rounded-xl p-1.5 pr-3 cursor-pointer transition-colors"
          >
            <img 
              src={userProfile.avatar} 
              alt={userProfile.name} 
              className="w-8 h-8 rounded-lg object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="hidden sm:block leading-none">
              <span className="text-xs font-bold block text-slate-800 leading-none">{userProfile.name}</span>
              <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider inline-block mt-1">{activeRole}</span>
            </div>
            <ChevronDown size={14} className="text-slate-400" />
          </button>

          {/* Quick Profile context Menu */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-3 z-50">
              <div className="px-4 py-2 border-b border-slate-50 space-y-1">
                <span className="text-xs font-semibold block text-slate-400 leading-none">Logged In Details</span>
                <span className="text-xs font-bold block text-slate-800 leading-tight">{userProfile.name}</span>
                <span className="text-[10px] text-slate-500 block leading-none">{userProfile.email}</span>
                {userProfile.className && (
                  <span className="inline-block text-[9px] font-extrabold bg-blue-50 text-brand-blue border border-blue-100 px-1.5 py-0.5 rounded uppercase mt-1">
                    {userProfile.className}
                  </span>
                )}
              </div>
              <div className="p-2 space-y-0.5">
                <button 
                  onClick={() => alert(`Setting dashboard preferences for ${activeRole}. Connected successfully!`)}
                  className="w-full text-left text-xs font-medium text-slate-650 hover:bg-slate-50 p-2 rounded-lg cursor-pointer"
                >
                  My Workspace Profile
                </button>
                <button 
                  onClick={() => alert("Simulated changing active system parameters.")}
                  className="w-full text-left text-xs font-medium text-slate-650 hover:bg-slate-50 p-2 rounded-lg cursor-pointer"
                >
                  Regional & Security config
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
