const jwt = require('jsonwebtoken');
const jwtAuthMiddleware = (req, res, next) => {
    // first check if the request has an authorization header
    const authorizationHeader = req.headers.authorization
    if(!authorizationHeader){
        return res.status(401).json({error:"token not found"});
    }
    // Get the token from the request header
    const token = authorizationHeader.split(' ')[1];
    if(!token){
        return res.status(401).json({error:"Unauthorized, no token provided"});
    }
    try{
        // Verify the token
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        // Attach the decoded user information to the request object
        req.user = decoded;
        next();
    }
    catch(err){
        return res.status(401).json({error:"Unauthorized, invalid token"});
    }
}

//token generation function
const TokenGeneration = (userData) => {
    return jwt.sign(userData, process.env.JWT_SECRET);
}

module.exports = { jwtAuthMiddleware, TokenGeneration };