const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema({

  userEmail:String,

  type:String,

  amount:Number,

  fee:Number,

  liquidAmount:Number,

  status:String,

  transactionId:String,

  createdAt:{
    type:Date,
    default:Date.now
  }

});

module.exports = mongoose.model(
  "Transaction",
  TransactionSchema
);