const pool = require('./pool');

const selectMessages = async () => {
    const { rows } = await pool.query('SELECT * FROM messages');
    return rows;
};

const selectMessageById = async (id) => {
    const { rows } = await pool.query('SELECT * FROM messages WHERE id = $1', [id]);
    return rows[0];
};

const insertMessage = async (author, message) => {
    await pool.query('INSERT INTO messages (author, message) VALUES ($1, $2)', [author, message]);
};

module.exports = {
    selectMessages,
    selectMessageById,
    insertMessage
};