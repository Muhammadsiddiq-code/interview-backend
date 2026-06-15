const sequelize = require('../config/database');
const Category = require('./category');
const Question = require('./question');

// Define associations with Cascade Delete
Category.hasMany(Question, {
  foreignKey: 'categoryId',
  onDelete: 'CASCADE',
  hooks: true
});

Question.belongsTo(Category, {
  foreignKey: 'categoryId'
});

module.exports = {
  sequelize,
  Category,
  Question
};
