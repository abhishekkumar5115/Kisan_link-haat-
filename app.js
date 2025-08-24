const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const userRoutes = require("./routes/userroutes");
const queryRoutes = require("./routes/query.routes");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const flash = require("connect-flash");
const farmer = require("./models/user.models");
const MongoStore = require('connect-mongo');
const cookieParser = require("cookie-parser");
const {  checkForAuthenticationCookie } = require("./middleware/authentication");

const app = express();
const port = 4000;

// const store = MongoStore.create({
//     mongoUrl: "mongodb://127.0.0.1:27017/krisiddhi",
//     crypto:{
//         secret: "kyahaalhai"
//     },
//     touchAfter: 24*3600,
// });

// const sessionOption = {
//     store,
//     secret:"kyahaalhai",
//     resave: false,
//     saveUninitialized: false,
//     cookie:{
//         expires: Date.now() + 7*24*60*60*1000,
//         maxAge:  7*24*60*60*1000,
//         httpOnly: true
//     }
// }


app.use(bodyParser.json());
app.use(express.urlencoded({extended:false}));
app.set("view engine", "ejs");
app.set("view-ejs","ejs");
app.set("views",path.resolve("./views"));
app.use(express.static(path.resolve("./public")));
app.use(cookieParser());
app.use( checkForAuthenticationCookie("token"));
// app.use(session(sessionOption));
// app.use(flash());
// app.use(passport.session());
// app.use(passport.initialize());
// passport.use(new LocalStrategy(User.authenticate()));
// passport.serializeUser(User.serializeUser());
// passport.deserializeUser(User.deserializeUser());


mongoose.connect("mongodb://127.0.0.1:27017/krisiddhi").then((e)=>{
    console.log("mongodb connected");
})

app.use((req, res, next) => {
    res.locals.currfarmer = req.user; // req.user contains the authenticated user
    next();
});

//test route
app.get("/",(req,res)=>{
    res.status(200).render("./index.ejs",
        {farmer: req.user}
    );
})
app.use("/",userRoutes);
app.use("/query",queryRoutes);
// app.use((req,res,next)=>{
//     res.locals.success = req.flash("success");
//     res.locals.error = req.flash("error");
//     res.locals.currUser = req.user;
//     next();
// });


app.listen(port,()=>console.log(`server started at http://localhost:${port}`));