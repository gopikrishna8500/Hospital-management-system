
const express = require("express");
const router = express.Router();

const pool = require("../config/db");
const sendMail = require("../utils/mailer");

// Escape HTML values before inserting them into email content
const escapeHtml = (value = "") => {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
};

// ========================================
// BOOK APPOINTMENT
// ========================================

router.post("/", async (req, res) => {
  try {
    let {
      patient_id,
      patient_name,
      email,
      mobile,
      doctor_name,
      department,
      appointment_date,
      appointment_time,
    } = req.body;

    // Validate required fields
    if (
      !patient_name ||
      !email ||
      !mobile ||
      !doctor_name ||
      !department ||
      !appointment_date ||
      !appointment_time
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Normalize patient ID
    if (!patient_id || isNaN(patient_id)) {
      patient_id = null;
    } else {
      patient_id = parseInt(patient_id, 10);
    }

    // Save appointment in database
    const result = await pool.query(
      `INSERT INTO appointments (
        patient_id,
        patient_name,
        email,
        mobile,
        doctor_name,
        department,
        appointment_date,
        appointment_time
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *`,
      [
        patient_id,
        patient_name,
        email,
        mobile,
        doctor_name,
        department,
        appointment_date,
        appointment_time,
      ]
    );

    const appointment = result.rows[0];

    console.log("----------------------------------");
    console.log("APPOINTMENT SAVED SUCCESSFULLY");
    console.log("Appointment ID:", appointment.id);
    console.log("----------------------------------");

    // Prepare safe email values
    const safePatientName = escapeHtml(patient_name);
    const safeDoctorName = escapeHtml(doctor_name);
    const safeDepartment = escapeHtml(department);
    const safeEmail = escapeHtml(email);
    const safeMobile = escapeHtml(mobile);
    const safeDate = escapeHtml(appointment_date);
    const safeTime = escapeHtml(appointment_time);
    const safeAppointmentId = escapeHtml(appointment.id);

    // Patient confirmation email
    const patientEmailHTML = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #1565c0;">MediTrack Hospital</h2>

        <h3>Appointment Confirmation</h3>

        <p>Dear ${safePatientName},</p>

        <p>Your appointment has been successfully booked.</p>

        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Appointment ID</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeAppointmentId}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Patient Name</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safePatientName}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Doctor</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeDoctorName}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Department</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeDepartment}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Date</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeDate}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Time</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeTime}</td>
          </tr>
        </table>

        <p>Please arrive at the hospital a little before your scheduled appointment.</p>

        <p>Thank you for choosing MediTrack Hospital.</p>

        <p style="color: #1565c0;"><strong>MediTrack Hospital Team</strong></p>
      </div>
    `;

    // Hospital admin notification email
    const adminEmailHTML = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #1565c0;">MediTrack Hospital</h2>

        <h3>New Appointment Booking</h3>

        <p>A new appointment has been booked.</p>

        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Appointment ID</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeAppointmentId}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Patient Name</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safePatientName}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Email</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Mobile</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeMobile}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Doctor</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeDoctorName}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Department</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeDepartment}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Date</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeDate}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>Time</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">${safeTime}</td>
          </tr>
        </table>

        <p>Please check the hospital admin dashboard.</p>
      </div>
    `;

    // Send response immediately after the database insert.
    // Gmail notifications run separately and do not delay booking confirmation.
    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      notifications: {
        patientEmail: "processing",
        adminEmail: "processing",
      },
      data: appointment,
    });

    // Gmail notifications only — no WhatsApp.
    setImmediate(async () => {
      const emailTasks = [
        {
          name: "Patient",
          to: email,
          subject: "MediTrack Hospital | Appointment Confirmation",
          html: patientEmailHTML,
        },
        {
          name: "Admin",
          to: process.env.ADMIN_EMAIL,
          subject: "MediTrack Hospital | New Appointment Alert",
          html: adminEmailHTML,
        },
      ];

      const results = await Promise.allSettled(
        emailTasks.map(async (task) => {
          if (!task.to) {
            throw new Error(`${task.name} email recipient is missing`);
          }

          console.log(`${task.name} email sending...`);

          await sendMail(task.to, task.subject, task.html);

          console.log(`${task.name} email sent successfully`);
        })
      );

      results.forEach((result, index) => {
        if (result.status === "rejected") {
          console.error(
            `${emailTasks[index].name} email failed:`,
            result.reason?.message || result.reason
          );
        }
      });
    });
  } catch (error) {
    console.error("APPOINTMENT ERROR:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: error.message || "Appointment booking failed",
      });
    }
  }
});

// ========================================
// GET ALL APPOINTMENTS
// ========================================

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT *
       FROM appointments
       ORDER BY appointment_date DESC`
    );

    return res.json({
      data: result.rows,
    });
  } catch (error) {
    console.error("FETCH APPOINTMENTS ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch appointments",
    });
  }
});

module.exports = router;
