require('dotenv').config();
const nano = require('nano');
const https = require('https');
const agent = new https.Agent({
  rejectUnauthorized: false
});
const couch = nano({
  url: process.env.COUCHDB_URL,
  requestDefaults: {
    agent
  }
});
const db = couch.db.use(process.env.COUCHDB_DB);
module.exports = db;
