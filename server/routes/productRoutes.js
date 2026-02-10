import express from "express"
import {
  createProduct,
  getProducts,
  updateProductDetails
} from "../controllers/productController.js"

const router = express.Router()

router.post("/", createProduct)
router.get("/", getProducts)
router.put("/:id", updateProductDetails)

export default router
