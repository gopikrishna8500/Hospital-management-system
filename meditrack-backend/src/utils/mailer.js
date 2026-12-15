
const nodemailer = require("nodemailer");

/* =========================================
   GMAIL SMTP CONFIGURATION
========================================= */

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/* =========================================
   SEND EMAIL
========================================= */

const sendMail = async (to, subject, htmlContent) => {
  if (!to) {
    throw new Error("Recipient email is required");
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("Gmail SMTP credentials are missing");
  }

  try {
    console.log("=================================");
    console.log("GMAIL SMTP: Sending email...");
    console.log("Recipient:", to);
    console.log("Subject:", subject);
    console.log("=================================");

    const info = await transporter.sendMail({
      from: `"MediTrack Hospital" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: htmlContent,
    });

    console.log("EMAIL SENT SUCCESSFULLY");
    console.log("Message ID:", info.messageId);

    return info;

  } catch (error) {
    console.error("GMAIL SMTP ERROR:", error.message);
    throw error;
  }
};

module.exports = sendMail;
