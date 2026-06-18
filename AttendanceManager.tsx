import { useState } from 'react';
import { ClipboardCheck, CheckCircle2, User, HelpCircle, Save } from 'lucide-react';
import type { AttendanceRecord } from '../types';

interface AttendanceManagerProps {
  initialRecords: AttendanceRecord[];
  onSaveAttendance: (updatedRecords: AttendanceRecord[]) => void;
  userRole: string;
}

export default function AttendanceManager({ 
  initialRecords, 
  onSaveAttendance,
  userRole
}: AttendanceManagerProps) {
  const [records, setRecords] = useState<AttendanceRecord[]>(initialRecords);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Multi-state selectors
  const handleStatusChange = (id: string, newStatus: 'present' | 'absent' | 'late') => {
    setRecords(prev => prev.map(rec => rec.id === id ? { ...rec, status: newStatus } : rec));
    if (saveStatus === 'saved') setSaveStatus('idle');
  };

  const submitAttendance = () => {
    // Check if current logged role is authorized to edit attendance records
    if (userRole !== 'teacher' && userRole !== 'admin') {
      alert("Unauthorized Access. Only registered Homeroom Teachers and SaaS Administrative Executives hold clearance to manipulate mark sheets.");
      return;
    }

    setSaveStatus('saving');
    
    // Simulate express backend patch update
    setTimeout(() => {
      onSaveAttendance(records);
      setSaveStatus('saved');
    }, 800);
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 animate-fade-in text-brand-dark">
      
      {/* Header and alerts */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-50 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="text-brand-blue" size={20} />
            <h3 className="font-display font-bold text-lg text-slate-800">Class Attendance Mark Sheet</h3>
          </div>
          <p className="text-xs text-slate-450 font-medium">Class Stream: <strong className="text-slate-750">Grade 10-A</strong> | Day of operations: <strong className="text-brand-blue">2026-06-18</strong></p>
        </div>

        {userRole !== 'teacher' && userRole !== 'admin' && (
          <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-[11px] text-amber-700 flex items-center gap-2 max-w-sm">
            <HelpCircle size={14} className="shrink-0" />
            <span>Read-Only clearance active for role <strong>{userRole}</strong>. Log in as David Miller to marks attendance.</span>
          </div>
        )}
      </div>

      {/* Attendance Table section */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              <th className="py-3.5 px-4">Student Name</th>
              <th className="py-3.5 px-4 text-center">Current Status Badge</th>
              <th className="py-3.5 px-4 text-right">Attendance Action Switch</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-medium">
            {records.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-4 px-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                    <User size={14} />
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 text-sm">{student.studentName}</div>
                    <div className="text-[10px] text-zinc-400 font-medium">Stream roll: 00{student.id.replace('att-', '')}</div>
                  </div>
                </td>
                
                <td className="py-4 px-4 text-center">
                  <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                    student.status === 'present' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                    student.status === 'late' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                    'bg-rose-50 text-rose-600 border border-rose-100'
                  }`}>
                    {student.status}
                  </span>
                </td>

                <td className="py-4 px-4 text-right">
                  {userRole === 'teacher' || userRole === 'admin' ? (
                    <div className="inline-flex bg-slate-100 rounded-xl p-0.5 border border-slate-200">
                      <button
                        onClick={() => handleStatusChange(student.id, 'present')}
                        className={`text-[10px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer transition-all ${
                          student.status === 'present' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        Present
                      </button>
                      <button
                        onClick={() => handleStatusChange(student.id, 'late')}
                        className={`text-[10px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer transition-all ${
                          student.status === 'late' ? 'bg-white text-amber-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        Late
                      </button>
                      <button
                        onClick={() => handleStatusChange(student.id, 'absent')}
                        className={`text-[10px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer transition-all ${
                          student.status === 'absent' ? 'bg-white text-rose-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        Absent
                      </button>
                    </div>
                  ) : (
                    <span className="text-zinc-350 text-[11px] italic">Clearance Locked</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Save Button deck triggers */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <div className="text-[11px] text-slate-400 font-bold">
          Present: <span className="text-emerald-500 font-extrabold">{records.filter(r => r.status === 'present').length}</span>
          <span className="mx-2">|</span>
          Late: <span className="text-amber-500 font-extrabold">{records.filter(r => r.status === 'late').length}</span>
          <span className="mx-2">|</span>
          Absent: <span className="text-rose-500 font-extrabold">{records.filter(r => r.status === 'absent').length}</span>
        </div>

        {(userRole === 'teacher' || userRole === 'admin') && (
          <button
            onClick={submitAttendance}
            disabled={saveStatus === 'saving'}
            className="flex items-center gap-2 bg-brand-blue text-white hover:bg-blue-600 font-bold text-xs py-3 px-5 rounded-xl shadow-md transition-all cursor-pointer disabled:opacity-50"
          >
            {saveStatus === 'saving' ? (
              <>
                <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /> Saving Matrix...
              </>
            ) : saveStatus === 'saved' ? (
              <>
                <CheckCircle2 size={15} className="text-emerald-400 animate-scale-up" /> Attendance Confirmed
              </>
            ) : (
              <>
                <Save size={15} /> Save Attendance
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
