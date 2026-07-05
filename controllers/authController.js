const bcrypt = require("bcryptjs");
const {body, validationResult } = require("express-validator");
const {getUserByUsername, insertUser} = require("../db/queries/userQuery");

const validateSignup = [
    body("firstName").trim().notEmpty().withMessage("First Name is required"),

    body("lastName").trim().notEmpty().withMessage("Last Name is required"),

    body("username")
    .trim()
    .notEmpty()
    .withMessage("Username is required")
    .custom(async(value) => {
        const existing = await getUserByUsername(value);
        if (existing) {
            throw new Error("Username already exists");
        }
        return true;
    }),

    body("password")
    .isLength({min:6})
    .withMessage("Passowrd must be at least 6 characters"),

    body("confirmPassword").custom((value, {req}) => {
        if (value !== req.body.password){
            throw new Error("Passwords do not match");
        }
        return true;
    }),
];

async function getSignupForm(req, res) {
    res.render("signup", {errors: []});
}

async function postSignup(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()){
        return res.status(400).render("signup", {errors: errors.array()});
    }

    const {firstName, lastName, username, password} = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    await insertUser({firstName, lastName, username, hashedPassword});

    res.redirect("/");
}

async function getLoginForm(req, res) {
    res.render("login", {errors: []});
    
}

module.exports = {
    validateSignup,
    getSignupForm,
    postSignup,
    getLoginForm
}

