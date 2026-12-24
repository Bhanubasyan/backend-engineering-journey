const test = require('node:test');
const assert = require('node:assert/strict');
const {
  setupSampleDatabase,
  findUserUnsafe,
  findUserSafe,
} = require('../app/DB/sql-injection-prevention');

test('normal username lookup returns only the matching user', () => {
  const db = setupSampleDatabase();
  try {
    const safeRows = findUserSafe(db, 'bob');
    assert.equal(safeRows.length, 1);
    assert.equal(safeRows[0].username, 'bob');
    assert.equal(safeRows[0].role, 'analyst');
  } finally {
    db.close();
  }
});

test('SQL injection payload is neutralized by parameterized query', () => {
  const db = setupSampleDatabase();
  const payload = "' OR '1'='1";

  try {
    const unsafeRows = findUserUnsafe(db, payload);
    assert.equal(unsafeRows.length, 3);

    const safeRows = findUserSafe(db, payload);
    assert.equal(safeRows.length, 0);
  } finally {
    db.close();
  }
});
