// lib/mongodb.js (server only)
import { MongoClient } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI;
const OPTION = {};

let client;
let clientPromise;

if (!global._mongoClientPromise) {
  client = new MongoClient(MONGODB_URI, OPTION);
  global._mongoClientPromise = client.connect();
}

clientPromise = global._mongoClientPromise;

export default clientPromise;
