require("dotenv").config();

const express = require("express");
const app = express();
const port = process.env.port || 8080;

const bodyParser = require("body-parser");
const cors = require("cors");

const mongoose = require('mongoose');
const uri = process.env.MONGO_URL;

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

main().then(() => {
    console.log("DB connected");
}).catch(err => console.log(err));

async function main() {
    await mongoose.connect(uri);
}

app.use(cors());
app.use(bodyParser.json());

app.get("/allHoldings", async (req, res) => {
    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
});

app.post("/newOrder", async (req, res) => {
    let newOrder = new OrdersModel({
        name: req.body.name,
        qty: req.body.qty,
        price: req.body.price,
        mode: req.body.mode
    });

    newOrder.save();
    res.send("Done!");
});

app.get("/allOrders", async(req,res)=>{
    let allOrders = await OrdersModel.find({});
    res.json(allOrders);
})

app.listen(port, () => {
    console.log(`Server is live at ${port}`);
});