const User = require("../models/user.js");
const {saveRedirectUrl} = require("../middleware.js");

module.exports.signupPage = (req, res) => {
  res.render("./users/signup.ejs");
}

module.exports.signUp = async (req, res) => {
    try {
      let { username, email, password } = req.body;
      let newUser = new User({ username, email });
      let savedUser = await User.register(newUser, password);
      console.log(savedUser);
      req.login(savedUser, (err) => {
        if (err) {
          return next(err);
        }
        req.flash("success", `You logged in as: ${req.user.username}`);
        res.redirect("/listings");
      });
    } catch (err) {
      req.flash("error", err.message);
      res.redirect("/signup");
    }
  }

module.exports.loginPage = (req, res) => {
  res.render("./users/login.ejs");
};

module.exports.login = (req, res) => {
    req.flash("success", "Welcome back to Wanderlust.");
    let redirectUrl= res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
  }

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "You logged out.");
    res.redirect("/listings");
  });
}