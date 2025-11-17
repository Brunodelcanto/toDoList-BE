import express from 'express';
import userRouter from './users';
import tasksRouter from './tasks';    

const router = express.Router();

router.use('/users', userRouter);
router.use('/tasks', tasksRouter);

export default router;