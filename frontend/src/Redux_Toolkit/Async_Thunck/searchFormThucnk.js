import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export let searchFormThunck=createAsyncThunk(
    "Thunck",
    async(Search)=>{
        try{
            let response=await axios.get("http://localhost:5677/Controller/ProdController/FindByAnyFields",{
                params:Search
            })
            return response.data.findClient
        }
        catch(error){   
            console.log("internal error in a searchformthunck",error)
        }
    }
)