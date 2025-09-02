import mongoose from "mongoose";

const musicSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  genre: String,
  country: String,
  artist: String,
  language: String,
  link: String,
  image: String
});

export default mongoose.model("Music", musicSchema);
