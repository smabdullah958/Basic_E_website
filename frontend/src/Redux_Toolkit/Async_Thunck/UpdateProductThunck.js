import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export let UpdateProductThunck=createAsyncThunk(
    "update",
    async({payload,_id})=>{
        try{
           
            let response = await axios.put(`http://localhost:5677/Controller/ProdController/UpdateProduct/${_id}`, payload);

            console.log(response.data.message)
            return response.data.message
        }
        catch(error){
            console.log("internal error ina  updateform",error)
            
        }
    }
)