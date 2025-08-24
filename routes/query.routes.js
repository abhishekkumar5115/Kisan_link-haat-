const {Router} = require("express");
const farmer = require("../models/user.models");
const query = require("../models/query.model");
const route = Router();

route.get("/",(req,res)=>{
    res.render("./query.ejs");
})

route.post("/",async(req,res)=>{
    await query.create( {
        name: req.body.name,
        email: req.body.email,
        category: req.body.category,
        message:req.body.message,
        sender: req.body.sender,
    });
    return res.render("./index.ejs");
})

module.exports = route;
