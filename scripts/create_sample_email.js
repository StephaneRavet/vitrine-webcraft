const fs = require('fs');
const path = require('path');

const outDir = path.join(process.cwd(), 'sent_emails');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const mail = {
  from: 'Test User <test@example.com>',
  to: 'you@example.com',
  subject: 'Test message',
  text: 'Ceci est un e-mail de test.\nLigne 2',
  html: '<p>Ceci est un e-mail de test.</p><p>Ligne 2</p>',
  receivedAt: new Date().toISOString(),
};

const fileName = `${Date.now()}-test.json`;
const filePath = path.join(outDir, fileName);
fs.writeFileSync(filePath, JSON.stringify(mail, null, 2), 'utf8');
console.log('Wrote sample email to', filePath);
