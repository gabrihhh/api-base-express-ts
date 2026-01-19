import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

export async function connectMongoDB() {
  if (!MONGO_URI) {
    throw new Error("MONGO_URI não configurado");
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log("🍃 MongoDB conectado com sucesso");
  } catch (error) {
    console.error("❌ Erro ao conectar no MongoDB", error);
    process.exit(1);
  }
}
