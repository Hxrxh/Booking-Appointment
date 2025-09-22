const express = require("express");
const app = express();
const cors = require("cors");
const appointRouter = require("./routes/appointmentRouter");

const db = require("./models/appointmentModel");
app.use(cors());
app.use(express.json());
app.use("/appointment", appointRouter);

db.sync()
  .then(() => {
    app.listen(3000, () => {
      console.log("server is running");
    });
  })
  .catch((err) => {
    console.log(err);
  });
