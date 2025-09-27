export interface Task {
    id: string;
    title: string;
    description?: string;
    status: TaskStatus;
    dueDate: string;
    createdAt: string;
    updatedAt: string;
}

export enum TaskStatus {
    PENDING = 'pending',
    IN_PROGRESS = 'in_progress',
    COMPLETED = 'completed',
    CANCELLED = 'cancelled'
}

export interface CreateTaskRequest {
    title: string;
    description?: string;
    status: TaskStatus;
    dueDate: string;
}

export interface UpdateTaskRequest {
    title?: string;
    description?: string;
    status?: TaskStatus;
    dueDate?: string;
}