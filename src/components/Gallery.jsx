import "../styles/Gallery.css";


import img1 from "../assets/images/gallery1.jpg";
import img2 from "../assets/images/gallery2.jpg";
import img3 from "../assets/images/gallery3.jpg";

function Gallery(){


const images=[

img1,
img2,
img3

];


return(

<section className="gallery" id="gallery">


<p className="gallery-small">
OUR PLACE
</p>


<h1>
Explore Durg Suruchi Wada
</h1>


<div className="gallery-grid">


{
images.map((image,index)=>(


<div 
className={`gallery-box box-${index}`}
key={index}
>


<img src={image}/>


</div>


))
}


</div>


</section>


)


}


export default Gallery;