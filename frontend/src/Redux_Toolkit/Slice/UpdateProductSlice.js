import { createSlice } from "@reduxjs/toolkit";
import { UpdateProductThunck } from "../Async_Thunck/UpdateProductThunck";

let UpdateProductSlice=createSlice({
    name:"update",
    initialState:{
        error:false,
        Success:false,
        Loading:false,
        showForm:false,
        selectedProductId: null,
    },
    reducers:{
        resetUpdateForm:(state)=>{
            state.error=false
            state.Loading=false
            state.Success=false
            state.showForm = false;
            state.selectedProductId = null;

        },
        ShowUpdateForm:(state,action)=>{
                  state.showForm = true;
           state.selectedProductId = action.payload;

    }
    },
    extraReducers:(builder)=>{
        builder.addCase(UpdateProductThunck.pending,(state)=>{
            state.error=false
            state.Loading=true
            state.Success=false
        })
        .addCase(UpdateProductThunck.rejected,(state)=>{
            state.error=true
            state.Loading=false
            state.Success=false
        })
        .addCase(UpdateProductThunck.fulfilled,(state)=>{
            state.error=false
            state.Loading=false
            state.Success=true
        })
    }
})

export let {resetUpdateForm,ShowUpdateForm}=UpdateProductSlice.actions

export default UpdateProductSlice.reducer