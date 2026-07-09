import MenuCategory from "./MenuCategory";
import { menu } from "../data/menu";
import { Link } from "react-router-dom";
import "../styles/Menu.css";


function Menu(){


const categories = [

...new Set(menu.map(item => item.category))

];


return(

<div className="complete-menu">


    <Link to="/" className="back-home">

        ← Back To Home

    </Link>



    <div className="menu-top">

        <p>
        HOTEL DURG SURUCHI WADA
        </p>

        <h1>
        OUR MENU
        </h1>

    </div>



    <div className="menu-content">


        {

        categories.map(category => (

            <MenuCategory

            key={category}

            title={category}

            items={
                menu.filter(
                    item => item.category === category
                )
            }

            />

        ))

        }


    </div>



</div>


)


}


export default Menu;