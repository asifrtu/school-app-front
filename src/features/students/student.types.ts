export interface Student {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  gender: 'male' | 'female' | 'other'
  address: string
  enrollmentDate: string
  grade: string
  section: string
  parentName: string
  parentPhone: string
  status: 'active' | 'inactive' | 'graduated'
}

export interface StudentState {
  students: Student[]
  selectedStudent: Student | null
  isLoading: boolean
  error: string | null
}

export interface CreateStudentInput {
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  gender: 'male' | 'female' | 'other'
  address: string
  grade: string
  section: string
  parentName: string
  parentPhone: string
}

export interface UpdateStudentInput extends Partial<CreateStudentInput> {
  id: string
}
