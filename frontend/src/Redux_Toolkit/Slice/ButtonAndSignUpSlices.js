import {  createSlice } from "@reduxjs/toolkit";
import SignUpThunck from "../Async_Thunck/SignUpThunck";

let ButtonAndSignUpSlices=createSlice({
    name:"button",
    initialState:{
        ShowForm:false,

        Success:false,
        Loading:false,
            error:null,
        Message:false,
        UserRole:null
    },
    reducers:    {
        DisplayForm:(state)=>{
        state.ShowForm=true
    },
    HideForm:(state)=>{
        state.ShowForm=false
        state.Loading=false
        state.error=null
        state.Success=false
        state.Message=false
    },
    reset:(state)=>{
        state.ShowForm=false

        state.Loading=false
        state.error=null
        state.Success=false
    state.Message=false
    state.UserRole=null
    }
},

extraReducers:(builder)=>{
    builder
    .addCase(SignUpThunck.fulfilled,(state,action)=>{
     
        state.Loading=false
        state.error=false
        state.Success=true
        state.Message=true
        state.UserRole=action.payload.UserRole //store role bro 
    })
    .addCase(SignUpThunck.pending,(state)=>{
        
        state.Loading=true
        state.error=null
        state.Success=false
        state.Message=false
    })
    .addCase(SignUpThunck.rejected,(state,action)=>{
        
        state.Loading=false
        state.error=action.payload
        state.Success=false
        state.Message=false
    })
}
})

export let {DisplayForm,HideForm,reset}=ButtonAndSignUpSlices.actions


export default ButtonAndSignUpSlices.reducer