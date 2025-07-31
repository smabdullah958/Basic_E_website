    import axios from "axios";
    import { createAsyncThunk } from "@reduxjs/toolkit";
import { ShowLogInButton } from "../Slice/LogOutSlice";
    

    let SignUpThunck=createAsyncThunk(
        "SignUp",
        async(UserData,{rejectWithValue,dispatch})=>{
            try{
            let response=await axios.post(`${import.meta.env.VITE_BACKEND_URL}/Controller/AuthController/SignUp`,UserData,{
                withCredentials:true
            });
            dispatch(ShowLogInButton())
            return {message:response.data,
            UserRole:response.data.UserRole
            }
        }
        catch(error){
            console.log(error)
        return rejectWithValue(error.response?.data?.message)
        }
    }
    )
    export default SignUpThunck