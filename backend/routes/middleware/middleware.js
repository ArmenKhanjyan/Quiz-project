const jwt = require("jsonwebtoken")

function authenticateToken(req,res,next) {
    
    const token = req.cookies?.jwt;
    if (!token) {
     return res.status(401).json({ message: "No token" });
    }
  

    jwt.verify(token,process.env.SECRET_TOKEN,(err,user) => {
        if(err) {
            return res.sendStatus(403)
        }
        req.user = user
        next()
    })


}
module.exports = authenticateToken