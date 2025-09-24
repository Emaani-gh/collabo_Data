const pool = require("../config/db");

const User = {
  // find user by email
  findByEmail: async (email) => {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    return result.rows[0];
  },

  // create user
  create: async (email, passwordHash) => {
    const result = await pool.query(
      "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id,email",
      [email, passwordHash]
    );
    return result.rows[0];
  },
};

module.exports = User;
