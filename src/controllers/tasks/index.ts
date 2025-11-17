import {Request, Response} from 'express';
import Task from '../../models/task';

const createTask = async (req: Request, res: Response) => {
    try {
        const task = new Task(req.body);
        await task.save();
        res.status(201).json({
            message: "Task created successfully",
            data: task.author,
            error: false,
        });
    } catch (error: any) {
        res.status(400).json({
            error: error.message,
        });
    }
};

const getTasks = async (req: Request, res: Response) => {
    try {
        const tasks = await Task.find().populate('author');
        res.status(200).json({
            message: "Tasks obtained successfully",
            data: tasks,
            error: false,
        });
    } catch (error: any) {
        res.status(400).json({
            error: error.message,
        });
    }
};

const getTaskById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const task = await Task.findById(id);
        if (!task) {
            res.status(404).json({
                message: "Task not found",
                error: true,
            });
            return;
        }
        res.status(200).json({
            message: "Task obtained successfully",
            data: task,
            error: false,
        });
    } catch (error: any) {
        res.status(400).json({
            error: error.message,
        });
    }
};

const updateTask = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const task = await Task.findByIdAndUpdate(
            id,
            {
                $set: req.body,
                edited: true,
            },
            { new: true }
        );
        if (!task) {
            res.status(404).json({
                message: "Task not found",
                error: true,
            });
            return;
        }
        res.status(200).json({
            message: "Task updated successfully",
            data: task,
            error: false,
        });
    } catch (error: any) {
        res.status(400).json({
            error: error.message,
        });
    }
}

const deleteTask = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const task = await Task.findByIdAndDelete(id);
        if (!task) {
            res.status(404).json({
                message: "Task not found",
                error: true,
            });
            return;
        }
        res.status(200).json({
            message: "Task deleted successfully",
            data: task,
            error: false,
        });
    } catch (error: any) {
        res.status(400).json({
            error: error.message,
        });
    }
};

export {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
}