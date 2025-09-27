import sqlite3 from 'sqlite3';
import { Task, TaskStatus } from '../models/Task';

const DB_PATH = process.env.DATABASE_PATH || './database.sqlite';

export class Database {
    private readonly db: sqlite3.Database;

    constructor() {
        this.db = new sqlite3.Database(DB_PATH);
        this.initializeDatabase();
    }

    private initializeDatabase(): void {
        const createTableQuery = `
      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT NOT NULL,
        due_date DATETIME NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

        this.db.run(createTableQuery, (err: Error | null) => {
            if (err) {
                console.error('Error creating tasks table:', err);
            } else {
                console.log('Tasks table initialized successfully');
            }
        });
    }

    createTask(task: Omit<Task, 'createdAt' | 'updatedAt'>): Promise<Task> {
        return new Promise((resolve, reject) => {
            const query = `
        INSERT INTO tasks (id, title, description, status, due_date)
        VALUES (?, ?, ?, ?, ?)
      `;

            this.db.run(
                query,
                [task.id, task.title, task.description, task.status, task.dueDate.toISOString()],
                function (err: Error | null) {
                    if (err) {
                        reject(new Error(`Failed to create task: ${err.message}`));
                    } else {
                        const createdTask: Task = {
                            ...task,
                            createdAt: new Date(),
                            updatedAt: new Date()
                        };
                        resolve(createdTask);
                    }
                }
            );
        });
    }

    getAllTasks(): Promise<Task[]> {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM tasks ORDER BY created_at DESC';

            this.db.all(query, (err: Error | null, rows: any[]) => {
                if (err) {
                    reject(new Error(`Failed to fetch tasks: ${err.message}`));
                } else {
                    const tasks: Task[] = rows.map(row => ({
                        id: row.id,
                        title: row.title,
                        description: row.description,
                        status: row.status as TaskStatus,
                        dueDate: new Date(row.due_date),
                        createdAt: new Date(row.created_at),
                        updatedAt: new Date(row.updated_at)
                    }));
                    resolve(tasks);
                }
            });
        });
    }

    getTaskById(id: string): Promise<Task | null> {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM tasks WHERE id = ?';

            this.db.get(query, [id], (err: Error | null, row: any) => {
                if (err) {
                    reject(new Error(`Failed to fetch task: ${err.message}`));
                } else if (!row) {
                    resolve(null);
                } else {
                    const task: Task = {
                        id: row.id,
                        title: row.title,
                        description: row.description,
                        status: row.status as TaskStatus,
                        dueDate: new Date(row.due_date),
                        createdAt: new Date(row.created_at),
                        updatedAt: new Date(row.updated_at)
                    };
                    resolve(task);
                }
            });
        });
    }

    updateTask(id: string, updates: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Task | null> {
        return new Promise((resolve, reject) => {
            const updateFields: string[] = [];
            const values: any[] = [];

            if (updates.title !== undefined) {
                updateFields.push('title = ?');
                values.push(updates.title);
            }
            if (updates.description !== undefined) {
                updateFields.push('description = ?');
                values.push(updates.description);
            }
            if (updates.status !== undefined) {
                updateFields.push('status = ?');
                values.push(updates.status);
            }
            if (updates.dueDate !== undefined) {
                updateFields.push('due_date = ?');
                values.push(updates.dueDate.toISOString());
            }

            if (updateFields.length === 0) {
                this.getTaskById(id).then(resolve).catch(reject);
                return;
            }

            updateFields.push('updated_at = CURRENT_TIMESTAMP');
            values.push(id);

            const query = `UPDATE tasks SET ${updateFields.join(', ')} WHERE id = ?`;

            this.db.run(query, values, function (this: sqlite3.RunResult, err: Error | null) {
                if (err) {
                    reject(new Error(`Failed to update task: ${err.message}`));
                } else if (this.changes === 0) {
                    resolve(null);
                } else {
                    database.getTaskById(id).then(resolve).catch(reject);
                }
            });
        });
    }

    deleteTask(id: string): Promise<boolean> {
        return new Promise((resolve, reject) => {
            const query = 'DELETE FROM tasks WHERE id = ?';

            this.db.run(query, [id], function (this: sqlite3.RunResult, err: Error | null) {
                if (err) {
                    reject(new Error(`Failed to delete task: ${err.message}`));
                } else {
                    resolve(this.changes > 0);
                }
            });
        });
    }

    close(): void {
        this.db.close((err: Error | null) => {
            if (err) {
                console.error('Error closing database:', err);
            } else {
                console.log('Database connection closed');
            }
        });
    }
}

export const database = new Database();