const MongoClient = require('mongodb').MongoClient;
const assert = require('assert');

async function listDatabases(client) {
  const databasesList = await client.db().admin().listDatabases();

  console.log("Databases:");
  databasesList.databases.forEach(db => console.log(` - ${db.name}`));
};

async function main() {
  //const uri = "mongodb+srv://daniellptiburonrojo_db_user:<password>@cluster0.echfxtq.mongodb.net/";
  const uri= "mongodb://daniellptiburonrojo_db_user:<password>@ac-hebbxbv-shard-00-00.echfxtq.mongodb.net:27017,ac-hebbxbv-shard-00-01.echfxtq.mongodb.net:27017,ac-hebbxbv-shard-00-02.echfxtq.mongodb.net:27017/?ssl=true&replicaSet=atlas-l8r8x4-shard-0&authSource=admin";

  const client = new MongoClient(uri);

  try {
    // Connect to the MongoDB cluster
    await client.connect();

    // Make the appropriate DB calls
    await listDatabases(client);

  } catch (e) {
    console.error(e);
  } finally {
    await client.close();
  }
}

main().catch(console.error);
