import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';
import { TaskStatus } from '../models/Task';

export const createTaskSchema = Joi.object({
    title: Joi.string().required().min(1).max(255).trim(),
    description: Joi.string().optional().max(1000).trim(),
    status: Joi.string().valid(...Object.values(TaskStatus)).required(),
    dueDate: Joi.date().iso().required()
});

export const updateTaskSchema = Joi.object({
    title: Joi.string().optional().min(1).max(255).trim(),
    description: Joi.string().optional().max(1000).trim().allow(''),
    status: Joi.string().valid(...Object.values(TaskStatus)).optional(),
    dueDate: Joi.date().iso().optional()
});

export const validateCreateTask = (req: Request, res: Response, next: NextFunction) => {
    const { error } = createTaskSchema.validate(req.body);
    if (error) {
        return res.status(400).json({
            error: 'Validation error',
            details: error.details.map(detail => detail.message)
        });
    }
    next();
};

export const validateUpdateTask = (req: Request, res: Response, next: NextFunction) => {
    const { error } = updateTaskSchema.validate(req.body);
    if (error) {
        return res.status(400).json({
            error: 'Validation error',
            details: error.details.map(detail => detail.message)
        });
    }
    next();
};

export const validateTaskId = (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    if (!id || id.trim() === '') {
        return res.status(400).json({
            error: 'Invalid task ID'
        });
    }
    next();
};