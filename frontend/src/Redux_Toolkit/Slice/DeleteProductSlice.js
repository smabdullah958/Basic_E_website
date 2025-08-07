import { createSlice } from "@reduxjs/toolkit";

import {DeleteProductThunck} from "../Async_Thunck/Delete_ProductThunck";

let DeleteProductSlice=createSlice({
    name:"slice",
    initialState:{
        Success:false,
        Loading:false,
        error:false
    },
    reducers:{
        reset:(state)=>{
            state.Success=false
            state.error=false
            state.Loading=false
        }
    },
    extraReducers:(builder)=>{
        builder
        .addCase(DeleteProductThunck.fulfilled,(state)=>{
            state.Success=true
            state.error=false
            state.Loading=false
        })
          .addCase(DeleteProductThunck.pending,(state)=>{
            state.Success=false
            state.error=false
            state.Loading=true
        })
          .addCase(DeleteProductThunck.rejected,(state)=>{
            state.Success=false
            state.error=true
            state.Loading=false
        })
    }
})

export let {reset} = DeleteProductSlice.actions

export default DeleteProductSlice.reducer