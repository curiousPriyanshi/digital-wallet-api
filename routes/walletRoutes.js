const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const { addMoney, transferMoney, getSentTransactions,getReceivedTransactions } = require("../controllers/walletController");

const router = express.Router();

router.post("/add-money", authMiddleware, addMoney);
router.post("/transfer", authMiddleware, transferMoney);
router.get("/history/sent", authMiddleware, getSentTransactions);
router.get("/history/received", authMiddleware, getReceivedTransactions);


module.exports = router;
