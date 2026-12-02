// Reuse the HTTP parser for the header demonstration.
const { createServer } = require('./main');
if (require.main === module) createServer().listen(4221, '127.0.0.1');
