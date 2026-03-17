import { Schema, model } from "mongoose";

const productsSchema = new Schema({
    name:{
        type: String
    },
    description:{
        type: String
    },
    price:{
        type: Number
    },
    stock:{
        type: Number
    }
}, {
    timestamps: true, 
    stric: false
})

export default model ("products", productsSchema)