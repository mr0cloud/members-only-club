const express = require("express");
const app = express();
const path = require("path");

const PORT = 3000;

const session = require("express-session");
const passport = require("./config/possport");

const indexRouter = require("./routes/indexRouter");
const authRouter = require("./routes/authRouter");
const memberRouter = require("./routes/memberRouter");


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false
    })
);

app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});


app.use("/", indexRouter);
app.use("/", authRouter);
app.use("/", memberRouter);

app.listen(PORT, (err) => {
    if (err) throw err;

    console.log(`Server is running on port: ${PORT}`);
})