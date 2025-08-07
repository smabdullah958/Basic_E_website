import {ResetSearchForm} from "../../../Redux_Toolkit/Slice/SearchFormSlice"


import { useEffect, useState } from "react"
import { useDispatch,useSelector } from "react-redux"

import { HideForm} from "../../../Redux_Toolkit/Slice/ButtonAndSignUpSlices"
import { searchFormThunck } from "../../../Redux_Toolkit/Async_Thunck/searchFormThucnk"

let SearchForm = () => {
//SearchFormSlice is come from a store
    let {Success,Products}=useSelector((state)=>state.SearchFormSlice)

    let dispatch=useDispatch()

    let [Search, SetSearch] = useState({
        ProductName: "",
        Price: "",
        Category: ""
    })

    let handleChange = (e) => {
        SetSearch((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
}

     useEffect(()=>{
         if(Success){
             console.log("data",Products)
         }
     },[Success])

    let HandleClick=(e)=>{
            e.preventDefault();
                dispatch(searchFormThunck(Search))
                console.log(Search)
                console.log(dispatch(searchFormThunck(Search)))

        }

    return (
        <div className="w-60 h-full fixed top-0  left-0 bg-blue-200 p-4 shadow-md">
            <form className="space-y-4" >
                <button className="text-blue-700 text-3xl" 
                onClick={()=>{dispatch(HideForm())
                dispatch(ResetSearchForm())
                }}>x</button>
                <input
                    type="text"
                    className="w-full p-2 rounded bg-blue-100 placeholder-gray-500 outline-none"
                    value={Search.ProductName}
                    onChange={handleChange}
                    name="ProductName"
                    placeholder="Product Name"
                />

                <div className="space-y-2 text-sm ">
                    <p className="font-semibold">Category</p>

                    <label className="block">
                        <input type="radio" name="Category" value="watches"
                            checked={Search.Category === "watches"}
                            onChange={handleChange}
                            className="mr-2"
                        />
                        Watches
                    </label>

                    <label className="block">
                        <input type="radio" name="Category" value="foot wears"
                            checked={Search.Category === "foot wears"}
                            onChange={handleChange}
                            className="mr-2"
                        />
                        Foot Wears
                    </label>

                    <label className="block">
                        <input type="radio" name="Category" value="garments"
                            checked={Search.Category === "garments"}
                            onChange={handleChange}
                            className="mr-2"
                        />
                        Garments
                    </label>

                    <label className="block">
                        <input type="radio" name="Category" value="electronics"
                            checked={Search.Category === "electronics"}
                            onChange={handleChange}
                            className="mr-2"
                        />
                        Electronics
                    </label>

                    <label className="block">
                        <input type="radio" name="Category" value="mobile and accessories"
                            checked={Search.Category === "mobile and accessories"}
                            onChange={handleChange}
                            className="mr-2"
                        />
                        Mobile & Accessories
                    </label>
                </div>

                <div className="mt-4">
                    <label className="block mb-1 font-semibold text-sm">Price Range</label>
                    <select
                        name="Price"
                        onChange={handleChange}
                        className="w-full p-2 rounded bg-blue-100 outline-none"
                        value={Search.Price}
                    >
                        <option value="">Select Price Range</option>
                        <option value="0-1000">Below 1000</option>
                        <option value="1000-5000">1000 – 5000</option>
                        <option value="5000-20000">5000 – 20000</option>                  
                        <option value="20000-5000000000">above 20000</option>
                    </select>
                </div>
                        <button onClick={HandleClick} className="border-2 py-2 px-5 mt-5 rounded-xl border-black text-black transition-all bg-blue-300 hover:bg-blue-400 duration-700  active:bg-blue-100 shadow-lg shadow-black">
                            Search
                        </button>
            </form>
        </div>
    )
}

export default SearchForm
