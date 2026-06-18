import type { 
  User, 
  AttendanceRecord, 
  FeeInvoice, 
  OnlineExam, 
  CourseMaterial, 
  TimetableSlot, 
  EducationalEvent, 
  NotificationItem 
} from '../types';

// Default mock users corresponding to the role login options
export const MOCK_USERS: Record<string, User> = {
  admin: {
    id: 'u-1',
    name: 'Sarah Jenkins',
    email: 'admin@school.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120'
  },
  teacher: {
    id: 'u-2',
    name: 'Prof. David Miller',
    email: 'teacher@school.com',
    role: 'teacher',
    className: 'Grade 10-A',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
  },
  student: {
    id: 'u-3',
    name: 'Alex Miller',
    email: 'student@school.com',
    role: 'student',
    className: 'Grade 10-A',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120'
  },
  parent: {
    id: 'u-4',
    name: 'Robert Miller',
    email: 'parent@school.com',
    role: 'parent',
    childName: 'Alex Miller',
    childId: 'u-3',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120'
  }
};

// Attendance records for Teacher's class: Grade 10-A
export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { id: 'att-1', studentName: 'Alex Miller', status: 'present', date: '2026-06-18' },
  { id: 'att-2', studentName: 'Emily Watson', status: 'present', date: '2026-06-18' },
  { id: 'att-3', studentName: 'Michael Brown', status: 'absent', date: '2026-06-18' },
  { id: 'att-4', studentName: 'Sophia Martinez', status: 'late', date: '2026-06-18' },
  { id: 'att-5', studentName: 'Daniel Johnson', status: 'present', date: '2026-06-18' },
  { id: 'att-6', studentName: 'Olivia Davis', status: 'present', date: '2026-06-18' },
  { id: 'att-7', studentName: 'William Wilson', status: 'absent', date: '2026-06-18' },
  { id: 'att-8', studentName: 'Ava Taylor', status: 'present', date: '2026-06-18' }
];

// Fee Invoices for Admin and Parent views
export const MOCK_INVOICES: FeeInvoice[] = [
  { id: 'inv-101', studentName: 'Alex Miller', grade: 'Grade 10-A', amount: 1250, dueDate: '2026-06-25', status: 'unpaid', category: 'Quarterly Tuition' },
  { id: 'inv-102', studentName: 'Emily Watson', grade: 'Grade 10-A', amount: 1250, dueDate: '2026-06-10', status: 'paid', paymentDate: '2026-06-08', category: 'Quarterly Tuition' },
  { id: 'inv-103', studentName: 'Michael Brown', grade: 'Grade 10-A', amount: 350, dueDate: '2026-05-30', status: 'overdue', category: 'Science Lab Manual Fee' },
  { id: 'inv-104', studentName: 'Sophia Martinez', grade: 'Grade 10-A', amount: 1500, dueDate: '2026-06-15', status: 'paid', paymentDate: '2026-06-12', category: 'Cambridge Exam Registration' },
  { id: 'inv-105', studentName: 'Daniel Johnson', grade: 'Grade 10-B', amount: 1250, dueDate: '2026-06-25', status: 'unpaid', category: 'Quarterly Tuition' },
  { id: 'inv-106', studentName: 'Olivia Davis', grade: 'Grade 10-B', amount: 200, dueDate: '2026-06-30', status: 'unpaid', category: 'Annual Sports Kit' },
  { id: 'inv-107', studentName: 'William Wilson', grade: 'Grade 11-A', amount: 1400, dueDate: '2026-06-25', status: 'unpaid', category: 'Quarterly Tuition' },
  { id: 'inv-108', studentName: 'Ava Taylor', grade: 'Grade 11-B', amount: 1400, dueDate: '2026-06-05', status: 'paid', paymentDate: '2026-06-02', category: 'Quarterly Tuition' }
];

