import LoginButton from "./Buttons/LoginButton"
import LogoutButton from  "./Buttons/LogoutButton"  
//to verify a user is login or not it is very improtant to check when we close a project and again repen than it is very importand 
import {verifyLogIn} from "../../Redux_Toolkit/Async_Thunck/CheckLoginThunck"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"


function HomeController(){
let dispatch=useDispatch()
// let {ShowLoginButton}=useSelector((state)=>state.LogOut)
useEffect(()=>{
    dispatch(verifyLogIn())
},[])

return(
    <>
    <div className="flex justify-end gap-5 mb-4 ">
<LogoutButton/> <LoginButton/>
    
    
    </div>
        <div>
            home route bro 
        </div>
    </>
    )
}
export default HomeController