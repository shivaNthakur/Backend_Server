import express from 'express';

const app = express();

const port = 3000;


/*
app.get("/", (req, res) => {
  res.send("Hello from Hitesh and his tea!");
});

app.get("/ice-tea", (req, res) => {
  res.send("What ice tea would you prefer?");
});

app.get("/twitter", (req, res) => {
  res.send("hiteshdotcom");
});
*/


app.use(express.json()); // TO take input data from site in JSON format.


let teaData = [];
let nextId = 1;


// add a new tea
app.post("/teas", (req, res) => {
  const { name, price } = req.body;
  const newTea = {
    id: nextId++,
    name,
    price,
  };
  teaData.push(newTea);
  res.status(201).send(newTea);
});




app.listen(port, () => {
    console.log(` Server is running at http://localhost: ${port}/`);
})