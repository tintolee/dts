import axios from 'axios';
import { Task, CreateTaskRequest, UpdateTaskRequest } from '../types/Task';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const taskService = {
    getAllTasks: async (): Promise<Task[]> => {
        const response = await api.get('/tasks');
        return response.data;
    },

    getTaskById: async (id: string): Promise<Task> => {
        const response = await api.get(`/tasks/${id}`);
        return response.data;
    },

    createTask: async (task: CreateTaskRequest): Promise<Task> => {
        const response = await api.post('/tasks', task);
        return response.data;
    },

    updateTask: async (id: string, updates: UpdateTaskRequest): Promise<Task> => {
        const response = await api.put(`/tasks/${id}`, updates);
        return response.data;
    },

    deleteTask: async (id: string): Promise<void> => {
        await api.delete(`/tasks/${id}`);
    },
};