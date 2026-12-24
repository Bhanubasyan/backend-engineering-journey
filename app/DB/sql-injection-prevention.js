const { DatabaseSync } = require('node:sqlite');

function setupSampleDatabase() {
  const db = new DatabaseSync(':memory:');

  db.exec(`
    CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      role TEXT NOT NULL
    );
  `);

  const insert = db.prepare('INSERT INTO users (username, role) VALUES (?, ?)');
  insert.run('alice', 'admin');
  insert.run('bob', 'analyst');
  insert.run('charlie', 'viewer');

  return db;
}

function findUserUnsafe(db, usernameInput) {
  const rawQuery = `SELECT id, username, role FROM users WHERE username = '${usernameInput}'`;
  return db.prepare(rawQuery).all();
}

function findUserSafe(db, usernameInput) {
  const stmt = db.prepare('SELECT id, username, role FROM users WHERE username = ?');
  return stmt.all(usernameInput);
}

if (require.main === module) {
  const db = setupSampleDatabase();
  const normalInput = 'bob';
  const injectionPayload = "' OR '1'='1";

  console.log('--- Normal Lookup ("bob") ---');
  console.log('Unsafe query result:', findUserUnsafe(db, normalInput));
  console.log('Safe query result:  ', findUserSafe(db, normalInput));

  console.log("\n--- SQL Injection Payload (\"' OR '1'='1\") ---");
  console.log('Unsafe query result (LEAKED ALL ROWS):', findUserUnsafe(db, injectionPayload));
  console.log('Safe query result (BLOCKED):          ', findUserSafe(db, injectionPayload));

  db.close();
}

module.exports = {
  setupSampleDatabase,
  findUserUnsafe,
  findUserSafe,
};
