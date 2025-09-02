import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, unique: true, required: true },
  password: String,
  country: String,
  age: Number
});

export default mongoose.model("User", userSchema);
