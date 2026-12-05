const express = require('express');
const {
    postArticle,
    getAllArticles,
    getArticleById,
    updateArticleById,
    deleteArticleById
} = require('../Controllers/article.Controller');
const validateArticlePost = require('../Validators/validateArticlePost');

const router = express.Router();

//POST articles Endpoint
router.post('/articles', validateArticlePost, postArticle);


//GET all articles
router.get('/articles', getAllArticles);


//Get article By Id
router.get('/articles/:id', getArticleById);


//Update article By Id
router.put('/articles/:id', updateArticleById);


//Delete article By Id
router.delete('/articles/:id', deleteArticleById);

module.exports = router;