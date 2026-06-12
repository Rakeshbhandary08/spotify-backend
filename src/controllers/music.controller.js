const jwt = require("jsonwebtoken");
const musicModel = require("../models/music.model");
const { uploadFile } = require("../services/storage.service");

const albumModel = require("../models/album.model");
const userModel = require("../models/user.model");

console.log("musicModel:", musicModel);

//create a music
async function createMusic(req, res) {
  try {
    const { title } = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString("base64"));

    const music = await musicModel.create({
      uri: result.url,
      title,
      artist: req.user.id,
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
    return res.status(400).json({ message: err });
  }
}

async function createAlbum(req, res) {
  try {
    const { title, musics } = req.body;

    const user = await userModel.findById(req.user.id);

    const album = await albumModel.create({
      title,
      artistName: user.username,
      artist: req.user.id,
      musics: musics,
    });
    res.status(201).json({
      message: "album created successfully",
      album: {
        id: album._id,
        title: album.title,
        artist: album.artist,
        music: album.musics,
      },
    });
  } catch (err) {
    return res.status(400).json({ message: err });
  }
}

async function getAllMusics(req, res) {
  const music = await musicModel.find().limit(2).populate("artist", "username");

  return res
    .status(200)
    .json({ message: "Musices Fetched Successfully", musics: music });
}

async function getAllAlbums(req, res) {
  try {
    const albums = await albumModel
      .find()
      .select("title artist")
      .populate("artist", "username");

    return res
      .status(200)
      .json({ message: "Fetched all albums successfully", albums: albums });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ message: err });
  }
}

async function getAlbumById(req, res) {
  const albumId = req.params.albumId;

  const album = await albumModel
    .findById(albumId)
    .populate("artist", "username")
    .populate("musics", "title");

  return res
    .status(200)
    .json({ message: "Album fetched successfully", album: album });
}

module.exports = {
  musicController: {
    createMusic,
    createAlbum,
    getAllMusics,
    getAllAlbums,
    getAlbumById,
  },
};
