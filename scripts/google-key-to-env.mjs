// Turns a Google service-account JSON key into a .env file for Hostinger's
// "Import .env" button. Prints only the service-account e-mail, never the key.
//   node scripts/google-key-to-env.mjs <key.json> <out.env>
import fs from 'node:fs';

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error('Usage: node scripts/google-key-to-env.mjs <key.json> <out.env>');
  process.exit(1);
}

const key = JSON.parse(fs.readFileSync(input, 'utf8'));
if (key.type !== 'service_account' || !key.client_email || !key.private_key) {
  console.error('This is not a service-account key file.');
  process.exit(1);
}

const lines = [
  `GOOGLE_SERVICE_ACCOUNT_EMAIL=${key.client_email}`,
  `GOOGLE_PRIVATE_KEY="${key.private_key.replace(/\r?\n/g, '\\n')}"`,
];
fs.writeFileSync(output, `${lines.join('\n')}\n`, { mode: 0o600 });
console.log(key.client_email);
