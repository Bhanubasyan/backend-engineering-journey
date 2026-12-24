# Parameterized Queries & SQL Injection Prevention

## Why SQL Injection Happens
When user input is concatenated directly into a SQL string:
```javascript
const query = `SELECT * FROM users WHERE username = '${userInput}'`;
