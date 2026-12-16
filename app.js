import express from "express";
const app = express();
import db from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
app.use(express.json()); 
app.use("/users", userRoutes);
app.get("/", (req, res) => {
  res.send("My first backend server is running!");
});
app.get("/about",(req,res)=>{
    res.send("This is my first Backend Application");
});
app.get("/home",(req,res)=>{
    res.send("Welcome To My First API");
});
app.get("/products",(req,res)=>{
  const products = [
    {id:1,name:"Chivita",price:2000},
    {id:2,name:"Mercedes",price:7000},
    {id:3,name:"Dior",Price:1500}, 
  ];
  res.json(products);
});
app.get("/practices",(req,res)=>{
  const practices = {
    "project": "My First API",
    "language": "JavaScript",
    "framework": "Express"
  };
  res.json(practices);
});
app.post("/products",(req,res)=>{
  const newProduct = req.body;
  res.json({
    message: "Product received sucessfully",
    product: newProduct
 }); 
});
async function startServer() {
  try {
    const connection = await db.getConnection();
    console.log("MySQL connected successfully!");
    connection.release();

    app.listen(3000, () => {
      console.log("Server is running on http://localhost:3000");
    });
  } catch (error) {
    console.error("MySQL connection failed:", error.message);
  }
}

startServer();

