const sequelize = require('./config/database');
const User = require('./models/User');
const Employee = require('./models/Employee');
const TradingCard = require('./models/TradingCard');
const Asset = require('./models/Asset');
const Task = require('./models/Task');

// Define relationships
Employee.hasMany(Task, { foreignKey: 'assignedTo' });
Task.belongsTo(Employee, { foreignKey: 'assignedTo' });

// Sync database (creates tables if they don't exist, no fake data)
sequelize.sync({ alter: true })
    .then(() => console.log('Database synced!'))
    .catch(err => console.error('Sequelize sync error:', err));

// Export all models for NOVA to use
module.exports = {
    sequelize,
    User,
    Employee,
    TradingCard,
    Asset,
    Task
};
