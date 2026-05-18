const router = require("express").Router();

const User = require("../models/User");

const Transaction = require("../models/Transaction");

router.get("/stats", async(req,res)=>{

  try{

    const totalPix = await Transaction.countDocuments();

    const approved = await Transaction.countDocuments({
      status:"COMPLETO"
    });

    const users = await User.countDocuments();

    const accessesData = await User.find();

    let accesses = 0;

    accessesData.forEach(user=>{
      accesses += user.accesses;
    });

    const feesData = await Transaction.find();

    let fees = 0;

    feesData.forEach(item=>{
      fees += item.fee;
    });

    res.json({

      totalPix,
      approved,
      users,
      accesses,
      fees

    });

  }catch(err){

    console.log(err);

    res.status(500).json({
      message:"Erro ao carregar estatísticas"
    });

  }

});

router.post("/approve", async(req,res)=>{

  try{

    const {email} = req.body;

    await User.updateOne(
      {email},
      {
        approved:true
      }
    );

    res.json({
      message:"Usuário aprovado com sucesso"
    });

  }catch(err){

    console.log(err);

    res.status(500).json({
      message:"Erro ao aprovar usuário"
    });

  }

});

router.post("/balance", async(req,res)=>{

  try{

    const {
      email,
      balance
    } = req.body;

    await User.updateOne(
      {email},
      {
        balance
      }
    );

    res.json({
      message:"Saldo atualizado"
    });

  }catch(err){

    console.log(err);

    res.status(500).json({
      message:"Erro ao atualizar saldo"
    });

  }

});

router.get("/transactions", async(req,res)=>{

  try{

    const transactions = await Transaction.find()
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