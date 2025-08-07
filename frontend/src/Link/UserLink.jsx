
import { Link, Outlet} from "react-router-dom"
import { HideForm } from "../Redux_Toolkit/Slice/ButtonAndSignUpSlices"
import { useDispatch } from "react-redux"


 function UserLinked(){
let dispatch=useDispatch()
    return(
     <>
     <div className=" sm:h-14  flex gap-5 bg-blue-200 h-10 justify-center items-center text-lg sm:text-xl  " >
 <Link to="/" onClick={()=>dispatch(HideForm())} className="hover:text-xl sm:hover:text-2xl hover:font-extrabold transition-all duration-1000">
 Home</Link>
 
 <Link to="/Contact" onClick={()=>dispatch(HideForm())} className="hover:text-xl sm:hover:text-2xl hover:font-extrabold transition-all duration-1000">
 Contact</Link>
 
 

     </div>
     <Outlet/>
     </>
     )
 }
 export default UserLinked
