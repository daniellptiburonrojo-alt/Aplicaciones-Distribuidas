const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;

// Necesario para leer JSON en el Body de peticiones POST
app.use(express.json());

// Pega aquí tu misma URI de conexión de MongoDB Atlas
const uri = "mongodb+srv://daniellptiburonrojo_db_user:<password>@cluster0.echfxtq.mongodb.net/";
const client = new MongoClient(uri);

let recipesCollection;

async function connectDB() {
  await client.connect();
  const database = client.db("myDatabase");
  recipesCollection = database.collection("recipes");
  console.log("Conectado a MongoDB Atlas");
}

// RETO 9: POST /recipes/add (recibe JSON con una receta o arreglo de recetas)
app.post("/recipes/add", async (req, res) => {
  try {
    const data = req.body;

    if (!data || (Array.isArray(data) && data.length === 0)) {
      return res.status(400).json({ error: "Envía al menos una receta en el JSON." });
    }

    if (Array.isArray(data)) {
      const result = await recipesCollection.insertMany(data);
      return res.status(201).json({
        mensaje: "Recetas agregadas correctamente",
        cantidadInsertada: result.insertedCount,
        ids: result.insertedIds,
      });
    } else {
      const result = await recipesCollection.insertOne(data);
      return res.status(201).json({
        mensaje: "Receta agregada correctamente",
        id: result.insertedId,
      });
    }
  } catch (err) {
    res.status(500).json({ error: "Error al agregar recetas", detalle: err.message });
  }
});

// RETO 10: GET /recipes/recover (devuelve en JSON todas las recetas)
app.get("/recipes/recover", async (req, res) => {
  try {
    const recipes = await recipesCollection.find({}).toArray();
    res.status(200).json({
      total: recipes.length,
      recipes: recipes,
    });
  } catch (err) {
    res.status(500).json({ error: "Error al recuperar recetas", detalle: err.message });
  }
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("Error al conectar con MongoDB:", err));