import { Request, Response } from 'express';
export declare class TaskController {
    createTask(req: Request, res: Response): Promise<void>;
    getAllTasks(req: Request, res: Response): Promise<void>;
    getTaskById(req: Request, res: Response): Promise<void>;
    updateTask(req: Request, res: Response): Promise<void>;
    deleteTask(req: Request, res: Response): Promise<void>;
}
export declare const taskController: TaskController;
//# sourceMappingURL=TaskController.d.ts.map