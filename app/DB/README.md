# Parameterized Queries & SQL Injection Prevention

## Why SQL Injection Happens
When user input is concatenated directly into a SQL string (`SELECT * FROM users WHERE username = '${userInput}'`), an attacker can supply `' OR '1'='1`. This alters the query logic so the `WHERE` condition always evaluates to `true` and returns every row in the table.

## How Parameterized Queries Prevent It
Parameterized queries separate **SQL command structure** from **user-supplied data** using placeholders (`?` in SQLite):

    const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
    const rows = stmt.all(userInput);

The database engine parses and compiles the SQL statement *before* binding the parameter. Any quotes or SQL operators inside `userInput` are treated strictly as literal text, never executable SQL.

## Running the Example & Tests

    node app/DB/sql-injection-prevention.js
    npm run check
    npm test
