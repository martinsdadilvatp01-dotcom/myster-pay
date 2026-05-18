const router = require("express").Router();

const axios = require("axios");

const Transaction = require("../models/Transaction");

const User = require("../models/User");

router.post("/deposit", async(req,res)=>{

  try{

    const {
      amount,
      payerName,
      payerDocument,
      email
    } = req.body;

    const fee = amount * 0.04;

    const liquidAmount = amount - fee;

    const response = await axios.post(

      "https://api.elitepaybr.com/api/v1/deposit",

      {
        amount,
        description:"Depósito Plataforma",
        payerName,
        payerDocument
      },

      {
        headers:{
          "x-client-id":process.env.ELITE_CLIENT_ID,
          "x-client-secret":process.env.ELITE_CLIENT_SECRET,
          "Content-Type":"application/json"
        }
      }

    );

    await Transaction.create({

      userEmail:email,

      type:"deposit",

      amount,

      fee,

      liquidAmount,

      status:"PENDENTE",

      transactionId:response.data.transactionId

    });

    res.json(response.data);

  }catch(err){

    console.log(err.response?.data || err);

    res.status(500).json({
      message:"Erro ao gerar PIX"
    });

  }

});

router.post("/withdraw", async(req,res)=>{

  try{

    const {
      email,
      amount,
      pixKey,
      pixKeyType
    } = req.body;

    const user = await User.findOne({
      email
    });

    if(!user){

      return res.status(404).json({
        message:"Usuário não encontrado"
      });

    }

    const fee = 1.50;

    const totalDiscount = amount + fee;

    if(user.balance < totalDiscount){

      return res.status(400).json({
        message:"Saldo insuficiente"
      });

    }

    const response = await axios.post(

      "https://api.elitepaybr.com/api/v1/withdraw",

      {
        amount,
        pixKey,
        pixKeyType,
        description:"Saque Plataforma"
      },

      {
        headers:{
          "x-client-id":process.env.ELITE_CLIENT_ID,
          "x-client-secret":process.env.ELITE_CLIENT_SECRET,
          "Content-Type":"application/json"
        }
      }

    );

    user.balance -= totalDiscount;

    await user.save();

    await Transaction.create({

      userEmail:email,

      type:"withdraw",

      amount,

      fee,

      liquidAmount:amount,

      status:"COMPLETO",

      transactionId:response.data.transactionId

    });

    res.json({
      success:true,
      message:"Saque realizado"
    });

  }catch(err){

    console.log(err.response?.data || err);

    res.status(500).json({
      message:"Erro no saque"
    });

  }

});

router.get("/transactions", async(req,res)=>{

  try{

    const {
      email,
      filter
    } = req.query;

    let query = {
      userEmail:email
    };

    if(filter && filter !== "all"){

      if(filter === "pending"){

        query.status = "PENDENTE";

      }else{

        query.type = filter;

      }

    }

    const transactions = await Transaction.find(query)
    .sort({createdAt:-1});

    res.json(transactions);

  }catch(err){

    console.log(err);

    res.status(500).json({
      message:"Erro ao buscar transações"
    });

  }

});

module.exports = router;