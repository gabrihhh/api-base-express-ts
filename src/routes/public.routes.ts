import { IContext } from "../interface/context.interface";
import AnalysisService from "../services/analysis.service";
import HealthcheckService from "../services/healthcheck.service";
import LoginService from "../services/login.service";
import RegisterService from "../services/register.service";
import resolveContext from "../utils/resolveContext";

export default function PublicRoutes(app: any) {
  app.get("/healthcheck", (req: any, res: any) => {
    return healthcheck(resolveContext(req), res);
  });

  app.post("/login", async (req: Request, res: Response) => {
    return login(resolveContext(req), res);
  });

  app.post("/register", async (req: Request, res: Response) => {
    return register(resolveContext(req), res);
  });

  app.post("/analysis", async (req: Request, res: Response) => {
    return Analysis(resolveContext(req), res);
  });

  const healthcheck = async (ctx: IContext, res: any) => {
    const healthcheckService = new HealthcheckService();
    const response = await healthcheckService.run(ctx);
    return res.status(200).json(response);
  };

  const login = async (ctx: IContext, res: any) => {
    const loginService = new LoginService();
    const response = await loginService.run(ctx);
    return res.status(200).json(response);
  };

  const register = async (ctx: IContext, res: any) => {
    try {
      const registerService = new RegisterService();
      const result = await registerService.run(resolveContext(ctx));
      return res.status(201).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  };

  const Analysis = async (ctx: IContext, res: any) => {
    const analysisSevice = new AnalysisService();
    const response = await analysisSevice.run(ctx);
    return res.status(200).json(response);
  };
}
