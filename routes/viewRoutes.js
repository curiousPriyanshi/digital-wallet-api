const express = require("express");
const router = express.Router();

router.get("/", (req, res)=>{
    res.redirect("/login");
});
router.get("/login", (req, res)=>{
    res.render("login");
})
router.get("/register",(req, res)=>{
    res.render("register");
})
router.get("/dashboard",(req, res)=>{
    res.render("dashboard");
})
router.get("/transfer",(req, res)=>{
    res.render("transfer");
})
router.get("/history",(req, res)=>{
    res.render("history");
})
module.exports = router;