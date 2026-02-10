import Product from "../models/Product.js"

export const createProduct = async (req, res) => {
  const product = await Product.create(req.body)
  res.json(product)
}

export const getProducts = async (req, res) => {
  const products = await Product.find()
  res.json(products)
}

export const updateProductDetails = async (req, res) => {
  const { approvedDetails } = req.body

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { approvedDetails },
    { new: true }
  )

  res.json(product)
}
