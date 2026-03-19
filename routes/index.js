var express = require('express');
var router = express.Router();

// In‑memory array to store guestbook messages
const messages = [];

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', {
    title: 'Guestbook',
    messages: messages
  });
});

/* POST submission. */
router.post('/', function(req, res, next) {
  const name = req.body.name || 'Anonymous';
  const message = req.body.message || '';
  // Push a new message into the array with a timestamp
  messages.push({
    name: name,
    message: message,
    date: new Date().toLocaleString()
  });
  // Redirect back to the home page to display updated list
  res.redirect('/');
});

module.exports = router;