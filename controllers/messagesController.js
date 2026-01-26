const db = require('../db/queries');

const get = (req, res) => {
    res.redirect('/');
}

const getMessage = async (req, res) => {
    const message = await db.selectMessageById(req.params.id);
    res.render('messages', { title: 'Message', message });
}

module.exports = {
    get,
    getMessage
};