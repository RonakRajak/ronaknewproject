import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

// In-memory storage when no DB
const memoryUsers = [];

const generateToken = (user) => {
  // user may be object with id,name,email,role
  return jwt.sign({
    id: user._id || user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const useDb = !!process.env.MONGO_URI;
    if (useDb) {
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
      }
      const user = await User.create({ name, email, password });
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user),
      });
    } else {
      const existing = memoryUsers.find((u) => u.email === email);
      if (existing) {
        return res.status(400).json({ message: 'User already exists' });
      }
      const hashed = await bcrypt.hash(password, 10);
      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password: hashed,
        role: 'user',
      };
      memoryUsers.push(newUser);
      res.status(201).json({
        _id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        token: generateToken(newUser),
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const useDb = !!process.env.MONGO_URI;
    let user = null;
    if (useDb) {
      user = await User.findOne({ email });
      if (user && (await user.matchPassword(password))) {
        return res.json({
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          token: generateToken(user),
        });
      }
    } else {
      user = memoryUsers.find((u) => u.email === email);
      if (user && (await bcrypt.compare(password, user.password))) {
        return res.json({
          _id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          token: generateToken(user),
        });
      }
    }
    res.status(401).json({ message: 'Invalid email or password' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getUsers = async (req, res) => {
  try {
    const useDb = !!process.env.MONGO_URI;
    if (useDb) {
      const users = await User.find().select('-password');
      res.json(users);
    } else {
      const copy = memoryUsers.map(({ password, ...u }) => u);
      res.json(copy);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};