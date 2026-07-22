const bcrypt = require("bcryptjs");
const auth = require("../middleware/authMiddleware");

router.get("/profile", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    res.json(user);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

router.put("/profile", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.name = req.body.name;

    await user.save();

    res.json({
      message: "Profile updated",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

router.put("/change-password", auth, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id);

    const isMatch = await bcrypt.compare(
      oldPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Old password is incorrect",
      });
    }

    const salt = await bcrypt.genSalt(10);

    user.password = await bcrypt.hash(
      newPassword,
      salt
    );

    await user.save();

    res.json({
      message: "Password updated successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

