import { Link } from "react-router-dom";
import "../styles/Hero.css";


function Hero(){

return(

<section className="hero">


<div className="overlay">


<h1>
हॉटेल दुर्ग सुरुची वाडा
</h1>


<h2>
Authentic Maharashtrian Cuisine
</h2>


<p>
Experience the rich flavors of Konkan with fresh seafood,
traditional thalis, and warm hospitality.
</p>



<div className="hero-buttons">


<Link 
to="/menu" 
className="hero-btn"
>

Explore Menu

</Link>


</div>


</div>


</section>


)

}


export default Hero;