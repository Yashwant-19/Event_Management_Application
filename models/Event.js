import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
  eventName: {type: String,required: true,},
  eventVenue: {type: String,required: true,},
  eventDate: {type: String,required: true,},
  budget: {type: Number,required: true,},
  description: {type: String,required: true,},
  requirements: {type: String,default: "",},
  submittedAt: {type: Date,default: Date.now,},

    status: {
    type: String,
    default: "pending_verification", 
    enum: [
      "pending_verification",
      "verified",
      "approved",
      "rejected"
    ]
  },

  comments: [
    {
      role: String,        // verifier / authority
      message: String,
      createdAt: {
        type: Date,
        default: Date.now
      }
    }
  ],

  verifiedBy: String,
  verifiedAt: Date,

  submittedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Event || mongoose.model("Event", EventSchema);
