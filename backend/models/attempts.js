'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Attempts extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Attempts.belongsTo(models.User,{foreignKey :'user_id'})
      Attempts.belongsTo(models.Quiz,{foreignKey:'quiz_id'})
    }
  }
  Attempts.init({
    id :{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    AllScore : DataTypes.INTEGER,
    TrueScore: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Attempts',
    tableName:"attempts"
  });
  return Attempts;
};