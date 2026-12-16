import { createSlice } from '@reduxjs/toolkit'

export const popupSlice = createSlice({
  name: 'popup',
  initialState: {
    employeePopup: false,
    deletePopup: false
  },
  reducers: {
    openEmployeePopup: (state, action) => {
      state.employeePopup = action.payload ?? true;
    },
    closeEmployeePopup: (state) => {
      state.employeePopup = false;
    },
    openDeletePopup: (state, action) => {
      state.deletePopup = action.payload ?? true;
    },
    closeDeletePopup: (state) => {
      state.deletePopup = false;
    }
  }
})

export const { openEmployeePopup, closeEmployeePopup, openDeletePopup, closeDeletePopup } =
  popupSlice.actions;

export default popupSlice.reducer;