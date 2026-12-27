const express = require("express")
const router = express.Router(); 
const{ handleusersignin,handleusersignup } = require('../controllers/auth')
router.post('/signin',handleusersignin)
router.post('/signup',handleusersignup)
module.exports = router;
