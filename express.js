const express = require('express');
const mongoose = require('mongoose')
//Creating Server in Express
const app = express();
app.use(express.json());
   

let productSchema = mongoose.Schema({

name:{
    type:String,
    required:[true,"Please Give the Name for product"],
    min:[2,"Please make it 2 char"]
},
quantity:{
    type:Number,
    required:[true,"Please Give the quantity for product"],
    min:[100,"Minimun Pieces should be Hundred"],
    max:[300000,"Maximum Pieces cannot be More than 300000"]
},
category:{
    type:String,
    enum:["Clothing","HouseHold","Electronics"],
    required:[true,"Please Give Category of Product"]

}

})

//Model Creation (or) collection Creation
let productModel = mongoose.model("products")

//Get All Products
app.get("/products",(req,res)=>{
   productModel.find()
        .then((data)=>res.send(data))
        .catch((err)=>console.log(err))
    })


//Post method
app.post("/products",(req,res)=>{
    let body = req.body;
    productModel.create(body)
    .then(()=>{
        res.send({"message":"Product Added Succesfully"})
    })
    .catch((err)=>{
        console.log(err)
    })
})





// Connecting MongDB
mongoose.connect("mongodb://localhost:27017/Iswarya")
.then(()=>{
    console.log("Connected To MongoDB")
})
.catch((err)=>{
    console.log(err)
})






//Connecting To Port Number
app.listen(9127,()=>{
    console.log("Server is Running on Port 9127")
})