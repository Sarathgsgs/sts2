import { transporter } from "../config/mail.config.js";

export const sendMail = async (to, subject, html) => {
  await transporter.sendMail({
    from: `"Smart Ticketing" <${process.env.MAIL_USER}>`,
    to,
    subject,
    html
  });
};
