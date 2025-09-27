import { Task } from '../models/Task';
export declare class Database {
    private readonly db;
    constructor();
    private initializeDatabase;
    createTask(task: Omit<Task, 'createdAt' | 'updatedAt'>): Promise<Task>;
    getAllTasks(): Promise<Task[]>;
    getTaskById(id: string): Promise<Task | null>;
    updateTask(id: string, updates: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Task | null>;
    deleteTask(id: string): Promise<boolean>;
    close(): void;
}
export declare const database: Database;
//# sourceMappingURL=Database.d.ts.map