// Course Materials for Teachers/Students to view and upload
export const MOCK_MATERIALS: CourseMaterial[] = [
  {
    id: 'mat-1',
    title: 'Introduction to Calculus - Notes',
    subject: 'Mathematics',
    grade: 'Grade 10-A',
    teacherName: 'Prof. David Miller',
    fileSize: '4.2 MB',
    fileType: 'pdf',
    downloadCount: 42,
    uploadDate: '2026-06-10'
  },
  {
    id: 'mat-2',
    title: 'Electromagnetic Waves Presentation',
    subject: 'Physics',
    grade: 'Grade 10-A',
    teacherName: 'Dr. Helen Carter',
    fileSize: '12.8 MB',
    fileType: 'pptx',
    downloadCount: 29,
    uploadDate: '2026-06-12'
  },
  {
    id: 'mat-3',
    title: 'Organic Chemistry Lab Sheet 3',
    subject: 'Chemistry',
    grade: 'Grade 10-A',
    teacherName: 'Dr. Helen Carter',
    fileSize: '850 KB',
    fileType: 'docx',
    downloadCount: 51,
    uploadDate: '2026-06-14'
  },
  {
    id: 'mat-4',
    title: 'The Great Gatsby Study Guide',
    subject: 'English Lit.',
    grade: 'Grade 10-A',
    teacherName: 'Ms. Clara Davis',
    fileSize: '1.9 MB',
    fileType: 'pdf',
    downloadCount: 38,
    uploadDate: '2026-06-15'
  },
  {
    id: 'mat-5',
    title: 'World War II Historical Timeline',
    subject: 'History',
    grade: 'Grade 10-B',
    teacherName: 'Prof. Alan Turing',
    fileSize: '3.6 MB',
    fileType: 'pdf',
    downloadCount: 17,
    uploadDate: '2026-06-16'
  },
  {
    id: 'mat-6',
    title: 'Database Normalization Exercises',
    subject: 'Computer Sci.',
    grade: 'Grade 10-A',
    teacherName: 'Prof. David Miller',
    fileSize: '1.1 MB',
    fileType: 'zip',
    downloadCount: 22,
    uploadDate: '2026-06-17'
  }
];

// Online Exams for student dashboard / teacher creation
export const MOCK_EXAMS: OnlineExam[] = [
  {
    id: 'exam-1',
    title: 'Quadratic Equations Speed Quiz',
    subject: 'Mathematics',
    durationMinutes: 10,
    dueDate: '2026-06-25',
    status: 'pending',
    questions: [
      {
        id: 1,
        text: 'What are the roots of the quadratic equation x^2 - 5x + 6 = 0?',
        options: ['x = 2 and x = 3', 'x = -2 and x = -3', 'x = 1 and x = 6', 'x = -1 and x = -6'],
        correctOptionIndex: 0
      },
      {
        id: 2,
        text: 'In the quadratic formula ax^2 + bx + c = 0, what is the value of the discriminant?',
        options: ['b^2 + 4ac', 'b^2 - 4ac', '-b ± √d', '2a'],
        correctOptionIndex: 1
      },
      {
        id: 3,
        text: 'If a quadratic equation has a discriminant equal to 0, how many distinct real roots does it have?',
        options: ['Zero real roots', 'Two distinct real roots', 'Exactly one repeated real root', 'Infinitely many roots'],
        correctOptionIndex: 2
      },
      {
        id: 4,
        text: 'Select the coefficient a for the equation 3x^2 - 7x + 2 = 0.',
        options: ['-7', '2', '3', '0'],
        correctOptionIndex: 2
      },
      {
        id: 5,
        text: 'Which of the following forms is the standard form of a quadratic equation?',
        options: ['y = mx + c', 'ax^2 + bx + c = 0', 'a(x-h)^2 + k', '(x-r)(x-s) = y'],
        correctOptionIndex: 1
      }
    ]
  },
  {
    id: 'exam-2',
    title: 'Kinematics & Force Test',
    subject: 'Physics',
    durationMinutes: 15,
    dueDate: '2026-06-26',
    status: 'pending',
    questions: [
      {
        id: 1,
        text: 'Which Newton law represents the assertion: For every action, there is an equal and opposite reaction?',
        options: ['First Law', 'Second Law', 'Third Law', 'Law of Gravitation'],
        correctOptionIndex: 2
      },
      {
        id: 2,
        text: 'What is the standard unit of force in the SI system?',
        options: ['Joule', 'Pascal', 'Watt', 'Newton'],
        correctOptionIndex: 3
      },
      {
        id: 3,
        text: 'An object starts from rest and accelerates at 2 m/s^2. What is its velocity after 5 seconds?',
        options: ['2.5 m/s', '10 m/s', '25 m/s', '0.4 m/s'],
        correctOptionIndex: 1
      }
    ]
  },
  {
    id: 'exam-3',
    title: 'Verbal Aptitude & Phrasal Verbs',
    subject: 'English Lit.',
    durationMinutes: 5,
    dueDate: '2026-06-15',
    status: 'expired'
  }
];

