const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({
   //https://mongoosejs.com/docs/schematypes.html#indexes
   name: {
      type: String,
      required: true,
      unique: true
   },
   start: {
      type: String,
      required: true
   },
   destination: {
      type: String,
      required: true
   },
   short_description: {
      type: String,
      required: true
   },
   long_description: {
      type: String,
      required: true
   },
   region: {
      type: String,
      required: true
   },
   season: {
     type: String,
     required: true
   },
   //https://mongoosejs.com/docs/schematypes.html#number-validators
   duration: {
      type: Number,
      required: true,
      min: 0
   },
   price_per_person: {
      type: Number,
      required: true, 
      min: 0
   },
   capacity: {
      type: Number,
      required: true,
      min: 0
   },
   spots_taken: {
      type: Number,
      default: 0
   },
   // https://mongoosejs.com/docs/schematypes.html#arrays
   highlights: {
     type: [String],
   }
});

const Trip = mongoose.model("Trip", tripSchema);
module.exports = Trip;