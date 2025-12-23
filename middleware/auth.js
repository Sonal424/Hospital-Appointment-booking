import jwt from 'jsonwebtoken';
import User from '../models/user.js';

const auth = async (req, res, next) => {
    try {
      const authHeader = req.header('Authorization');
      if (!authHeader) {
        return res.status(401).send({ error: 'Please authenticate' });
      }

      const token = authHeader.replace('Bearer ', '');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findOne({ _id: decoded.userId });
  
      if (!user) throw new Error();
  
      req.user = user;
      next();
    } catch (error) {
      res.status(401).send({ error: 'Please authenticate' });
    }
  };

export default auth;