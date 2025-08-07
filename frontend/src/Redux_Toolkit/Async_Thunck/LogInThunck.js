import { ShowLogInButton } from "../Slice/LogOutSlice";

import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
// import { useDispatch } from "react-redux";

export let LogInThunck=createAsyncThunk(
    "/Login",
    async(FormState,{rejectWithValue,dispatch})=>{
        try{
            let response=await axios.post(`${import.meta.env.VITE_BACKEND_URL}/Controller/AuthController/LogIn`,FormState,{
                withCredentials:true
            })
        console.log(response.data)
        dispatch(ShowLogInButton() )
        console.log(response.data.UserRole)
        return {message:response.data,
            UserRole:response.data.UserRole
        }
    }
    catch(error){
        console.log("internall error bor");
       return rejectWithValue(error.response?.data?.message)
    }
}
)