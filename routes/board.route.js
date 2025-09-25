const express = require(`express`);
const router = express.Router();
const boardController = require(`../controllers/board.controller.js`);

router.get(`/`, boardController.getList);

router.get(`/write`, boardController.getWrite);
router.post(`/write`, boardController.postWrite);

router.get(`/view/:id`, boardController.getView);


module.exports = router;