import {useDispatch,useSelector } from "react-redux"
import { DeleteProductThunck } from "../../../Redux_Toolkit/Async_Thunck/Delete_ProductThunck"
import {GetProductThunck} from "../../../Redux_Toolkit/Async_Thunck/GetProductsThunck"
import { ComingSoonProductsThunck} from "../../../Redux_Toolkit/Async_Thunck/ComingProductsThunck"

import { useEffect } from "react"

import { reset } from "../../../Redux_Toolkit/Slice/DeleteProductSlice"
import { useNavigate } from "react-router"


function DeleteButton({ProdutID}){
    let dispatch=useDispatch()

    let navigate=useNavigate()
    
    // GetProductSlice is come froma a store
     let {Success}=useSelector((state)=>state.DeleteProductSlice)
    //  let {UserRole}=useSelector((state)=>state.CheckLoginSlice)
// console.log(GetProduct)
    let Deletefunction=()=>{
        dispatch(DeleteProductThunck(ProdutID))
    }
    useEffect(()=>{
    if(Success){
        setTimeout(() => {
            
             dispatch(GetProductThunck())
             dispatch( ComingSoonProductsThunck())
            navigate("/")
             dispatch(reset()) //reset all teh state after the refetch    
                   
        }, 1000);
    }
},[dispatch,Success])

    

    return(
        <button onClick={Deletefunction} className="border-2 py-2 px-5 mt-5 rounded-xl border-black text-black transition-all bg-blue-300 hover:bg-blue-400 duration-700  active:bg-blue-100 shadow-lg shadow-black">Delete</button>
    )
}
export default DeleteButton 