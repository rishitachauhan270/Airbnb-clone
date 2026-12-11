const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const {saveredirectUrl} = require("../middleware.js");
const userController = require("../controllers/user.js")

router.route("/signup")
      .get(userController.showUsers)
      .post(wrapAsync(userController.postUsers));

router.route("/login")
      .get(userController.getUser)
      .post(saveredirectUrl, passport.authenticate("local",{
    failureRedirect: "/login",
    failureFlash: true,
    }),
    userController.login
    );

router.get("/logout", userController.logout);

module.exports = router;