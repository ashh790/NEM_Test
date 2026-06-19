const express = require('express');
const app = express();
const path = require('path');

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,"view", 'index.html'));
});
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname,"view", 'about.html'));
});
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname,"view", 'contact.html'));
});
app.listen(4000, () => {
    console.log('Server is running on port 4000');
});