const messages = require('../db');

const get = (req, res) => {
    res.render('new', { title: 'New'});
}

const createMessage = (req, res) => {
    messages.push({ text: req.body.text, user: req.body.user, added: new Date() });
    res.redirect('/');
}

module.exports = {
    get,
    createMessage
};