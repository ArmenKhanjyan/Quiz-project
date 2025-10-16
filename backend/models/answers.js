'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Answers extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Answers.belongsTo(models.Questions,({foreignKey:'question_id'}))
    }
  }
  Answers.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

  text: DataTypes.STRING,
  correct: {
  type: DataTypes.BOOLEAN,
  defaultValue: false
   }
  }, {
    sequelize,
    modelName: 'Answers',
    tableName:'answers'

  });
  return Answers;
};