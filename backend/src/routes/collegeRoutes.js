import express from "express";
import College from "../models/college.js";

const router = express.Router();

// Get all colleges
router.get("/", async (req, res) => {
  try {
    const colleges = await College.find();
    res.json(colleges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Add a new college
router.post("/", async (req, res) => {
  try {
    const { name, location, established, rating } = req.body;
    const college = new College({ name, location, established, rating });
    await college.save();
    res.status(201).json(college);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
