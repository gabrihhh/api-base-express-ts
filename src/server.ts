import app from "./app";
import dotenv from "dotenv";
import { connectMongoDB } from "./database/mongodb";
import { setupQueues } from "./queues/setup";
import { setupWorkers } from "./workers/setup.worker";

dotenv.config();

const PORT = process.env.PORT || 3000;
async function start(){
  await connectMongoDB();
  await setupQueues();
  await setupWorkers();
  app.listen(PORT, () => {
    console.log(`🚀 API rodando em http://localhost:${PORT}`);
  });
}

start()