import Database from 'better-sqlite3';
import path from 'path';

// Connect to SQLite database. 
// It will be created in the root of the project if it doesn't exist.
const dbPath = path.join(process.cwd(), 'veloce.db');
const db = new Database(dbPath, { verbose: console.log });

// Initialize database tables
export function initDb() {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      date TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;
  db.exec(createTableQuery);
}

// Call init on import
initDb();

export default db;
