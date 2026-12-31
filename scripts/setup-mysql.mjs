import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createConnection } from "mysql2/promise";

if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

const { MYSQL_HOST: host, MYSQL_PORT, MYSQL_DATABASE: database, MYSQL_USER: user } = process.env;
const port = Number(MYSQL_PORT ?? "3306");
const password = process.env["MYSQL_PASSWORD"] ?? "";

if (
  !host ||
  !database ||
  !user ||
  !Number.isInteger(port) ||
  port < 1 ||
  port > 65535 ||
  !/^[A-Za-z0-9_]+$/.test(database)
) {
  throw new Error(
    "Set valid MYSQL_HOST, MYSQL_PORT, MYSQL_DATABASE, and MYSQL_USER values in .env.",
  );
}

const connection = await createConnection({
  host,
  port,
  user,
  password,
  ...(process.env["MYSQL_SSL"] === "true" ? { ssl: { rejectUnauthorized: true } } : {}),
});

try {
  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );
  await connection.query(`USE \`${database}\``);

  const schema = await readFile(new URL("../database/schema.sql", import.meta.url), "utf8");
  const statements = schema
    .split(";")
    .map((statement) => statement.trim())
    .filter(Boolean);

  for (const statement of statements) {
    await connection.query(statement);
  }

  console.log(`MySQL database "${database}" is ready with contact_enquiries and payments tables.`);
} finally {
  await connection.end();
}
