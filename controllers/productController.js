
const Product = require("../models/productModel");

const addProduct = async (req,res) =>{
  try{
    const product = new Product(req.body);
    if (!product.name || !product.price || !product.sellerId) {
      console.log("error! input incompatible");
      return  res.status(400).json({message:"wrong input value"});
    }
    await product.save();
    console.log("Product added successfuly");
  res.status(201).json({message:"Product added successfuly"});
    
  }catch(error){
    console.error('error adding the product ', error);
    res.status(500).json({message : "error creating a user"});
  }
};

const readAllProducts = async (req,res) =>{
  try{
    const products = await Product.find();
    if(!products){
      console.log("stock is empty no products availble");
      return res.status(404).json("stock is empty no products availble");
    };
    res.status(200).json({messag:"all products",products});

  }catch(error){
    console.error('error displaying all products ', error);
    res.status(500).json({message : "error displaying products"});
  }
};
const getProductById = async (req,res) => {
  try{
    const ProductF = await Product.findById(req.params.id);
    if(!ProductF){
      console.log("error 404  ?   product NOT FOUND");
      return res.status(404).json({message:"product not found"});
    }
    console.log(" product : ", ProductF);
    res.status(200).json(ProductF);
  }catch(error){
    console.error('error getting  : ', error);
    res.status(500).json({message : "error getting Product"});
  }
};
const updateProductDetails = async (req,res) =>{
  try{
    const id = req.params.id
    const productU = await Product.findByIdAndUpdate(id,req.body,{new: true});
  if(!productU){
      console.log("error 404  ?  product NOT FOUND");
      return res.status(404).json({message:"product not found"});
    }
    console.log(" updated product : ", productU);
    res.status(200).json(productU);
  }catch(error){
    console.error('error updating product : ', error);
    res.status(500).json({message : "error updating product"});
  }
};
const deleteProduct = async (req,res) =>{
  try{
    const id = req.params.id;
    await Product.findByIdAndDelete(id);
  res.status(200).json({message : "PRODUCT DELETED"});
  }catch(error){
    console.error('error DELETING PRODUCTS: ', error);
    res.status(500).json({message : "error DELETING PRODUCTS"});
  }
};
const readUserProducts = async (req,res) => {
  const id = req.user.userId;
  try{
    const products = await Product.find({ sellerId: id });
    if(!products){
      console.log("stock is empty no products availble");
      return res.status(404).json("stock is empty no products availble");
    };
    res.status(200).json({messag:"all products",products});

  }catch(error){
    console.error('error displaying all products ', error);
    res.status(500).json({message : "error displaying products"});
  }
};


module.exports = {addProduct,readAllProducts,getProductById,updateProductDetails,deleteProduct,readUserProducts};