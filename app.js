
if(process.env.NODE_ENV != "production"){
  require('dotenv').config();
}

//console.log(process.env);

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listings = require("./routes/listing.js");
const reviews= require("./routes/review.js");
const userRouter = require("./routes/user.js");
const User = require("./models/user.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport")
const LocalStrategy = require("passport-local");
const cloudinary = require("cloudinary");


main()
  .then(() => {
    console.log("Connected to DB.");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));



const sessionOptions = {
  secret: "mySuperSecretCode",
  resave: false,
  saveUninitialized: true,
  cookie: {
    //expires: 1000 * 60 * 60 * 24 * 7,
    maxAge: 1000 * 60 * 60 * 24 * 7,
    httpOnly: true
  }
}


app.use(session(sessionOptions));
app.use(flash());

// passport.initialize();
// passport.session();



passport.use(new LocalStrategy(User.authenticate()));
app.use(passport.initialize());
app.use(passport.session());
//passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req, res, next)=>{
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});


app.get("/", (req, res) => {
  res.send("This is Root.");
});

// app.use((req, res, next) => {
//   console.log({
//     path: req.originalUrl,
//     sessionID: req.sessionID,
//     passportUser: req.session?.passport?.user,
//     authenticated: req.isAuthenticated(),
//     username: req.user?.username
//   });
//   next();
// });

app.use("/", userRouter);
app.use("/listings", listings);
app.use("/listings/:id/review", reviews);


app.all("/*splat", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found."));
});

app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Error" } = err;
  res.status(statusCode).render("error.ejs", { message });
  //res.status(statusCode).send(message);
  //console.log(err.message);
});

app.listen(8080, () => {
  console.log("Server is Listening on port 8080.");
});
