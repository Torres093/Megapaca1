const productsController = {}; 
import productsModel from "../models/products";
productsController.getProducts = async (req, res) => {
    const products = await productsModel.findOne()
    res.json
}