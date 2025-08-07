

import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { AvailableProductsThunck } from "../../Redux_Toolkit/Async_Thunck/AvailableProductsThunck";
import MoreProducts from "./Buttons/MoreProducts";

function AvailableProducts() {
  const dispatch = useDispatch();
//AvailableProductSlice is come from a store bro 
  const { GetProduct, Loading } = useSelector((state) => state.AvailableProductSlice);

  useEffect(() => {
    dispatch(AvailableProductsThunck());
  }, [dispatch]);

  return (
    <div className="min-h-screen px-6 py-10 ">
      {Loading && (
        <div className="text-center text-blue-600 font-semibold text-xl mb-4 animate-pulse">
          Loading products...
        </div>
      )}

      <h1 className="text-4xl  mb-12 font-semibold text-center text-gray-500 font-serif">
        Available Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {GetProduct.map((product, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden border border-gray-200"
          >
            <img
              src={`http://localhost:5677/PostImages/${product.image}`}
              alt={product.ProductName}
              className="w-full h-52 object-cover"
            />

            <div className="p-4 flex flex-col h-full">
              <h2 className="text-lg font-bold text-gray-800 mb-1 h-7 overflow-y-auto">
                {product.ProductName}
              </h2>

               

              <span className="text-xs text-white bg-blue-600 px-3 py-1 rounded-full self-start mt-auto">
                Coming Soon
              </span>
            </div>
          </div>
        ))}
      </div>
          {GetProduct.length===0?
            
            <p className="text-center text-gray-500 text-lg font-medium">
              No  products available
        </p>:
      <MoreProducts/>
          }


    </div>
  );
}

export default AvailableProducts;
