const mongoose = require("mongoose");
const { type } = require("os");
mongoose
  .connect("mongodb://127.0.0.1:27017/bloodbank")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const registerSchema = mongoose.Schema({
  species_type: {
    type: String,
  },
  breed: {
    type: String,
  },
  blood_group: {
    type: String,
  },
  age_year: {
    type: Number,
  },

  //Owner Info
  owner_name: {
    type: String,
  },
  contact_no: {
    type: String,
    required: true,
    match: [/^\d{10}$/, "Phone number must be 10 digits"],
  },
  city: {
    type: String,
  },
  address: {
    type: String,
  },

  //Health Info
  diseased: {
    type: Boolean,
  },
  blood_donation_date: {
    type: Date,
    default: Date.now,
  },
});

const register = new mongoose.model("register", registerSchema);
module.exports = register;

// async function regis() {
//   const reg1 = new register({
//     species_type: "Dog",
//     breed: "Labra",
//     blood_group: "A+",
//     age_year: 7,
//     owner_name: "Shubham",
//     contact_no: "7559493128",
//     city: "Nanded",
//     address: "Labh Nagar",
//     diseased: false,
//   });
//   await reg1.save();
//   console.log(reg1);
// }

// regis();
