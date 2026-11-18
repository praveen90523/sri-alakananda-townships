/**
 * ============================================================
 * One-off migration runner — adds `blogs.seoData` if missing.
 * ============================================================
 * Run manually with:
 *
 *     node migrate.js
 *
 * Safe to run more than once: it checks INFORMATION_SCHEMA first
 * and does nothing if the column already exists. It only ever adds
 * one nullable column — it never drops, renames, or rewrites data.
 *
 * IMPORTANT: this reads backend/.env, so make sure DB_HOST / DB_USER
 * / DB_PASSWORD / DB_NAME point at the correct database before you
 * run it. Nothing in this file, or in server.js, runs this
 * automatically — it only runs when you invoke it yourself.
 * ============================================================
 */
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const mysql = require("mysql2/promise");

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    const [rows] = await conn.query(
      `SELECT COUNT(*) AS cnt
         FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_SCHEMA = ?
          AND TABLE_NAME = 'blogs'
          AND COLUMN_NAME = 'seoData'`,
      [process.env.DB_NAME]
    );

    if (rows[0].cnt > 0) {
      console.log("✅ blogs.seoData already exists — nothing to do.");
      return;
    }

    console.log("➕ Adding blogs.seoData column…");
    await conn.query(
      `ALTER TABLE blogs
         ADD COLUMN seoData LONGTEXT NULL DEFAULT NULL
         COMMENT 'JSON blob: SEO/AEO/GEO/author/links/social data for this post. NULL = not set.'
         AFTER keywords`
    );
    console.log("✅ Migration complete: blogs.seoData added.");
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error("❌ Migration failed:", err.message);
  process.exitCode = 1;
});
