const { db } = require("../db");

const getProfile = async (req, res) => {
  const query = `
    SELECT id, name, email, role
    FROM users
    WHERE id = ?
  `;

  try {
    const [users] = await db.query(query, [req.user.id]);

    if (users.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "Profile retrieved successfully",
      user: users[0],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Database error",
    });
  }
};

module.exports = {
  getProfile,
};