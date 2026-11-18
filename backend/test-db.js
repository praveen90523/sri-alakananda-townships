const path = require("path");
const fs = require("fs");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const mysql = require("mysql2/promise");

const PLACEHOLDER_STRINGS = [
  "YOUR_HOSTINGER_DATABASE_PASSWORD",
  "stored_in_local_env",
  "your_password",
  "password",
];

async function testConnection() {
  console.log("==================================================");
  console.log("   Sri Alakananda Townships — Database Diagnostic ");
  console.log("==================================================");

  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) {
    console.error(`\n❌ Error: backend/.env was not found at:\n   ${envPath}`);
    console.error("   Please create backend/.env with your Hostinger database details.\n");
    process.exit(1);
  }

  const host = process.env.DB_HOST;
  const port = Number(process.env.DB_PORT) || 3306;
  const user = process.env.DB_USER;
  const database = process.env.DB_NAME;
  const password = process.env.DB_PASSWORD || "";

  console.log(`Host:     ${host || "NOT SET"}`);
  console.log(`Port:     ${port}`);
  console.log(`User:     ${user || "NOT SET"}`);
  console.log(`Database: ${database || "NOT SET"}`);

  const isPlaceholder = PLACEHOLDER_STRINGS.some((p) =>
    password.toLowerCase().includes(p.toLowerCase())
  );

  if (!password) {
    console.log("Password: ❌ NOT CONFIGURED (Empty)");
  } else if (isPlaceholder) {
    console.log("Password: ⚠️  PLACEHOLDER VALUE DETECTED ('" + password.slice(0, 15) + "...')");
  } else {
    console.log(`Password: ✅ CONFIGURED (${password.length} characters, never printed)`);
  }
  console.log("--------------------------------------------------");

  // Validate environment configuration before attempting connection
  if (!host || !user || !database) {
    console.error("\n❌ Missing required configuration in backend/.env!");
    console.error("   Please ensure DB_HOST, DB_USER, and DB_NAME are populated.\n");
    process.exit(1);
  }

  if (!password || isPlaceholder) {
    console.error("\n⚠️  ACTION REQUIRED: Real database password needed!");
    console.error("   backend/.env currently has a placeholder string instead of your actual password.");
    console.error("   👉 Open backend/.env in your editor and replace:");
    console.error("      DB_PASSWORD=YOUR_HOSTINGER_DATABASE_PASSWORD");
    console.error("   with your actual Hostinger database password.");
    console.error("   💡 Tip: If your password contains special characters (such as #, $, &, !),");
    console.error("      wrap it in double quotes:");
    console.error('      DB_PASSWORD="your_actual_password_here"\n');
    process.exit(1);
  }

  let conn = null;
  try {
    console.log("\n⏳ Connecting to Hostinger MySQL...");
    conn = await mysql.createConnection({
      host,
      port,
      user,
      password,
      database,
      connectTimeout: 10000,
    });

    console.log("✅ Successfully connected to Hostinger MySQL database!\n");

    // 1. Current Database & Version
    const [[dbInfo]] = await conn.query("SELECT DATABASE() AS currentDb, VERSION() AS mysqlVersion;");
    console.log(`📌 Connected Database: ${dbInfo.currentDb}`);
    console.log(`📌 MySQL Server Version: ${dbInfo.mysqlVersion}`);

    // 2. Inspect Tables
    const [tables] = await conn.query("SHOW TABLES;");
    const tableNames = tables.map((t) => Object.values(t)[0]);
    console.log(`📋 Tables in Database (${tableNames.length}): ${tableNames.join(", ") || "(none)"}`);

    // 3. Inspect 'admins' table
    if (tableNames.includes("admins")) {
      const [admins] = await conn.query("SELECT id, email, createdAt FROM admins;");
      console.log(`\n👤 Table 'admins': OK`);
      console.log(`   • Existing records: ${admins.length}`);
      admins.forEach((a) => {
        console.log(`   • Admin ID ${a.id}: ${a.email} (registered: ${a.createdAt})`);
      });
    } else {
      console.warn("\n⚠️  Warning: Table 'admins' not found! Please import the schema in phpMyAdmin.");
    }

    // 4. Inspect 'blogs' table
    if (tableNames.includes("blogs")) {
      const [blogsCount] = await conn.query("SELECT COUNT(*) AS count FROM blogs;");
      const [columns] = await conn.query(
        "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'blogs'",
        [database]
      );
      const colNames = columns.map((c) => c.COLUMN_NAME);
      const hasSeoData = colNames.includes("seoData");

      console.log(`\n📝 Table 'blogs': OK`);
      console.log(`   • Existing posts: ${blogsCount[0].count}`);
      console.log(`   • Total columns: ${colNames.length}`);
      console.log(`   • Column 'seoData' present: ${hasSeoData ? "Yes ✅" : "No ⚠️"}`);
    } else {
      console.warn("\n⚠️  Warning: Table 'blogs' not found! Please import the schema in phpMyAdmin.");
    }

    console.log("\n==================================================");
    console.log("🎉 Database verification completed successfully!");
    console.log("==================================================");
  } catch (err) {
    console.error("\n❌ Connection error:");
    console.error(`   Message: ${err.message}`);
    console.error(`   Error Code: ${err.code || "N/A"}`);

    if (err.code === "ER_ACCESS_DENIED_ERROR") {
      console.error("\n💡 Access Denied Troubleshooting Checklist:");
      console.error("   1. Verify Password: Make sure the password in backend/.env matches the password");
      console.error("      you set for user 'u394319514_alakananda' in Hostinger.");
      console.error("      If special characters like '#' are used, wrap it in double quotes: DB_PASSWORD=\"...\"");
      console.error("   2. Verify Hostinger Remote MySQL:");
      console.error("      • In Hostinger hPanel, go to Databases > Remote MySQL.");
      console.error("      • Ensure database 'u394319514_alakananda' has Remote MySQL enabled.");
      console.error("      • Add your client IP address or use '%' (Any Host) for testing.");
    } else if (err.code === "ETIMEDOUT" || err.code === "ECONNREFUSED") {
      console.error("\n💡 Network Connection Troubleshooting:");
      console.error(`   • Could not reach ${host}:${port}.`);
      console.error("   • Check if your local firewall or ISP blocks outbound port 3306.");
    } else if (err.code === "ENOTFOUND") {
      console.error(`\n💡 DNS Error: Could not resolve hostname '${host}'. Check DB_HOST.`);
    }

    process.exitCode = 1;
  } finally {
    if (conn) {
      await conn.end();
    }
  }
}

testConnection();
