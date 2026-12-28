import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { patientHttp } from "../../services/PatientService";

export const fetchPatients= createAsyncThunk('patients', async(_, {rejectWithValue})=>{
    try{
        return await patientHttp.getAll()
    }
    catch(err){
        console.log(err)
        return rejectWithValue(toError(err))
    }
});

export const fetchPatientById = createAsyncThunk('patient/fetchById', async (id, {rejectWithValue})=>{
    try{
        return await patientHttp.getById(id)
    }
    catch(err){
        console.error(err)
        rejectWithValue(toError(err))
    }
});

export const deletePatients = createAsyncThunk('patients/delete', async(id, {rejectWithValue})=>{
    try{
        await patientHttp.delete(id)
        return id;
    }
    catch(err){
        console.err(err)
        return rejectWithValue(err.response?.data?.message ||'Could not delete patient')
    }
});

export const updatePatients = createAsyncThunk('patients/update', async({id, data}, {rejectWithValue})=>{
    try{
        return await patientHttp.update(id, data)
    }
    catch(err){
        console.error(err)
        return rejectWithValue(err.response?.data?.message || {message: 'Could not update patient'} )
    }
});

export const insertPatients = createAsyncThunk('patients/insert', async(data, {rejectWithValue})=>{
    try{
        return await patientHttp.insert(data)
    }
    catch(err){
        return rejectWithValue(err.response?.data?.message || {message: 'Could not save the patient'})
    }
})

export const getPatientsByTheirOwnersID = createAsyncThunk(`patients/ownerID`, async({ownerId},{rejectWithValue})=>{
    try{
        return await patientHttp.getPatientsForUser(ownerId)
    }
    catch(err){
        console.error(err)
        return rejectWithValue(err.reponse?.data?.message  || {message: 'Could not fetch pets by owner ID'})
    }
})

const initialState = {items:[], status:"idle", error:null, detailStatus:'idle', detailError:null}


const patientSlice = createSlice({
    name:"patients",
    initialState:initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchPatients.pending, (state)=>{
            state.status='loading'
            state.error=null
        })
        builder.addCase(fetchPatients.fulfilled, (state, action)=>{
            state.items=action.payload
            state.status='succeeded'
            state.error=null
        })
        builder.addCase(fetchPatients.rejected, (state, action)=>{
            state.error=action.payload
            state.status='failed'
        })
        builder.addCase(fetchPatientById.pending, (state)=>{
            state.status='loading'
            state.error=null
        })
        builder.addCase(fetchPatientById.rejected, (state, action)=>{
            state.detailError=action.payload
            state.status='failed'
        })
        builder.addCase(fetchPatientById.fulfilled, (state, action)=>{
            state.status='succeeded'
            const index = state.items.findIndex(p=>p.id===action.payload.id)
            if(index===-1) state.items.push(action.payload)
            else state.items[index]=action.payload
        })
        builder.addCase(deletePatients.fulfilled, (state, action)=>{
            state.items=state.items.filter(p=>p.p.id!=action.payload)
        })
        builder.addCase(updatePatients.fulfilled, (state, action)=>{
            state.items = state.items.map(p=>p.id==action.payload.id ? action.payload:p)
        })
        builder.addCase(insertPatients.fulfilled, (state, action)=>{
            state.items.push(action.payload)
        })
        builder.addCase(getPatientsByTheirOwnersID.fulfilled, (state, action)=>{
            state.status='succeeded'
            state.items=action.payload
        })
        builder.addCase(getPatientsByTheirOwnersID.rejected, (state, action)=>{
            state.detailError=action.payload
            state.status='failed'
        })
        builder.addCase(getPatientsByTheirOwnersID.pending, (state)=>{
            state.status='loading'
            state.error=null
        })
    }
})

export default patientSlice.reducer
