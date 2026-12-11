const express = require("express");
const mongodb = require("mongodb");
const app = express();
const client = require("./server");
const db = client.db();
const { ObjectId } = require("mongodb");

//1
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const http = require("http");

//session
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//3 views
app.set("views", "pages");
app.set("view engine", "ejs");

//4 routing

app.get("/", async function (req, res) {
  try {
    const plan = await db.collection("plan").find().toArray();
    res.render("reja", { plan: plan });
  } catch (err) {
    console.log("error:", err);
  }
});

app.post("/delete-item", async (req, res) => {
  try {
    const id = req.body.id;
    await db.collection("plan").deleteOne({ _id: new ObjectId(id) });
    res.json({ state: "success" });
  } catch (err) {
    console.log("something went wrong:", err);
  }
});

app.post("/delete-all", async (req, res) => {
  try {
    if(req.body.deleteAll) {
      db.collection('plan').deleteMany(function(){
        res.json({state: 'all plans deleted'})
      })
    }
  } catch (err) {
    console.log("something went wrong:", err);
  }
});


app.post("/update-item", async (req, res) => {
  try {
    const id = req.body.id;
    db.collection("plan").updateOne(
      { _id: new ObjectId(req.body.id) },
      { $set: { plan: req.body.plan } },
    );
    res.json({ state: "success" });
  } catch (err) {
    console.log("something went wrong:", err);
  }
});

app.post("/add-plan", async (req, res) => {
  try {
    const newItem = req.body.plan;
    const result = await db.collection("plan").insertOne({ plan: newItem });
    res.json({ _id: result.insertedId, plan: newItem });
  } catch (err) {
    console.log("error happend on creating item error:", err);
  }
});

module.exports = app;
