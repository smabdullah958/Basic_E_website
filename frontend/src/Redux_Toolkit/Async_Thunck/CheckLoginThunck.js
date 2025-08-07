//  //this file is used to check that user is login or not if a we close a project than reopen 

import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

import { ShowLogInButton } from "../Slice/LogOutSlice";

export let verifyLogIn=createAsyncThunk(
    "verifylogin",
    async(_,{rejectWithValue,dispatch})=>{
    try{
        let response=await axios.get(`${import.meta.env.VITE_BACKEND_URL}/Controller/AuthController/verifyLogin`,
            {
            withCredentials:true
        })
        if(response.data?.message==="decode successfully"||response.data?.Login===true){
            dispatch(ShowLogInButton())
        }
return {message:response.data,
    UserRole:response.data.UserRole
    }    
}
    catch(error){
        console.log("internal error ina  check login thucnk bro ",error)
        return rejectWithValue(error.response?.data?.message);
    }
    }
)