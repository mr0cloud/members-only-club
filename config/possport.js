const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");
const { getUserByUsername, getUserById } = require("../db/queries/userQuery");

passport.use(
    new LocalStrategy(async(username, password, done) => {
        try {
            const user = await getUserByUsername(username);

            if(!user){
                return done(null, false, {message: "Incorrect username"});
            }
            const match = await bcrypt.compare(password, user.password);

            if(!match){
                return done(null, false, {message: "Incorrect password"});
            }
            return done(null, user);

        }catch (err){
            return done(err);
        }
    })
);

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async(id, done) => {
    try{
        const user = await getUserById(id);
        return done(null, user)
    }catch (err) {
        return done(err);
    }
});

module.exports = passport;
