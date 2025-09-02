import express from "express";
import multer from "multer";
import Music from "../models/Music.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/create", upload.array("images", 10), async (req, res) => {
  try {
    const { userId, songs } = req.body;
    const parsedSongs = JSON.parse(songs);

    if (parsedSongs.length > 10) return res.status(400).json({ msg: "Max 10 songs" });

    const newSongs = parsedSongs.map((song, index) => ({
      ...song,
      userId,
      image: req.files[index].path
    }));

    await Music.insertMany(newSongs);
    res.json({ msg: "Songs added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/all", async (req, res) => {
  try {
    const songs = await Music.find().populate("userId", "name country age");
    res.json(songs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
