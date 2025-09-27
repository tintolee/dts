"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskRoutes = void 0;
const express_1 = require("express");
const TaskController_1 = require("../controllers/TaskController");
const validation_1 = require("../middleware/validation");
const router = (0, express_1.Router)();
exports.taskRoutes = router;
router.post('/', validation_1.validateCreateTask, (req, res) => {
    TaskController_1.taskController.createTask(req, res);
});
router.get('/', (req, res) => {
    TaskController_1.taskController.getAllTasks(req, res);
});
router.get('/:id', validation_1.validateTaskId, (req, res) => {
    TaskController_1.taskController.getTaskById(req, res);
});
router.put('/:id', validation_1.validateTaskId, validation_1.validateUpdateTask, (req, res) => {
    TaskController_1.taskController.updateTask(req, res);
});
router.delete('/:id', validation_1.validateTaskId, (req, res) => {
    TaskController_1.taskController.deleteTask(req, res);
});
//# sourceMappingURL=tasks.js.map