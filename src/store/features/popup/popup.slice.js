import { createSlice } from '@reduxjs/toolkit'

export const counterSlice = createSlice({
  name: 'employee',
  initialState: {
    employeePopup: false,
    deletePopup: false
  },
  reducers: {

  }
})

export const { } = counterSlice.actions

export default counterSlice.reducer