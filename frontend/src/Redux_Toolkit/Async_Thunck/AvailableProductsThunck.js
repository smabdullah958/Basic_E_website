import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export let AvailableProductsThunck=createAsyncThunk(
"getproduct",
 async()=>{
    try{
        let response=await axios.get("http://localhost:5677/Controller/ProdController/Available")
        console.log(response.data?.AvailableProduct)
        return response.data?.AvailableProduct
    }
    catch(error){
        console.log("internal error in a get product thunk ",error)
    }
})