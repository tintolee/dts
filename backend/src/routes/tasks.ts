import { Router } from 'express';
import { taskController } from '../controllers/TaskController';
import { validateCreateTask, validateUpdateTask, validateTaskId } from '../middleware/validation';

const router = Router();

router.post('/', validateCreateTask, (req, res) => {
    taskController.createTask(req, res);
});

router.get('/', (req, res) => {
    taskController.getAllTasks(req, res);
});

router.get('/:id', validateTaskId, (req, res) => {
    taskController.getTaskById(req, res);
});

router.put('/:id', validateTaskId, validateUpdateTask, (req, res) => {
    taskController.updateTask(req, res);
});

router.delete('/:id', validateTaskId, (req, res) => {
    taskController.deleteTask(req, res);
});

export { router as taskRoutes };