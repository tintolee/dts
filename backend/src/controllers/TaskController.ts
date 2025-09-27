import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { database } from '../database/Database';
import { Task, CreateTaskRequest, UpdateTaskRequest, TaskStatus } from '../models/Task';

export class TaskController {
    async createTask(req: Request, res: Response): Promise<void> {
        try {
            const { title, description, status, dueDate }: CreateTaskRequest = req.body;

            const newTask: Omit<Task, 'createdAt' | 'updatedAt'> = {
                id: uuidv4(),
                title,
                description,
                status,
                dueDate: new Date(dueDate)
            };

            const createdTask = await database.createTask(newTask);
            res.status(201).json(createdTask);
        } catch (error) {
            console.error('Error creating task:', error);
            res.status(500).json({ error: 'Failed to create task' });
        }
    }

    async getAllTasks(req: Request, res: Response): Promise<void> {
        try {
            const tasks = await database.getAllTasks();
            res.json(tasks);
        } catch (error) {
            console.error('Error fetching tasks:', error);
            res.status(500).json({ error: 'Failed to fetch tasks' });
        }
    }

    async getTaskById(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const task = await database.getTaskById(id);

            if (!task) {
                res.status(404).json({ error: 'Task not found' });
                return;
            }

            res.json(task);
        } catch (error) {
            console.error('Error fetching task:', error);
            res.status(500).json({ error: 'Failed to fetch task' });
        }
    }

    async updateTask(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const updates: UpdateTaskRequest = req.body;

            const processedUpdates: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>> = {
                ...updates,
                dueDate: updates.dueDate ? new Date(updates.dueDate) : undefined
            };

            const updatedTask = await database.updateTask(id, processedUpdates);

            if (!updatedTask) {
                res.status(404).json({ error: 'Task not found' });
                return;
            }

            res.json(updatedTask);
        } catch (error) {
            console.error('Error updating task:', error);
            res.status(500).json({ error: 'Failed to update task' });
        }
    }

    async deleteTask(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const deleted = await database.deleteTask(id);

            if (!deleted) {
                res.status(404).json({ error: 'Task not found' });
                return;
            }

            res.status(204).send();
        } catch (error) {
            console.error('Error deleting task:', error);
            res.status(500).json({ error: 'Failed to delete task' });
        }
    }
}

export const taskController = new TaskController();