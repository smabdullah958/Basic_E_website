

import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import { UpdateProductThunck } from "../../../Redux_Toolkit/Async_Thunck/UpdateProductThunck";
import { resetUpdateForm } from "../../../Redux_Toolkit/Slice/UpdateProductSlice";



let Validations=yup.object({

    ProductName:yup.string().required("Product Name is required"),

    //for images
    image: yup.mixed().required("image required")
    // //for validate file size
       .test("fileSize", "File must be less than 500kb", (value) => {
       if(!value||value.length===0) return false
         return  value[0]?.size <= 500 * 1024; // 500kb
       })

    //   //for validate file type
       .test("fileType", "Only JPEG, JPG, and PNG are allowed", (value) => {
         if (!value||value.length===0 ) return false;
         const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
       return allowedTypes.includes(value[0]?.type);

     }),


    description:yup.string().required("description is required").min(1,"minimum 1 character")
    .max(4000,"maximum 4000 words are allowed"),

    category:yup.string().required("gender is required")
    .oneOf(["watches","mobile and accessories","electronics","garments","foot wears"]),

    price:yup.string().matches(/^[0-9]+$/, "Only numeric characters are allowed").min(1,"minimum 1 is allowed").required("all fields are mandatory"),
Stock:yup.string().matches(/^[0-9]+$/, "Only numeric characters are allowed").min(1,"minimum 1 is allowed").required("all fields are mandatory"),


    Products_Availability:yup.string().required("select any one option")
    .oneOf(["available","Coming Soon"]),

})


function UpdateForm({_id}) {

  //GetProductSlice is come froma a store and also it is used to prefilld the form bro 
  let {GetProduct}=useSelector((state)=>state.GetProductSlice)


let navigate=useNavigate()
    let dispatch=useDispatch()

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset
  } = useForm({
    resolver: yupResolver(Validations)
  });
//watch is used to trck the value ina  real time
  const watchAvailability = watch("Products_Availability");


  let ProductUpdate=GetProduct.find((item)=>item._id===_id)

  //prefilled form when product is found
  useEffect(()=>{
    if(ProductUpdate){
      reset({
        ProductName:ProductUpdate.ProductName,
        price:ProductUpdate.price,
        description:ProductUpdate.description,
        category:ProductUpdate.category,
        Stock:ProductUpdate.Stock,
        Products_Availability:ProductUpdate.Products_Availability,
        Coming_In:ProductUpdate?.Coming_In
        
      })
    }
  },[ProductUpdate,reset])

  


//here the UpdateProductSlice is come from a store
let {Success}=useSelector((state)=>state.UpdateProductSlice)

