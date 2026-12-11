const { db } = require("../db");

const getPlans = async (req, res) => {
  try {
    const [plans] = await db.query(
      `SELECT *
       FROM membership_plans
       ORDER BY price ASC`
    );

    return res.status(200).json({
      status: "success",
      data: plans,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Database error",
    });
  }
};

const createPlan = async (req, res) => {
  const { name, price, duration_months } = req.body;

  if (!name || !price || !duration_months) {
    console.log(
      "Admin plan creation failed: required fields are missing"
    );

    return res.status(400).json({
      message: "Name, price and duration are required",
    });
  }

  try {
    const [result] = await db.query(
      `INSERT INTO membership_plans
       (name, price, duration_months)
       VALUES (?, ?, ?)`,
      [name, price, duration_months]
    );

    console.log("Admin created plan:", result.insertId);

    return res.status(201).json({
      message: "Membership plan created successfully",
      planId: result.insertId,
    });
  } catch (error) {
    console.log(
      "Admin plan creation error:",
      error.message
    );

    return res.status(500).json({
      message: "Database error",
    });
  }
};

module.exports = {
  getPlans,
  createPlan,
};