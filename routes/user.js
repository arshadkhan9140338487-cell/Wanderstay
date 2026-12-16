const express = require("express");
const router = express.Router();

const User = require("../models/user.js");
const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync.js");
//const { session } = require("passport");
const {saveRedirectUrl} = require("../middleware.js");
const userController = require("../controllers/user.js");

router.get("/signup", userController.signupPage);

router.post(
  "/signup",
  wrapAsync(userController.signUp),
);

router.get("/login", userController.loginPage);

router.post(
  "/login",
  saveRedirectUrl, //To save the req url in locals
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  userController.login
);

router.get("/logout", userController.logout);

module.exports = router;
