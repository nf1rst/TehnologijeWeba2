import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ownerHttp } from "../../services/OwnerService";

export const fetchAllOwners = createAsyncThunk('owners/all', async(_, {rejectWithValue})=>{
    try{
        return await ownerHttp.getAll()
    }
    catch(err){
        console.error(err)
        return rejectWithValue(err.response?.data?.message ||'Could not fetch owners')
    }
})

const initialState = {items: [], status: 'idle', error:null}

const ownerSlice = createSlice({
    name: "owners",
    initialState: initialState,
    extraReducers:(builder)=>{
        builder.addCase(fetchAllOwners.pending, (state)=>{
            state.status='loading'
            state.errors=null
        })
        builder.addCase(fetchAllOwners.rejected, (state, action)=>{
            state.status='failed'
            state.errors=action.payload
        })
        builder.addCase(fetchAllOwners.fulfilled, (state, action)=>{
            state.errors=null
            state.items=action.payload
            state.status='succeeded'
        })
    }
})

export default ownerSlice.reducer