import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export let PostProductThunck=createAsyncThunk(
    "postthunk",
    async(formdata)=>{
        try{
            let response=await axios.post("http://localhost:5677/Controller/ProdController/add-product",formdata,
            )
            return response.data
        }
        catch(error){
            console.log("error ina  postproductthunck",error)
        }
    }
)