import express from 'express'
import { postMovie, getMovie, getMovieById, updateMovieById, deleteMovieById } from '../controller/movieController.js';
const router = express.Router();

router.post("/", postMovie)
router.get("/", getMovie)
router.get("/:id", getMovieById)
router.put("/:id", updateMovieById)
router.delete("/:id", deleteMovieById)


export default router;