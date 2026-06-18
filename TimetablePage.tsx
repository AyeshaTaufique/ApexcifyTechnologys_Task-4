import { useState } from 'react';
import { Clock, HelpCircle, GraduationCap, MapPin, Landmark } from 'lucide-react';
import type { TimetableSlot } from '../types';

interface TimetablePageProps {
  slots: TimetableSlot[];
}

export default function TimetablePage({ slots }: TimetablePageProps) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
  const timeSlots = [
    '08:30 AM - 09:30 AM',
    '09:30 AM - 10:30 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 01:00 PM',
    '01:00 PM - 02:00 PM'
  ];

  // Group slots by day and timeslots for direct mapping
  const findSlot = (day: string, time: string) => {
    return slots.find(s => s.day === day && s.timeSlot === time);
  };

  const getColorVariant = (subj: string) => {
    switch (subj) {
      case 'Mathematics': return 'bg-blue-50 text-brand-blue border-l-4 border-l-brand-blue';
      case 'Physics': return 'bg-purple-50 text-[#6d28d9] border-l-4 border-l-[#7c3aed]';
      case 'Chemistry': return 'bg-rose-50 text-rose-600 border-l-4 border-l-rose-500';
      case 'English Lit.': return 'bg-amber-50 text-amber-700 border-l-4 border-l-amber-500';
      case 'Computer Sci.': return 'bg-emerald-50 text-brand-green border-l-4 border-l-brand-green';
      case 'Sports Practice': return 'bg-teal-50 text-teal-700 border-l-4 border-l-teal-500';
      case 'Biology': return 'bg-cyan-50 text-cyan-700 border-l-4 border-l-cyan-500';
      default: return 'bg-slate-50 text-slate-600 border-l-4 border-l-slate-400';
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 animate-fade-in text-brand-dark">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-50 pb-5">
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-2">
            <Clock className="text-brand-blue" size={20} />
            <h3 className="font-display font-bold text-lg text-slate-800">Weekly Class Timetable Matrix</h3>
          </div>
          <p className="text-xs text-slate-450 font-medium">Core stream roster slots linking lecturers and classroom codes for <strong className="text-brand-blue">Grade 10-A</strong>.</p>
        </div>

        <div className="bg-purple-50 border border-purple-150 p-2 py-1.5 rounded-lg text-[10px] text-brand-purple font-extrabold uppercase h-fit">
          Semesters Bench: June 2026
        </div>
      </div>

      {/* Grid Timetable Layout - Responsive fallback for mobile */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse border border-slate-100 rounded-3xl overflow-hidden min-w-[800px] text-xs">
          <thead>
            <tr className="bg-slate-50/85 text-slate-500 border-b border-slate-150 font-bold uppercase tracking-wider text-[10px]">
              <th className="py-3.5 px-4 w-36 border-r border-slate-150 text-center">Time Interval</th>
              {days.map(d => (
                <th key={d} className="py-3.5 px-4 text-center">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-[11px]">
            {timeSlots.map((time, idx) => (
              <tr key={idx} className="hover:bg-slate-50/20 transition-all">
                {/* Time slot label Column */}
                <td className="py-4 px-4 bg-slate-50/40 border-r border-slate-150 text-center font-bold font-mono text-[10px] text-slate-500">
                  {time}
                </td>

                {/* Days Columns */}
                {days.map((day) => {
                  const cell = findSlot(day, time);
                  return (
                    <td key={day} className="p-2 w-32 align-top text-center h-24">
                      {cell ? (
                        <div className={`p-2.5 rounded-xl h-full flex flex-col justify-between text-[11px] font-bold shadow-sm transition-all text-left ${getColorVariant(cell.subject)}`}>
                          <div className="space-y-1">
                            <span className="block font-extrabold text-slate-800 leading-tight truncate">{cell.subject}</span>
                            <span className="text-[9px] block text-slate-500 font-semibold flex items-center gap-1">
                              <GraduationCap size={10} className="shrink-0" /> {cell.teacher}
                            </span>
                          </div>
                          
                          <span className="text-[9px] block text-indigo-950 font-bold mt-2 flex items-center gap-0.5 bg-white/50 px-1 py-0.5 rounded w-fit">
                            <MapPin size={9} /> {cell.room}
                          </span>
                        </div>
                      ) : (
                        <div className="h-full border border-dashed border-slate-100 rounded-xl flex items-center justify-center text-slate-300 text-[10px] italic">
                          Closed / Free
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Guide notes */}
      <div className="flex items-center gap-2.5 bg-blue-50/50 border border-blue-100/50 p-3.5 rounded-2xl text-xs text-slate-500 leading-relaxed text-left">
        <HelpCircle size={15} className="text-brand-blue shrink-0" />
        <span>
          <strong>Recess intervals</strong> exist between 10:30 AM to 11:00 AM (Refectory open for all grade levels). Classes resume sharply on afternoon intervals.
        </span>
      </div>
    </div>
  );
}
