import User from '../models/User.js';
import Chat from '../models/Chat.js';

export const getUsers = async (req, res) => {
  try {
    if (process.env.MONGO_URI) {
      const users = await User.find().select('-password');
      res.json(users);
    } else {
      res.json([]);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteUser = async (req, res) => {
  try {
    if (process.env.MONGO_URI) {
      const user = await User.findById(req.params.id);
      if (user) {
        await user.remove();
        res.json({ message: 'User removed' });
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    } else {
      res.status(404).json({ message: 'Not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getChats = async (req, res) => {
  try {
    if (process.env.MONGO_URI) {
      const chats = await Chat.find().populate('userId', 'name email');
      res.json(chats);
    } else {
      res.json([]);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};