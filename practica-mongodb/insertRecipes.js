const { MongoClient } = require("mongodb");

async function run() {
  // Pega aquí tu misma URI de conexión de MongoDB Atlas
  const uri = "mongodb+srv://daniellptiburonrojo_db_user:<password>@cluster0.echfxtq.mongodb.net/";
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const database = client.db("myDatabase");
    const collection = database.collection("recipes");

    const recipes = [
      {
        name: "elotes",
        ingredients: ["corn", "mayonnaise", "cotija cheese", "sour cream", "lime"],
        prepTimeInMinutes: 35,
      },
      {
        name: "loco moco",
        ingredients: ["ground beef", "butter", "onion", "egg", "bread bun", "mushrooms"],
        prepTimeInMinutes: 54,
      },
      {
        name: "patatas bravas",
        ingredients: ["potato", "tomato", "olive oil", "onion", "garlic", "paprika"],
        prepTimeInMinutes: 80,
      },
      {
        name: "fried rice",
        ingredients: ["rice", "soy sauce", "egg", "onion", "pea", "carrot", "sesame oil"],
        prepTimeInMinutes: 40,
      },
    ];

    const insertManyResult = await collection.insertMany(recipes);
    console.log(`${insertManyResult.insertedCount} recetas agregadas exitosamente.`);
  } catch (err) {
    console.error("Error al insertar recetas:", err);
  } finally {
    await client.close();
  }
}

run();