import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import SpecialDishes from "../components/SpecialDishes";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";
import Reservation from "../components/Reservation";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <SpecialDishes />
      <Gallery />
      <Reviews />
      <Reservation />
      <Footer />
    </>
  );
}

export default Home;