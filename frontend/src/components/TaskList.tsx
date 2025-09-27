import React from 'react';
import { format } from 'date-fns';
import { Task, TaskStatus } from '../types/Task';

interface TaskListProps {
    tasks: Task[];
    onEditTask: (task: Task) => void;
    onDeleteTask: (id: string) => void;
    isLoading?: boolean;
}

const getStatusColor = (status: TaskStatus): string => {
    switch (status) {
        case TaskStatus.PENDING:
            return 'status-pending';
        case TaskStatus.IN_PROGRESS:
            return 'status-in-progress';
        case TaskStatus.COMPLETED:
            return 'status-completed';
        case TaskStatus.CANCELLED:
            return 'status-cancelled';
        default:
            return 'bg-gray-400';
    }
};

const getStatusEmoji = (status: TaskStatus): string => {
    switch (status) {
        case TaskStatus.PENDING:
            return '🟡';
        case TaskStatus.IN_PROGRESS:
            return '🔵';
        case TaskStatus.COMPLETED:
            return '🟢';
        case TaskStatus.CANCELLED:
            return '🔴';
        default:
            return '⚪';
    }
}; const getStatusText = (status: TaskStatus): string => {
    switch (status) {
        case TaskStatus.PENDING:
            return 'Pending';
        case TaskStatus.IN_PROGRESS:
            return 'In Progress';
        case TaskStatus.COMPLETED:
            return 'Completed';
        case TaskStatus.CANCELLED:
            return 'Cancelled';
        default:
            return status;
    }
};

export const TaskList: React.FC<TaskListProps> = ({ tasks, onEditTask, onDeleteTask, isLoading = false }) => {
    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-16">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <div className="text-white text-xl font-medium">Loading your tasks...</div>
                    <div className="text-blue-200 text-sm">✨ Getting everything ready</div>
                </div>
            </div>
        );
    }

    if (tasks.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="mb-6">
                    <div className="text-8xl mb-4">📋</div>
                    <div className="text-white text-2xl font-semibold mb-2">No tasks yet!</div>
                    <div className="text-blue-200 text-lg">Create your first task to get started on your journey to productivity</div>
                </div>
                <div className="flex justify-center">
                    <div className="glass rounded-2xl p-4 text-blue-100">
                        <div className="text-sm">💡 Pro tip: Click the "Create New Task" button above to add your first task</div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task, index) => (
                <div
                    key={task.id}
                    className="task-card p-6 animate-slideIn group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                >
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                                {task.title}
                            </h3>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(task.status)} shadow-lg flex items-center gap-1`}>
                            <span>{getStatusEmoji(task.status)}</span>
                            {getStatusText(task.status)}
                        </span>
                    </div>

                    {task.description && (
                        <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                            {task.description}
                        </p>
                    )}

                    <div className="space-y-3 mb-6">
                        <div className="flex items-center text-sm text-gray-500 bg-gray-50 rounded-lg p-2">
                            <span className="mr-2">📅</span>
                            <span className="font-medium">Due:</span>
                            <span className="ml-2">{format(new Date(task.dueDate), 'PPp')}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500 bg-gray-50 rounded-lg p-2">
                            <span className="mr-2">🗓️</span>
                            <span className="font-medium">Created:</span>
                            <span className="ml-2">{format(new Date(task.createdAt), 'PP')}</span>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={() => onEditTask(task)}
                            className="btn-success flex-1 text-sm py-2 flex items-center justify-center gap-2"
                        >
                            <span>✏️</span> Edit
                        </button>
                        <button
                            onClick={() => {
                                if (window.confirm('🗑️ Are you sure you want to delete this task?\n\nThis action cannot be undone.')) {
                                    onDeleteTask(task.id);
                                }
                            }}
                            className="btn-danger flex-1 text-sm py-2 flex items-center justify-center gap-2"
                        >
                            <span>🗑️</span> Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};