const { app } = require("./index.js");
const {
  db,
  createUserTable,
  createMembershipPlanTable,
  createTrainerTable,
  createMembershipTable,
  createPaymentTable,
  createCheckInTable,
} = require("./db.js");

require("dotenv").config();

const tables = [
  ["users", createUserTable],
  ["membership plans", createMembershipPlanTable],
  ["trainers", createTrainerTable],
  ["memberships", createMembershipTable],
  ["payments", createPaymentTable],
  ["check-ins", createCheckInTable],
];

async function startServer() {
  try {
    for (const [name, query] of tables) {
      await db.query(query);
      console.log(`${name} table is ready`);
    }

    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
  } catch (error) {
    console.error("Error initializing database:", error.message);
    await db.end();
  }
}

startServer();