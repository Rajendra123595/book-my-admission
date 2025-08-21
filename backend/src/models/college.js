import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  established: { type: Number },
  rating: { type: Number, default: 0 }
});

export default mongoose.model("College", collegeSchema);
