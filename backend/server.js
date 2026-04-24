const express = require('express');
const dotenv = require('dotenv')
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser');
const cors = require('cors');
dotenv.config();

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';

const app = express();
app.use(cors());
const port = 3000;
app.use(bodyParser.json());

 client.connect();

app.get('/', async(req, res) => {
     const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findresult = await collection.find({}).toArray();
  res.json(findresult);
});

app.post('/', async(req, res) => {
  const password = req.body;
     const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findresult = await collection.insertOne(password);
  res.send({success:true, result:findresult});
});

app.delete('/', async(req, res) => {
  const password = req.body;
     const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findresult = await collection.deleteOne(password);
  res.send({success:true, result:findresult});
});


app.listen(3000, () => {
  console.log('Server is running on port 3000 http://localhost:3000');
});