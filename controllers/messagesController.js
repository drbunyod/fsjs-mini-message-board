const messages = require('../db');

const get = (req, res) => {
    res.redirect('/');
}

const getMessage = (req, res) => {
    res.render('messages', { title: 'Message', message: messages[req.params.id] });
}

module.exports = {
    get,
    getMessage
};