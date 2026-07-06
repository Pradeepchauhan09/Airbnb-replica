const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const router = express.Router();
const User = require("../models/user.js");
const { saveRedirectUrl } = require("../middleware.js");
router.get("/signup", (req, res) => {
    res.render("user/signup.ejs")
});
router.post("/signup", wrapAsync(async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registerUser = await User.register(newUser, password);
        console.log(registerUser);
        req.login(registerUser, (err) => {
        if(err){
            return next(err);
        }
        req.flash("success", "welcome to wanderLust");
        res.redirect("/listings")}); 
    } catch (e) {
        req.flash("error", e.message);
    }
})); 
router.get("/login", (req, res) => {
    res.render("user/login.ejs");
});
router.post("/login",
    saveRedirectUrl,
    passport.authenticate("local", 
    { failureRedirect: "/login", 
    failureFlash: true 
}), 
async (req, res) => {
    req.flash("you are welcome to wanderLust");
    let redirectUrl = res.locals.redirectUrl||"/listings";
    res.redirect(redirectUrl);
});
router.get("/logout",(req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success", "you are logged out");
        res.redirect("/listings");
    })
})
module.exports = router;