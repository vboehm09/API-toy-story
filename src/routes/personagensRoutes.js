import express from "express";
import { createPersoangem, deletePersonagem, getAllPersonagens, getPersonagensById, updatePersonagem } from "../controllers/personagensControllers.js";

const router = express.Router();

router.get("/", getAllPersonagens);
router.get("/:id", getPersonagensById);
router.post("/", createPersoangem);
router.delete("/:id", deletePersonagem);
router.put("/:id", updatePersonagem)

export default router;