// Timetable for Class 10-A (David Miller & Alex Miller)
export const MOCK_TIMETABLE: TimetableSlot[] = [
  // Monday
  { id: 'tt-1', day: 'Monday', timeSlot: '08:30 AM - 09:30 AM', subject: 'Mathematics', teacher: 'David Miller', room: 'Room 304', className: 'Grade 10-A' },
  { id: 'tt-2', day: 'Monday', timeSlot: '09:30 AM - 10:30 AM', subject: 'Physics', teacher: 'Helen Carter', room: 'Lab 2', className: 'Grade 10-A' },
  { id: 'tt-3', day: 'Monday', timeSlot: '11:00 AM - 12:00 PM', subject: 'English Lit.', teacher: 'Clara Davis', room: 'Room 102', className: 'Grade 10-A' },
  { id: 'tt-4', day: 'Monday', timeSlot: '12:00 PM - 01:00 PM', subject: 'Chemistry', teacher: 'Helen Carter', room: 'Lab 1', className: 'Grade 10-A' },

  // Tuesday
  { id: 'tt-5', day: 'Tuesday', timeSlot: '08:30 AM - 09:30 AM', subject: 'History', teacher: 'Alan Turing', room: 'Room 205', className: 'Grade 10-A' },
  { id: 'tt-6', day: 'Tuesday', timeSlot: '09:30 AM - 10:30 AM', subject: 'Mathematics', teacher: 'David Miller', room: 'Room 304', className: 'Grade 10-A' },
  { id: 'tt-7', day: 'Tuesday', timeSlot: '11:00 AM - 12:00 PM', subject: 'Computer Sci.', teacher: 'David Miller', room: 'Lab 4', className: 'Grade 10-A' },
  { id: 'tt-8', day: 'Tuesday', timeSlot: '01:00 PM - 02:00 PM', subject: 'Sports Practice', teacher: 'Coach Roberts', room: 'Main Gym', className: 'Grade 10-A' },

  // Wednesday
  { id: 'tt-9', day: 'Wednesday', timeSlot: '08:30 AM - 09:30 AM', subject: 'Physics', teacher: 'Helen Carter', room: 'Lab 2', className: 'Grade 10-A' },
  { id: 'tt-10', day: 'Wednesday', timeSlot: '09:30 AM - 10:30 AM', subject: 'Chemistry', teacher: 'Helen Carter', room: 'Lab 1', className: 'Grade 10-A' },
  { id: 'tt-11', day: 'Wednesday', timeSlot: '11:00 AM - 12:00 PM', subject: 'Mathematics', teacher: 'David Miller', room: 'Room 304', className: 'Grade 10-A' },
  { id: 'tt-12', day: 'Wednesday', timeSlot: '12:00 PM - 01:00 PM', subject: 'English Lit.', teacher: 'Clara Davis', room: 'Room 102', className: 'Grade 10-A' },

  // Thursday
  { id: 'tt-13', day: 'Thursday', timeSlot: '08:30 AM - 09:30 AM', subject: 'Computer Sci.', teacher: 'David Miller', room: 'Lab 4', className: 'Grade 10-A' },
  { id: 'tt-14', day: 'Thursday', timeSlot: '09:30 AM - 10:30 AM', subject: 'History', teacher: 'Alan Turing', room: 'Room 205', className: 'Grade 10-A' },
  { id: 'tt-15', day: 'Thursday', timeSlot: '11:00 AM - 12:00 PM', subject: 'Biology', teacher: 'Dr. Green', room: 'Room 302', className: 'Grade 10-A' },
  { id: 'tt-16', day: 'Thursday', timeSlot: '12:00 PM - 01:00 PM', subject: 'Counseling Class', teacher: 'Ms. Vance', room: 'Library Seminar', className: 'Grade 10-A' },

  // Friday
  { id: 'tt-17', day: 'Friday', timeSlot: '08:30 AM - 09:30 AM', subject: 'Biology', teacher: 'Dr. Green', room: 'Room 302', className: 'Grade 10-A' },
  { id: 'tt-18', day: 'Friday', timeSlot: '09:30 AM - 10:30 AM', subject: 'English Lit.', teacher: 'Clara Davis', room: 'Room 102', className: 'Grade 10-A' },
  { id: 'tt-19', day: 'Friday', timeSlot: '11:00 AM - 12:00 PM', subject: 'Music & Arts', teacher: 'Mr. Chopin', room: 'Auditorium', className: 'Grade 10-A' },
  { id: 'tt-20', day: 'Friday', timeSlot: '12:00 PM - 01:00 PM', subject: 'Mathematics Seminar', teacher: 'David Miller', room: 'Room 304', className: 'Grade 10-A' },

  // Saturday
  { id: 'tt-21', day: 'Saturday', timeSlot: '09:00 AM - 10:00 AM', subject: 'Extracurricular Club', teacher: 'Staff', room: 'Courtyard', className: 'Grade 10-A' },
  { id: 'tt-22', day: 'Saturday', timeSlot: '10:00 AM - 11:30 AM', subject: 'Weekly Assessment', teacher: 'David Miller', room: 'Asst Hall 1', className: 'Grade 10-A' }
];

