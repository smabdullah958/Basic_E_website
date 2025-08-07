import Spinner from "../../../../../../CRM/Mini_CRM/CRM/src/Spinner";
import { useSelector,useDispatch } from "react-redux";
import SignUpThunck from "../../../Redux_Toolkit/Async_Thunck/SignUpThunck"


import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import {useEffect } from "react";
import { useNavigate } from "react-router";
import { HideForm,reset } from "../../../Redux_Toolkit/Slice/ButtonAndSignUpSlices";
import { verifyLogIn } from "../../../Redux_Toolkit/Async_Thunck/CheckLoginThunck";

let Validations=yup.object({
    Name:yup.string().required("Name is required"),
    Email:yup.string().required("Email is required").email("must be email"),
    Password:yup.string().required("password is require").min(5,"must be at least 5 character"),
    Gender:yup.string().required("gender is required")
    .oneOf(["Male", "Female"], "Gender must be either Male or Female"),
    Role:yup.string().required("Role is required")
    .oneOf(["User", "Admin"], "Role must be either Admin or User")
})


function SignUpForm() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(Validations)
  });


let dispatch=useDispatch();
//here the ButtonAndSignUpSlice is come from a slice
let {
  Loading,
  error,
  Success,
  Message,
  UserRole}=useSelector((state)=>state.ButtonAndSignUpSlice)


let navigate=useNavigate()

let submit=(UserData)=>{
console.log(UserData,UserRole)
  dispatch(SignUpThunck(UserData));
  
}
useEffect(()=>{
    if(Success){
   
    setTimeout(() => {
      
   dispatch(HideForm()) 
  
   dispatch(reset())
   dispatch(verifyLogIn())   
   navigate("/")
console.log(UserRole)

  }, 2000);
    }
},[Success,navigate,dispatch])


  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 px-4">
      <form
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md animate-fade-in mt-3"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
          Sign Up
        </h2>

        <h1>{error &&<p className=" text-xl font-bold mb-6 text-center text-red-300">
        {error}</p>}</h1>


        <h1>{Message &&<p className=" text-xl font-bold mb-6 text-center text-blue-300">
        Account is created</p>}</h1>

        <div className="mb-4">
        <p className="text-red-500 mb-1">{errors.Name?.message}</p>
          <label className="block mb-1 font-medium text-gray-700">Name</label>
          <input
            {...register("Name")} 
            placeholder="Your name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
         
        </div>

        <div className="mb-4">
                <p className="text-red-500 mb-1">{errors.Email?.message}</p>

          <label className="block mb-1 font-medium text-gray-700">Email</label>
          <input
            type="email"
            {...register("Email")}
            placeholder="your@email.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
         
        </div>

        <div className="mb-4">
                <p className="text-red-500 mb-1">{errors.Password?.message}</p>

          <label className="block mb-1 font-medium text-gray-700">Password</label>
          <input
            type="password"
            {...register("Password")}
            placeholder="••••••••"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        <div className="mb-4">
                <p className="text-red-500 mb-1">{errors.Gender?.message}</p>

          <span className="block mb-1 font-medium text-gray-700">Gender</span>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="Male"
                {...register("Gender")}
              />
              Male
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="Female"
                {...register("Gender")}
              />
              Female
            </label>
          </div>
                 </div>


        <div className="mb-4">
                <p className="text-red-500 mb-1">{errors.Role?.message}</p>

          <span className="block mb-1 font-medium text-gray-700">Role</span>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="User"
                {...register("Role")}
              />
              User
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="Admin"
                {...register("Role")}
              />
              Admin
            </label>
          </div>
                 </div>



        <button

          onClick={handleSubmit(submit)}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300 font-semibold"
          disabled={Loading}
        >
          {Loading?<span><Spinner/></span>:<span>SignUp</span>}
        </button>
      </form>
    </div>
  );
}

export default SignUpForm;
