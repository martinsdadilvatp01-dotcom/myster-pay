require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static("public"));

app.use("/api", require("./routes/auth"));
app.use("/api", require("./routes/payment"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api", require("./routes/webhook"));

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{

  console.log("Servidor rodando (Está sem MongoDB)");

});