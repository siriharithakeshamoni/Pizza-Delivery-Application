import "../styles/home.css"
import { useNavigate } from "react-router-dom"

const pizzas = [
{
name:"Margherita",
description:"Classic tomato, mozzarella & fresh basil — the Italian original",
price:299,
rating:4.8,
tag:"Best Seller",
icon:"🍕"
},
{
name:"Farmhouse",
description:"Capsicum, mushroom, corn & onion on a BBQ sauce base",
price:349,
rating:4.8,
tag:"Vegetarian",
icon:"🌿"
},
{
name:"Pepperoni Feast",
description:"Loaded with double pepperoni on tangy tomato sauce",
price:449,
rating:4.8,
tag:"Non-Veg",
icon:"🍖"
},
{
name:"BBQ Chicken",
description:"Grilled chicken, jalapeños & smoky BBQ sauce",
price:499,
rating:4.8,
tag:"Non-Veg",
icon:"🍗"
},
{
name:"Pesto Delight",
description:"Basil pesto, spinach, olives & parmesan",
price:399,
rating:4.8,
tag:"Healthy",
icon:"🌱"
},
{
name:"Veggie Supreme",
description:"All veggies on a crispy thin crust",
price:379,
rating:4.8,
tag:"Vegan",
icon:"🥦"
}
]

function Home(){

const navigate = useNavigate()

const totalSpent = localStorage.getItem("spent") || 0
const totalOrders = localStorage.getItem("orders") || 0

return(

<div>

{/* NAVBAR */}

<div className="nav-container">

<div className="nav-left">
<div className="logo-circle">🍕</div>
<h2 className="logo-text">PizzaCraft</h2>
</div>

<div className="nav-right">

<button onClick={()=>navigate("/login")}>
Login
</button>

<button onClick={()=>navigate("/register")}>
Register
</button>

</div>

</div>


{/* HERO */}

<div className="hero">

<div className="hero-text">

<p>Welcome back 👋</p>

<h1>What are you craving today?</h1>

<button onClick={()=>navigate("/customize")}>
✨ Build Custom Pizza
</button>

</div>

</div>


{/* STATS */}

<div className="stats">

<div className="stat-card">
<h2>{totalOrders}</h2>
<p>Pizzas Made</p>
</div>

<div className="stat-card">
<h2>6</h2>
<p>Varieties Available</p>
</div>

<div className="stat-card">
<h2>₹{totalSpent}</h2>
<p>Total Spent</p>
</div>

</div>


{/* MENU */}

<div className="menu">

<div className="menu-header">

<h2>Our Menu</h2>

<input placeholder="Search pizzas..." />

</div>


<div className="pizza-grid">

{pizzas.map((pizza,index)=>(

<div className="pizza-card" key={index}>

<div className="pizza-top">

<span className="tag">
{pizza.tag}
</span>

<div className="icon">
{pizza.icon}
</div>

</div>


<div className="pizza-body">

<div className="title">

<h3>{pizza.name}</h3>

<span>⭐ {pizza.rating}</span>

</div>

<p>{pizza.description}</p>

<div className="footer">

<span className="price">
₹{pizza.price}
</span>

<button
onClick={()=>navigate("/customize",
{state:{pizzaName:pizza.name,pizzaPrice:pizza.price}}
)}
>
Customise
</button>

</div>

</div>

</div>

))}

</div>

</div>

</div>

)

}

export default Home