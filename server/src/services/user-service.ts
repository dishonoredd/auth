import UserModel from "../models/user-model";
import bcrypt from "bcrypt";
import mailService from "./mail-service";
import tokenService from "./token-service";
import { UserDto } from "../dtos/user-dto";
import dotenv from "dotenv";

dotenv.config();

const API_URL = process.env.API_URL || "";

class UserService {
  async registration(email: string, password: string) {
    const candidate = await UserModel.findOne({ email });
    if (candidate) {
      throw new Error(`Пользователь с эл.почтой ${email} уже существует`);
    }
    const hashedPassword = await bcrypt.hash(password, 3);
    const activationLink = crypto.randomUUID();
    const user = await UserModel.create({
      email,
      password: hashedPassword,
      activationLink,
    });
    await mailService.sendActivationMail(
      email,
      `${API_URL}/api/activate/${activationLink}` /// остановился на там что у меня не срабатывает функция скорее всего изза того что проблемы с портам в gmail`
    );

    const userDto = new UserDto(user);
    const tokens = tokenService.generateTokens({ ...userDto });
    await tokenService.saveToken(userDto.id, tokens.refreshToken);
    return {
      ...tokens,
      user: userDto,
    };
  }
}

export default new UserService();
