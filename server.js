const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
const viewRoutes = require("./routes/viewRoutes");
app.use("/", viewRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const walletRoutes = require("./routes/walletRoutes");
app.use("/api/wallet", walletRoutes);



app.get("/", (req, res)=>{
    res.send("Digital Wallet API running");
})
const PORT = process.env.PORT || 8080;

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDb connected");
    app.listen(PORT, ()=>{
        console.log(`Server is running at port ${PORT}`);
    })
})
.catch(err=>{
    console.log("DB connection error:", err);
})