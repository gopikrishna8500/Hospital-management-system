
const express = require("express");
const router = express.Router();

const pool = require("../../config/db");

// =====================================================
// GET ALL DEPARTMENTS
// =====================================================

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM departments ORDER BY id DESC"
    );

    res.json({
      data: result.rows,
    });
  } catch (error) {
    console.error("Fetch departments error:", error);

    res.status(500).json({
      message: "Failed to fetch departments",
    });
  }
});

// =====================================================
// ADD DEPARTMENT
// =====================================================

router.post("/", async (req, res) => {
  try {
    const {
      department_name,
      department_head,
      description,
    } = req.body;

    if (
      !department_name?.trim() ||
      !department_head?.trim() ||
      !description?.trim()
    ) {
      return res.status(400).json({
        message: "Please provide all department details.",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO departments (
        department_name,
        department_head,
        description
      )
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [
        department_name.trim(),
        department_head.trim(),
        description.trim(),
      ]
    );

    res.status(201).json({
      message: "Department added successfully.",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Add department error:", error);

    res.status(500).json({
      message: "Department creation failed.",
    });
  }
});

// =====================================================
// UPDATE DEPARTMENT DETAILS / STATUS
// =====================================================

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      department_name,
      department_head,
      description,
      status,
    } = req.body;

    const updates = [];
    const values = [];

    // Department name
    if (department_name !== undefined) {
      if (!department_name.trim()) {
        return res.status(400).json({
          message: "Department name cannot be empty.",
        });
      }

      values.push(department_name.trim());
      updates.push(`department_name = $${values.length}`);
    }

    // Department head
    if (department_head !== undefined) {
      if (!department_head.trim()) {
        return res.status(400).json({
          message: "Department head cannot be empty.",
        });
      }

      values.push(department_head.trim());
      updates.push(`department_head = $${values.length}`);
    }

    // Department description
    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({
          message: "Department description cannot be empty.",
        });
      }

      values.push(description.trim());
      updates.push(`description = $${values.length}`);
    }

    // Department status
    if (status !== undefined) {
      const allowedStatuses = ["Active", "Inactive"];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid department status.",
        });
      }

      values.push(status);
      updates.push(`status = $${values.length}`);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        message: "No department details provided for update.",
      });
    }

    values.push(id);

    const result = await pool.query(
      `
      UPDATE departments
      SET ${updates.join(", ")}
      WHERE id = $${values.length}
      RETURNING *
      `,
      values
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Department not found.",
      });
    }

    res.json({
      message: "Department updated successfully.",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Update department error:", error);

    res.status(500).json({
      message: "Department update failed.",
    });
  }
});

// =====================================================
// DELETE DEPARTMENT
// =====================================================

router.delete("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM departments WHERE id = $1 RETURNING *",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Department not found.",
      });
    }

    res.json({
      message: "Department deleted successfully.",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Delete department error:", error);

    res.status(500).json({
      message:
        error.code === "23503"
          ? "This department is assigned to existing records and cannot be deleted."
          : "Department deletion failed.",
    });
  }
});

module.exports = router;
