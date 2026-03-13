import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { TeacherState, Teacher, CreateTeacherInput, UpdateTeacherInput } from './teacher.types'
import { teacherApi } from './teacherApi'

const initialState: TeacherState = {
  teachers: [],
  selectedTeacher: null,
  isLoading: false,
  error: null,
}

export const fetchTeachers = createAsyncThunk<Teacher[]>(
  'teachers/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await teacherApi.getAll()
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

export const fetchTeacherById = createAsyncThunk<Teacher, string>(
  'teachers/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      return await teacherApi.getById(id)
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

export const createTeacher = createAsyncThunk<Teacher, CreateTeacherInput>(
  'teachers/create',
  async (data, { rejectWithValue }) => {
    try {
      return await teacherApi.create(data)
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

export const updateTeacher = createAsyncThunk<Teacher, UpdateTeacherInput>(
  'teachers/update',
  async (data, { rejectWithValue }) => {
    try {
      return await teacherApi.update(data)
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

export const deleteTeacher = createAsyncThunk<string, string>(
  'teachers/delete',
  async (id, { rejectWithValue }) => {
    try {
      await teacherApi.delete(id)
      return id
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

const teacherSlice = createSlice({
  name: 'teachers',
  initialState,
  reducers: {
    clearSelectedTeacher: (state) => {
      state.selectedTeacher = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchTeachers.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTeachers.fulfilled, (state, action: PayloadAction<Teacher[]>) => {
        state.isLoading = false
        state.teachers = action.payload
      })
      .addCase(fetchTeachers.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Fetch by id
      .addCase(fetchTeacherById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTeacherById.fulfilled, (state, action: PayloadAction<Teacher>) => {
        state.isLoading = false
        state.selectedTeacher = action.payload
      })
      .addCase(fetchTeacherById.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Create
      .addCase(createTeacher.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(createTeacher.fulfilled, (state, action: PayloadAction<Teacher>) => {
        state.isLoading = false
        state.teachers.push(action.payload)
      })
      .addCase(createTeacher.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Update
      .addCase(updateTeacher.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(updateTeacher.fulfilled, (state, action: PayloadAction<Teacher>) => {
        state.isLoading = false
        const index = state.teachers.findIndex((t) => t.id === action.payload.id)
        if (index !== -1) {
          state.teachers[index] = action.payload
        }
        if (state.selectedTeacher?.id === action.payload.id) {
          state.selectedTeacher = action.payload
        }
      })
      .addCase(updateTeacher.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Delete
      .addCase(deleteTeacher.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(deleteTeacher.fulfilled, (state, action: PayloadAction<string>) => {
        state.isLoading = false
        state.teachers = state.teachers.filter((t) => t.id !== action.payload)
      })
      .addCase(deleteTeacher.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
  },
})

export const { clearSelectedTeacher, clearError } = teacherSlice.actions
export default teacherSlice.reducer
