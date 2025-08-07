import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export let GetProductThunck=createAsyncThunk(
"get product",
 async()=>{
    try{
        let response=await axios.get("http://localhost:5677/Controller/ProdController/get-products")
        console.log(response.data?.Products,response.data?.Products?.image)
        return response.data?.Products
    }
    catch(error){
        console.log("internal error in a get product thunk ",error)
    }
})