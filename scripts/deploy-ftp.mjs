import * as ftp from 'basic-ftp';
import { config } from 'dotenv';

config(); // load .env

const {
  VITE_FTP_URL,
  VITE_FTP_USER,
  VITE_FTP_PASSWORD,
} = process.env;

if (!VITE_FTP_URL || !VITE_FTP_USER || !VITE_FTP_PASSWORD) {
  console.error('Missing FTP credentials in .env');
  process.exit(1);
}

// Strip ftp:// prefix if present
const host = VITE_FTP_URL.replace(/^ftp:\/\//, '');

const client = new ftp.Client();
client.ftp.verbose = false;

try {
  await client.access({
    host,
    user: VITE_FTP_USER,
    password: VITE_FTP_PASSWORD,
    secure: true, // plain FTP sends the password as readable text
  });

  console.log('Connected to FTP server');

  await client.uploadFromDir('dist', '/domains/rahulohri.com/public_html');

  console.log('Deploy complete!');
} catch (err) {
  console.error('Deploy failed:', err);
  console.error('If the certificate was rejected, set VITE_FTP_URL to the server name Hostinger shows in your FTP details, not your own domain or an IP address.');
  process.exit(1);
} finally {
  client.close();
}
