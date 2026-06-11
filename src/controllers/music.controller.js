const jwt = require("jsonwebtoken");
const musicModel = require("../models/music.model");
const { uploadFile } = require("../services/storage.service");


const albumModel = require("../models/album.model");
const userModel = require("../models/user.model");

console.log("musicModel:", musicModel);

//create a music
async function createMusic(req, res) {
  const token = req.cookies.Token;

  try {
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "artist") {
      return res
        .status(403)
        .json({ message: "You don't have access to create a music" });
    }

    const { title } = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString("base64"));

    const music = await musicModel.create({
      uri: result.url,
      title,
      artist: decoded.id,
    });

    res.status(201).json({
      message: "Music created successfully",
      music: {
        id: music._id,
        uri: music.uri,
        title: music.title,
        artist: music.artist,
      },
    });
  } catch (err) {
    console.log(err);
    return res.status(402).json({ message: "Unauthorized" });
  }
}

async function createAlbum(req, res) {
  try {
    const token = req.cookies.Token 

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    //verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
   console.log(decoded)
    if (decoded.role !== "artist") {
      return res
        .status(403)
        .json({ message: "You don't have access to create album" });
    }
    const {title,musics}=req.body;

    const user=await userModel.findById(decoded.id)

    const album=await albumModel.create({
      title,
      artistName:user.username,
      artist:decoded.id,
      musics:musics
    })
    res.status(201).json({message:"album created successfully",
      album:{
        id:album._id,
        title:album.title,
        artist:album.artist,
        music:album.musics
      }
    })
  } catch (err) {
    console.log(err)
    return res.status(400).json({ Error: err });
  }
}

module.exports = {
  musicController: {
    createMusic,
    createAlbum
  },
};
