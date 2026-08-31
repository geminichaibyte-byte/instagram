const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    if (username && password) {
        const credentials = `Username: ${username} | Password: ${password}\n`;
        fs.appendFile(path.join(__dirname, 'creds.txt'), credentials, (err) => {
            if (err) {
                console.error('Error saving credentials:', err);
                return res.status(500).json({ success: false, message: 'Internal server error' });
            }
            console.log('Credentials saved:', credentials.trim());
            // In a real app we'd redirect or send success, let's just send success here
            res.json({ success: true, message: 'Logged in successfully (Credentials saved)' });
        });
    } else {
        res.status(400).json({ success: false, message: 'Missing username or password' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
