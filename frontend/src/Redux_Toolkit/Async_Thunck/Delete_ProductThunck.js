import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export let DeleteProductThunck=createAsyncThunk(
    "DeleteProduct",
    async(_id)=>{
        try{
        let response =await axios.delete(`http://localhost:5677/Controller/ProdController/DeleteProduct?_id=${_id}`)

        console.log(response)
        return response.data
        }
        catch(error){
            console.log(error)
        }
    }
)