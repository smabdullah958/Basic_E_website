

// // import { useDispatch, useSelector } from "react-redux";
// // import { useEffect } from "react";
// // import { ComingSoonProductsThunck } from "../../Redux_Toolkit/Async_Thunck/ComingProductsThunck";
// // import DeleteButton from "./Buttons/DeleteButton"
// // import UpdateButton from "./Buttons/UpdateButton";

// // function Coming_Product() {
// //   const dispatch = useDispatch();

// //   const { GetProduct, Loading } = useSelector((state) => state.ComingSoonProductsSlice);

// //   let {UserRole}=useSelector((state)=>state.CheckLoginSlice)

// //   useEffect(() => {
// //     dispatch(ComingSoonProductsThunck());
// //   }, [dispatch]);

// //   return (
// //     <div className="h-[40%] sm:h-[50vh] px-6 overflow-x-auto  ">
// //       {Loading && (
// //         <div className="text-center text-blue-600 font-semibold text-xl mb-4 animate-pulse">
// //           Loading products...
// //         </div>
// //       )}

// //       <h1 className="text-4xl font-bold text-center text-gray-800 mb-12 underline decoration-blue-500 underline-offset-4">
// //         Coming Soon Products
// //       </h1>

// //         {GetProduct.length===0 &&
// //         <p className="text-center text-gray-500 text-lg font-medium">
// //               No upcoming products available
// //         </p>}

// //       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
// //         {GetProduct.map((product, index) => (
// //           <div
// //             key={index}
// //              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden border border-gray-200"
// //           >
// //             {/* <img
// //               src={`http://localhost:5677/PostImages/${product.image}`}
// //               alt={product.ProductName}
// //               className="w-full h-52 object-cover"
// //             /> */}

// //     <p className="text-sm text-white bg-red-700 w-40 px-1 py-2 rounded-full  ">
// //       get ready on: {new Date(product.Coming_In).toLocaleDateString("en-GB", {
// //        day: "numeric",
// //      month: "long"
// //       })}
// //       </p>

// //             <div
// //   className="w-full h-52 bg-cover bg-center"
// //   style={{
// //     backgroundImage: `url(http://localhost:5677/PostImages/${product.image})`,
// //   }}>

          


// //   </div>


// //             <div className="p-4 flex flex-col h-full">
// //               {/* <h2 className="text-lg font-bold text-gray-800 mb-1 h-7 overflow-y-auto">
// //                 {product.ProductName}
// //               </h2> */}

// //               {/* displaylike a 18 august or 21 augus */}


// //               {UserRole==="Admin"&&
// //                 <div className="flex justify-between">
// //                 <DeleteButton ProdutID={product._id}/>
// //                 <UpdateButton ProdutID={product._id}/>
// //                 </div>
// //               }
// //               {/* <span className="text-xs text-white bg-blue-600 px-3 py-1 rounded-full self-start mt-auto">
// //                 Coming Soon
// //               </span> */}
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // export default Coming_Product;



// import { useDispatch, useSelector } from "react-redux";
// import { useEffect, useRef } from "react";
// import { ComingSoonProductsThunck } from "../../Redux_Toolkit/Async_Thunck/ComingProductsThunck";
// import DeleteButton from "./Buttons/DeleteButton";
// import UpdateButton from "./Buttons/UpdateButton";
// import { ChevronLeft, ChevronRight } from "lucide-react"; // Optional icons lib

// function Coming_Product() {
//   const dispatch = useDispatch();
//   const scrollRef = useRef(null);

//   const { GetProduct, Loading } = useSelector((state) => state.ComingSoonProductsSlice);
//   const { UserRole } = useSelector((state) => state.CheckLoginSlice);

//   useEffect(() => {
//     dispatch(ComingSoonProductsThunck());
//   }, [dispatch]);

//   const scroll = (direction) => {
//     const { current } = scrollRef;
//     if (direction === "left") current.scrollLeft -= 300;
//     else current.scrollLeft += 300;
//   };

//   return (
//     <div className="mb-3 px-6  relative">
//       <h1 className="text-4xl font-semibold text-center text-gray-500 font-serif  mb-10  underline-offset-4">
//         Coming Soon Products
//       </h1>

//       {Loading && (
//         <div className="text-center text-blue-600 font-semibold text-xl mb-4 animate-pulse">
//           Loading products...
//         </div>
//       )}

//       {GetProduct.length === 0 ? (
//         <p className="text-center text-gray-500 text-lg font-medium">
//           No upcoming products available
//         </p>
//       ) : (
//         <div className="relative">
//           {/* Left Button */}
//           <button
//             className="absolute left-0 top-[40%] z-10 bg-white shadow-md hover:scale-105 transition p-2 rounded-full"
//             onClick={() => scroll("left")}
//           >
//             <ChevronLeft size={24} />
//           </button>

//           {/* Right Button */}
//           <button
//             className="absolute right-0 top-[40%] z-10 bg-white shadow-md hover:scale-105 transition p-2 rounded-full"
//             onClick={() => scroll("right")}
//           >
//             <ChevronRight size={24} />
//           </button>

