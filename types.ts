export type UserRole = 'admin' | 'teacher' | 'student' | 'parent';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  className?: string;
  childName?: string;
  childId?: string;
}

export interface AttendanceRecord {
  id: string;
  studentName: string;
  status: 'present' | 'absent' | 'late';
  date: string;
}

export interface FeeInvoice {
  id: string;
  studentName: string;
  grade: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'unpaid' | 'overdue';
  paymentDate?: string;
  category: string;
}

export interface ExamQuestion {
  id: number;
  text: string;
  options: string[];
  correctOptionIndex: number;
}

export interface OnlineExam {
  id: string;
  title: string;
  subject: string;
  durationMinutes: number;
  questions?: ExamQuestion[];
  dueDate: string;
  status: 'pending' | 'submitted' | 'expired';
  score?: number;
}

export interface CourseMaterial {
  id: string;
  title: string;
  subject: string;
  grade: string;
  teacherName: string;
  fileSize: string;
  fileType: 'pdf' | 'docx' | 'pptx' | 'xlsx' | 'zip';
  downloadCount: number;
  uploadDate: string;
}

export interface TimetableSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  timeSlot: string;
  subject: string;
  teacher: string;
  room: string;
  className: string;
}

export interface EducationalEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'exam' | 'holiday' | 'meeting' | 'sports' | 'cultural';
  audience: 'all' | 'teachers' | 'students' | 'parents';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'alert' | 'success';
}