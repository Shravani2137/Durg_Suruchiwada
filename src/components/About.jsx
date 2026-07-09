import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-left">
        <h4>WELCOME TO</h4>

        <h2>Hotel Durg Suruchi Wada</h2>

        <p>
          Experience the authentic taste of Maharashtra and Konkan with
          traditional recipes, fresh seafood, delicious thalis, and warm
          hospitality. Every dish is prepared with love using quality
          ingredients and age-old cooking methods.
        </p>

        <div className="features">
          <div>Authentic Maharashtrian Cuisine</div>
          <div>Fresh Seafood</div>
          <div>Family Friendly</div>
          <div>Ample Parking</div>
        </div>

        <button>Know More</button>
      </div>

      <div className="about-right">
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop"
          alt="Restaurant"
        />
      </div>
    </section>
  );
}

export default About;