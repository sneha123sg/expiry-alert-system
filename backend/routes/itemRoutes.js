const router = require("express").Router();
const Item = require("../models/Item");

// GET all items
router.get("/", async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD item
router.post("/", async (req, res) => {
  try {
    console.log(req.body);
    const item = new Item(req.body);
    console.log(item);
    const saved = await item.save();
    console.log(saved);
    res.status(201).json(saved);
  } catch (err) {
    console.log(err);
    res.status(400).json(err);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({
      message: "Item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      {
        itemName: req.body.itemName,
        category: req.body.category,
        expiryDate: req.body.expiryDate,
        reminderDateTime: req.body.reminderDateTime,
        email: req.body.email,

        // Reset notification status whenever item is updated
        notified: false,
      },
      {
        // returnDocument: "after" → returns the updated document (equivalent to new: true)
        // returnDocument: "before" → returns the original document (equivalent to new: false)
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!updatedItem) {
      return res.status(404).json({
        error: "Item not found",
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

router.post("/", async (req, res) => {
  try {
    const item = new Item({
      itemName: req.body.itemName,
      category: req.body.category,
      expiryDate: req.body.expiryDate,
      reminderDateTime: req.body.reminderDateTime,
      email: req.body.email,
    });

    await item.save();

    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
