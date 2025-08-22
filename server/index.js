import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import route from './router/user.js'
dotenv.config();

const port = process.env.PORT || 5000;
const mongourl = process.env.MONGO_URI;

const app = express(mongourl);
mongoose
  .connect("mongodb://127.0.0.1:27017/cartPage")
  .then(() => console.log("mongodb run"))
  .catch((error) => console.log(error));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use("/api", route);

app.listen(port, console.log("run"));
