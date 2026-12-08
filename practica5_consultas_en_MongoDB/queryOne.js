const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://daniellptiburonrojo_db_user:<password>@cluster0.echfxtq.mongodb.net/";
const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    console.log("DB Conn");

    const collection = client.db("sample_mflix").collection("movies");
    const cursor = collection.find({}).limit(5);

    for await (const doc of cursor) {
      console.log(JSON.stringify(doc, null, 4));
    }
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();
