"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateTaskId = exports.validateUpdateTask = exports.validateCreateTask = exports.updateTaskSchema = exports.createTaskSchema = void 0;
const joi_1 = __importDefault(require("joi"));
const Task_1 = require("../models/Task");
exports.createTaskSchema = joi_1.default.object({
    title: joi_1.default.string().required().min(1).max(255).trim(),
    description: joi_1.default.string().optional().max(1000).trim(),
    status: joi_1.default.string().valid(...Object.values(Task_1.TaskStatus)).required(),
    dueDate: joi_1.default.date().iso().required()
});
exports.updateTaskSchema = joi_1.default.object({
    title: joi_1.default.string().optional().min(1).max(255).trim(),
    description: joi_1.default.string().optional().max(1000).trim().allow(''),
    status: joi_1.default.string().valid(...Object.values(Task_1.TaskStatus)).optional(),
    dueDate: joi_1.default.date().iso().optional()
});
const validateCreateTask = (req, res, next) => {
    const { error } = exports.createTaskSchema.validate(req.body);
    if (error) {
        return res.status(400).json({
            error: 'Validation error',
            details: error.details.map(detail => detail.message)
        });
    }
    next();
};
exports.validateCreateTask = validateCreateTask;
const validateUpdateTask = (req, res, next) => {
    const { error } = exports.updateTaskSchema.validate(req.body);
    if (error) {
        return res.status(400).json({
            error: 'Validation error',
            details: error.details.map(detail => detail.message)
        });
    }
    next();
};
exports.validateUpdateTask = validateUpdateTask;
const validateTaskId = (req, res, next) => {
    const { id } = req.params;
    if (!id || id.trim() === '') {
        return res.status(400).json({
            error: 'Invalid task ID'
        });
    }
    next();
};
exports.validateTaskId = validateTaskId;
//# sourceMappingURL=validation.js.map