import express from "express";
import PublicRoutes from "./routes/public.routes";

const app = express();

app.use(express.json());

PublicRoutes(app);

export default app;