// Calendar Events representing upcoming exams, meetings, events
export const MOCK_EVENTS: EducationalEvent[] = [
  { id: 'ev-1', title: 'Quadratic Equations Speed Quiz', description: 'Mandatory online quiz on quadratic equations for Grade 10-A.', date: '2026-06-25', type: 'exam', audience: 'students' },
  { id: 'ev-2', title: 'PTA General Meeting', description: 'Parent-Teacher Association session to review end-of-semester benchmarks and feedback.', date: '2026-06-24', type: 'meeting', audience: 'parents' },
  { id: 'ev-3', title: 'Teacher Training Workshop', description: 'Advanced digital classroom management syllabus review during the afternoon.', date: '2026-06-22', type: 'meeting', audience: 'teachers' },
  { id: 'ev-4', title: 'Annual Interschool Sports Day', description: 'Field and track championship at local municipal stadium. Classes suspended.', date: '2026-06-20', type: 'sports', audience: 'all' },
  { id: 'ev-5', title: 'Summer Cultural Fest', description: 'Talent show, music presentations, drama clubs exhibition, and arts auction.', date: '2026-06-29', type: 'cultural', audience: 'all' },
  { id: 'ev-6', title: 'Mid-Year Fee Settlement Deadline', description: 'Final date to clear pending quarterly fee structures without late surcharges.', date: '2026-06-25', type: 'holiday', audience: 'parents' }
];

// Initial Alerts and Notifications
export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  { id: 'notif-1', title: 'New Calculus Notes uploaded', message: 'Prof. David Miller shared "Introduction to Calculus - Notes" PDF resource.', time: '2 hours ago', read: false, type: 'info' },
  { id: 'notif-2', title: 'Upcoming PTA Meeting Reminder', message: 'The Mid-Term review parent-teacher meeting is scheduled for next Wednesday.', time: '5 hours ago', read: false, type: 'alert' },
  { id: 'notif-3', title: 'Tuition Fee Invoice generated', message: 'Invoice #inv-101 for $1250 is due by June 25th.', time: '1 day ago', read: false, type: 'info' },
  { id: 'notif-4', title: 'Maths Assignment marks released', message: 'Grade 10-A Unit 4 assessment feedback is visible on results dashboard.', time: '2 days ago', read: true, type: 'success' },
  { id: 'notif-5', title: 'Sports Day schedule modified', message: 'Sports Gala starting time moved up by thirty minutes to avoid afternoon heat.', time: '3 days ago', read: true, type: 'info' }
];
