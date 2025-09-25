const express = require(`express`);
const router = express.Router();
const boardController = require(`../controllers/board.controller.js`);

router.get(`/`, boardController.getList);

module.exports = router;