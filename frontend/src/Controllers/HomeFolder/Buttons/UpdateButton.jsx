import { useSelector,useDispatch } from "react-redux"
import { ShowUpdateForm } from "../../../Redux_Toolkit/Slice/UpdateProductSlice"
import UpdateForm from "../Form/UpdateForm"
function UpdateButton({ProdutID}){
    // UpdateProductSlice is come from a store
    let {showForm,selectedProductId}=useSelector((state)=>state.UpdateProductSlice)
    let dispatch=useDispatch()
    
    let Showform=()=>{
        dispatch(ShowUpdateForm(ProdutID))
    console.log(ProdutID)
    }
    return(
        <div>
        <button onClick={Showform} className="border-2 py-2 px-5 mt-5 rounded-xl border-black text-black transition-all bg-blue-300 hover:bg-blue-400 duration-700  active:bg-blue-100 shadow-lg shadow-black">Update</button>
      
      {showForm ? selectedProductId === ProdutID && (
        <UpdateForm _id={ProdutID} />
      ):null}

    </div>
    )
}
export default UpdateButton 