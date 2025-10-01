const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TradingCard = sequelize.define('TradingCard', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    sport: { type: DataTypes.STRING },
    team: { type: DataTypes.STRING },
    year: { type: DataTypes.INTEGER },
    value: { type: DataTypes.FLOAT, defaultValue: 0 }
}, { timestamps: true });

module.exports = TradingCard;
