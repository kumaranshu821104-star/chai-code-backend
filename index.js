require(`dotenv`).config();

const express = require(`express`);
const app = express();
const port = 3000;

app.get(`/`, (req, res) => {
  res.send(`hello world!`);
});

app.get(`/login`, (req, res) => {
  res.send(`login`);
});
app.get(`/twitter`, (req, res) => {
  res.send(`twitter`);
});
app.get(`/home`, (req, res) => {
  res.send(`home`);
});
app.get(`/about`, (req, res) => {
  res.send(`about`);
});
app.get(`/youtube`, (req, res) => {
  res.send("chai or code");
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on ${port}`);
});
