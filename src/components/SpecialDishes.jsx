import { Link } from "react-router-dom";
import "../styles/SpecialDishes.css";


function SpecialDishes(){


const dishes = [

{
name:"Pomfret Thali",
price:"₹480",
image:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
desc:"Pomfret fry, curry, rice, bhakari & solkadhi"
},


{
name:"Surmai Tawa Fry",
price:"₹330",
image:"https://images.unsplash.com/photo-1534766555764-ce878a5e3a2b",
desc:"Fresh Surmai cooked with authentic Malvani spices"
},


{
name:"Chicken Thali",
price:"₹290",
image:"https://images.unsplash.com/photo-1604908177522-402c40f76833",
desc:"Traditional chicken masala served with rice"
},


{
name:"Mutton Thali",
price:"₹350",
image:"https://images.unsplash.com/photo-1544025162-d76694265947",
desc:"Rich spicy mutton curry with Konkan flavours"
}

];



return(

<section className="special" id="menu">


<p className="special-small">
CHEF'S CHOICE
</p>


<h1>
Today's Specials
</h1>



<div className="special-grid">


{

dishes.map((dish,index)=>(


<div className="dish-card" key={index}>


<img 
src={dish.image}
alt={dish.name}
/>


<div className="dish-content">


<h2>
{dish.name}
</h2>


<span>
{dish.price}
</span>


<p>
{dish.desc}
</p>



</div>


</div>


))

}


</div>



<Link to="/menu">


<button className="view-btn">

View Full Menu

</button>


</Link>



</section>


)

}


export default SpecialDishes;