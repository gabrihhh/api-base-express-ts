import express from "express";
import resolveContext from "./utils/resolveContext";
import { IContext } from "./interface/context.interface";
import HealthcheckService from "./services/healthcheck.service";

const app = express();

app.use(express.json());

app.get("/healthcheck", (req, res) => {
  return healthcheck( resolveContext(req), res );
});

const healthcheck = async (ctx: IContext, res: any) => {
  const healthcheckService = new HealthcheckService();
  const response = await healthcheckService.run(ctx);
  return res.status(200).json(response);
}

export default app;
