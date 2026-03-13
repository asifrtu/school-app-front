import type { Teacher, CreateTeacherInput, UpdateTeacherInput } from './teacher.types'

// Mock data
const mockTeachers: Teacher[] = [
  {
    id: '1',
    firstName: 'Dr. Sarah',
    lastName: 'Anderson',
    email: 'sarah.anderson@school.com',
    phone: '555-1001',
    dateOfBirth: '1985-03-12',
    gender: 'female',
    address: '100 Faculty Lane, City',
    hireDate: '2018-08-01',
    subject: 'Mathematics',
    qualification: 'Ph.D. in Mathematics',
    experience: 8,
    salary: 65000,
    status: 'active',
  },
  {
    id: '2',
    firstName: 'Prof. James',
    lastName: 'Wilson',
    email: 'james.wilson@school.com',
    phone: '555-1002',
    dateOfBirth: '1980-07-25',
    gender: 'male',
    address: '200 Teacher St, City',
    hireDate: '2015-09-01',
    subject: 'Physics',
    qualification: 'M.Sc. in Physics',
    experience: 12,
    salary: 72000,
    status: 'active',
  },
  {
    id: '3',
    firstName: 'Ms. Emily',
    lastName: 'Davis',
    email: 'emily.davis@school.com',
    phone: '555-1003',
    dateOfBirth: '1990-11-08',
    gender: 'female',
    address: '300 Education Ave, City',
    hireDate: '2020-01-15',
    subject: 'English Literature',
    qualification: 'M.A. in English',
    experience: 5,
    salary: 55000,
    status: 'active',
  },
  {
    id: '4',
    firstName: 'Mr. Robert',
    lastName: 'Miller',
    email: 'robert.miller@school.com',
    phone: '555-1004',
    dateOfBirth: '1978-05-20',
    gender: 'male',
    address: '400 School Rd, City',
    hireDate: '2010-08-01',
    subject: 'History',
    qualification: 'Ph.D. in History',
    experience: 15,
    salary: 78000,
    status: 'on-leave',
  },
]

let teachers = [...mockTeachers]

export const teacherApi = {
  getAll: async (): Promise<Teacher[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    return [...teachers]
  },

  getById: async (id: string): Promise<Teacher> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const teacher = teachers.find((t) => t.id === id)
    if (!teacher) {
      throw new Error('Teacher not found')
    }
    return teacher
  },

  create: async (data: CreateTeacherInput): Promise<Teacher> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const newTeacher: Teacher = {
      ...data,
      id: Date.now().toString(),
      hireDate: new Date().toISOString().split('T')[0],
      status: 'active',
    }
    teachers.push(newTeacher)
    return newTeacher
  },

  update: async (data: UpdateTeacherInput): Promise<Teacher> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const index = teachers.findIndex((t) => t.id === data.id)
    if (index === -1) {
      throw new Error('Teacher not found')
    }
    teachers[index] = { ...teachers[index], ...data }
    return teachers[index]
  },

  delete: async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const index = teachers.findIndex((t) => t.id === id)
    if (index === -1) {
      throw new Error('Teacher not found')
    }
    teachers = teachers.filter((t) => t.id !== id)
  },
}
