const router = require("./src/user-router");
const Application = require("./framework/Application");
const parseJson = require("./framework/parseJson");
const parseUrl = require("./framework/parseUrl");
const mongoose = require("mongoose");

const PORT = process.env.PORT || 3000;

const app = new Application();
app.use(parseJson);
app.use(parseUrl("http://localhost:3000"));
app.addRouter(router);
app.listen(PORT, () => console.log("Server started"));

const start = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://tolstovaulia257_db_user:w3MDSVzJy7qe4024@cluster0.mvbpfov.mongodb.net/",
    );
  } catch (e) {
    console.log(e);
  }
};

start();
