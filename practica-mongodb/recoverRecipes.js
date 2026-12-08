const { MongoClient } = require("mongodb");

async function run() {
  // Pega aquí tu misma URI de conexión de MongoDB Atlas
  const uri = "mongodb+srv://daniellptiburonrojo_db_user:<password>@cluster0.echfxtq.mongodb.net/";
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const database = client.db("myDatabase");
    const collection = database.collection("recipes");

    // El filtro vacío {} recupera todos los documentos de la colección
    const allRecipes = await collection.find({}).toArray();

    console.log(`Se encontraron ${allRecipes.length} recetas en la base de datos:`);
    console.log(JSON.stringify(allRecipes, null, 2));
  } catch (err) {
    console.error("Error al recuperar recetas:", err);
  } finally {
    await client.close();
  }
}

run();