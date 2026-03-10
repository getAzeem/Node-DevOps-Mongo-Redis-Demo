require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const redis = require("redis");

const app = express();

app.use(express.json());

const PORT = process.env.APP_PORT || 8090;

/* ---------------- MongoDB ---------------- */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

/* ---------------- Redis ---------------- */

const redisClient = redis.createClient({
  socket: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT
  }
});

redisClient.connect();

/* ---------------- Schema ---------------- */

const DataSchema = new mongoose.Schema({
  name: String,
  value: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Data = mongoose.model("Data", DataSchema);

/* ---------------- UI Page ---------------- */

app.get("/", (req, res) => {

res.send(`
<!DOCTYPE html>
<html>
<head>
<title>DevOps Project</title>
<style>
body{font-family:Arial;margin:40px;background:#f4f4f4}
.container{background:white;padding:20px;border-radius:8px}
input{padding:8px;margin:5px}
button{padding:8px 12px;margin:5px}
</style>
</head>

<body>

<div class="container">

<h2>Node DevOps Mongo + Redis Demo</h2>

<h3>Add Data</h3>

<input id="name" placeholder="Name">
<input id="value" placeholder="Value">
<button onclick="addData()">Submit</button>

<h3>Stored Data</h3>

<button onclick="loadData()">Load Data</button>

<ul id="data"></ul>

</div>

<script>

async function addData(){

const name=document.getElementById("name").value;
const value=document.getElementById("value").value;

await fetch("/data",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,value})
});

loadData();

}

async function loadData(){

const res=await fetch("/data");
const result=await res.json();

const list=document.getElementById("data");
list.innerHTML="";

result.data.forEach(item=>{
const li=document.createElement("li");
li.innerText=item.name+" : "+item.value;
list.appendChild(li);
});

}

</script>

</body>
</html>
`);

});

/* ---------------- Insert Data ---------------- */

app.post("/data", async (req, res) => {

try{

const {name,value}=req.body;

const newData=new Data({name,value});

const saved=await newData.save();

await redisClient.del("all_data");

res.json(saved);

}catch(err){

res.status(500).json({error:err.message});

}

});

/* ---------------- Get Data ---------------- */

app.get("/data", async (req, res) => {

try{

const cached=await redisClient.get("all_data");

if(cached){

return res.json({
source:"cache",
data:JSON.parse(cached)
});

}

const data=await Data.find();

await redisClient.set("all_data",JSON.stringify(data));

res.json({
source:"database",
data
});

}catch(err){

res.status(500).json({error:err.message});

}

});

/* ---------------- Health ---------------- */

app.get("/health", async (req, res) => {

try{

const mongoStatus=
mongoose.connection.readyState===1?"UP":"DOWN";

const redisPing=await redisClient.ping();

res.json({
status:"OK",
mongodb:mongoStatus,
redis:redisPing==="PONG"?"UP":"DOWN"
});

}catch(err){

res.status(500).json({status:"ERROR"});
}

});

app.listen(PORT, () => {
console.log("Server running on port "+PORT);
});
