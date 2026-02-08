const User = require("../models/User");
const Transaction = require("../models/Transactions");
const Transactions = require("../models/Transactions");
exports.addMoney = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.balance += amount;
    await user.save();

    return res.status(200).json({
      message: "Money added successfully",
      balance: user.balance
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

exports.transferMoney = async (req, res) => {
  try {
    const { receiverEmail, amount } = req.body;

    if (!receiverEmail || !amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const sender = await User.findById(req.userId);
    const receiver = await User.findOne({ email: receiverEmail });

    if (!receiver) {
      return res.status(404).json({ message: "Receiver not found" });
    }

    if (sender.email === receiverEmail) {
      return res.status(400).json({ message: "Cannot transfer to self" });
    }

    if (sender.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    // transfer
    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save();
    await receiver.save();

    // create transaction record
    // sender transaction (DEBIT)
await Transaction.create({
  sender: sender._id,
  receiver: receiver._id,
  amount,
  type: "DEBIT"
});

// receiver transaction (CREDIT)
await Transaction.create({
  sender: sender._id,
  receiver: receiver._id,
  amount,
  type: "CREDIT"
});


    return res.status(200).json({
      message: "Transfer successful",
      balance: sender.balance
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

//Transaction History Controllers
exports.getSentTransactions = async(req, res)=>{
  try{
    const transactions = await Transactions.find({
      sender: req.userId,
      type: "DEBIT"
    })
    .populate("receiver", "email name") //replace receiver id with email and name
    .sort({createdAt: -1}); //latest transactions first
    return res.status(200).json(transactions);
  }catch(err){
    return res.status(500).json({message:"Server error"})
  }
}

exports.getReceivedTransactions = async(req, res)=>{
  try{
    const transactions = await Transactions.find({
      receiver: req.userId,
      type: "CREDIT"
    })
    .populate("receiver", "email name")
    .sort({createdAt: -1});
    return res.status(200).json(transactions);
  }catch(err){
    return res.status(500).json({message:"Server error"})
  }
}