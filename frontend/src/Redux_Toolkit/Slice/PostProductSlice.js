import { createSlice } from "@reduxjs/toolkit";
import { PostProductThunck } from "../Async_Thunck/PostProductThunck";

let PostProductSlice=createSlice({
    name:"postslice",
    initialState:{
        Loading:false,
        error:null,
        success:false
    },
    reducers:{
        reset:(state)=>{
        state.Loading=false
        state.error=null
        state.success=false
    }
},

    extraReducers:(builder)=>{
        builder
        .addCase(PostProductThunck.pending,(state)=>{
            state.Loading=true
            state.error=null
            state.success=false
        })
        .addCase(PostProductThunck.fulfilled,(state)=>{
            state.success=true
            state.error=null
            state.Loading=false
        })
        .addCase(PostProductThunck.rejected,(state)=>{
            state.success=false
            state.Loading=false
            state.error=true
        })
    }
})

export let {reset}=PostProductSlice.actions

export default PostProductSlice.reducer