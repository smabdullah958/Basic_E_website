import { useSelector,useDispatch } from "react-redux"
import { DisplayForm } from "../../../Redux_Toolkit/Slice/ButtonAndSignUpSlices"
import LoginForm from "../Form/LogInForm"

function LoginButton(){
//here the ButtonSLice is come froma  store bro
    let {ShowForm}=useSelector((state)=>state.ButtonAndSignUpSlice)

    // LogOutSlice is come froma store 
let {ShowLoginButton}=useSelector((state)=>state.LogOutSlice)


let dispatch=useDispatch()

    return(
        <div>
                <button className={`mr-5 border-2 py-2 px-1 rounded-xl border-black text-black transition-all bg-blue-300 hover:bg-blue-400 duration-700  active:bg-blue-100 shadow-lg shadow-black
                 ${ShowLoginButton?"opacity-0 bg-black":"opacity-100"}`}
                onClick={()=>dispatch(DisplayForm())}
                 disabled={ShowLoginButton}
                >
                Login
                </button>

            {
                ShowForm && <LoginForm/>
            }

        </div>
    )
}

export default LoginButton