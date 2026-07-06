const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.post('/save-user-data', (req, res) => {
  const user = req.body;
  const data = `${user.firstname},${user.lastname},${user.mobile},${user.username},${user.email},${user.password}\n`;
  fs.appendFile('C:/Users/Admin/Desktop/zadatak/kasino user_info.txt', data, (err) => {
    if (err) throw err;
    console.log('User data saved.');
    res.sendStatus(200);
  });
});

app.listen(3000, () => console.log('Server running on port 3000'));
