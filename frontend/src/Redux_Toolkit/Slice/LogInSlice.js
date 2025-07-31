import { createSlice } from "@reduxjs/toolkit";
import { LogInThunck } from "../Async_Thunck/LogInThunck";

let LogInSlice=createSlice({
    name:"user",
     initialState:{

        Success:false,
        Loading:false,
        error:null,
        Message:false,
        UserRole:null
    },
reducers:{
     resetLogin:(state)=>{
         state.Success=false
         state.Loading=false
         state.error=null
         state.Message=false
         state.UserRole=null
        
     }
},
extraReducers:(builder)=>{
    builder
    .addCase(LogInThunck.fulfilled,(state,action)=>{
     
        state.Loading=false
        state.error=null
        state.Success=true
        state.Message=true
        state.UserRole=action.payload.UserRole //store role
    })
    .addCase(LogInThunck.pending,(state)=>{
        
        state.Loading=true
        state.error=null
        state.Success=false
        state.Message=false
    })
    .addCase(LogInThunck.rejected,(state,action)=>{
        
        state.Loading=false
        state.error=action.payload
        state.Success=false
        state.Message=false
    })
}
})


export let {resetLogin}=LogInSlice.actions
export default LogInSlice.reducer