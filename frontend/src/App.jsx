import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Customize from "./pages/Customize"
import Cart from "./pages/Cart"
import Admin from "./pages/Admin"

function App() {

return (

<Router>

<Routes>

<Route path="/" element={<Home />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/customize" element={<Customize />} />
<Route path="/cart" element={<Cart />} />
<Route path="/admin" element={<Admin />} />

</Routes>

</Router>

)

}

export default App