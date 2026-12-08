require("dotenv").config();
const { getAuth } = require("firebase-admin/auth");
const { getFirestore } = require("firebase-admin/firestore");
const express = require("express");
const cors = require("cors");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const app = express();
const admin = require("firebase-admin/app");
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.cert(serviceAccount),
});
async function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    req.user = await getAuth().verifyIdToken(token);
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://summarist-phi-coral.vercel.app"
  ]
}));
app.post("/webhook", express.raw({ type: "application/json" }), async (req, res) => {
  try {
    const event = stripe.webhooks.constructEvent(
      req.body,
      req.headers["stripe-signature"],
      process.env.STRIPE_WEBHOOK_SECRET
    );

    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      const session = event.data.object;
      const uid = session.metadata?.firebaseUID;

      if (uid && session.payment_status === "paid") {
        await getFirestore().collection("users").doc(uid).set(
          { subscription: "premium" },
          { merge: true }
        );
      }
    }

    res.sendStatus(200);
  } catch (error) {
    res.sendStatus(400);
  }
});
app.use(express.json());

app.post("/create-checkout-session", verifyToken, async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      client_reference_id: req.user.uid,
metadata: {
  firebaseUID: req.user.uid,
},
      line_items: [
        {
          price: "price_1Ui2RWIoUu5BggBE15fmXx5E",
          quantity: 1,
        },
      ],
      success_url: `${process.env.FRONTEND_URL || "http://localhost:5173"}/settings`,
cancel_url: `${process.env.FRONTEND_URL || "http://localhost:5173"}/choose-plan`,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Checkout failed" });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});