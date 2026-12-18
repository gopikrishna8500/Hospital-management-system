
const express = require("express");
const router = express.Router();
const pool = require("../../config/db");

// Convert empty numeric values safely
const toNullableNumber = (value, fieldName, integerOnly = false) => {
  if (value === "" || value === null || value === undefined) {
    return null;
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    throw new Error(`${fieldName} must be a valid number`);
  }

  if (integerOnly && !Number.isInteger(number)) {
    throw new Error(`${fieldName} must be a whole number`);
  }

  return number;
};

// Get Doctors
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        doctors.*,
        departments.department_name
      FROM doctors
      LEFT JOIN departments
        ON doctors.department_id = departments.id
      ORDER BY doctors.id DESC
    `);

    res.json(result.rows);
  } catch (err) {
    console.error("Get Doctors Error:", err);
    res.status(500).json({ message: err.message });
  }
});

// Add Doctor
router.post("/", async (req, res) => {
  try {
    const {
      doctor_name,
      specialization,
      department_id,
      qualification,
      experience,
      phone,
      email,
      consultation_fee,
      availability,
      working_days,
      working_hours,
      photo,
    } = req.body;

    const numericDepartmentId = toNullableNumber(
      department_id,
      "Department ID",
      true
    );

    const numericExperience = toNullableNumber(
      experience,
      "Experience"
    );

    const numericConsultationFee = toNullableNumber(
      consultation_fee,
      "Consultation Fee"
    );

    const result = await pool.query(
      `INSERT INTO doctors (
        doctor_name,
        specialization,
        department_id,
        qualification,
        experience,
        phone,
        email,
        consultation_fee,
        availability,
        working_days,
        working_hours,
        photo
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      RETURNING *`,
      [
        doctor_name,
        specialization,
        numericDepartmentId,
        qualification,
        numericExperience,
        phone,
        email,
        numericConsultationFee,
        availability,
        working_days,
        working_hours,
        photo || null,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Add Doctor Error:", err);
    res.status(400).json({ message: err.message });
  }
});

// Update Doctor
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return res.status(400).json({
        message: "Invalid doctor ID",
      });
    }

    const {
      doctor_name,
      specialization,
      department_id,
      qualification,
      experience,
      phone,
      email,
      consultation_fee,
      availability,
      working_days,
      working_hours,
      photo,
    } = req.body;

    const numericDepartmentId = toNullableNumber(
      department_id,
      "Department ID",
      true
    );

    const numericExperience = toNullableNumber(
      experience,
      "Experience"
    );

    const numericConsultationFee = toNullableNumber(
      consultation_fee,
      "Consultation Fee"
    );

    const result = await pool.query(
      `UPDATE doctors
      SET
        doctor_name = $1,
        specialization = $2,
        department_id = $3,
        qualification = $4,
        experience = $5,
        phone = $6,
        email = $7,
        consultation_fee = $8,
        availability = $9,
        working_days = $10,
        working_hours = $11,
        photo = $12
      WHERE id = $13
      RETURNING *`,
      [
        doctor_name,
        specialization,
        numericDepartmentId,
        qualification,
        numericExperience,
        phone,
        email,
        numericConsultationFee,
        availability,
        working_days,
        working_hours,
        photo || null,
        Number(id),
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    res.json({
      message: "Doctor updated successfully",
      doctor: result.rows[0],
    });
  } catch (err) {
    console.error("Update Doctor Error:", err);
    res.status(400).json({ message: err.message });
  }
});

// Delete Doctor
router.delete("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM doctors WHERE id = $1 RETURNING id",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    res.json({
      message: "Doctor deleted successfully",
    });
  } catch (err) {
    console.error("Delete Doctor Error:", err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
