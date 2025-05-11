import User from '../models/user.js';

export const protect = async (req, res, next) => {
  try {
    const { email, password } = req.headers;
    
    if (!email || !password) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const user = await User.findOne({ email }).select('-password');
    
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Authentication failed' });
  }
}; 