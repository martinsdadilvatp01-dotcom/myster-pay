const router = require("express").Router();

const Transaction = require("../models/Transaction");

const User = require("../models/User");

router.post("/webhook", async(req,res)=>{

  try{

    const data = req.body;

    console.log("Webhook recebido:", data);

    if(data.event === "DEPOSITO_COMPLETO"){

      const transaction = await Transaction.findOne({

        transactionId:data.transactionId

      });

      if(transaction){

        if(transaction.status !== "COMPLETO"){

          transaction.status = "COMPLETO";

          await transaction.save();

          const user = await User.findOne({

            email:transaction.userEmail

          });

          if(user){

            user.balance += transaction.liquidAmount;

            await user.save();

          }

        }

      }

    }

    if(data.event === "SAQUE_COMPLETO"){

      const transaction = await Transaction.findOne({

        transactionId:data.transactionId

      });

      if(transaction){

        transaction.status = "COMPLETO";

        await transaction.save();

      }

    }

    res.sendStatus(200);

  }catch(err){

    console.log(err);

    res.sendStatus(500);

  }

});

module.exports = router;