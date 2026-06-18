import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Lock, 
  Mail, 
  ArrowRight, 
  CheckCircle, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import type { UserRole } from '../types';
import { authApi } from '../services/api';

interface LoginPageProps {
  onLoginSuccess: (role: UserRole) => void;
  onBackToLanding: () => void;
}

export default function LoginPage({ onLoginSuccess, onBackToLanding }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  // Pre-filled credentials for quick testing (same as seeded users)
  const quickLogins = [
    { label: 'Admin', role: 'admin', email: 'admin@school.com', color: 'bg-brand-blue' },
    { label: 'Teacher', role: 'teacher', email: 'teacher@school.com', color: 'bg-brand-purple' },
    { label: 'Student', role: 'student', email: 'student@school.com', color: 'bg-brand-green' },
    { label: 'Parent', role: 'parent', email: 'parent@school.com', color: 'bg-amber-400' },
  ];

  const handleQuickSelect = (email: string) => {
    setEmail(email);
    setPassword('password123'); // default seeded password
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email) {
      setError('Please provide a valid account email.');
      triggerShake();
      return;
    }
    if (!password) {
      setError('Please type your secure account password.');
      triggerShake();
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.login(email, password);
      const { token, role, user } = response.data;
      localStorage.setItem('token', token);
      // Optionally store user data in state if needed
      onLoginSuccess(role);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <div className="relative min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 overflow-hidden select-none">
      {/* Background (same as before) */}
      <div className="absolute inset-0 z-0 opacity-20 overflow-hidden pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="grad2" cx="30%" cy="80%" r="40%">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grad1)" />
          <rect width="100%" height="100%" fill="url(#grad2)" />
          <g fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5">
            <path d="M100,100 L120,80 L180,80 L160,100 Z" className="animate-pulse" />
            <path d="M100,100 L100,140 L160,140 L160,100 Z" />
            <path d="M160,100 L180,80 L180,120 L160,140 Z" />
            <polygon points="800,200 850,180 900,200 850,220" />
            <path d="M825,210 L825,235 C825,245 875,245 875,235 L875,210" />
            <path d="M885,205 L895,235" />
            <path d="M200,600 C200,600 230,550 240,560 C250,570 210,620 210,620 Z" />
            <circle cx="500" cy="150" r="12" />
            <line x1="488" y1="150" x2="512" y2="150" />
            <ellipse cx="1100" cy="700" rx="40" ry="15" transform="rotate(30, 1100, 700)" />
            <ellipse cx="1100" cy="700" rx="40" ry="15" transform="rotate(-30, 1100, 700)" />
            <circle cx="1100" cy="700" r="8" fill="rgba(255,255,255,0.2)" />
          </g>
        </svg>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`w-full max-w-md z-10 glass-dark-effect rounded-[2.5rem] shadow-2xl p-8 border border-white/10 ${shake ? 'animate-shake' : ''}`}
      >
        <div className="flex flex-col items-center text-center space-y-3 mb-8">
          <div className="p-3 bg-gradient-to-tr from-brand-blue to-brand-purple rounded-2xl shadow-lg shadow-blue-500/20 text-white cursor-pointer" onClick={onBackToLanding}>
            <GraduationCap size={28} />
          </div>
          <div>
            <span className="font-display font-extrabold text-2xl tracking-tight text-white bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">EduSaaS Portal</span>
            <span className="text-xs block text-slate-400 font-medium tracking-wide mt-0.5">Secure JWT Account Sign In</span>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 rounded-xl text-xs flex items-start gap-2.5">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Registered Email</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <Mail size={16} />
              </span>
              <input 
                type="email" 
                placeholder="you@school.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-850 focus:border-brand-blue text-white placeholder-slate-500 rounded-2xl py-3.5 pl-11 pr-4 text-sm ring-0 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-slate-300">Account Password</label>
              <button 
                type="button"
                onClick={() => alert("Password reset link is configured to connect to your recovery mail (NodeJS Express SMTP transporter trigger simulated).")}
                className="text-xs font-semibold text-blue-400 hover:underline cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <Lock size={16} />
              </span>
              <input 
                type="password" 
                placeholder="••••••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-850 focus:border-brand-blue text-white placeholder-slate-500 rounded-2xl py-3.5 pl-11 pr-4 text-sm ring-0 outline-none transition-all"
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-brand-blue to-brand-purple hover:opacity-95 text-white font-bold text-sm py-3.5 px-6 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 mt-6 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>Sign In <ArrowRight size={16} /></>
            )}
          </button>
        </form>

        {/* Quick login pills */}
        <div className="mt-8 pt-6 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-1 text-slate-400 text-xs font-semibold">
            <HelpCircle size={13} className="text-blue-400" />
            <span>Quick Login (pre‑seeded accounts)</span>
          </div>
          
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            {quickLogins.map((item) => (
              <button 
                key={item.role}
                type="button"
                onClick={() => handleQuickSelect(item.email)}
                className="bg-slate-900/50 hover:bg-slate-900 border border-white/5 hover:border-brand-blue/35 text-slate-300 p-2.5 rounded-xl transition-all flex items-center gap-2 text-left cursor-pointer"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${item.color}`} />
                <div>
                  <strong className="block text-white leading-none">{item.label}</strong>
                  <span className="text-[10px] text-slate-500">{item.email}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <button 
            type="button" 
            onClick={onBackToLanding}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors font-medium cursor-pointer"
          >
            &larr; Back to Landing Page
          </button>
        </div>
      </motion.div>
    </div>
  );
}