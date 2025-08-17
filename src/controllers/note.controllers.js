import mongoose from "mongoose";
import { Note } from "../models/note.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const createNote = asyncHandler(async (req, res) => {
  const { title, content, isPublic } = req.body;

  if (!title || !content) {
    throw new ApiError(400, "Title and content are required");
  }

  const note = await Note.create({
    title,
    content,
    isPublic: isPublic || false,
    owner: req.user._id,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, note, "Note created successfully"));
});

const updateNote = asyncHandler(async (req, res) => {
  const { title, content, isPublic } = req.body;
  const note = await Note.findById(req.params.id);

  if (!note) {
    throw new ApiError(404, "Note not found");
  }

  if (note.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Not authorized to update this note");
  }

  note.title = title || note.title;
  note.content = content || note.content;
  note.isPublic = isPublic !== undefined ? isPublic : note.isPublic;

  await note.save();

  return res
    .status(200)
    .json(new ApiResponse(200, note, "Note updated successfully"));
});

const findNote = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id);
     console.log("Hitted")
  if (!note) {
    throw new ApiError(404, "Note not found");
  }

  if (!note.isPublic) {
    if (!req.user || note.owner.toString() !== req.user._id.toString()) {
      throw new ApiError(403, "Not authorized to view this note");
    }
  }

  return res
    .status(200)
    .json(new ApiResponse(200, note, "Note fetched successfully"));
});

const deleteNote = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    throw new ApiError(404, "Note not found");
  }

  if (note.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Not authorized to delete this note");
  }

  await note.deleteOne();

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Note deleted successfully"));
});

const getAllPublicNotes = asyncHandler(async (req, res) => {
  const notes = await Note.find({ isPublic: true }).populate(
    "owner",
    "username"
  );

  if (!notes || notes.length === 0) {
    throw new ApiError(404, "No public notes found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, notes, "Public notes fetched successfully"));
});

const getAllPublicAndPersonalPrivateNote = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  if (!userId) {
    throw new ApiError(400, "User is not authorized! Login/Register first");
  }

  const notes = await Note.find({
    $or: [{ isPublic: true }, { owner: new mongoose.Types.ObjectId(userId) }],
  })
    .populate("owner", "username")
    .lean();

  if (!notes || notes.length === 0) {
    throw new ApiError(404, "No notes found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, notes, "Notes fetched successfully"));
});

const getAllPersonalPrivateNotes = asyncHandler(async (req, res) => {
  const userId = req.user?._id;

  if (!mongoose.isValidObjectId(userId)) {
    throw new ApiError(400, "Not authorized or suspicious id");
  }

  const notes = await Note.find({
    owner: new mongoose.Types.ObjectId(userId),
    isPublic:false
  }).lean();

  if (!notes || notes.length === 0) {
    throw new ApiError(404, "No notes found, please add some");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, notes, "Private notes fetched successfully"));
});

export {
  createNote,
  updateNote,
  findNote,
  deleteNote,
  getAllPublicNotes,
  getAllPublicAndPersonalPrivateNote,
  getAllPersonalPrivateNotes,
};
