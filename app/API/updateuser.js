// Use the shared CRUD example to avoid duplicating route logic.
const { createApp } = require('./crud');
if (require.main === module) createApp().listen(3000, '127.0.0.1');
