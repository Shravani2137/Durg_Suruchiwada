function MenuCategory({title,items}) {

return(

<div className="menu-category">


<h2>{title}</h2>


{
items.map((dish)=>(


<div 
className="menu-row"
key={dish.id}
>


<div className="dish">


<div className="dish-line">


<h3>{dish.name}</h3>


<div className="dots"></div>


<h4>
₹{dish.price}
</h4>


</div>



{
dish.description &&

<p>
{dish.description}
</p>

}



</div>


</div>


))

}


</div>


)

}

export default MenuCategory;