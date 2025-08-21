import mongoose from "mongoose";

const AdmissionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: "College", required: true },
  course: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Admission", AdmissionSchema);
