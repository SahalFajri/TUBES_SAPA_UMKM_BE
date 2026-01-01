const forumService = require('../services/forum.service');

const getTopics = async (req, res) => {
  try {
    const topics = await forumService.getAllTopics();
    res.status(200).json({ status: 'success', data: topics });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

const postTopic = async (req, res) => {
  try {
    const { title } = req.body;
    const result = await forumService.createTopic(req.user.id, title);
    res.status(201).json({ status: 'success', message: 'Topik diskusi berhasil dibuat', data: result });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

const getDetails = async (req, res) => {
  try {
    const topic = await forumService.getTopicById(req.params.id);
    if (!topic) return res.status(404).json({ status: 'fail', message: 'Topik tidak ditemukan' });
    res.status(200).json({ status: 'success', data: topic });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

const postComment = async (req, res) => {
  try {
    const { forumTopicId, content } = req.body;
    const result = await forumService.addComment(req.user.id, forumTopicId, content);
    res.status(201).json({ status: 'success', message: 'Komentar berhasil dikirim', data: result });
  } catch (error) {
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

module.exports = { getTopics, postTopic, getDetails, postComment };