"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.database = exports.Database = void 0;
const sqlite3_1 = __importDefault(require("sqlite3"));
const DB_PATH = process.env.DATABASE_PATH || './database.sqlite';
class Database {
    constructor() {
        this.db = new sqlite3_1.default.Database(DB_PATH);
        this.initializeDatabase();
    }
    initializeDatabase() {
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
        this.db.run(createTableQuery, (err) => {
            if (err) {
                console.error('Error creating tasks table:', err);
            }
            else {
                console.log('Tasks table initialized successfully');
            }
        });
    }
    createTask(task) {
        return new Promise((resolve, reject) => {
            const query = `
        INSERT INTO tasks (id, title, description, status, due_date)
        VALUES (?, ?, ?, ?, ?)
      `;
            this.db.run(query, [task.id, task.title, task.description, task.status, task.dueDate.toISOString()], function (err) {
                if (err) {
                    reject(new Error(`Failed to create task: ${err.message}`));
                }
                else {
                    const createdTask = {
                        ...task,
                        createdAt: new Date(),
                        updatedAt: new Date()
                    };
                    resolve(createdTask);
                }
            });
        });
    }
    getAllTasks() {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM tasks ORDER BY created_at DESC';
            this.db.all(query, (err, rows) => {
                if (err) {
                    reject(new Error(`Failed to fetch tasks: ${err.message}`));
                }
                else {
                    const tasks = rows.map(row => ({
                        id: row.id,
                        title: row.title,
                        description: row.description,
                        status: row.status,
                        dueDate: new Date(row.due_date),
                        createdAt: new Date(row.created_at),
                        updatedAt: new Date(row.updated_at)
                    }));
                    resolve(tasks);
                }
            });
        });
    }
    getTaskById(id) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM tasks WHERE id = ?';
            this.db.get(query, [id], (err, row) => {
                if (err) {
                    reject(new Error(`Failed to fetch task: ${err.message}`));
                }
                else if (!row) {
                    resolve(null);
                }
                else {
                    const task = {
                        id: row.id,
                        title: row.title,
                        description: row.description,
                        status: row.status,
                        dueDate: new Date(row.due_date),
                        createdAt: new Date(row.created_at),
                        updatedAt: new Date(row.updated_at)
                    };
                    resolve(task);
                }
            });
        });
    }
    updateTask(id, updates) {
        return new Promise((resolve, reject) => {
            const updateFields = [];
            const values = [];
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
            this.db.run(query, values, function (err) {
                if (err) {
                    reject(new Error(`Failed to update task: ${err.message}`));
                }
                else if (this.changes === 0) {
                    resolve(null);
                }
                else {
                    exports.database.getTaskById(id).then(resolve).catch(reject);
                }
            });
        });
    }
    deleteTask(id) {
        return new Promise((resolve, reject) => {
            const query = 'DELETE FROM tasks WHERE id = ?';
            this.db.run(query, [id], function (err) {
                if (err) {
                    reject(new Error(`Failed to delete task: ${err.message}`));
                }
                else {
                    resolve(this.changes > 0);
                }
            });
        });
    }
    close() {
        this.db.close((err) => {
            if (err) {
                console.error('Error closing database:', err);
            }
            else {
                console.log('Database connection closed');
            }
        });
    }
}
exports.Database = Database;
exports.database = new Database();
//# sourceMappingURL=Database.js.map