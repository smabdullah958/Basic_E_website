
import UserLinked from "./Link/UserLink"
import AdminLink from "./Link/AdminLink"
import { Routes,Route } from "react-router-dom"

import HomeController from "./Controllers/HomeFolder/HomeController"
import Contact from "./Controllers/Contact"
import PostProduct from "./Controllers/HomeFolder/Form/PostProductForm"
import SignUpForm from "./Controllers/HomeFolder/Form/SignUpForm"

import { useSelector,useDispatch } from "react-redux"
import { useEffect } from "react"
import { verifyLogIn } from "./Redux_Toolkit/Async_Thunck/CheckLoginThunck"

import AllProducts from "./Controllers/HomeFolder/AllProducts"
import UpdateForm from "./Controllers/HomeFolder/Form/UpdateForm"

function App() {

  let dispatch=useDispatch()

  let {UserRole}=useSelector((state)=>state.CheckLoginSlice)
console.log(UserRole)

useEffect(()=>{
  dispatch(verifyLogIn())
},[])
console.log("🔍 UserRole:", UserRole);

  return (
    <div>
  <Routes>
  
  {(UserRole ==="User"||UserRole===null)? (

    <Route  element={<UserLinked/>}>
    <Route index element={<HomeController/>}/>
    <Route path="/Contact" element={<Contact/>}/>
     <Route path="/SignUpForm" element={<SignUpForm/>}/>
     <Route path="/AllProducts" element={<AllProducts/>}/>
      <Route path="/UpdateForm" element={<UpdateForm/>}/>
  </Route>
  ):
  (
  <Route  element={<AdminLink/>}>

    <Route index element={<HomeController/>}/>
    <Route path="/Contact" element={<Contact/>}/>
    <Route path="/PostProduct" element={<PostProduct/>}/>
         <Route path="/AllProducts" element={<AllProducts/>}/>
    <Route path="/UpdateForm" element={<UpdateForm/>}/>
</Route>

  )
}

    </Routes>

    </div>
  )
}

export default App
