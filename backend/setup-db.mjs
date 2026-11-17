// Crea la base de datos y la tabla "citas" leyendo schema.sql.
// Uso:  npm run setup-db
import "dotenv/config";
import { readFileSync } from "node:fs";
import mysql from "mysql2/promise";

try {
  const conexion = await mysql.createConnection({
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "",
    multipleStatements: true,
    charset: "utf8mb4",
  });

  const sql = readFileSync(new URL("./schema.sql", import.meta.url), "utf8");
  await conexion.query(sql);
  const [filas] = await conexion.query("SELECT COUNT(*) AS total FROM veterinaria_db.citas");
  console.log(`Listo. Base "veterinaria_db" creada. Citas guardadas: ${filas[0].total}`);
  await conexion.end();
} catch (error) {
  console.error("No se pudo preparar la base de datos.");
  console.error("Revisa que MySQL esté encendido y que el usuario/contraseña de backend/.env sean correctos.");
  console.error("Detalle:", error.message);
  process.exit(1);
}
