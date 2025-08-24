const {Schema,model} = require("mongoose");
const {createHmac,randomBytes} = require("crypto"); 
const passportlocalmongoose = require("passport-local-mongoose");
const { createTokenForFarmer } = require("../services/authentication");

const farmerScehma = new Schema({
    Fullname:{
        type: String,
        required: true,
    },
    Email:{
        type: String,
        unique: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    PhoneNumber:{
        type: Number,
        required: true,
        minlength:10,
    },
    password:{
        type: String,
        required: true,
        minlength:3,
    },
    confirmPassword:{
        type: String,
        required: true,
        validate:{
            validator: function(value){
                return value === this.password;
            },
            message:"password do not match",
        },
    },
    salt: {
        type: String,
      },
},{timestamps:true});


//  farmerScehma.plugin(passportlocalmongoose);

farmerScehma.pre("save",function(next){
    const farmer = this;

    if(!farmer.isModified("password")) return next();

    const salt = randomBytes(16).toString("base64");
    const hashPassword = createHmac("sha256",salt)
    .update(farmer.password)
    .digest("hex");

    this.salt = salt;
    this.password = hashPassword;

    farmer.confirmPassword = undefined;

    next();
})

farmerScehma.static(
    "matchPasswordAndGenerateToken",
    async function (Email, password) {
      const farmerlog = await this.findOne({ Email });
      if (!farmerlog) throw new Error("User not found!");
  
      const salt = farmerlog.salt;
      const hashedPassword = farmerlog.password;
  
      const userProvidedHash = createHmac("sha256", salt)
        .update(password)
        .digest("hex");
  
      if (hashedPassword !== userProvidedHash)
        throw new Error("Incorrect Password");
  
      const token = createTokenForFarmer(farmerlog);
      return token;
    }
  );

// farmerScehma.plugin(passportlocalmongoose);

const farmer =  model("farmer",farmerScehma);

module.exports = farmer;


