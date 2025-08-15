import "../Style/Hero.css"
import imgONE from "../assets/starhand.jpg"
// import imgTWO from "./assets/starSecod.jpg";
// import imgTHREE from "./assets/starThird.webp";
// import imgFOtT from "./assets/starFourth.jpg";

function Herosection() {
  return (
    <>
     <div className="herosection">
        <div className="starreward">
    <p>Starbucks <span>&reg;</span>Rewards</p>
</div>
         <div className="rowTop">
        <div className="sideRIGHT">
          <img src={imgONE} alt="Drink Starbucks" />
        </div>
        <div className="sideLEFT">
        <div className="innerPad">
              <h1>It’s a great day for free coffee</h1>
          <p className="firstp">
            Sign up and start enjoying the perks of Starbucks® Rewards.
          </p>
          <button>Join now</button>
          <p className="lastp" >It's even better <a href="#">with the app.</a></p>
        </div>
        </div>
      </div>
     </div>
    </>
  );
}

export default Herosection;
