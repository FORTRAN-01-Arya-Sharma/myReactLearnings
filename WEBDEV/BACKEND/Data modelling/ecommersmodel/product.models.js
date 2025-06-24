import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
  description:{
    type:String,
    required:true,
  },
  name:{
    type:String,
    required:true,
  },
  productImage:{
    type:String
  },
  price:{
    type:Number,
    default:0,
  },
  stock:{
    typr:Number,
    default:0,
  },
  category:{
    typr:mongoose.Schema.Types.ObjectId,
    ref:"Catogory",
    required:true,
  },
  owner:{
    typr:mongoose.Schema.Types.ObjectId,
    ref:"User",
  }
}, {timestamps: true})

export const Product = mongoose.model("Product", productSchema)