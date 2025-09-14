const express = require('express');
const app = express();
const db = require("./db");
const bodyParser = require('body-parser');
app.use(bodyParser.json()); // req.body





const personRouter=require("./router/personRouter");
const menuRouter=require("./router/menuRouter");

app.use('/menu',menuRouter);
app.use('/person',personRouter);





app.listen(3000, () => {
  console.log("listen on port 3000")
})