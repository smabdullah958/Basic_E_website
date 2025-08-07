import { GetProductThunck } from "../Async_Thunck/GetProductsThunck";
import { createSlice } from "@reduxjs/toolkit";

let GetProductSlice=createSlice({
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
        .addCase(GetProductThunck.fulfilled,(state,action)=>{

            state.Success=true
            state.error=false
            state.Loading=false
            state.GetProduct=action.payload

        })
        
        .addCase(GetProductThunck.pending,(state)=>{

            state.Success=false
            state.error=false
            state.Loading=true
            state.GetProduct=[]

        })
        
        .addCase(GetProductThunck.rejected,(state)=>{

            state.Success=false
            state.error=true
            state.Loading=false
            state.GetProduct=[]

        })
    }

})

export default GetProductSlice.reducer