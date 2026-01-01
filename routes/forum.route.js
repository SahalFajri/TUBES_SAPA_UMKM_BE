const express = require('express');
const router = express.Router();
const forumController = require('../controllers/forum.controller');
const verifyToken = require('../middlewares/auth.middleware');
const validate = require('../helpers/validateHelper');
const { createTopic, createComment } = require('../validations/forum.validation');

router.get('/', verifyToken, forumController.getTopics);

router.post('/', verifyToken, validate(createTopic), forumController.postTopic);

router.get('/:id', verifyToken, forumController.getDetails);

router.post('/comment', verifyToken, validate(createComment), forumController.postComment);

module.exports = router;