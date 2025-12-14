import { NextFunction, Request, Response } from "express";
import userService from "../services/user-service";

class UserController {
  async registration(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const userData = await userService.registration(email, password);
      res.cookie("refreshtoken", userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
      return res.json(userData);
    } catch (e) {
      console.log(e);
      res.status(500).json(e);
    }
  }
  async login(req: Request, res: Response, next: NextFunction) {
    try {
    } catch (e) {}
  }
  async logout(req: Request, res: Response, next: NextFunction) {
    try {
    } catch (e) {}
  }
  async activate(req: Request, res: Response, next: NextFunction) {
    try {
    } catch (e) {}
  }
  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
    } catch (e) {}
  }
  async getUsers(req: Request, res: Response, next: NextFunction) {
    try {
      res.json(["123", "456"]);
    } catch (e) {}
  }
}
export default new UserController();
