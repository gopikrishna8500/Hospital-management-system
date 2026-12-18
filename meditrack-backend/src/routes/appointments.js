
const express = require("express");
const router = express.Router();

const pool = require("../config/db");
const sendMail = require("../utils/mailer");

// ========================================
// HELPER: ESCAPE HTML
// ========================================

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
// HELPER: VALIDATE APPOINTMENT ID
// ========================================

const isValidId = (id) => {
  return /^\d+$/.test(String(id)) && Number(id) > 0;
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

    // Save appointment
    // Status defaults to Scheduled in PostgreSQL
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

    // Safe email values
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

    // Admin notification email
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

    // Respond immediately after successful database insert
    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      notifications: {
        patientEmail: "processing",
        adminEmail: "processing",
      },
      data: appointment,
    });

    // Send emails separately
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
            throw new Error(
              `${task.name} email recipient is missing`
            );
          }

          console.log(`${task.name} email sending...`);

          await sendMail(
            task.to,
            task.subject,
            task.html
          );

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
       ORDER BY appointment_date DESC, appointment_time DESC`
    );

    return res.json({
      success: true,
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

// ========================================
// UPDATE APPOINTMENT STATUS
// ========================================

router.patch("/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID",
      });
    }

    const allowedStatuses = [
      "Scheduled",
      "Completed",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment status",
      });
    }

    const result = await pool.query(
      `UPDATE appointments
       SET status = $1
       WHERE id = $2
       RETURNING *`,
      [status, Number(id)]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    return res.json({
      success: true,
      message: `Appointment marked as ${status}`,
      data: result.rows[0],
    });

  } catch (error) {
    console.error("UPDATE APPOINTMENT STATUS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update appointment status",
    });
  }
});

// ========================================
// DELETE APPOINTMENT
// ========================================

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID",
      });
    }

    const result = await pool.query(
      `DELETE FROM appointments
       WHERE id = $1
       RETURNING *`,
      [Number(id)]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    return res.json({
      success: true,
      message: "Appointment deleted successfully",
      data: result.rows[0],
    });

  } catch (error) {
    console.error("DELETE APPOINTMENT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete appointment",
    });
  }
});

module.exports = router;
