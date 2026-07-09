import pomfret from "../assets/images/pomfret.jpg";
 
import "../styles/FeaturedDishes.css";

const dishes = [

{
id:1,
name:"Pomfret Tandoori",
price:510,
tag:"CHEF'S PICK",
image: pomfret ,
description:"Fresh pomfret marinated in spices and grilled to perfection."
},

{
id:2,
name:"Zinga Pahadi Tandoori",
price:430,
tag:"MOST LOVED",
image:"/images/zinga.jpg",
description:"Fresh prawns marinated with our signature pahadi masala."
},

{
id:3,
name:"Crab Masala",
price:430,
tag:"CHEF'S PICK",
image:"/images/crab.jpg",
description:"Fresh crab cooked in authentic Malvani masala."
},

{
id:4,
name:"Chicken Handi",
price:650,
tag:"NEW",
image:"/images/chickenhandi.jpg",
description:"Traditional handi cooked chicken."
},

{
id:5,
name:"Surmai Tawa Fry",
price:400,
tag:"SPECIAL",
image:"/images/surmai.jpg",
description:"Fresh Surmai crispy tawa fry."
},

{
id:6,
name:"Prawns Biryani",
price:450,
tag:"MUST TRY",
image:"/images/biryani.jpg",
description:"Aromatic biryani with juicy prawns."
}

];

function FeaturedDishes(){

return(

<section className="featured">

<div className="heading">

<p>FROM OUR KITCHEN</p>

<h1>TODAY'S SPECIALS</h1>

</div>

<div className="dish-grid">

{

dishes.map((dish)=>(

<div className="dish-card" key={dish.id}>

<div className="image">

<img src={dish.image}/>

<span>{dish.tag}</span>

</div>

<div className="content">

<h2>{dish.name}</h2>

<p>{dish.description}</p>

<h3>₹{dish.price}</h3>

</div>

</div>

))

}

</div>

</section>

)

}

export default FeaturedDishes;