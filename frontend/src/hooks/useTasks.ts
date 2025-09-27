import { useQuery, useMutation, useQueryClient } from 'react-query';
import { taskService } from '../services/taskService';
import { Task, CreateTaskRequest, UpdateTaskRequest } from '../types/Task';

export const useTasks = () => {
    return useQuery<Task[], Error>('tasks', taskService.getAllTasks, {
        staleTime: 5 * 60 * 1000,
        cacheTime: 10 * 60 * 1000,
    });
};

export const useTask = (id: string) => {
    return useQuery<Task, Error>(['task', id], () => taskService.getTaskById(id), {
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
    });
};

export const useCreateTask = () => {
    const queryClient = useQueryClient();

    return useMutation<Task, Error, CreateTaskRequest>(taskService.createTask, {
        onSuccess: () => {
            queryClient.invalidateQueries('tasks');
        },
    });
};

export const useUpdateTask = () => {
    const queryClient = useQueryClient();

    return useMutation<Task, Error, { id: string; updates: UpdateTaskRequest }>(
        ({ id, updates }) => taskService.updateTask(id, updates),
        {
            onSuccess: (data) => {
                queryClient.invalidateQueries('tasks');
                queryClient.invalidateQueries(['task', data.id]);
            },
        }
    );
};

export const useDeleteTask = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, string>(taskService.deleteTask, {
        onSuccess: () => {
            queryClient.invalidateQueries('tasks');
        },
    });
};