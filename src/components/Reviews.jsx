import { useEffect } from "react";
import "../styles/Reviews.css";


function Reviews() {


  useEffect(() => {

    const script = document.createElement("script");

    script.src = "https://elfsightcdn.com/platform.js";

    script.async = true;

    document.body.appendChild(script);


    return () => {

      document.body.removeChild(script);

    };


  }, []);



  return (

    <section className="reviews" id="reviews">


      <p className="review-small">
        REAL GOOGLE REVIEWS
      </p>


      <h1>
        What Our Guests Say
      </h1>



      <div className="google-review-box">


        <div
          className="elfsight-app-21b0b46b-618d-454d-b193-7d54b3efcce5"

          data-elfsight-app-lazy
        >
        </div>


      </div>



    </section>

  );

}


export default Reviews;