import nodemailer, { SentMessageInfo } from "nodemailer";
import Mail from "nodemailer/lib/mailer";
import dotenv from "dotenv";

dotenv.config();

const HOST = process.env.SMTP_HOST || "";
const PORT = process.env.SMTP_PORT || 0;
const USER = process.env.SMTP_USER || "";
const PASSWORD = process.env.SMTP_PASSWORD || "";
const API_URL = process.env.API_URL || "";

class MailService {
  transporter: Mail<SentMessageInfo>;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: HOST,
      port: Number(PORT),
      secure: false,
      auth: {
        user: USER,
        pass: PASSWORD,
      },
    });
  }

  async sendActivationMail(email: string, link: string) {
    await this.transporter.sendMail({
      from: USER,
      to: email,
      subject: "Активация аккаунта на " + API_URL,
      text: "Активация аккаунта на " + API_URL,
      html: `
        <div>
            <h1>Для активации перейдите по ссылке</h1>
            <a href='${link}'>${link}</a>
        </div>
      `,
    });
  }
}

export default new MailService();
