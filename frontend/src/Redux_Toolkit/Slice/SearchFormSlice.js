import { createSlice } from "@reduxjs/toolkit";
import { searchFormThunck } from "../Async_Thunck/searchFormThucnk";

let SearchFormSlice=createSlice({
    name:"user",
    initialState:{
        Loading:false,
        Error:false,
        Success:false,
        Products:[]
    },
    reducers:{  
        ResetSearchForm:(state)=>{
            state.Loading=false
            state.Error=false
            state.Success=false
            state.Products=[]
        }
    },
    extraReducers:(builder)=>{
        builder
        .addCase(searchFormThunck.fulfilled,(state,action)=>{
            state.Loading=false
            state.Error=false   
            state.Success=true
            state.Products=action.payload
        })
        .addCase(searchFormThunck.pending,(state)=>{
            state.Loading=true
            state.Error=false
            state.Success=false
            state.Products=[]
        })
        .addCase(searchFormThunck.rejected,(state)=>{
            state.Loading=false
            state.Error=true
            state.Success=false
            state.Products=[]
        })
    }
})

export let {ResetSearchForm}=SearchFormSlice.actions

export default SearchFormSlice.reducer