const jwt = require("jsonwebtoken");
 const secret = "kehenchi";

 function createTokenForFarmer(farmer){
    const payload ={
        _id: farmer._id,
        email: farmer.email,
        PhoneNumber: farmer.PhoneNumber,
    };
    const token = jwt.sign(payload, secret ) 
    return token;

 }

 function validateToken(token){
    const payload = jwt.verify(token, secret);
    return payload; 
}

module.exports = {
    createTokenForFarmer,
    validateToken,
};

