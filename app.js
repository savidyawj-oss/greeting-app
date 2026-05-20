const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

let storedName = '';

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.post('/greet', (req, res) => {
  storedName = req.body.name;
  res.redirect('/greeting?name=' + storedName);
});

app.get('/greeting', (req, res) => {
  const name = req.query.name;
  res.send(`
    <!DOCTYPE html>
    <html>
    <head><title>Greeting</title></head>
    <body>
      <h1>Hello, ${name}!</h1>
      <a href="/">Go Back</a>
    </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});