import express from "express";
import Admission from "../models/Admission.js"; // 👈 make sure this model exists
import auth from "../middleware/auth.js"; // 👈 JWT middleware

const router = express.Router();

// ✅ Get logged-in user's admissions
router.get("/", auth, async (req, res) => {
  try {
    const admissions = await Admission.find({ userId: req.user.id })
      .populate("collegeId"); // fetch college details too
    res.json(admissions || []); // always send an array
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// ✅ Book a new admission
router.post("/", auth, async (req, res) => {
  try {
    const { collegeId, course } = req.body;

    const newAdmission = new Admission({
      userId: req.user.id,
      collegeId,
      course,
      date: new Date(),
    });

    await newAdmission.save();
    res.status(201).json(newAdmission);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to book admission" });
  }
});

export default router;
