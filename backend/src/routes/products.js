import express from "express"; 
import products from "../models/products";

const router = express.Router(); 

router.route("/")
.get(productsController.getProducts)
.post(products.); 

router.route("/:id")
.put()
.delete(); 

export default router; 






