const Order = require("../models/orderModel");

const creatOrder = async (req,res) =>{
  try{
    const order = new Order(req.body);
    if (!order.buyerId || !order.sellerId || !order.products) {
      console.log("error! input incompatible");
      return  res.status(400).json({message:"wrong input value"});
    }
    await order.save();
    console.log("order created successfuly : ",order);
    res.status(201).json({message:"order created :",order});

  }catch(error){
    console.error('error creating order ', error);
    res.status(500).json({message : "error creating a order"});
  }
};

const getMyOrders = async (req,res) =>{
  const id = req.user.userId;
  try{
    const orders = await Order.find({ buyerId: id });
    if(!orders){
      console.log("no orders have been made by this user");
      return res.status(404).json("no orders have been made by this user");
    };
    res.status(200).json({messag:"all products",orders});
  }catch(error){
    console.error('error creating order ', error);
    res.status(500).json({message : "error creating a order"});  
  };

};

module.exports = {creatOrder,getMyOrders};