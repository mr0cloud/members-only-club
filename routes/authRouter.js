const {Router} = require("express");
const authRouter = Router();
const authController = require("../controllers/authController");
const passport = require("passport");


authRouter.get("/signup", authController.getSignupForm);
authRouter.post("/signup", authController.validateSignup, authController.postSignup);

authRouter.get("/login", authController.getLoginForm);
authRouter.post("/login", 
    passport.authenticate("local", {
        successRedirect: "/",
        failureRedirect: "/login",
        failureMessage: true
    })
);

authRouter.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        res.redirect("/");
    });
});

module.exports = authRouter;
