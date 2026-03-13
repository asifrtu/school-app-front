import type { Student, CreateStudentInput, UpdateStudentInput } from './student.types'

// Mock data
const mockStudents: Student[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@school.com',
    phone: '555-0101',
    dateOfBirth: '2010-05-15',
    gender: 'male',
    address: '123 Main St, City',
    enrollmentDate: '2023-09-01',
    grade: '10',
    section: 'A',
    parentName: 'Robert Smith',
    parentPhone: '555-0102',
    status: 'active',
  },
  {
    id: '2',
    firstName: 'Emma',
    lastName: 'Johnson',
    email: 'emma.johnson@school.com',
    phone: '555-0201',
    dateOfBirth: '2010-08-22',
    gender: 'female',
    address: '456 Oak Ave, City',
    enrollmentDate: '2023-09-01',
    grade: '10',
    section: 'A',
    parentName: 'Sarah Johnson',
    parentPhone: '555-0202',
    status: 'active',
  },
  {
    id: '3',
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'michael.brown@school.com',
    phone: '555-0301',
    dateOfBirth: '2011-02-10',
    gender: 'male',
    address: '789 Pine Rd, City',
    enrollmentDate: '2023-09-01',
    grade: '9',
    section: 'B',
    parentName: 'David Brown',
    parentPhone: '555-0302',
    status: 'active',
  },
  {
    id: '4',
    firstName: 'Sophia',
    lastName: 'Williams',
    email: 'sophia.williams@school.com',
    phone: '555-0401',
    dateOfBirth: '2009-11-30',
    gender: 'female',
    address: '321 Elm St, City',
    enrollmentDate: '2022-09-01',
    grade: '11',
    section: 'A',
    parentName: 'Jennifer Williams',
    parentPhone: '555-0402',
    status: 'active',
  },
]

let students = [...mockStudents]

export const studentApi = {
  getAll: async (): Promise<Student[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    return [...students]
  },

  getById: async (id: string): Promise<Student> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const student = students.find((s) => s.id === id)
    if (!student) {
      throw new Error('Student not found')
    }
    return student
  },

  create: async (data: CreateStudentInput): Promise<Student> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const newStudent: Student = {
      ...data,
      id: Date.now().toString(),
      enrollmentDate: new Date().toISOString().split('T')[0],
      status: 'active',
    }
    students.push(newStudent)
    return newStudent
  },

  update: async (data: UpdateStudentInput): Promise<Student> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const index = students.findIndex((s) => s.id === data.id)
    if (index === -1) {
      throw new Error('Student not found')
    }
    students[index] = { ...students[index], ...data }
    return students[index]
  },

  delete: async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const index = students.findIndex((s) => s.id === id)
    if (index === -1) {
      throw new Error('Student not found')
    }
    students = students.filter((s) => s.id !== id)
  },
}
