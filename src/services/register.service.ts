import bcrypt from "bcrypt";
import User from "../models/User.model";
import { IContext } from "../interface/context.interface";

export default class RegisterService {
  async run(ctx: IContext) {
    const { login, password } = ctx.body;

    if (!login || !password) {
      return {
        message: "Login e senha são obrigatórios",
      };
    }

    // Verifica se usuário já existe
    const userExists = await User.findOne({ login });
    if (userExists) {
      return {
        message: "Usuário já existe",
      }
    }

    // Criptografa a senha
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Cria o usuário
    const user = await User.create({
      login,
      password: hashedPassword
    });

    return {
      id: user._id,
      login: user.login
    };
  }
}
