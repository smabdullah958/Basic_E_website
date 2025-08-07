import {useDispatch,useSelector } from "react-redux"
import { LogOutThunck } from "../../../Redux_Toolkit/Async_Thunck/LogOutThunck"
import { useNavigate } from "react-router"
 import { verifyLogIn } from "../../../Redux_Toolkit/Async_Thunck/CheckLoginThunck"

function LogoutButton(){

    let navigate=useNavigate()
    
    let dispatch=useDispatch()
    
    let {ShowLoginButton,
      UserRole
    }=useSelector((state)=>state.LogOutSlice)

    let handleButton = async()=>{
        await dispatch(LogOutThunck())
       await dispatch(verifyLogIn()) //recheck login bro 
        // navigate("/")
        
        console.log(UserRole)
    }
    return(
        <div>
            <button className={`border-2 mr-3 py-2 px-1 rounded-xl border-black text-black  bg-blue-300 
             hover:bg-blue-400 transition-all duration-700  active:bg-blue-100 shadow-lg shadow-black 
             ${ShowLoginButton?"opacity-100":"opacity-0"}`}
              onClick={handleButton}
              disabled={!ShowLoginButton}
              >
            Logout</button>
        </div>
    )
}
export default LogoutButton    