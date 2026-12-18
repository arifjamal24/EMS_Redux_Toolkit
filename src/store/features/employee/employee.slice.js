import { createSlice } from '@reduxjs/toolkit';
import { deleteEmployee, getEmployees, postEmployee, updateEmployee } from './employee.thunk';

const initialState = {
    employees: [],
    loading: false,
    error: null,
}

const employeeSlice = createSlice({
    name: 'employee',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // get employees all cases
        builder.addCase(getEmployees.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        builder.addCase(getEmployees.fulfilled, (state, action) => {
            state.employees = action.payload;
            state.loading = false;
        })
        builder.addCase(getEmployees.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload
        })

        // post employees all cases
        builder.addCase(postEmployee.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        builder.addCase(postEmployee.fulfilled, (state) => {
            state.loading = false;
        })
        builder.addCase(postEmployee.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload
        })

        // update employees all cases
        builder.addCase(updateEmployee.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        builder.addCase(updateEmployee.fulfilled, (state) => {
            state.loading = false;
        })
        builder.addCase(updateEmployee.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload
        })

        // delete employees all cases
        builder.addCase(deleteEmployee.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        builder.addCase(deleteEmployee.fulfilled, (state) => {
            state.loading = false;
        })
        builder.addCase(deleteEmployee.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload
        })
    }
})

export const { } = employeeSlice.actions;
export default employeeSlice.reducer