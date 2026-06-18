import React, { useState } from 'react';
import { Calendar, HelpCircle, GraduationCap, MapPin, ListFilter, Plus, Info } from 'lucide-react';
import type { EducationalEvent } from '../types';

interface EventCalendarProps {
  events: EducationalEvent[];
  userRole: string;
  onAddEvent: (newEvent: EducationalEvent) => void;
}

export default function EventCalendar({ 
  events, 
  userRole,
  onAddEvent
}: EventCalendarProps) {
  const [viewType, setViewType] = useState<'month' | 'week' | 'day'>('month');
  const [filterAudience, setFilterAudience] = useState<'all' | 'students' | 'parents' | 'teachers'>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states to create events
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newDate, setNewDate] = useState('2026-06-25');
  const [newType, setNewType] = useState<'holiday' | 'exam' | 'meeting' | 'sports' | 'cultural'>('exam');
  const [newAud, setNewAud] = useState<'all' | 'students' | 'parents' | 'teachers'>('all');

  const filteredEvents = filterAudience === 'all'
    ? events
    : events.filter(e => e.audience === filterAudience || e.audience === 'all');

  const getEventBadgeClass = (type: string) => {
    switch (type) {
      case 'exam': return 'bg-rose-50 text-rose-600 border border-rose-100';
      case 'holiday': return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
      case 'meeting': return 'bg-blue-50 text-brand-blue border border-blue-100';
      case 'sports': return 'bg-amber-50 text-amber-600 border border-amber-100';
      case 'cultural': return 'bg-purple-50 text-brand-purple border border-purple-100';
      default: return 'bg-slate-50 text-slate-500 border border-slate-100';
    }
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc || !newDate) {
      alert("Please provide all event parameters.");
      return;
    }

    const eventObj: EducationalEvent = {
      id: `ev-${Date.now()}`,
      title: newTitle,
      description: newDesc,
      date: newDate,
      type: newType,
      audience: newAud
    };

    onAddEvent(eventObj);
    setNewTitle('');
    setNewDesc('');
    setShowAddForm(false);
    alert(`Event "${eventObj.title}" successfully added to academic stream calendars!`);
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 animate-fade-in text-brand-dark">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-50 pb-5">
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-2">
            <Calendar className="text-brand-blue" size={20} />
            <h3 className="font-display font-bold text-lg text-slate-800">Campus Events & Calendar</h3>
          </div>
          <p className="text-xs text-slate-450 font-medium">Coordinate, monitor, configure seminars, parent PTA reviews, holidays, and examination milestones.</p>
        </div>

        {userRole === 'admin' && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-brand-blue hover:bg-blue-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md cursor-pointer transition-colors flex items-center gap-2 h-fit"
          >
            <Plus size={14} /> Schedule Event
          </button>
        )}
      </div>

      {/* View Selection Row */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Day/Week/Month selector */}
        <div className="flex bg-slate-100 text-slate-400 p-1 rounded-xl w-fit border border-slate-200">
          <button
            onClick={() => setViewType('month')}
            className={`text-xs font-bold px-4 py-1.5 rounded-lg cursor-pointer transition-colors ${
              viewType === 'month' ? 'bg-white text-slate-800 shadow-sm' : 'hover:text-slate-600'
            }`}
          >
            Month View
          </button>
          <button
            onClick={() => setViewType('week')}
            className={`text-xs font-bold px-4 py-1.5 rounded-lg cursor-pointer transition-colors ${
              viewType === 'week' ? 'bg-white text-slate-800 shadow-sm' : 'hover:text-slate-600'
            }`}
          >
            Week View
          </button>
          <button
            onClick={() => setViewType('day')}
            className={`text-xs font-bold px-4 py-1.5 rounded-lg cursor-pointer transition-colors ${
              viewType === 'day' ? 'bg-white text-slate-800 shadow-sm' : 'hover:text-slate-600'
            }`}
          >
            Day View
          </button>
        </div>

        {/* Filter Audience */}
        <div className="flex items-center gap-2.5">
          <ListFilter size={14} className="text-slate-400" />
          <select
            value={filterAudience}
            onChange={e => setFilterAudience(e.target.value as any)}
            className="bg-slate-50 border border-slate-200 cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-600 focus:border-brand-blue outline-none"
          >
            <option value="all">Audience: All Streams</option>
            <option value="students">Audience: Students Only</option>
            <option value="parents">Audience: Parents Only</option>
            <option value="teachers">Audience: Teachers Only</option>
          </select>
        </div>
      </div>

      {/* Form simulation to create events */}
      {showAddForm && userRole === 'admin' && (
        <form onSubmit={handleCreateEvent} className="bg-slate-55 border border-dashed border-indigo-200 p-5 rounded-3xl space-y-4 animate-scale-up">
          <h4 className="font-display font-bold text-sm text-slate-800 flex items-center gap-2">
            <Plus size={16} className="text-brand-blue" /> Schedule New Event Frame
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Event Title</label>
              <input 
                type="text" 
                placeholder="e.g., Interschool Debating Finals"
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                className="w-full bg-white border border-slate-200 py-2.5 px-3.5 rounded-xl text-xs text-slate-755 outline-none focus:border-brand-blue"
              />
            </div>

            <div className="space-y-1 text-left">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Operational date</label>
              <input 
                type="date"
                value={newDate}
                onChange={e => setNewDate(e.target.value)}
                className="w-full bg-white border border-slate-200 py-2.5 px-3.5 rounded-xl text-xs text-slate-755 outline-none focus:border-brand-blue"
              />
            </div>

            <div className="space-y-1 text-left">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Event Category type</label>
              <select
                value={newType}
                onChange={e => setNewType(e.target.value as any)}
                className="w-full bg-white border border-slate-200 py-2.5 px-3.5 rounded-xl text-xs text-slate-755 outline-none focus:border-brand-blue"
              >
                <option value="exam">Examination Milestone</option>
                <option value="holiday">Official Holiday</option>
                <option value="meeting">PTA Meeting / Seminar</option>
                <option value="sports">Athletic Championships</option>
                <option value="cultural">Art & Cultural Exhibition</option>
              </select>
            </div>

            <div className="space-y-1 text-left">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Designated Target stream audience</label>
              <select
                value={newAud}
                onChange={e => setNewAud(e.target.value as any)}
                className="w-full bg-white border border-slate-200 py-2.5 px-3.5 rounded-xl text-xs text-slate-755 outline-none focus:border-brand-blue"
              >
                <option value="all">SaaS-Wide (All users)</option>
                <option value="students">Students Stream</option>
                <option value="parents">Guardian Parent Stream</option>
                <option value="teachers">School Teacher Stream</option>
              </select>
            </div>

            <div className="md:col-span-2 space-y-1 text-left">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Brief Description</label>
              <textarea 
                rows={2}
                placeholder="Particular details such as locations, guidelines or preparations..."
                value={newDesc}
                onChange={e => setNewDesc(e.target.value)}
                className="w-full bg-white border border-slate-200 py-2.5 px-3.5 rounded-xl text-xs text-slate-755 outline-none focus:border-brand-blue resize-none"
              />
            </div>
          </div>

          <div className="flex gap-2.5 justify-end">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="bg-slate-100 hover:bg-slate-200 font-bold text-slate-500 text-xs py-2 px-4 rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-brand-blue hover:bg-blue-600 text-white font-bold text-xs py-2 px-5 rounded-xl cursor-pointer"
            >
              Schedule Event
            </button>
          </div>
        </form>
      )}

      {/* Main Calendar View stream representation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Month grid mock for Month View */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-80 text-white flex justify-between items-center">
            <span className="text-xs font-bold">June 2026</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Academic Term Block 2</span>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 bg-slate-50 p-2.5 rounded-2xl">
            <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
          </div>

          <div className="grid grid-cols-7 gap-2.5 text-center text-[11px] font-bold">
            {/* Days placeholder representing June month */}
            {Array.from({ length: 30 }).map((_, idx) => {
              const dayNum = idx + 1;
              const hasEvents = filteredEvents.filter(e => {
                const dateNum = Number(e.date.split('-')[2]);
                return dateNum === dayNum;
              });

              return (
                <div 
                  key={idx}
                  className={`h-11 rounded-xl flex flex-col justify-between p-1.5 border transition-all ${
                    dayNum === 18 
                      ? 'bg-blue-100/40 border-brand-blue text-brand-blue scale-102 ring-1 ring-blue-500/20' 
                      : 'bg-white border-slate-100 text-slate-800'
                  }`}
                >
                  <span className="self-start text-[10px] font-bold">{dayNum}</span>
                  {hasEvents.length > 0 && (
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-purple mx-auto mb-1 animate-pulse" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* List representation of upcoming Scheduled events */}
        <div className="space-y-4 text-left">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Upcoming milstones Events</span>
          
          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {filteredEvents.map((ev) => (
              <div 
                key={ev.id}
                className="border border-slate-100 rounded-3xl p-4.5 bg-white space-y-3 hover:border-slate-205 transition-all"
              >
                <div className="flex justify-between items-start gap-4">
                  <span className={`inline-block px-2.5 py-0.5 rounded-lg text-[9px] font-extrabold uppercase ${getEventBadgeClass(ev.type)}`}>
                    {ev.type}
                  </span>
                  
                  <span className="text-[10px] text-zinc-400 font-bold font-mono">
                    {ev.date}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-slate-805 leading-snug">
                    {ev.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-normal">
                    {ev.description}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-50 text-[10px] text-slate-400 leading-none">
                  Target: <strong className="text-slate-600 uppercase font-semibold text-[9px]">{ev.audience}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
