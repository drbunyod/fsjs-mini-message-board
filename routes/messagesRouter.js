const { Router } = require('express');
const controller = require('../controllers/messagesController');

const router = Router();

router.get('/', controller.get);
router.get('/:id', controller.getMessage);

module.exports = router;