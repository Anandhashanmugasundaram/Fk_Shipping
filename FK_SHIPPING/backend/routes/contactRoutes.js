const express = require("express");
const nodemailer = require("nodemailer");
const Contact = require("../models/contactModel.js");

const router = express.Router();

// POST /api/contact
router.post("/", async (req, res) => {
  const { firstname, lastname, email, phone, message } = req.body;

  try {
    // 1. Save to MongoDB
    const newContact = new Contact({
      firstname,
      lastname,
      email,
      phone,
      message,
    });

    await newContact.save();

    // 2. Send email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // your gmail
        pass: process.env.EMAIL_PASS, // your app password
      },
    });

    const mailOptions = {
      from: email,
      to: "umeshanand324@gmail.com", // where you want to receive the mail
      subject: "New Contact Form Submission",
      text: `
        You have a new contact request:

        Name: ${firstname} ${lastname}
        Email: ${email}
        Phone: ${phone}
        Message: ${message}
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "Message sent and saved successfully!",
    });
  } catch (err) {
    console.error("Contact form error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to process contact form",
    });
  }
});

module.exports = router;

