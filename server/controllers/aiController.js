import { generateAIContent } from "../config/ai.js"

export const generateDetails = async (req, res) => {
  const { description } = req.body

  const aiDetails = await generateAIContent(description)

  res.json(aiDetails)
}
