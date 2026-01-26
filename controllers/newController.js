const db = require('../db/queries');

const get = (req, res) => {
    res.render('new', { title: 'New'});
}

const createMessage = async (req, res) => {
    await db.insertMessage(req.body.user, req.body.text)
    res.redirect('/');
}

module.exports = {
    get,
    createMessage
};