let submit = (formdata) => {
  const payload = new FormData();



  payload.append("ProductName", formdata.ProductName);
  payload.append("price", formdata.price);
  payload.append("description", formdata.description);
  payload.append("category", formdata.category);
  payload.append("Stock", formdata.Stock);
  payload.append("Products_Availability", formdata.Products_Availability);

  if(formdata.Coming_In){
    payload.append("Coming_In",formdata.Coming_In)
  }

payload.append("image",formdata.image[0])
console.log(formdata)

//here payload represetn the data of a form and ProdutID is represent the id of a product which is _id

  dispatch(UpdateProductThunck({payload,_id}));
  console.log(UpdateProductThunck({payload,_id}))

// dispatch(ComingSoonProductsThunck());
};
useEffect(()=>{
if(Success){
  setTimeout(() => {
    dispatch(resetUpdateForm())
 navigate("/")
}, 1000);
}
},[Success,dispatch])

  return (

    // <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm">
    //   <div className="bg-white p-6 rounded-2xl shadow-2xl w-[90%] max-w-md animate-fade-in">

      <div className="fixed   min-h-screen  px-4 inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm ">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl relative overflow-y-auto max-h-[90vh]">
  

<button
        onClick={()=>dispatch(resetUpdateForm())}
        className="absolute top-3 right-3 text-red-500 font-bold text-2xl"
      >
        ×
      </button>

        {/* <form
        className="w-[90vw] sm:w-[80vw] h-full  sm:grid sm:grid-cols-2   bg-white p-8 rounded-2xl shadow-lg  animate-fade-in my-4"
      >
        <h2 className="text-3xl col-span-2 font-bold mb-6 text-center text-blue-600">
          Update Product
        </h2> */}

<form className="w-[90vw] sm:w-full h-full  sm:grid sm:grid-cols-2   bg-white p-8 rounded-2xl shadow-lg  animate-fade-in my-4"        >
          <h2 className="text-3xl font-bold text-center col-span-2 text-blue-600 mb-4">
            Update Product
          </h2>


<div>
 <p className="text-red-500 mb-1">{errors.ProductName?.message}</p>

          <label className=" block mb-1 font-medium text-blue-400">ProductName</label>
          <input
            {...register("ProductName")}
            placeholder="dask;"
            className="w-[60vw] sm:w-48 md:w-56 lg:w-80 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
</div>
        <div className="mb-4">
                <p className="text-red-500 mb-1">{errors.price?.message}</p>

          <label className=" block mb-1 font-medium text-blue-400">Price</label>
          <input
            {...register("price")}
            placeholder="1123"
            className="w-[60vw] sm:w-48 md:w-56 lg:w-80 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />

        </div>


        <div className="mb-4">
        <p className="text-red-500 mb-1">{errors.description?.message}</p>
          <label className="block mb-1 font-medium text-blue-400 ">Description</label>
          <textarea
            {...register("description")}
            placeholder="description"
            className=" w-[60vw] sm:w-48 md:w-56 lg:w-80 px-4 py-2 border  h-32  border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            cols="40" rows="100"
          />

        </div>


<div className=" mt-5">
                <p className="text-red-500 mb-1 ">{errors.image?.message}</p>

          <label className="block text-blue-400 font-medium mb-1">Upload Images</label>


               <input
  type="file"
  accept="image/jpeg,image/jpg,image/png"
  {...register("image")}

  

  className="lg:w-72 w-[80vw] sm:w-60 sm:mt-0 rounded-md file:mr-4 file:py-2 file:px-4
             file:rounded-full file:border-0 file:text-sm file:font-semibold
             file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
/>

            </div>

        <div className="mb-4">
                <p className="text-red-500 mb-1 ">{errors.category?.message}</p>

          <span className="mt-2 block mb-1 font-medium text-blue-400 ">category</span>
          <div className=" flex items-center gap-2  flex-wrap sm:w-48 md:w-56 lg:w-80 w-[60vw]">
            <label className="flex items-center gap-2 ">
              <input
                type="radio"
                value="watches"
                {...register("category")}
              />
              watches
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="mobile and accessories"
                {...register("category")}
              />
              mobile and accessories
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="electronics"
                {...register("category")}
              />
             electronics
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="garments"
                {...register("category")}
              />
              garments
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="foot wears"
                {...register("category")}
              />
              foot wears
            </label>

          </div>
                 </div>


        <div className="mb-4">
                <p className="text-red-500 mb-1">{errors.Products_Availability?.message}</p>

          <span className="block mb-1 font-medium text-blue-400">Products_Availability</span>
          <div className="flex items-center gap-2 flex-wrap sm:w-48 md:w-56 lg:w-80 w-[60vw]">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="available"
                {...register("Products_Availability")}

              />
              Available
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="Coming Soon"
                {...register("Products_Availability")}
              />
              Coming Soon
            </label>


          </div>
                 </div>

{watchAvailability==="Coming Soon" &&
    <div>

           <label className="block mb-1 font-medium text-blue-400">Coming IN</label>
          <input type="date"
            {...register("Coming_In")}
            min={new Date().toISOString().split("T")[0]}
            placeholder="12"
            className="w-[60vw] sm:w-48 md:w-56 lg:w-80 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />
</div>
}


        <div className="mb-4">
                <p className="text-red-500 mb-1">{errors.Stock?.message}</p>

          <label className="block mb-1 font-medium text-blue-400">stock</label>
          <input
            {...register("Stock")}
            placeholder="12"
            className="w-[60vw] sm:w-48 md:w-56 lg:w-80 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        <button
            onClick={handleSubmit(submit)}
          className="w-28 sm:w-48 md:w-56 lg:w-80 col-span-2   mx-auto  bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300 font-semibold ">
        Edit
            </button>
      </form>

</div>
  </div>
  
  )
  }

export default UpdateForm;
