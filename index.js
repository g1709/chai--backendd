import express from "express";

const port = 3000;

const app = express();

app.get("/twitter", (req, res) => {
  res.send("hiteshdotcom");
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
