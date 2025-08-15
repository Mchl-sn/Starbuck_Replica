import "../Style/Fave.css";
import star from "../assets/star (2).png";
import customONE from "../assets/25.png";
import customTWO from "../assets/100.png";
import customTHREE from "../assets/200.png";
import customFOUR from "../assets/300.png";
import customFIVE from "../assets/400.png";

function Favesection() {
  return (
    <>
      <div className="Favegrid`">
        <div className="faveflex">
          <h2 className="globalh2">Get your favorites for free</h2>
          <ul>
            <li>
              <p className="peep">
                25
                <span>
                  <img src={star} />
                </span>
              </p>
              <div className="firstCust">
                <img src={customONE} />
                <div className="text">
                  <h2>Customize your drink</h2>
                  <p>
                    Make your drink just right with an extra espresso shot or a
                    dash of your favorite syrup.
                  </p>
                </div>
              </div>
            </li>
            <li>
              <p className="peep">
                100
                <span>
                  <img src={star} />
                </span>
              </p>
              <div className="secondCust">
                <img src={customTWO} />
                <div className="text">
                  <h2>
                    Brewed hot or iced coffee or tea, bakery item, packaged
                    snack and more
                  </h2>
                  <p>
                    Treat yourself to an iced coffee, buttery croissant, bag of
                    chips and more.
                  </p>
                </div>
              </div>
            </li>
            <li>
              <p className="peep">
                200
                <span>
                  <img src={star} />
                </span>
              </p>
              <div className="thirdCust">
                <img src={customTHREE} />
                <div className="text">
                  <h2>
                    Handcrafted drink (Cold Brew, lattes and more) or hot
                    breakfast
                  </h2>
                  <p>
                    Turn good mornings great with a delicious handcrafted drink
                    of your choice, breakfast sandwich or oatmeal on us.
                  </p>
                </div>
              </div>
            </li>
            <li>
              <p className="peep">
                300
                <span>
                  <img src={star} />
                </span>
              </p>
              <div className="fourthCust">
                <img src={customFOUR} />
                <div className="text">
                  <h2>Sandwich, protein box or at-home coffee</h2>
                  <p>
                    Enjoy a PM pick-me-up with a lunch sandwich, protein box or
                    a bag of coffee—including Starbucks VIA Instant®.
                  </p>
                </div>
              </div>
            </li>
            <li>
              <p className="peep">
                400
                <span>
                  <img src={star} />
                </span>
              </p>
              <div className="lastCust">
                <img src={customFIVE} />
                <div className="text">
                  <h2>Select Starbucks® merchandise</h2>
                  <p>
                    Take home a signature cup, drink tumbler or your choice of
                    coffee merch up to $20.
                  </p>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Favesection;
