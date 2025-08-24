import mongoose from "mongoose";

const JobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["Full-time (On-site)", "Part-time (Remote)"],
      required: true,
    },
    salary: {
      type: Number,
      min: 0,
    },
    description: {
      type: String,
      required: true,
    },
    qualifications: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Job", JobSchema);
