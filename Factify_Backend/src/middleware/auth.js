import jwt from 'jsonwebtoken';


export function requireAuth(req, res, next) {
try {
const token = req.cookies?.token;
if (!token) return res.status(401).json({ message: 'Unauthorized' });
const payload = jwt.verify(token, process.env.JWT_SECRET);
req.user = payload; // { id, email }
return next();
} catch (err) {
return res.status(401).json({ message: 'Unauthorized' });
}
}