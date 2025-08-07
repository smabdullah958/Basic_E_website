import LoginButton from "./Buttons/LoginButton"
import LogoutButton from  "./Buttons/LogoutButton"  
//to verify a user is login or not it is very improtant to check when we close a project and again repen than it is very importand 
import {verifyLogIn} from "../../Redux_Toolkit/Async_Thunck/CheckLoginThunck"
import { useDispatch} from "react-redux"
import { useEffect } from "react"

// import { GetProductThunck } from "../../Redux_Toolkit/Async_Thunck/GetProductsThunck"
import Coming_Product from "./ComingProducts"

import AvailableProducts from "./availableProducts"

function HomeController(){
let dispatch=useDispatch()

useEffect(()=>{
    dispatch(verifyLogIn())
},[])

return(
    <div className="overflow-y-hidden bg-gradient-to-br from-white to-blue-100 ">
    <div className="flex justify-end gap-5    ">
    <LoginButton/>
        <LogoutButton/>
   
   
    
    
    </div>
<AvailableProducts/>


<Coming_Product/>


</div>
    )
}
export default HomeController