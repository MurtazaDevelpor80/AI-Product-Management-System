import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
  name: String,
  description: String,

  aiGeneratedDetails: [String],
  approvedDetails: [String]
}, { timestamps: true })

export default mongoose.model("Product", productSchema)
