const connectDb = require("./config/dbcnx");
const express = require("express");
const userRouters = require("./routes/userRoutes");
const productRouters = require("./routes/productRoutes");
const orderRouters = require("./routes/orderRoutes")
require("dotenv").config();
const app = express();
connectDb();
app.use(express.json());
app.use("/users",userRouters);
app.use("/products",productRouters);
app.use("/orders",orderRouters);
app.listen(process.env.PORT,() => {
  console.log(`Server is running on port ${process.env.PORT}`);  
});