const express = require('express');
const app = express();

app.get('/', function(req, res) {
    res.status(200).send('You are at Home Page Now');
});

app.get('/about', function(req, res) {
    res.status(200).send('Amit Is Senior Backend Developer !~');
});

app.get('/contact-us', function(req, res) {
    res.status(200).send('Contact us at https://www.amitGupta.in');
});

app.post('/tweets', (req, res) => {
    res.status(200).send('These Are Recent Tweets');
});

app.listen(8000, () => {
    console.log('Your server is running on port 8000');
});
