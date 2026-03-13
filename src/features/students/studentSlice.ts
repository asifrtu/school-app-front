import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { StudentState, Student, CreateStudentInput, UpdateStudentInput } from './student.types'
import { studentApi } from './studentApi'

const initialState: StudentState = {
  students: [],
  selectedStudent: null,
  isLoading: false,
  error: null,
}

export const fetchStudents = createAsyncThunk<Student[]>(
  'students/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await studentApi.getAll()
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

export const fetchStudentById = createAsyncThunk<Student, string>(
  'students/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      return await studentApi.getById(id)
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

export const createStudent = createAsyncThunk<Student, CreateStudentInput>(
  'students/create',
  async (data, { rejectWithValue }) => {
    try {
      return await studentApi.create(data)
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

export const updateStudent = createAsyncThunk<Student, UpdateStudentInput>(
  'students/update',
  async (data, { rejectWithValue }) => {
    try {
      return await studentApi.update(data)
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

export const deleteStudent = createAsyncThunk<string, string>(
  'students/delete',
  async (id, { rejectWithValue }) => {
    try {
      await studentApi.delete(id)
      return id
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    clearSelectedStudent: (state) => {
      state.selectedStudent = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchStudents.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchStudents.fulfilled, (state, action: PayloadAction<Student[]>) => {
        state.isLoading = false
        state.students = action.payload
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Fetch by id
      .addCase(fetchStudentById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchStudentById.fulfilled, (state, action: PayloadAction<Student>) => {
        state.isLoading = false
        state.selectedStudent = action.payload
      })
      .addCase(fetchStudentById.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Create
      .addCase(createStudent.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(createStudent.fulfilled, (state, action: PayloadAction<Student>) => {
        state.isLoading = false
        state.students.push(action.payload)
      })
      .addCase(createStudent.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Update
      .addCase(updateStudent.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(updateStudent.fulfilled, (state, action: PayloadAction<Student>) => {
        state.isLoading = false
        const index = state.students.findIndex((s) => s.id === action.payload.id)
        if (index !== -1) {
          state.students[index] = action.payload
        }
        if (state.selectedStudent?.id === action.payload.id) {
          state.selectedStudent = action.payload
        }
      })
      .addCase(updateStudent.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Delete
      .addCase(deleteStudent.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(deleteStudent.fulfilled, (state, action: PayloadAction<string>) => {
        state.isLoading = false
        state.students = state.students.filter((s) => s.id !== action.payload)
      })
      .addCase(deleteStudent.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
  },
})

export const { clearSelectedStudent, clearError } = studentSlice.actions
export default studentSlice.reducer
