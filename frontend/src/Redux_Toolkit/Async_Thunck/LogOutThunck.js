import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { HideForm } from "../Slice/ButtonAndSignUpSlices";

export let LogOutThunck=createAsyncThunk(
    "LogOut",
    async(_,{rejectWithValue})=>{
        try{
            let response=await axios.get(`${import.meta.env.VITE_BACKEND_URL}/Controller/AuthController/LogOut`,{withCredentials: true})
           console.log(response.data)
           console.log("logout is working bro ")
            return {message:response.data,
                UserRole:null
            }
        }
        catch(error){
            console.log("logout errror",error)
            return rejectWithValue(error.response?.data?.message)
        }
    }
)