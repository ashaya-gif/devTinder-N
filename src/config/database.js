const mongoose = require("mongoose");


const connectDB = async () => {
    await  mongoose.connect("mongodb+srv://namastedev:Ashayasami70@namastenode.fxthwyd.mongodb.net/devTinder");

}
  
module.exports = connectDB; 
   
  