import { Link } from "react-router"

let MoreProducts=()=>{
    return(
      
        <div className="text-center mt-8">
      <Link
        to="/AllProducts"
        className="inline-block px-6 py-3 text-white bg-gradient-to-r from-purple-500  to-blue-500 hover:from-blue-400  hover:to-purple-500 font-semibold text-lg rounded-full
         shadow-lg transition duration-1000"
      >
        View More Products
      </Link>
    </div>

    )
}
export default MoreProducts