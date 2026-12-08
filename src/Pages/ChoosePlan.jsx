import { getAuth } from "firebase/auth";

function ChoosePlan() {
   const handleUpgrade = async () => {
  try {
    const user = getAuth().currentUser;

    if (!user) {
      alert("Please log in first");
      return;
    }

    const token = await user.getIdToken();

    const response = await fetch(
      "https://summarist-backend-z3ph.onrender.com/create-checkout-session",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.url) {
      throw new Error("Checkout failed");
    }

    window.location.href = data.url;
  } catch (error) {
    console.error(error);
    alert("Unable to start checkout");
  }
};

return (

<div className="choose-plan">

<h1 className="choose-plan__title">Choose your plan</h1>

<div className="choose-plan__cards">

<div className="plan-card">

<h2>Basic</h2>

<p className="plan-card__price">Free</p>
<ul className="plan-card__features">

<li>Access to basic summaries</li>

<li>Limited library access</li>

</ul>

<button className="plan-card__button">Current Plan</button>

</div>

<div className="plan-card">

<h2>Premium</h2>

<p className="plan-card__price">$9.99/month</p>
<ul className="plan-card__features">

<li>Unlimited summaries</li>

<li>Full library access</li>

<li>Premium features</li>

</ul>

<button
  className="plan-card__button"
  onClick={handleUpgrade}
>
  Upgrade
</button>

</div>

</div>

</div>

);

}

export default ChoosePlan;