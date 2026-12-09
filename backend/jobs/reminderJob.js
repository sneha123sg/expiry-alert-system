const cron = require("node-cron");
const Item = require("../models/Item");
const transporter = require("../utils/mailer");

cron.schedule("*/10 * * * *", async () => {
  console.log("Checking reminders...");
  try {
    const reminders = await Item.find({
      reminderDateTime: { $lte: new Date() },
      notified: false,
    });

    for (const item of reminders) {
      await transporter.sendMail({
        from: process.env.EMAIL,
        to: item.email,
        subject: "Expiry Reminder",
        html: `
          <h2>Expiry Alert</h2>
          <p>Hello,</p>
          <p>Your ${item.category} - <b>${item.itemName}</b> is going to expire.</p>
          <p><b>Expiry Date :</b> ${new Date(item.expiryDate).toDateString()}</p>
          <p>Please use it before expiry.</p>
        `,
      });
      item.notified = true;
      await item.save();
      console.log("Email sent to", item.email);
    }
  } catch (err) {
    console.log(err);
  }
});
