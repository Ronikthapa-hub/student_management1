import nodemailer from "nodemailer";

// transporterInfo says who sends the mail, mailInfo says to whom (see example at bottom)
// To send from Gmail: enable 2-step verification, create an "app password"
// and put it in .env as SMTP_PASS (never write passwords inside the code).
export const isMailConfigured = () =>
  Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

const transporterInfo = () => ({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendEmail = async (mailInfo) => {
  if (!isMailConfigured()) return false;
  try {
    const transporter = nodemailer.createTransport(transporterInfo());
    await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      ...mailInfo,
    });
    return true;
  } catch (error) {
    console.log("error has occurred while sending mail:", error.message);
    return false;
  }
};

// How to call
// await sendEmail({ to: "abc@gmail.com", subject: "Hello", html: `<h1>Hello world</h1>` });
