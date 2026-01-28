import nodemailer from "nodemailer";
import { ENV } from "./env.js";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: ENV.MAIL_USER,
    pass: ENV.MAIL_PASS
  }
});
