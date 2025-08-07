import { createSlice } from "@reduxjs/toolkit";
import { LogOutThunck } from "../Async_Thunck/LogOutThunck";

let LogOutSlice=createSlice({
    name:"logout",
    initialState:{
        error:null,
        Loading:false,
        // ShowButton:false
         ShowLoginButton:false,
         UserRole:null,
         Success:null

    },

    //show logout button
     reducers:{
         ShowLogInButton:(state)=>{
             state.ShowLoginButton=true
         },

     },
    extraReducers:(builder)=>{
        builder
        .addCase(LogOutThunck.fulfilled,(state)=>{
            state.Loading=false
            state.error=null
            state.ShowButton=false
            state.ShowLoginButton=false
            state.UserRole=null
            state.Success=true
        })
        .addCase(LogOutThunck.pending,(state)=>{
            state.Loading=true
            state.error=null
            state.ShowButton=true
             state.Success=false
        })
        .addCase(LogOutThunck.rejected,(state,action)=>{
            state.Loading=false
            state.error=action.payload
            state.ShowButton=true
            state.Success=false
        })
    }
})
export let {ShowLogInButton }=LogOutSlice.actions 

export default LogOutSlice.reducer;