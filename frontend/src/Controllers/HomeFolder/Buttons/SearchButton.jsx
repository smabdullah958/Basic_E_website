import { useSelector,useDispatch } from "react-redux"
import { DisplayForm,HideForm } from "../../../Redux_Toolkit/Slice/ButtonAndSignUpSlices"
import SearchForm from "../Form/SearchForm"
let SearchButton=()=>{
    let {ShowForm}=useSelector((state)=>state.ButtonAndSignUpSlice)
let dispatch=useDispatch()
    let showbutton=()=>{
        dispatch(DisplayForm())
    }

    return( 
        <div>
        <button onClick={showbutton} className="bg-blue-300 text-white rounded-full ml-5 mt-2">
                <img src="../../../../icons8-search-48.png" className="size-8 sm:size-10"/>
        </button>
        {ShowForm&&<SearchForm/>}
        </div>
    )
}
export default SearchButton