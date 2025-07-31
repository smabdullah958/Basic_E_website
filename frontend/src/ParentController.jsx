import UserLink from "./Link/UserLink"
import { Routes,Route } from "react-router-dom"
import HomeController from "./Controllers/HomeFolder/HomeController"
import Contact from "./Controllers/Contact"
import SignUpForm from "./Controllers/HomeFolder/Form/SignUpForm"

function App() {


  return (
    <div>
  <UserLink/>
  <Routes>
    <Route index element={<HomeController/>}/>
    <Route path="/Contact" element={<Contact/>}/>
     <Route path="/SignUpForm" element={<SignUpForm/>}/>
    
    </Routes>

    </div>
  )
}

export default App
