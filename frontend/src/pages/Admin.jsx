import { useEffect, useState } from "react"
import { Bar } from "react-chartjs-2"
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js"

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
)

function Admin(){

const [orders,setOrders] = useState([])

useEffect(()=>{

const savedOrders = JSON.parse(localStorage.getItem("orderList")) || []
setOrders(savedOrders)

},[])

const totalOrders = orders.length
const totalRevenue = orders.reduce((sum,order)=>sum + order.total,0)

/* demo pizza analytics */

const pizzaData = {
labels:["Margherita","Farmhouse","Pepperoni","BBQ Chicken","Veggie Supreme"],
datasets:[
{
label:"Orders",
data:[5,3,4,2,1],
backgroundColor:[
"#e74c3c",
"#f39c12",
"#8e44ad",
"#2ecc71",
"#3498db"
],
borderRadius:6
}
]
}

return(

<div style={{
background:"#f5f6fa",
minHeight:"100vh",
padding:"40px",
fontFamily:"Segoe UI"
}}>

{/* HEADER */}

<h1 style={{
marginBottom:"30px",
fontSize:"32px",
fontWeight:"600"
}}>
🍕 PizzaCraft Admin Dashboard
</h1>

{/* CARDS */}

<div style={{
display:"grid",
gridTemplateColumns:"repeat(4,1fr)",
gap:"25px",
marginBottom:"40px"
}}>

<div style={{...cardStyle,background:"#fff4f2"}}>
<h3>📦 Orders Today</h3>
<h2>{totalOrders}</h2>
</div>

<div style={{...cardStyle,background:"#fff9ec"}}>
<h3>💰 Revenue Today</h3>
<h2>₹{totalRevenue}</h2>
</div>

<div style={{...cardStyle,background:"#f3f6ff"}}>
<h3>⭐ Best Seller</h3>
<h2>Margherita</h2>
</div>

<div style={{...cardStyle,background:"#fff2e9"}}>
<h3>🔥 Special Offer</h3>
<h2>Buy 1 Get 1</h2>
</div>

</div>

{/* CHART */}

<div style={{
background:"white",
padding:"35px",
borderRadius:"15px",
boxShadow:"0 8px 20px rgba(0,0,0,0.05)"
}}>

<h2 style={{marginBottom:"25px"}}>
📊 Pizza Orders Analytics
</h2>

<Bar data={pizzaData} />

</div>

</div>

)

}

const cardStyle={
padding:"25px",
borderRadius:"15px",
boxShadow:"0 6px 15px rgba(0,0,0,0.05)",
textAlign:"center"
}

export default Admin