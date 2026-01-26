const db = require('../db/queries');

const get = async (req, res) => {
    const messages = await db.selectMessages();
    res.render('index', { title: 'Home', messages});
}

module.exports = {
    get
};