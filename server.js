require("dotenv").config()


const express = require('express');
//const path = require('path');

const app = express()
const port = process.env.PORT //i.e. when PORT=3000 is not defined

app.use(express.json()); //allow us to have access to the req.body


app.use((req, res, next) =>{
  //logs every request
  console.log(`${req.method} ${req.url} - ${new Date()} `);
  next(); //Pass to next handler (required!)
});


/*app.use((req, res, next) =>{
  //logs every request
  console.log("hello, I am here");
  next(); //Pass to next handler (required!)
});
*/


/*app.post('/echo', (req, res) => {
  //console.log(req.body);
res.json({ echoed: req.body }); //req.body now available
});
*/



app.get('/user/:id', (req, res) => {
  const id = req.params.id;
  console.log(id);
  res.send(id)
});

app.get("/search", (req, res) => {
  const id = req.query.id;
  console.log(id);
  res.send(id)
});

app.get("/", (req, res) =>{
  res.send('hello');
});

app.listen(port, () => {
  console.log(`Example app listening on http://localhost:${port}`) //or on port ${port}
});