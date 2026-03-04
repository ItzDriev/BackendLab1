console.log("DB_HOST:", process.env.DB_HOST);
console.log("DB_USER:", process.env.DB_USER);
console.log("DB_SCHEMA:", process.env.DB_SCHEMA);
console.log("DB_PASSWORD length:", (process.env.DB_PASSWORD || "").length);

const mysql = require("mysql2/promise");

let connection = null;

async function getConnection() {
  if (!connection) {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_SCHEMA,
    });
    console.log("DB CONNECTED!");
  }
  return connection;
}

async function close() {
  if (connection) {
    await connection.end();
    connection = null;
    console.log("DB CLOSED!");
  }
}

module.exports = { getConnection, close };
