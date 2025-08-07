import { createSlice } from "@reduxjs/toolkit";
import {verifyLogIn} from "../Async_Thunck/CheckLoginThunck";

let CheckLoginSlice=createSlice({
    name:"CheckLogin",
    initialState:{
        UserRole:null,
        success:null,
        Loading:false
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(verifyLogIn.pending,(state)=>{
            state.success=false
            state.Loading=true
        })
        .addCase(verifyLogIn.fulfilled,(state,action)=>{
            state.success=true
            state.UserRole=action.payload.UserRole
            state.Loading=false
        })
        .addCase(verifyLogIn.rejected,(state)=>{
            state.success=false
            state.UserRole=null
            state.Loading=false
        })
    }
})

export default CheckLoginSlice.reducer