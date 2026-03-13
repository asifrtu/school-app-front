import { z } from 'zod'

export const teacherSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(6, 'Please enter a valid phone number'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.enum(['male', 'female', 'other']),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  subject: z.string().min(2, 'Subject must be at least 2 characters'),
  qualification: z.string().min(2, 'Qualification is required'),
  experience: z.number().min(0, 'Experience cannot be negative'),
  salary: z.number().min(0, 'Salary cannot be negative'),
})
