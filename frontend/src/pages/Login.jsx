import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import "../styles/auth.css"

function Login(){

const navigate = useNavigate()

const [role,setRole] = useState("customer")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const handleSubmit = (e)=>{
e.preventDefault()

/* ADMIN LOGIN */

if(role === "admin"){

if(email === "admin@pizza.com" && password === "admin123"){

localStorage.setItem("userLoggedIn","true")
localStorage.setItem("userRole","admin")

alert("Admin Login Successful!")

navigate("/admin")

}else{

alert("Invalid Admin Credentials")

}

}

/* CUSTOMER LOGIN */

else{

localStorage.setItem("userLoggedIn","true")
localStorage.setItem("userRole","customer")

alert("Login Successful!")

navigate("/")

}

}

return(

<div className="auth-wrapper">

<div className="logo">
<div className="logo-icon">🍕</div>
PizzaCraft
</div>

<h1 className="auth-title">Welcome back 👋</h1>

<p className="auth-subtitle">
Sign in to your account
</p>

<div className="role-select">

<button
type="button"
className={role === "customer" ? "role-btn active-role" : "role-btn"}
onClick={()=>setRole("customer")}
>
🍕 Customer
</button>

<button
type="button"
className={role === "admin" ? "role-btn active-role" : "role-btn"}
onClick={()=>setRole("admin")}
>
🛡 Admin
</button>

</div>

<form onSubmit={handleSubmit}>

<div className="input-group">

<label>Email</label>

<input
type="email"
placeholder="you@example.com"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>

</div>

<div className="input-group">

<label>Password</label>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>

</div>

<button className="auth-button">

{role === "admin" ? "Admin Login" : "Sign In"}

</button>

</form>

<div className="auth-footer">

Don't have an account? <Link to="/register">Register</Link>

</div>

</div>

)

}

export default Login