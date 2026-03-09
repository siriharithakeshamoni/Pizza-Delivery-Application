import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import "../styles/auth.css"

function Register(){

const navigate = useNavigate()

const [form,setForm] = useState({
name:"",
email:"",
password:"",
confirmPassword:""
})

const handleChange = (e)=>{
setForm({
...form,
[e.target.name]:e.target.value
})
}

const handleSubmit = (e)=>{
e.preventDefault()

if(form.password !== form.confirmPassword){
alert("Passwords do not match")
return
}

/* save login status */

localStorage.setItem("userLoggedIn","true")
localStorage.setItem("userRole","customer")

alert("Registration Successful!")

/* redirect to home */

navigate("/")
}

return(

<div className="auth-wrapper">

<div className="logo">
<div className="logo-icon">🍕</div>
PizzaCraft
</div>

<h1 className="auth-title">Create Account</h1>

<p className="auth-subtitle">
Start crafting your perfect pizzas
</p>

<form onSubmit={handleSubmit}>

<div className="input-group">

<label>Full Name</label>

<input
type="text"
name="name"
placeholder="John Doe"
onChange={handleChange}
required
/>

</div>

<div className="input-group">

<label>Email</label>

<input
type="email"
name="email"
placeholder="you@example.com"
onChange={handleChange}
required
/>

</div>

<div className="input-group">

<label>Password</label>

<input
type="password"
name="password"
placeholder="Min. 6 characters"
onChange={handleChange}
required
/>

</div>

<div className="input-group">

<label>Confirm Password</label>

<input
type="password"
name="confirmPassword"
placeholder="Re-enter password"
onChange={handleChange}
required
/>

</div>

<button className="auth-button">
Create Account
</button>

</form>

<div className="auth-footer">

Already have an account? <Link to="/login">Sign in</Link>

</div>

</div>

)

}

export default Register