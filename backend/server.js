const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const gstRoutes = require("./routes/gstRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/gstDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/gst", gstRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
