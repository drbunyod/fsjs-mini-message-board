const messages = require('../db');

const get = (req, res) => {
    res.render('index', { title: 'Home', messages});
}

module.exports = {
    get
};