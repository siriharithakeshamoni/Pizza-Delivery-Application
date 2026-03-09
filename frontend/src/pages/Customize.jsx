import { useState } from "react"
import { useLocation } from "react-router-dom"
import "../styles/customize.css"

function Customize(){

const location = useLocation()

const pizzaPrice = location.state?.pizzaPrice || 0
const pizzaName = location.state?.pizzaName || "Custom Pizza"

const [step,setStep] = useState(1)
const [selectedBase,setSelectedBase] = useState(null)
const [selectedSauce,setSelectedSauce] = useState(null)

const bases = [
{ name:"Thin Crust", price:80, icon:"🍞"},
{ name:"Thick Crust", price:100, icon:"🍞"},
{ name:"Cheese Stuffed", price:150, icon:"🧀"},
{ name:"Whole Wheat", price:120, icon:"🌾"},
{ name:"Gluten Free", price:130, icon:"🌿"}
]

const sauces = [
{ name:"Classic Tomato", price:30, icon:"🍅"},
{ name:"BBQ Sauce", price:40, icon:"🥫"},
{ name:"Basil Pesto", price:50, icon:"🌿"},
{ name:"White Alfredo", price:45, icon:"🥛"},
{ name:"Spicy Arrabbiata", price:35, icon:"🌶"}
]

const total =
pizzaPrice +
(selectedBase !== null ? bases[selectedBase].price : 0) +
(selectedSauce !== null ? sauces[selectedSauce].price : 0)

const handlePayment = () => {

alert("🎉 Order Placed Successfully!")

const newOrder = {
pizza: pizzaName,
base: bases[selectedBase].name,
sauce: sauces[selectedSauce].name,
total: total
}

let orderList = JSON.parse(localStorage.getItem("orderList")) || []
orderList.push(newOrder)

localStorage.setItem("orderList",JSON.stringify(orderList))

let spent = localStorage.getItem("spent") || 0
let orders = localStorage.getItem("orders") || 0

localStorage.setItem("spent",Number(spent) + total)
localStorage.setItem("orders",Number(orders) + 1)

window.location.href = "/"
}

return(

<div className="builder-container">

<div className="builder-header">
<h2>Build Your Pizza</h2>
<div className="builder-price">₹{total}</div>
</div>


{/* STEP PROGRESS */}

<div className="builder-steps">

<div className={`step ${step>=1 ? "active" : ""}`}>
<div className="circle">🍞</div>
<p>Base</p>
</div>

<div className="line"></div>

<div className={`step ${step>=2 ? "active" : ""}`}>
<div className="circle">🍅</div>
<p>Sauce</p>
</div>

<div className="line"></div>

<div className={`step ${step>=3 ? "active" : ""}`}>
<div className="circle">💳</div>
<p>Checkout</p>
</div>

</div>


{/* BASE PAGE */}

{step === 1 && (

<>
<h2 className="section-title">Choose Your Base 🍞</h2>

<div className="option-grid">

{bases.map((base,index)=>(
<div
key={index}
className={`option-card ${selectedBase===index ? "selected" : ""}`}
onClick={()=>setSelectedBase(index)}
>

<div className="icon">{base.icon}</div>

<h3>{base.name}</h3>

<p className="price">+₹{base.price}</p>

</div>
))}

</div>

<div className="buttons">

<button
className="next"
disabled={selectedBase === null}
onClick={()=>setStep(2)}
>
Next →
</button>

</div>
</>
)}


{/* SAUCE PAGE */}

{step === 2 && (

<>
<h2 className="section-title">Pick Your Sauce 🍅</h2>

<div className="option-grid">

{sauces.map((sauce,index)=>(
<div
key={index}
className={`option-card ${selectedSauce===index ? "selected" : ""}`}
onClick={()=>setSelectedSauce(index)}
>

<div className="icon">{sauce.icon}</div>

<h3>{sauce.name}</h3>

<p className="price">+₹{sauce.price}</p>

</div>
))}

</div>

<div className="buttons">

<button
className="back"
onClick={()=>setStep(1)}
>
← Back
</button>

<button
className="next"
disabled={selectedSauce === null}
onClick={()=>setStep(3)}
>
Next →
</button>

</div>
</>
)}


{/* CHECKOUT PAGE */}

{step === 3 && (

<>
<h2 className="review-title">Review Your Order 🍕</h2>
<p className="review-sub">Looks delicious!</p>

<div className="checkout-card">

<div className="checkout-row">
<span>PIZZA</span>
<span>{pizzaName}</span>
<span>₹{pizzaPrice}</span>
</div>

<hr/>

<div className="checkout-row">
<span>BASE</span>
<span>{bases[selectedBase].name}</span>
<span>₹{bases[selectedBase].price}</span>
</div>

<hr/>

<div className="checkout-row">
<span>SAUCE</span>
<span>{sauces[selectedSauce].name}</span>
<span>₹{sauces[selectedSauce].price}</span>
</div>

<hr/>

<div className="checkout-total">
<span>Total</span>
<span>₹{total}</span>
</div>

</div>

<div className="checkout-buttons">

<button
className="back"
onClick={()=>setStep(2)}
>
← Back
</button>

<button
className="pay"
onClick={handlePayment}
>
🛒 Pay ₹{total}
</button>

</div>

</>
)}

</div>

)

}

export default Customize