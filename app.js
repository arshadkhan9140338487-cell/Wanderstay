
if(process.env.NODE_ENV != "production"){
  require('dotenv').config();
}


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
const categoryFeature = require("./routes/features/index-page/category.js");
const User = require("./models/user.js");
const session = require("express-session");
const {MongoStore, createWebCryptoAdapter} = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport")
const LocalStrategy = require("passport-local");

const dbUrl = process.env.DB_URL
main()
  .then(() => {
    console.log("Connected to DB.");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

const store= MongoStore.create({
  mongoUrl: dbUrl,
  cryptoAdapter: createWebCryptoAdapter({
    secret: process.env.SESSION_SECRET,
  }),
  touchAfter: 24 * 3600
})

store.on("error", ()=>{
  console.log("ERROR IN MONGO SESSION STORE", err );
});

const sessionOptions = {
  store,
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7,
    httpOnly: true
  }
}


app.use(session(sessionOptions));
app.use(flash());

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

app.use("/", userRouter);
app.use("/listings", listings);
app.use("/listings/category", categoryFeature);

app.get("/listings/search", (req, res)=>{
  console.log(req.query);
})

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
