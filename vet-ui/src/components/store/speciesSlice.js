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
    }
});

export default speciesSlice.reducer