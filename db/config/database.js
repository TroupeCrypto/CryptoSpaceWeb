const { Sequelize } = require('sequelize');

// SQLite (works on any MacBook without extra setup)
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './db/database.sqlite'
});

// For PostgreSQL or MySQL, uncomment and adjust:
// const sequelize = new Sequelize('database', 'username', 'password', {
//     host: 'localhost',
//     dialect: 'postgres' // or 'mysql'
// });

module.exports = sequelize;
