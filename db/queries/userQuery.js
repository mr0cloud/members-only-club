const pool = require("../pool");

async function getUserByUsername(username) {
    const { rows } = await pool.query(
        "SELECT * FROM users WHERE username = $1",
        [username]
    );

    return rows[0];
    
}

async function  getUserById(id) {
    const { rows } = await pool.query(
        "SELECT * FROM users WHERE id = $1",
        [id]
    );

    return rows[0];
}

async function insertUser({firstName, lastName, username, hashedPassword}) {
    await pool.query(
        `INSERT INTO users (first_name, last_name, username, password)
        VALUES ($1, $2, $3, $4)`,
        [firstName, lastName, username, hashedPassword]
    );
}

async function deleteUser(id) {
    await pool.query(
        "DELETE FROM users where id = $1",
        [id]
    );
};

async function setMemberStatus(id) {
    await pool.query(
        "UPDATE users SET membership_status = TRUE WHERE id = $1",
        [id]
    );
}

async function setAdminStatus(id) {
  await pool.query(
    "UPDATE users SET is_admin = TRUE WHERE id = $1",
    [id]
  );
}

module.exports = {
    getUserByUsername,
    getUserById,
    insertUser,
    deleteUser,
    setMemberStatus,
    setAdminStatus
}