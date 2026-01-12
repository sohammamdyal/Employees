const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/auth");
const employeeRoutes = require("./routes/employees")

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"))

// app.get("/register");

app.use("/api/auth", authRoutes);
app.use("/api/employee", employeeRoutes);


mongoose.connect(process.env.MONGO_URI).then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`server is running on ${process.env.PORT}`);
    });
}).catch(err => console.log(err));

