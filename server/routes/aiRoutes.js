import express from "express"
import { generateDetails } from "../controllers/aiController.js"

const router = express.Router()

router.post("/generate", generateDetails)

export default router
