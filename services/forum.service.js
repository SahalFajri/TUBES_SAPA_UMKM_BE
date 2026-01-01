const { ForumTopic, ForumComment, User } = require('../models');

const getAllTopics = async () => {
  return await ForumTopic.findAll({
    include: [{ model: User, as: 'user', attributes: ['name'] }],
    order: [['lastPost', 'DESC']]
  });
};

const getTopicById = async (id) => {
  return await ForumTopic.findByPk(id, {
    include: [
      { model: User, as: 'user', attributes: ['name'] },
      {
        model: ForumComment,
        as: 'forumComments',
        include: [{ model: User, as: 'user', attributes: ['name'] }]
      }
    ]
  });
};

const createTopic = async (userId, title) => {
  return await ForumTopic.create({ userId, title, lastPost: new Date() });
};

const addComment = async (userId, forumTopicId, content) => {
  const comment = await ForumComment.create({ userId, forumTopicId, content });
  // Update waktu posting terakhir di tabel Topik
  await ForumTopic.update({ lastPost: new Date() }, { where: { id: forumTopicId } });
  return comment;
};

module.exports = { getAllTopics, getTopicById, createTopic, addComment };