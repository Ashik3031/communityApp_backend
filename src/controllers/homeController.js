import Event from "../models/Event.js";
import Notice from "../models/Notice.js";

// GET Events List
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json({ success: true, events });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching events" });
  }
};

// GET Notices List
export const getNotices = async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });
    res.json({ success: true, notices });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching notices" });
  }
};
