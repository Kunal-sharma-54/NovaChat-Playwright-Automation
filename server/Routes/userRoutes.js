const express = require('express');
const router = express.Router();
const {registerUser, authUser,allUsers} = require('../controllers/userController')
const {protect} = require('../middleware/authMiddelware')

router.post('/',registerUser);

router.post('/login',authUser);

//show all users
router.get('/',protect,allUsers);


module.exports = router;