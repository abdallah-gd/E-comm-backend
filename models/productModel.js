const mongoose = require("mongoose");


const Schema = mongoose.Schema;

const ProductSchema = new Schema(
  {
    name: {
      type: String,
      trim: true,
      required: true,
    },
    description:{
    type: String,
    trim: true,
    maxlength: 200,
    },
    stock:{
      type:Number,
      default:0,
    },
    price:{
      type:Number,
      required:true,
      default:0,
    },
    sellerId:{
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    }
  },
  {
    timestamps: true,
    versionKey: false,
  }
);
module.exports = mongoose.model("Product", ProductSchema);
