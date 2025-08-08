
const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const loginUser = async (req,res) => {
  const { email, password } = req.body;
  try{
    const user = await User.findOne({email});

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    };
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
      if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
      const token = jwt.sign(
      { userId: user._id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });

  }catch(error){
      
  }

};

const createUser = async (req,res) => {
    const user = req.body
    if (!user.name || !user.email || !user.password || !user.role) {
    return res.status(400).json({ 
      success: false, 
      message: "Name and email and password and role are required" 
    });
  };
  try{
  //hash password
    const hashedPassword = await bcrypt.hash(user.password,10);
    console.log("Hashed password:", hashedPassword);
  // 
  user.password = hashedPassword;
  if(req.file){
    user.avatar = req.file.path;
  };
  const newUser = new User(user)
  await newUser.save();
  res.status(201).json({ 
      success: true, 
      message: "User created successfully", 
      data: user 
    });
    
  }catch(error){
    console.error('error creating a user ', error);
    res.status(500).json({message : "error creating a user"});
  }
};

const getAllUsers = async (req,res) =>{
  if(req.user.role !== "admin"){
    return res.status(401).json({
      success: false,
      message: "admin access required",
    });

  }
  try{
    const users = await User.find().select("-password");
    if(!users){
      console.log("error : users not found 404");
      return res.status(404).json({message:"users not found"});
    }
    console.log(" current users : ", users);
    res.status(200).json(users);
  }catch(error){
    console.error('error getting all users : ', error);
    res.status(500).json({message : "error getting users"});
  }

};

const getUserById = async (req,res) => {
  try{
    const UserF = await User.findById(req.params.id);
    if(!UserF){
      console.log("error 404  ?   USER NOT FOUND");
      return res.status(404).json({message:"user not found"});
    }
    console.log(" current user : ", UserF);
    res.status(200).json(UserF);
  }catch(error){
    console.error('error getting all users : ', error);
    res.status(500).json({message : "error getting users"});
  }
};
const updateUser = async (req,res) =>{
  try{
    const id = req.params.id
    const userU = await User.findByIdAndUpdate(id,req.query,{new: true});
  if(!userU){
      console.log("error 404  ?   USER NOT FOUND");
      return res.status(404).json({message:"user not found"});
    }
    console.log(" updated user : ", userU);
    res.status(201).json(userU);
  }catch(error){
    console.error('error updating user : ', error);
    res.status(500).json({message : "error updating users"});
  }
};

const deleteUser = async (req,res) =>{
  try{
    const id = req.params.id;
    await User.findByIdAndDelete(id);
    res.status(200).json({message : "USER DELETED"});
  }catch(error){
    console.error('error DELETING USER : ', error);
    res.status(500).json({message : "error DELETING USER"});
  }
};
const getME = async (req,res) =>{

  const id = req.user.userId;
  try{

    const userData = await User.findOne({ _id: id });

    res.status(200).json(userData);

  }catch(error){
    console.error('error finding USER : ', error);
    res.status(500).json({message : "error finding USER"});
  };

};

module.exports = {createUser,getAllUsers,getUserById,updateUser,deleteUser,loginUser,getME};