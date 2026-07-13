const express = require("express");
const app= express();
const cors=require("cors");
const mongoose = require("mongoose")
app.use(express.json());
const router = require("./Routes/urls");
app.use(cors());
const port = 3001;
// _______________________________________________________________________________
app.use("/" , router)






// _____________________________________________________________________________________
  mongoose.connect("mongodb://localhost:27017/admin")
.then(()=>{
app.listen(port , ()=>{
    console.log("The server is running on port " + port + "and connected with mongodb")
})
})
.catch((error)=>{
console.log("error is " + error) 
})