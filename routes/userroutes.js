
const {Router} = require("express");
const farmer = require("../models/user.models");
const query = require("../models/query.model");
const passport = require("passport");
const { create } = require("connect-mongo");
const route = Router();

route.get("/index",(req,res)=>{
    res.status(200).render("./index.ejs", {farmer: req.user});
})
route.get("/login",(req,res)=>{
    res.status(200).render("./login.ejs", {farmer: req.user});
})
route.get("/about",(req,res)=>{
    res.status(200).render("./about.ejs", {farmer: req.user});
})
route.get("/tools",(req,res)=>{
    res.status(200).render("./tools.ejs", {farmer: req.user});
})

route.get("/signup",(req,res)=>{
    res.status(200).render("./signup.ejs", {farmer: req.user});
})

route.post("/signup",async(req,res)=>{
    const {Fullname,Email,PhoneNumber,password,confirmPassword} = req.body;
    try{
     await farmer.create({
        Fullname,
        Email,
        PhoneNumber,
        password,
        confirmPassword
        });
    // req.flash("success","welcome to krisddhi");
    return res.redirect("/login");
    }
    catch(err){
        // req.flash("err",err.message);
        return res.redirect("/signup")              
    }
})

route.post("/login",async(req,res)=>{
    const {Email,password} = req.body;

    try {
        const token = await farmer.matchPasswordAndGenerateToken(Email, password);
    
        return res.cookie("token", token).redirect("/index");
      } catch (error) {
        return res.render("login", {
         Error:"Incorrect Email or Password"
        });
      }
})

route.get("/logout",(req,res)=>{
    res.clearCookie("token").redirect("/index");
})



// route.post("/login",passport.authenticate("local",
//     { failureRedirect: '/login', failureFlash:false}),
//     async(req,res)=>{
//         res.redirect("./index");
//     }
// )

module.exports = route;