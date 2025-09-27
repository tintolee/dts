export interface Task {
    id: string;
    title: string;
    description?: string;
    status: TaskStatus;
    dueDate: Date;
    createdAt: Date;
    updatedAt: Date;
}
export declare enum TaskStatus {
    PENDING = "pending",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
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
//# sourceMappingURL=Task.d.ts.map