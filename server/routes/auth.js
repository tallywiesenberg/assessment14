const express = require('express');
const { requireAuth, requireAdmin } = require('../middleware/auth')
var authC = require('../controllers/auth.controller');

var router = express.Router();

router.post('/user/login', authC.userLogin);
router.post('/user/register', authC.userRegistration);
// Added middleware to protect routes
router.get('/admin/userList', requireAuth, requireAdmin, authC.userList)
router.put('/admin/changePass', requireAuth, requireAdmin, authC.changePass)

module.exports = router;