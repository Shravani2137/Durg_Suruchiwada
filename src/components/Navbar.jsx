import { Link } from "react-router-dom";
import "../styles/Navbar.css";


function Navbar() {


  return (

    <nav className="navbar">


      {/* LOGO */}

      <Link to="/" className="logo">


        <img

          src="/logo.png"

          alt="Durg Suruchi Wada Logo"

          className="logo-img"

        />


        <div>

          <h2>
            Hotel Durg Suruchi Wada
          </h2>


          <p>
            A Royal Taste of Marathi Culture.
          </p>


        </div>


      </Link>



      {/* NAVIGATION */}


      <ul className="nav-links">


        <li>

          <Link to="/">
            Home
          </Link>

        </li>



        <li>

          <Link to="/menu">
            Menu
          </Link>

        </li>



        <li>

          <a href="/#about">
            About
          </a>

        </li>



        <li>

          <a href="/#gallery">
            Gallery
          </a>

        </li>



        <li>

          <a href="/#reviews">
            Reviews
          </a>

        </li>



        <li>

          <a href="/#contact">
            Contact
          </a>

        </li>



      </ul>



      {/* BUTTON */}


      <a href="/#reservation">

        <button className="reserve-btn">

          Reserve Table

        </button>


      </a>



    </nav>

  );

}


export default Navbar;