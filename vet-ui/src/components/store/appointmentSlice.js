import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { appointmentHttp } from "../../services/AppointmentsService";
import { patientHttp } from "../../services/PatientService";


export const fetchAllAppointmentsByUserId = createAsyncThunk('appointments/fetchByPatient', async({id}, {rejectWithValue})=>{
    try{
        return await appointmentHttp.getAppointmentsByPatientId(id)
    }
    catch(err){
        console.error(err)
        return rejectWithValue(err.response?.data?.message ||'Could not fetch appointments by patient')
    }
});

export const insertAppointment = createAsyncThunk('appointments/create', async({data}, {rejectWithValue})=>{
    try{
        return await appointmentHttp.create(data)
    }
    catch(err){
        console.error(err)
        return rejectWithValue(err.response?.data?.message ||'Could not save appointment')
    }
});

export const deleteAppointment = createAsyncThunk('appointments/delete', async({id}, {rejectWithValue})=>{
    try{
        await appointmentHttp.deleteAppointment(id)
        return id;
    }
    catch(err){
        console.error(err)
        return rejectWithValue(err.response?.data?.message ||'Could not delete appointment')
    }
});

export const updateAppointmentStatus= createAsyncThunk('appointments/updateStatus', async({id, status}, {rejectWithValue})=>{
    try{
        return await appointmentHttp.updateStatus(id, status);
    }
    catch(err){
        console.error(err)
        return rejectWithValue(err.reponse?.data?.message||'Could not update the appointment')
    }
});

const initialState = {items: [], error:null, status:'idle'}

export const appointmentSlice = createSlice({
    name: "appointments",
    initialState:initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchAllAppointmentsByUserId.pending, (state)=>{
            state.status='loading'
            state.error=null
        })
        builder.addCase(fetchAllAppointmentsByUserId.rejected, (state, action)=>{
            state.status='failed'
            state.error=action.payload
        })
        builder.addCase(fetchAllAppointmentsByUserId.fulfilled, (state, action)=>{
            state.status='succeeded'
            state.items=action.payload
        })
        builder.addCase(insertAppointment.fulfilled, (state, action)=>{
            state.status='succeeded'
            const index = state.items.findIndex(p=>p.id===action.payload.id)
            if(index===-1) state.items.push(action.payload);
            else state.items[index] = action.payload
        })
        builder.addCase(deleteAppointment.fulfilled, (state, action)=>{
            state.status='succeeded'
            state.items=state.items.filter(p=>p.p.id!=action.payload)
        })
        builder.addCase(updateAppointmentStatus.fulfilled, (state, action)=>{
            state.items=state.items.map(a=>a.id===action.payload.id ?action.payload:a)
        })
    }
});

export default appointmentSlice.reducer