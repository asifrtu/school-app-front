export interface Teacher {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  gender: 'male' | 'female' | 'other'
  address: string
  hireDate: string
  subject: string
  qualification: string
  experience: number
  salary: number
  status: 'active' | 'inactive' | 'on-leave'
}

export interface TeacherState {
  teachers: Teacher[]
  selectedTeacher: Teacher | null
  isLoading: boolean
  error: string | null
}

export interface CreateTeacherInput {
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  gender: 'male' | 'female' | 'other'
  address: string
  subject: string
  qualification: string
  experience: number
  salary: number
}

export interface UpdateTeacherInput extends Partial<CreateTeacherInput> {
  id: string
}
