export const APP_NAME = 'School Management System'

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  STUDENTS: '/students',
  STUDENT_DETAILS: '/students/:id',
  TEACHERS: '/teachers',
  EXAMS: '/exams',
  GRADES: '/grades',
  ATTENDANCE: '/attendance',
  FEES: '/fees',
} as const

export const GRADES = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] as const

export const SECTIONS = ['A', 'B', 'C', 'D'] as const

export const GENDERS = ['male', 'female', 'other'] as const

export const STUDENT_STATUSES = ['active', 'inactive', 'graduated'] as const

export const TEACHER_STATUSES = ['active', 'inactive', 'on-leave'] as const

export const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'History',
  'Geography',
  'Computer Science',
  'Art',
  'Music',
  'Physical Education',
] as const

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  LIMITS: [10, 25, 50, 100],
} as const
