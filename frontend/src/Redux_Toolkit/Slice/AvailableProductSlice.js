import { AvailableProductsThunck } from "../Async_Thunck/AvailableProductsThunck";
import { createSlice } from "@reduxjs/toolkit";

let AvailableProductsSlice=createSlice({
    name:"slice",
    initialState:{
        Success:null,
        error:null,
        Loading:null,
        GetProduct:[]
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(AvailableProductsThunck.fulfilled,(state,action)=>{

            state.Success=true
            state.error=false
            state.Loading=false
            state.GetProduct=action.payload

        })
        
        .addCase(AvailableProductsThunck.pending,(state)=>{

            state.Success=false
            state.error=false
            state.Loading=true
            state.GetProduct=[]

        })
        
        .addCase(AvailableProductsThunck.rejected,(state)=>{

            state.Success=false
            state.error=true
            state.Loading=false
            state.GetProduct=[]

        })
    }

})

export default AvailableProductsSlice.reducer