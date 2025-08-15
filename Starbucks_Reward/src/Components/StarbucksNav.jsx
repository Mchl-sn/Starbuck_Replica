// import logo from "./src/assets/Starlogo.png"
// import location from "./src/assets/locate.png"
// import "./src/Star.css"
import logo from "../assets/Starlogo.png"
import location from "../assets/locate.png"
import "../Style/Star.css"

function StarbucksNav 

(){
return<>
<div className="externalNav">
<div className="navBar">
    <div className="rightnNAV">
        <img src={logo} alt="Starbucks" />
        <ul>
            <li><a href="#">MENU</a></li>
            <li><a href="#">REWARDS</a></li>
            <li><a href="#">GIFT CARDS</a></li>
        </ul>
    </div>
    <div className="leftNAV">
            <a href="#"><img src={location} alt="Locate us" />Find a store</a>
            <a href="#">Sign in</a>
            <a href="#">Join now</a>
    </div>
</div>

</div>

</>
}

export default StarbucksNav