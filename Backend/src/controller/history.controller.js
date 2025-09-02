const Chat = require("../models/Chat.model.js");

const getHistory = async (req, res) => {
  try {
    const user = req.userId || req.user._id;
    const history = await Chat.find({ user }).sort({ createdAt: -1 });

    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getHistory };
