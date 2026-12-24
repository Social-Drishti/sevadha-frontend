/**
 * Database configuration for SQLite backend
 * Path: backend/config/database.cjs
 */

const path = require('path');
const fs = require('fs');

// SQLite database path
const dbPath = path.resolve(__dirname, '../database.sqlite');

// Ensure database directory exists
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Database configuration object
const databaseConfig = {
  development: {
    client: 'sqlite3',
    connection: {
      filename: dbPath,
    },
    useNullAsDefault: true,
    migrations: {
      tableName: 'knex_migrations',
      directory: path.resolve(__dirname, '../migrations'),
    },
    seeds: {
      directory: path.resolve(__dirname, '../seeds'),
    },
  },
};

// Export configuration based on NODE_ENV
module.exports = {
  development: databaseConfig.development,
  // Add other environments (production, staging, etc.) as needed
  getConfig: (env) => databaseConfig[env] || databaseConfig.development,
};

// Export raw path for direct use
module.exports.dbPath = dbPath;

console.log(`Database configured at: ${dbPath}`);