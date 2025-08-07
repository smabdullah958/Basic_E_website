import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export let ComingSoonProductsThunck=createAsyncThunk(
"get product",
 async()=>{
    try{
        let response=await axios.get("http://localhost:5677/Controller/ProdController/ComingSoon")
        console.log(response.data?.Product,response.data?.Product?.image)
        return response.data?.Product
    }
    catch(error){
        console.log("internal error in a get product thunk ",error)
    }
})