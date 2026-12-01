const jwt = require("jsonwebtoken");
const User = require("../models/User");

const Protect = async (req, res, next) => {

    const token = req.cookies.accessToken;

    if (!token) {
        return res.status(401).json({ message: "No token, authorization denied" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

        const user = await User.findById(decoded.id)

        if (!user) {
            return res.status(401).json({ message: "User no longer exists." });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Token expired" });
    }
}

const isadminOnly = async (req , res , next) => {
    if(req.user && req.user.role === "admin"){
        next()
    }
    else{
        return res.status(403).json({message:"Access Denied. Admin privileges required!"})
    }
}

module.exports = {Protect , isadminOnly}