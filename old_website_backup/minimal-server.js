const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

const API_KEY = 'YOUR_KEY_HERE';
const YOUR_NUMBER = '7207206181';

app.post('/contact', async (req, res) => {
    const data = req.body;
    
    // Send SMS
    await axios.get('https://www.fast2sms.com/dev/bulkV2', {
        params: {
            authorization: API_KEY,
            sender_id: 'FSTSMS',
            message: `New: ${data.name} - ${data.phone || data.email} - ${data.service}`,
            numbers: YOUR_NUMBER,
            route: 'v3'
        }
    }).catch(e => console.log('SMS optional'));
    
    res.json({ success: true });
});

app.listen(3000, () => console.log('SMS server ready'));