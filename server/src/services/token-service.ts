import jwt from "jsonwebtoken";
import tokenModel from "../models/token-model";
import { UserPayloadDtoType } from "../types/user-payloaddto-type";
import dotenv from "dotenv";

dotenv.config();

const ACCESS = process.env.JWT_ACCESS_SECRET || "";
const REFRESH = process.env.JWT_REFRESH_SECRET || "";

class TokenService {
  generateTokens(payload: UserPayloadDtoType) {
    const accessToken = jwt.sign(payload, ACCESS, {
      expiresIn: "30m",
    });
    const refreshToken = jwt.sign(payload, REFRESH, {
      expiresIn: "30d",
    });
    return { accessToken, refreshToken };
  }
  async saveToken(userId: string, refreshToken: string) {
    const tokenData = await tokenModel.findOne({ user: userId });
    if (tokenData) {
      tokenData.refreshToken = refreshToken;
    }
    const token = await tokenModel.create({ user: userId, refreshToken });
    return token;
  }
}

export default new TokenService();
