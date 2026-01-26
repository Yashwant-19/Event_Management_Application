import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
  eventName: {type: String,required: true,},
  eventVenue: {type: String,required: true,},
  eventDate: {type: String,required: true,},
  budget: {type: Number,required: true,},
  description: {type: String,required: true,},
  requirements: {type: String,default: "",},
  submittedAt: {type: Date,default: Date.now,},
});

export default mongoose.models.Event || mongoose.model("Event", EventSchema);
