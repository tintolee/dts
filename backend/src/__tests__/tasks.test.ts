import request from 'supertest';
import { app } from '../index';
import { TaskStatus } from '../models/Task';

describe('Task API', () => {
    describe('GET /health', () => {
        it('should return health status', async () => {
            const response = await request(app).get('/health');
            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('status', 'OK');
            expect(response.body).toHaveProperty('timestamp');
        });
    });

    describe('POST /api/tasks', () => {
        it('should create a new task', async () => {
            const newTask = {
                title: 'Test Task',
                description: 'This is a test task',
                status: TaskStatus.PENDING,
                dueDate: new Date(Date.now() + 86400000).toISOString()
            };

            const response = await request(app)
                .post('/api/tasks')
                .send(newTask);

            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty('id');
            expect(response.body.title).toBe(newTask.title);
            expect(response.body.status).toBe(newTask.status);
        });

        it('should return validation error for invalid task', async () => {
            const invalidTask = {
                title: '',
                status: 'invalid_status',
                dueDate: 'invalid_date'
            };

            const response = await request(app)
                .post('/api/tasks')
                .send(invalidTask);

            expect(response.status).toBe(400);
            expect(response.body).toHaveProperty('error', 'Validation error');
        });
    });

    describe('GET /api/tasks', () => {
        it('should return all tasks', async () => {
            const response = await request(app).get('/api/tasks');
            expect(response.status).toBe(200);
            expect(Array.isArray(response.body)).toBe(true);
        });
    });
});