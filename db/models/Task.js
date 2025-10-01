const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Task = sequelize.define('Task', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    assignedTo: { type: DataTypes.INTEGER }, // link to Employee ID
    status: { type: DataTypes.STRING, defaultValue: 'pending' },
    priority: { type: DataTypes.STRING, defaultValue: 'medium' }
}, { timestamps: true });

module.exports = Task;
