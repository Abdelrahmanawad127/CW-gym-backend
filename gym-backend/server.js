const { app } = require("./index.js");
const dbAccess = require("./db.js");

const PORT = process.env.PORT || 3000;

const tables = [
  {
    name: "users",
    sql: dbAccess.createUserTable,
  },
  {
    name: "membership plans",
    sql: dbAccess.createMembershipPlanTable,
  },
  {
    name: "trainers",
    sql: dbAccess.createTrainerTable,
  },
  {
    name: "memberships",
    sql: dbAccess.createMembershipTable,
  },
  {
  name: "payments",
  sql: dbAccess.createPaymentTable,
},
{
  name: "check-ins",
  sql: dbAccess.createCheckInTable,
},
];

function createTables(index = 0) {
  if (index === tables.length) {
    console.log("All database tables are ready");
    return;
  }

  const table = tables[index];

  dbAccess.db.query(table.sql, (err) => {
    if (err) {
      console.error(`Error creating ${table.name} table:`, err.message);
      return;
    }

    console.log(`${table.name} table is ready`);
    createTables(index + 1);
  });
}

createTables();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});