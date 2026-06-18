import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Filter, 
  Upload, 
  BookOpen, 
  FileLock, 
  ChevronRight, 
  HelpCircle 
} from 'lucide-react';
import type { CourseMaterial } from '../types';

interface CourseMaterialsProps {
  initialMaterials: CourseMaterial[];
  userRole: string;
  onUploadMaterial: (newMaterial: CourseMaterial) => void;
}

export default function CourseMaterials({
  initialMaterials,
  userRole,
  onUploadMaterial
}: CourseMaterialsProps) {
  const [filterSubject, setFilterSubject] = useState<string>('All Subjects');
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  
  // New material states
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Mathematics');
  const [newGrade, setNewGrade] = useState('Grade 10-A');
  const [newType, setNewType] = useState<'pdf' | 'docx' | 'pptx' | 'zip'>('pdf');
  const [newSize, setNewSize] = useState('2.4 MB');

  const uniqueSubjects = ['All Subjects', 'Mathematics', 'Physics', 'Chemistry', 'English Lit.', 'History', 'Computer Sci.'];

  const filteredMaterials = filterSubject === 'All Subjects'
    ? initialMaterials
    : initialMaterials.filter(m => m.subject.toLowerCase() === filterSubject.toLowerCase());

  const getFileIconColor = (type: string) => {
    switch (type) {
      case 'pdf': return 'bg-rose-50 text-rose-500 border border-rose-100';
      case 'pptx': return 'bg-orange-50 text-orange-500 border border-orange-100';
      case 'docx': return 'bg-blue-50 text-blue-500 border border-blue-100';
      case 'zip': return 'bg-amber-50 text-amber-500 border border-amber-100';
      default: return 'bg-slate-50 text-slate-500 border border-slate-100';
    }
  };

  const startDownloadSimulator = (title: string) => {
    alert(`File download sequence initialized for: "${title}". Initializing secured download streams.`);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDropSimulator = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setNewTitle(file.name.substring(0, file.name.lastIndexOf('.')) || file.name);
      setNewSize(`${(file.size / (1024 * 1024)).toFixed(1)} MB`);
      setShowUploadForm(true);
    }
  };

  const submitNewHandout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) {
      alert("Please provide handout title.");
      return;
    }

    const material: CourseMaterial = {
      id: `mat-${Date.now()}`,
      title: newTitle,
      subject: newSubject,
      grade: newGrade,
      teacherName: userRole === 'teacher' ? 'Prof. David Miller' : 'Dr. Helen Carter',
      fileSize: newSize,
      fileType: newType,
      downloadCount: 0,
      uploadDate: new Date().toISOString().split('T')[0]
    };

    onUploadMaterial(material);
    setNewTitle('');
    setShowUploadForm(false);
    alert(`Curriculum handout booklet "${material.title}" shared successfully with students!`);
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 animate-fade-in text-brand-dark">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-50 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BookOpen className="text-brand-blue" size={20} />
            <h3 className="font-display font-bold text-lg text-slate-800">Learning Handouts & Materials Grid</h3>
          </div>
          <p className="text-xs text-slate-450 font-medium font-sans">Acquire homework sheets, lesson outlines, reading lists shared by stream instructors.</p>
        </div>

        {/* Upload Button */}
        {(userRole === 'teacher' || userRole === 'admin') && (
          <button
            onClick={() => setShowUploadForm(!showUploadForm)}
            className="bg-brand-blue hover:bg-blue-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md cursor-pointer transition-all flex items-center gap-2"
          >
            <Upload size={14} /> Send Study Guides
          </button>
        )}
      </div>

      {/* Filter Row */}
      <div className="flex gap-2 pb-2 overflow-x-auto scrollbar-none">
        {uniqueSubjects.map((subj) => (
          <button
            key={subj}
            onClick={() => setFilterSubject(subj)}
            className={`text-xs font-bold py-2 px-4 rounded-full border cursor-pointer transition-all whitespace-nowrap ${
              filterSubject === subj
                ? 'bg-gradient-to-tr from-brand-blue to-brand-purple text-white border-transparent'
                : 'bg-white border-slate-200 text-slate-500 hover:border-slate-350'
            }`}
          >
            {subj}
          </button>
        ))}
      </div>

      {/* Upload Drag simulator if active */}
      {showUploadForm && (userRole === 'teacher' || userRole === 'admin') && (
        <div className="bg-slate-55 border border-dashed border-indigo-200 p-5 rounded-3xl space-y-5 animate-scale-up">
          <h4 className="font-display font-bold text-sm text-slate-800 flex items-center gap-2">
            <Upload size={16} className="text-brand-blue" /> Distribute New Lesson Guide
          </h4>
          
          <form onSubmit={submitNewHandout} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Document Title</label>
              <input 
                type="text" 
                placeholder="e.g., Matrix Calculus notes"
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                className="w-full bg-white border border-slate-200 py-2.5 px-3.5 rounded-xl text-xs text-slate-700 outline-none focus:border-brand-blue"
              />
            </div>

            <div className="space-y-1 text-left">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Subject stream</label>
              <select
                value={newSubject}
                onChange={e => setNewSubject(e.target.value)}
                className="w-full bg-white border border-slate-200 py-2.5 px-3.5 rounded-xl text-xs text-slate-700 outline-none focus:border-brand-blue"
              >
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="English Lit.">English Lit.</option>
                <option value="Computer Sci.">Computer Sci.</option>
              </select>
            </div>

            <div className="space-y-1 text-left">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Document extension type</label>
              <select
                value={newType}
                onChange={e => setNewType(e.target.value as any)}
                className="w-full bg-white border border-slate-200 py-2.5 px-3.5 rounded-xl text-xs text-slate-700 outline-none focus:border-brand-blue"
              >
                <option value="pdf">PDF (Acrobat Reader)</option>
                <option value="docx">DOCX (Word Document)</option>
                <option value="pptx">PPTX (Powerpoint Presentation)</option>
                <option value="zip">ZIP (Compressed Archives)</option>
              </select>
            </div>

            <div className="flex gap-2.5 md:col-span-3 pt-2">
              <button
                type="submit"
                className="bg-brand-blue hover:bg-blue-600 text-white font-bold text-xs py-2 px-5 rounded-lg cursor-pointer"
              >
                Confirm distribution
              </button>
              <button
                type="button" 
                onClick={() => setShowUploadForm(false)}
                className="bg-slate-200 hover:bg-slate-300 font-bold text-slate-600 text-xs py-2 px-4 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Materials grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMaterials.length === 0 ? (
          <div className="col-span-full text-center py-12 space-y-2">
            <span className="block text-slate-400 font-semibold">No materials shared.</span>
            <span className="text-slate-400 text-xs font-semibold">Keep eye out for updates coming soon!</span>
          </div>
        ) : (
          filteredMaterials.map((mat) => (
            <div 
              key={mat.id}
              className="border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all rounded-3xl p-5 bg-white flex flex-col justify-between"
            >
              <div className="space-y-4 text-left">
                {/* File Icon row */}
                <div className="flex justify-between items-start">
                  <div className={`p-3.5 rounded-2xl font-extrabold uppercase text-xs tracking-wider ${getFileIconColor(mat.fileType)}`}>
                    {mat.fileType}
                  </div>
                  <span className="text-[10px] bg-slate-50 border border-slate-100 text-slate-450 px-2 py-0.5 rounded font-bold">
                    {mat.fileSize}
                  </span>
                </div>

                {/* Info block */}
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-slate-800 line-clamp-1">
                    {mat.title}
                  </h4>
                  <div className="text-[11px] text-brand-purple font-bold tracking-wide uppercase">
                    {mat.subject} ({mat.grade})
                  </div>
                </div>

                <div className="text-[11px] text-zinc-400 leading-normal">
                  Shared by <strong className="text-slate-650">{mat.teacherName}</strong> on <span className="font-mono">{mat.uploadDate}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-slate-50 mt-5 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-bold">
                  Downloads: <strong className="text-slate-700">{mat.downloadCount} times</strong>
                </span>

                <button
                  onClick={() => startDownloadSimulator(mat.title)}
                  className="p-2 border border-slate-200 text-slate-505 hover:bg-slate-50 hover:text-brand-blue rounded-xl cursor-pointer transition-colors"
                  title="Download resource PDF"
                >
                  <Download size={15} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Drag uploader area */}
      {userRole === 'teacher' && !showUploadForm && (
        <div 
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDropSimulator}
          className={`border-2 border-dashed rounded-3xl p-10 text-center space-y-2 transition-all cursor-pointer ${
            dragActive ? 'border-brand-purple bg-indigo-50/10' : 'border-slate-200 hover:border-slate-350 bg-slate-50/50'
          }`}
          onClick={() => setShowUploadForm(true)}
        >
          <div className="w-10 h-10 bg-indigo-50 border border-indigo-100 rounded-full flex items-center justify-center text-brand-purple mx-auto">
            <Upload size={18} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-700">Drag files here or click to open uploader sheet</p>
            <p className="text-[10px] text-slate-450 mt-1">Accepts PDF, Powerpoint templates, spreadsheets, or compressed folders maximum 15 MB.</p>
          </div>
        </div>
      )}
    </div>
  );
}
