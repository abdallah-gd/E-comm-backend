const mongoose = require("mongoose");


const Schema = mongoose.Schema;

const OrderSchema = new Schema(
  {
    buyerId:{
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    },
    sellerId:{
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    },
    products: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          default: 1
        }
      }
    ],
    total:{
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("Order", OrderSchema);