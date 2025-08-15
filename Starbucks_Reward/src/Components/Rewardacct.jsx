import "../Style/Reward.css"

function Rewardacct() {
  return (
    <>
      <div className="rewardCreate">
        <h2>Getting started is easy</h2>
        <p className="classP">Earn Stars and get rewarded in a few easy steps.</p>
        <div className="rowINcreate">
          <div className="creatingACCT">
            <p className="borderONE">1</p>
            <h3>Create an account</h3>
            <p className="boldP">
              To get started, <a href="#">join now</a>. You can also{" "}
              <a href="#">Join in the app</a> to get access to the full range of
              Starbucks® Rewards benefits.
            </p>
          </div>
          <div className="orderPLACE">
            <p className="borderTWO">2</p>
            <h3>Order and pay how you’d like</h3>
            <p className="boldP">
              Use cash, credit/debit card or save some time and pay right
              through the app. You’ll collect Stars all ways.{" "}
              <a href="#">Learn how</a>
            </p>
          </div>
          <div className="starEARN">
            <p className="borderTHREE">3</p>
            <h3>Earn Stars, get Rewards</h3>
            <p className="boldP">
              As you earn Stars, you can redeem them for Rewards—like free food,
              drinks, and more. Start redeeming with as little as 25 Stars!
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Rewardacct;
