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
    const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
      // returnDocument: "after" → returns the updated document (equivalent to new: true)
      // returnDocument: "before" → returns the original document (equivalent to new: false)
    });

    if (!updatedItem) {
      return res.status(404).json({
        error: "Item not found",
      });
    }

    res.json(updatedItem);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;
