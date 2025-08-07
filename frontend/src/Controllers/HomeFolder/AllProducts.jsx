import { useDispatch,useSelector } from "react-redux"
import { useEffect } from "react"

 import { GetProductThunck } from "../../Redux_Toolkit/Async_Thunck/GetProductsThunck"
import DeleteButton from "./Buttons/DeleteButton"
import UpdateButton from "./Buttons/UpdateButton"
import SearchButton from "./Buttons/SearchButton"

function AllProducts(){
let dispatch=useDispatch()

// GetProductSlice is come from store bro 
let {GetProduct,Loading}=useSelector((state)=>state.GetProductSlice)

//SearchFormSlice is used for a searching and it show the result
let {Success,Products}=useSelector((state)=>state.SearchFormSlice)

let {UserRole}=useSelector((state)=>state.CheckLoginSlice)

useEffect(()=>{
    dispatch(GetProductThunck())
},[])

useEffect(()=>{
  if(Success){
    console.log("search products are a ",Products)
  }
},[Success])

    return(
        <div >
        
        <SearchButton/>
        <div className="w-full p-4 "> 
                {Loading && (
        <div className="text-center text-blue-600 font-semibold">Loading products...</div>
      )}
       <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-4 gap-6 overflow-y-hidden">
        {(Success ? Products : GetProduct).map((product, index) => (
          <div
            key={index} 
            className={`border rounded-xl shadow-lg p-4 bg-white 
            ${UserRole==="Admin"?"h-[390px]":"h-[300px]"}`}  >
            <img
              src={`http://localhost:5677/PostImages/${product.image}`}
              alt={product.ProductName}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h2 className="text-lg font-bold mb-2 h-7 overflow-y-auto">{product.ProductName}</h2>
             {/* <p className="text-gray-600 mb-2">{product.description}</p>  */}
             <p className="text-green-600 font-semibold">Rs {product.price}</p>
            <div className="flex justify-between">
            {UserRole==="Admin"&&(
              <div className="flex gap-4">
            <DeleteButton ProdutID={product._id}/>
            <UpdateButton ProdutID={product._id}/> 
            </div>
            ) 
            }
            </div>
          </div>
        ))}
</div> 
</div>

{(Success?Products.length===0:GetProduct.length===0) &&
<div className="text-center text-red-500 font-semibold text-lg mt-6">
    No products available.
  </div>
    }

        </div>
    )
}
export default AllProducts