// Runs on Netlify at deploy time: turns environment variables into config.js for the page.
const fs = require('fs');
const map = {
  apiKey: 'FIREBASE_API_KEY',
  authDomain: 'FIREBASE_AUTH_DOMAIN',
  projectId: 'FIREBASE_PROJECT_ID',
  storageBucket: 'FIREBASE_STORAGE_BUCKET',
  messagingSenderId: 'FIREBASE_MESSAGING_SENDER_ID',
  appId: 'FIREBASE_APP_ID',
};
const firebase = {};
for (const k in map) if (process.env[map[k]]) firebase[k] = process.env[map[k]].trim();
const missing = ['apiKey', 'authDomain', 'projectId', 'appId'].filter(k => !firebase[k]).map(k => map[k]);
if (missing.length) {
  console.error('Missing Netlify environment variables: ' + missing.join(', '));
  process.exit(1);
}
const allowedEmails = (process.env.ALLOWED_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
fs.writeFileSync('config.js', 'window.PREPTRACK_CONFIG=' + JSON.stringify({ firebase, allowedEmails }) + ';\n');
console.log('config.js written for project ' + firebase.projectId + (allowedEmails.length ? ' (restricted to ' + allowedEmails.length + ' account(s))' : ''));
