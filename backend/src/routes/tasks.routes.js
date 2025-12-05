import { Router } from 'express';
import { createTask, getTasks, getTasksByUser } from '../controllers/tasks.controller.js';

const router = Router();

router.post('/', createTask);
router.get('/', getTasks);
router.get('/user/:userId', getTasksByUser);

export default router;
