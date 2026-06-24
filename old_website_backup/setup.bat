@echo off
echo 📱 Setting up SMS Contact Form...
echo.

if not exist package.json (
    npm init -y
    npm install express axios
)

echo const express = require('express');
echo const axios = require('axios');
echo const app = express();
echo app.use(express.json());
echo.
echo const API_KEY = 'PASTE_YOUR_API_KEY_HERE';
echo const YOUR_MOBILE = '7207206181';
echo.
echo async function sendSMS(msg) {
echo     try {
echo         await axios.get('https://www.fast2sms.com/dev/bulkV2', {
echo             params: { authorization: API_KEY, sender_id: 'FSTSMS',
echo                      message: msg, numbers: YOUR_MOBILE, route: 'v3' }
echo         });
echo         console.log('✅ SMS Sent');
echo     } catch(e) { console.log('⚠️ SMS Failed'); }
echo }
echo.
echo app.post('/contact', async (req, res) => {
echo     const d = req.body;
echo     const msg = \`New: \${d.name} - \${d.phone||d.email} - \${d.service}\`;
echo     await sendSMS(msg);
echo     res.json({success:true});
echo });
echo.
echo app.listen(3000, () => console.log('Server: http://localhost:3000'));
echo. > server.js

echo ✅ Setup complete!
echo 1. Edit server.js and paste your Fast2SMS API Key
echo 2. Run: node server.js
echo 3. Test: http://localhost:3000/contact
pause