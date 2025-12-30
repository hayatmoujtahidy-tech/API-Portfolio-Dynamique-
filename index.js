const express = require("express");
const mongoose = require("mongoose");
// const dotenv = require("dotenv");

const userRoutes = require("./controllers/userController");
const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/mydb")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

app.use("/api/users", userRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

