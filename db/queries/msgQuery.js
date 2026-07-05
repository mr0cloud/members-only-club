const pool =  require("../pool");

async function getAllMessages() {
  const { rows } = await pool.query(`
    SELECT messages.*, users.first_name, users.last_name
    FROM messages
    JOIN users ON messages.user_id = users.id
    ORDER BY messages.timestamp DESC
  `);
  return rows;
}

async function insertMessage({title, msg_content, user_id}) {
    await pool.query(
        `INSERT INTO messages (title, msg_content, user_id)
        VALUES ($1, $2, $3)`,
        [title, msg_content, user_id]
    );
}

async function deleteMessage(id) {
    await pool.query(
        "DELETE FROM messages where id = $1",
        [id]
    ); 
}

module.exports = {
    getAllMessages,
    insertMessage,
    deleteMessage
};