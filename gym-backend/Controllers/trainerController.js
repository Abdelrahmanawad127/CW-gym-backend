const { db } = require("../db");

const getAllTrainers = async (req, res) => {
  try {
    const query = `
      SELECT id, name, specialization, contact, active
      FROM trainers
      WHERE active = TRUE
    `;

    const [trainers] = await db.query(query);

    return res.status(200).json({
      status: "success",
      results: trainers.length,
      data: trainers,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Database error",
    });
  }
};

const createTrainer = async (req, res) => {
  const {
    name,
    specialization,
    contact,
  } = req.body;

  if (!name || !specialization) {
    console.log(
      "Admin trainer creation failed: required fields are missing"
    );

    return res.status(400).json({
      message: "Name and specialization are required",
    });
  }

  const query = `
    INSERT INTO trainers
      (name, specialization, contact)
    VALUES (?, ?, ?)
  `;

  try {
    const [result] = await db.query(query, [
      name,
      specialization,
      contact || null,
    ]);

    console.log("Admin created trainer:", result.insertId);

    return res.status(201).json({
      message: "Trainer created successfully",
      trainerId: result.insertId,
    });
  } catch (error) {
    console.log(
      "Admin trainer creation error:",
      error.message
    );

    return res.status(500).json({
      message: "Database error",
    });
  }
};

module.exports = {
  getAllTrainers,
  createTrainer,
};