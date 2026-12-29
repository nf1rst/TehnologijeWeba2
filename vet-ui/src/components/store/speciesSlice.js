import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { speciesHttp } from "../../services/SpeciesService";


export const fetchSpecies = createAsyncThunk('species/fetchAll', async(_, {rejectWithValue})=>{
    try{
        return await speciesHttp.getAll()
    }
    catch(err){
        console.error(err)
        return rejectWithValue(err.response?.data?.message || 'Could not load species')
    }
});

export const insertSpecies = createAsyncThunk('species/insert', async({data}, {rejectWithValue})=>{
    try{
        return await speciesHttp.insert(data)
    }
    catch(err){
        console.log(err)
        return rejectWithValue(err.response?.data?.message||'Could not save species')
    }
});

export const deleteSpecies = createAsyncThunk('species/delete', async(id, {rejectWithValue})=>{
    try{
        await speciesHttp.delete(id)
        return id
    }
    catch(err){
        console.err(err)
        return rejectWithValue(err.response?.data?.message ||'Could not delete species')
    }
});

const initialState = {items: [], status:'idle', error:null}

const speciesSlice = createSlice({
    name:"species",
    initialState: initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchSpecies.pending, (state)=>{
            state.status='loading',
            state.error=null
        })
        builder.addCase(fetchSpecies.fulfilled, (state, action)=>{
            state.status='succeeded',
            state.items=action.payload
        })
        builder.addCase(fetchSpecies.rejected, (state, action)=>{
            state.status='failed',
            state.error=action.payload
        })
        builder.addCase(insertSpecies.fulfilled, (state, action)=>{
            state.status('succeeded')
            state.items.push(action.payload)
        })
        builder.addCase(deleteSpecies.fulfilled, (state, action)=>{
            state.status='succeeded'
            state.items=state.items.filter(p=>p.p.id!=action.payload)
        })
    }
});

export default speciesSlice.reducer