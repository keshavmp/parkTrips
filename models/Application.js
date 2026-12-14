const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
   first_name: {
      type: String,
      required: true
   },
   last_name: {
      type: String,
      required: true
   },
   state: {
      type: String,
      required: true
   },
   // https://mongoosejs.com/docs/schematypes.html#string-validators
   email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
   },
   reason: {
      type: String,
   },
   trip: {
     type: String,
     required: true
   },
   submitted: {
    type: Date,
    default: () => Date.now(),
    immutable: true
   },
   
   
   party_size: {
      type: Number,
      required: true,
      min: 1
   },
   
});

const Application = mongoose.model("Application", applicationSchema);
module.exports = Application;