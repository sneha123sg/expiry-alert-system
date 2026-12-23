const dotenv = require("dotenv").config();

const express = require("express");
const cron = require("node-cron");
const mongoose = require("mongoose");
const cors = require("cors");

// const { Resend } = require("resend");

// const Item = require("./models/Item");
const itemRoutes = require("./routes/itemRoutes");
const userRoutes = require("./routes/userRoutes");

// const resend = new Resend(process.env.RESEND_API_KEY);

const app = express();
app.use(express.json());

const port = process.env.PORT || 5000;

app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    require("./jobs/reminderJob");

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });


app.use("/api/items", itemRoutes);
app.use("/api/users", userRoutes);


// cron.schedule("0 8 * * *", async () => {
//   const expiringItems = await Item.find({
//     expiryDate: { $lte: new Date() },
//     notified: false,
//   });
//   for (const item of expiringItems) {
//     await resend.emails.send({
//       from: "onboarding@resend.dev",
//       to: item.email,
//       subject: `Alert: ${item.itemName} expired!`,
//       html: `<p>Your item ${item.itemName} expired.</p>`,
//     });
//     await Item.updateOne({ _id: item._id }, { notified: true });
//   }
// });