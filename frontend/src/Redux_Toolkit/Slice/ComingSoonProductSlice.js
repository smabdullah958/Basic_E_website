import { ComingSoonProductsThunck } from "../Async_Thunck/ComingProductsThunck";
import { createSlice } from "@reduxjs/toolkit";

let ComingSoonProductsSlice=createSlice({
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
        .addCase(ComingSoonProductsThunck.fulfilled,(state,action)=>{

            state.Success=true
            state.error=false
            state.Loading=false
            state.GetProduct=action.payload

        })
        
        .addCase(ComingSoonProductsThunck.pending,(state)=>{

            state.Success=false
            state.error=false
            state.Loading=true
            state.GetProduct=[]

        })
        
        .addCase(ComingSoonProductsThunck.rejected,(state)=>{

            state.Success=false
            state.error=true
            state.Loading=false
            state.GetProduct=[]

        })
    }

})

export default ComingSoonProductsSlice.reducer