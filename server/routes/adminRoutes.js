import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import { getUsers, getChats, deleteUser } from '../controllers/adminController.js';

const router = express.Router();

router.get('/users', protect, admin, getUsers);
router.get('/chats', protect, admin, getChats);
router.delete('/users/:id', protect, admin, deleteUser);

export default router;