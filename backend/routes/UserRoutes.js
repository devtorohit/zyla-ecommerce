const express = require('express');
const router = express.Router();
const User = require("../Contollers/UserContoller")
const {Protect} = require("../Middleware/AuthMiddleware");

router.get("/profile" , Protect , User.Profile);

module.exports = router;