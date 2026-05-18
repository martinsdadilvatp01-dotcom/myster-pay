const mongoose = require("mongoose");
const dns = require("dns");

dns.setDefaultResultOrder("ipv4first");

async function connectDB(){

  try{

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB conectado");

  }catch(err){

    console.log(err);

  }

}

module.exports = connectDB;