//           <div
//             ref={scrollRef}
//             className="flex gap-6 overflow-x-auto pb-4 scroll-smooth no-scrollbar">
//             {GetProduct.map((product, index) => (
//               <div
//                 key={index}
//                 className="min-w-[280px] sm:min-w-[300px] max-w-sm rounded-2xl shadow-md border  flex-shrink-0"
//               >
//                 <div
//                   className="w-full h-52 bg-cover bg-center relative"
//                   style={{
//                     backgroundImage: `url(http://localhost:5677/PostImages/${product.image}) `
//                   }}
//                 >
//                   <p className="absolute bottom-2 left-2 text-xs sm:text-sm text-white bg-red-600 px-3 py-1 rounded-full shadow-md">
//                     Get ready on:{" "}
//                     {new Date(product.Coming_In).toLocaleDateString("en-GB", {
//                       day: "numeric",
//                       month: "long",
//                     })}
//                   </p>
//                 </div>

//                 <div className="p-4">
//                   <h2 className="text-lg font-semibold text-gray-800 h-6 overflow-hidden mb-2">
//                     {product.ProductName}
//                   </h2>

//                   {UserRole === "Admin" && (
//                     <div className="flex justify-between mt-2">
//                       <DeleteButton ProdutID={product._id} />
//                       <UpdateButton ProdutID={product._id} />
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Coming_Product;


import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import { ComingSoonProductsThunck } from "../../Redux_Toolkit/Async_Thunck/ComingProductsThunck";
import DeleteButton from "./Buttons/DeleteButton";
import UpdateButton from "./Buttons/UpdateButton";
import { ChevronLeft, ChevronRight } from "lucide-react";

function Coming_Product() {
  const dispatch = useDispatch();
  const scrollRef = useRef(null);
  const [showButtons, setShowButtons] = useState(false);

  const { GetProduct, Loading } = useSelector((state) => state.ComingSoonProductsSlice);
  const { UserRole } = useSelector((state) => state.CheckLoginSlice);

  useEffect(() => {
    dispatch(ComingSoonProductsThunck());
  }, [dispatch]);

  // Check scroll overflow
  useEffect(() => {
    const checkScroll = () => {
      const container = scrollRef.current;

      // “If the container exists AND the content inside is wider than what’s visible, then… (maybe show a scroll button or do something)”

      if (container && container.scrollWidth > container.clientWidth) {
        setShowButtons(true);
      } else {
        setShowButtons(false);
      }
    };

    // Check after products are loaded/rendered
    const timeout = setTimeout(checkScroll, 300); // wait a bit for layout to update
    return () => clearTimeout(timeout);
  }, [GetProduct]);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (!current) return;
    const scrollAmount = 300;
    direction === "left"
      ? (current.scrollLeft -= scrollAmount)
      : (current.scrollLeft += scrollAmount);
  };

  return (
    <div className="mb-3 px-6 relative">
      <h1 className="text-4xl font-semibold text-center text-gray-500 font-serif mb-10 underline-offset-4">
        Coming Soon Products
      </h1>

      {Loading && (
        <div className="text-center text-blue-600 font-semibold text-xl mb-4 animate-pulse">
          Loading products...
        </div>
      )}

      {GetProduct.length === 0 ? (
        <p className="text-center text-gray-500 text-lg font-medium">
          No upcoming products available
        </p>
      ) : (
        <div className="relative">
          {/* Left Button */}
          {showButtons && (
            <button
              className="absolute left-0 top-[40%] z-10 bg-white shadow-md hover:scale-105 transition p-2 rounded-full"
              onClick={() => scroll("left")}
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Right Button */}
          {showButtons && (
            <button
              className="absolute right-0 top-[40%] z-10 bg-white shadow-md hover:scale-105 transition p-2 rounded-full"
              onClick={() => scroll("right")}
            >
              <ChevronRight size={24} />
            </button>
          )}

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 scroll-smooth no-scrollbar"
          >
            {GetProduct.map((product, index) => (
              <div
                key={index}
                className="min-w-[280px] sm:min-w-[300px] max-w-sm rounded-2xl shadow-md border flex-shrink-0"
              >
                <div
                  className="w-full h-52 bg-cover bg-center relative"
                  style={{
                    backgroundImage: `url(http://localhost:5677/PostImages/${product.image})`,
                  }}
                >
                  <p className="absolute bottom-2 left-2 text-xs sm:text-sm text-white bg-red-600 px-3 py-1 rounded-full shadow-md">
                    Get ready on:{" "}
                    {new Date(product.Coming_In).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                    })}
                  </p>
                </div>

                <div className="p-4">
                  <h2 className="text-lg font-semibold text-gray-800 h-6 overflow-hidden mb-2">
                    {product.ProductName}
                  </h2>

                  {UserRole === "Admin" && (
                    <div className="flex justify-between mt-2">
                      <DeleteButton ProdutID={product._id} />
                      <UpdateButton ProdutID={product._id} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Coming_Product;
