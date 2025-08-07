
import {useDispatch,useSelector } from "react-redux";
 import { HideForm } from "../../../Redux_Toolkit/Slice/ButtonAndSignUpSlices";
import { resetLogin } from "../../../Redux_Toolkit/Slice/LogInSlice";
 import { useEffect, useState } from "react";
import { Link, useNavigate,  } from "react-router-dom";
import { LogInThunck } from "../../../Redux_Toolkit/Async_Thunck/LogInThunck";

import { verifyLogIn } from "../../../Redux_Toolkit/Async_Thunck/CheckLoginThunck";

function LoginForm() {
//here the LogInSlice is come froma  store bro
  let {
        Success,
        Loading,
        error,
        Message,
      UserRole
      }=useSelector((state)=>state.LogInSlice)

    let dispatch=useDispatch()
let [FormState,SetFormState]=useState({
    Password:"",
    Email:""
})    

let handleFields=(e)=>{

    SetFormState((prev)=>({
        ...prev,
        [e.target.name]:e.target.value
    }))

}

let navigate=useNavigate()

let handlchange=()=>{
  dispatch(LogInThunck(FormState))
}

 useEffect(()=>{
   if(Success){
 setTimeout(() => {
  dispatch(HideForm())

  dispatch(resetLogin())
  
dispatch(verifyLogIn())
  
console.log(UserRole)
  
 }, 2000);
   }
 },[dispatch,Success])

  // useEffect(()=>{
  //  if(UserRole==="Admin"){
  //    navigate("/")
  //  }
  //  if(UserRole==="User"){
  //  navigate("/")
  //  }
  // },[UserRole,navigate])

 let disableForm=()=>{
dispatch(HideForm());
dispatch(resetLogin())
 }

  return (
    <div className="fixed inset -0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-2xl shadow-2xl w-[90%] max-w-md animate-fade-in">
        <button onClick={disableForm} className="text-blue-500 hover:text-blue-600">X</button>
        
        <h2 className="text-2xl font-bold mb-5 text-center text-blue-700">Login</h2>
        {/* here the error message is come froma  backend */}
        {error && <p className=" text-xl font-bold mb-6 text-center text-red-300">{error}</p>}
        
        {Message && <p className="text-blue-400 text-xl font-bold mb-5 text-center">Login is successfully</p>}

        <label className="block mb-2 text-sm font-semibold text-gray-700">Email</label>
        <input 
          type="email" 
          placeholder="email" 
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"

        value={FormState.Email}
        name="Email"
        onChange={handleFields}

        />

        <label className="block mb-2 text-sm font-semibold text-gray-700">Password</label>
        <input 
          type="password" 
          placeholder="Enter your email password" 
          className="w-full mb-6 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          
          value={FormState.Password}
          name="Password"
          onChange={handleFields}
        />
        
        <button 
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300 font-semibold" onClick={handlchange}
        >
          Login
        </button>
        <p className="m-5">if not account than
        <Link to="/SignUpForm" className="text-blue-500">
         create Account
        </Link></p>
      </div>
    </div>
  );
}

export default LoginForm;
