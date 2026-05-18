const router = require("express").Router();

let users = [];

router.post("/register",(req,res)=>{

  const {
    username,
    email,
    password
  } = req.body;

  if(password.length < 6){

    return res.status(400).json({
      message:"Senha mínima 6 caracteres"
    });

  }

  const exists = users.find(
    u=>u.email === email
  );

  if(exists){

    return res.status(400).json({
      message:"Email já existe"
    });

  }

  users.push({

    username,
    email,
    password,
    approved:false,
    balance:0

  });

  res.json({
    message:"Conta criada"
  });

});

router.post("/login",(req,res)=>{

  const {
    username,
    password
  } = req.body;

  if(
    username === "ADMIN" &&
    password === "ADMIN_02"
  ){

    return res.json({
      admin:true
    });

  }

  const user = users.find(
    u=>
      u.username === username &&
      u.password === password
  );

  if(!user){

    return res.status(400).json({
      message:"Login inválido"
    });

  }

  res.json(user);

});

module.exports = router;