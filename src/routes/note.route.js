import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createNote, deleteNote, findNote, getAllPersonalPrivateNotes, getAllPublicAndPersonalPrivateNote, getAllPublicNotes, updateNote } from "../controllers/note.controllers.js";



const router = Router();



router.route("/createNote").post(verifyJWT,createNote)
router.route("/updateNote/:id").put(verifyJWT,updateNote)
router.route("/publicNotes").get(verifyJWT,getAllPublicNotes)
router.route("/availableNotes").get(verifyJWT,getAllPublicAndPersonalPrivateNote)
router.route("/privateNotes").get(verifyJWT,getAllPersonalPrivateNotes)
router.route("/deleteNote/:id").delete(verifyJWT,deleteNote)
router.route("/findNote/:id").get(verifyJWT,findNote)



export default router