const {createTokenForFarmer,validateToken} = require("../services/authentication");

function checkForAuthenticationCookie(cookieName) {
    return (req, res, next) => {
      const tokenCookieValue = req.cookies[cookieName];
      if (!tokenCookieValue) {
        return next();
      }
  
      try {
        const farmerPayload = validateToken(tokenCookieValue);
        req.user = farmerPayload;
      } catch (error) {}
  
      return next();
    };
  }
  
  module.exports = {
    checkForAuthenticationCookie,
  };