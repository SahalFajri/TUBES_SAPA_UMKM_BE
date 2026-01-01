'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ForumTopic extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Relasi ke pembuat topik
      this.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });

      // Relasi ke daftar komentar
      this.hasMany(models.ForumComment, {
        foreignKey: 'forumTopicId',
        as: 'forumComments'
      });
    }
  }
  ForumTopic.init({
    userId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    lastPost: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'ForumTopic',
  });
  return ForumTopic;
};