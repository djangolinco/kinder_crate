const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('.'));

const EMAILS_FILE = path.join(__dirname, 'emails.json');

function loadEmails() {
    try {
        if (fs.existsSync(EMAILS_FILE)) {
            const data = fs.readFileSync(EMAILS_FILE, 'utf8');
            return JSON.parse(data);
        }
        return [];
    } catch (error) {
        console.error('Error loading emails:', error);
        return [];
    }
}

function saveEmails(emails) {
    try {
        fs.writeFileSync(EMAILS_FILE, JSON.stringify(emails, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving emails:', error);
        return false;
    }
}

app.post('/api/waitlist', (req, res) => {
    const { email } = req.body;
    
    if (!email || !email.includes('@')) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please provide a valid email address' 
        });
    }
    
    const emails = loadEmails();
    
    if (emails.find(entry => entry.email.toLowerCase() === email.toLowerCase())) {
        return res.status(400).json({ 
            success: false, 
            message: 'This email is already on the waitlist' 
        });
    }
    
    const newEntry = {
        email: email.toLowerCase(),
        timestamp: new Date().toISOString(),
        id: Date.now()
    };
    
    emails.push(newEntry);
    
    if (saveEmails(emails)) {
        console.log(`New waitlist signup: ${email}`);
        res.json({ 
            success: true, 
            message: 'Thank you! You\'ve been added to our waitlist.' 
        });
    } else {
        res.status(500).json({ 
            success: false, 
            message: 'Sorry, there was an error. Please try again.' 
        });
    }
});

app.get('/api/waitlist/count', (req, res) => {
    const emails = loadEmails();
    res.json({ count: emails.length });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Kinder Crate landing page running on http://localhost:${PORT}`);
});