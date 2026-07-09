import "../styles/Footer.css";

import {
  FaInstagram,
  FaWhatsapp,
  FaFacebookF,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
} from "react-icons/fa";


function Footer(){


return(

<footer className="footer" id="contact">


<div className="footer-container">


{/* BRAND */}

<div className="footer-brand">


<h2>
Hotel Durg Suruchi Wada
</h2>


<p>
Authentic Maharashtrian & Malvani Cuisine
</p>


<div className="footer-social">


<a
href="https://www.instagram.com/durgsuruchiwada"
target="_blank"
>
<FaInstagram/>
</a>


<a href="#">
<FaFacebookF/>
</a>


<a
href="tel:+918329372608"
>
<FaWhatsapp/>
</a>


<a
href="https://www.google.com/maps/search/suruchi+wada+alibag/@18.6589738,72.8894363,17z?entry=ttu"
target="_blank"
>
<FaMapMarkerAlt/>
</a>


</div>


</div>



{/* LINKS */}


<div className="footer-links">


<h3>
Explore
</h3>


<a href="/">
Home
</a>


<a href="/menu">
Menu
</a>


<a href="#about">
About
</a>


<a href="#gallery">
Gallery
</a>


<a href="#contact">
Contact
</a>


</div>



{/* CONTACT */}


<div className="footer-contact">


<h3>
Visit Us
</h3>


<p>

<FaMapMarkerAlt className="contact-icon"/>

Infront of PNP Education Society,<br/>
Gondhalpada, Alibag - Pen Road,<br/>
Alibag, Maharashtra, India 402201

</p>



<p>

<FaPhoneAlt className="contact-icon"/>

<a href="tel:+919689682399">

+91 8329372608

</a>

</p>



<p>

<FaClock className="contact-icon"/>

Open Daily • 11:00 AM – 11:00 PM

</p>


</div>


</div>




<div className="footer-bottom">

© 2026 Hotel Durg Suruchi Wada. All Rights Reserved.

</div>



</footer>


)


}


export default Footer;