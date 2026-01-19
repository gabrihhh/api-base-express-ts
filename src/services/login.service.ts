import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.model";
import { IContext } from "../interface/context.interface";

export default class LoginService {
  async run(ctx: IContext) {
    const { login, password } = ctx.body;

    if (!login || !password) {
      return {
        message: "Login e senha são obrigatórios",
      };
    }

    // 1️⃣ Busca usuário
    const user = await User.findOne({ login });

    if (!user) {
      return {
        message: "Usuário ou senha inválidos",
      };
    }

    // 2️⃣ Compara senha
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return {
        message: "Usuário ou senha inválidos",
      };
    }

    // 3️⃣ Gera token JWT
    const token = jwt.sign(
      {
        userId: user._id,
        login: user.login,
      },
      process.env.JWT_SECRET || "jwt_secret",
      {
        expiresIn: "1h",
      }
    );

    // 4️⃣ Retorno seguro (NUNCA retorna senha)
    return {
      token,
      user: {
        id: user._id,
        login: user.login,
      },
    };
  }
}
