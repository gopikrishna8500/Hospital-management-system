
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000,
});

const sendMail = async (to, subject, htmlContent) => {
  if (!to) {
    throw new Error("Recipient email is required");
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("Gmail SMTP credentials are missing");
  }

  try {
    console.log("----------------------------------");
    console.log("GMAIL: Sending email...");
    console.log("Recipient:", to);
    console.log("Subject:", subject);

    const info = await transporter.sendMail({
      from: `"MediTrack Hospital" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: htmlContent,
    });

    console.log("GMAIL EMAIL SENT SUCCESSFULLY");
    console.log("Message ID:", info.messageId);
    console.log("----------------------------------");

    return info;
  } catch (error) {
    console.error("GMAIL SMTP ERROR:", error.message);
    throw error;
  }
};

module.exports = sendMail;
