const router = require("express").Router();
const Item = require("../models/Item");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, async (req, res) => {
  try {
    console.log("JWT USER ID:", req.user.id);

    const items = await Item.find({
      userId: req.user.id,
    });

    console.log(
      "RETURNING:",
      items.map((item) => ({
        name: item.itemName,
        userId: item.userId,
      })),
    );

    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: err.message,
    });
  }
});

// ADD ITEM FOR LOGGED-IN USER
router.post("/", authMiddleware, async (req, res) => {
  try {
    console.log("Logged in user:", req.user.id);
    console.log("Received item:", req.body);

    const item = new Item({
      itemName: req.body.itemName,
      category: req.body.category,
      expiryDate: req.body.expiryDate,
      reminderDateTime: req.body.reminderDateTime,
      email: req.body.email,

      // VERY IMPORTANT
      // Get user ID from JWT
      userId: req.user.id,
    });

    const saved = await item.save();

    console.log("Saved item:", saved);

    res.status(201).json(saved);
  } catch (err) {
    console.error(err);

    res.status(400).json({
      error: err.message,
    });
  }
});

// DELETE USER'S OWN ITEM ONLY

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deletedItem = await Item.findOneAndDelete({
      _id: req.params.id,

      // Make sure this item belongs to logged-in user
      userId: req.user.id,
    });

    if (!deletedItem) {
      return res.status(404).json({
        message: "Item not found or unauthorized",
      });
    }

    res.json({
      message: "Item deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
});

// UPDATE USER'S OWN ITEM ONLY

router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const updatedItem = await Item.findOneAndUpdate(
      {
        _id: req.params.id,

        // Only allow owner to update
        userId: req.user.id,
      },

      {
        itemName: req.body.itemName,
        category: req.body.category,
        expiryDate: req.body.expiryDate,
        reminderDateTime: req.body.reminderDateTime,
        email: req.body.email,

        notified: false,
      },

      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedItem) {
      return res.status(404).json({
        error: "Item not found or unauthorized",
      });
    }

    res.json(updatedItem);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;
