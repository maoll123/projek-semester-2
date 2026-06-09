var jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
    // Get token from Authorization header (format: Bearer <token>)
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.replace('Bearer ', '');
    
    if (!token) {
        return res.status(401).json({ 
            success: false,
            message: 'No token provided' 
        });
    }

    // Verify token
    jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key_here', (err, decoded) => {
        if (err) {
            return res.status(401).json({ 
                success: false,
                message: 'Invalid or expired token',
                error: err.message 
            });
        }
        req.userId = decoded.id_user;
        req.userEmail = decoded.email;
        next();
    });
}

module.exports = verifyToken;