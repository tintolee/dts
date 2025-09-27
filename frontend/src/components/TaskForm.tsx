import { useForm } from 'react-hook-form';
import { Task, TaskStatus, CreateTaskRequest, UpdateTaskRequest } from '../types/Task';

interface TaskFormProps {
    task?: Task;
    onSubmit: (data: CreateTaskRequest | UpdateTaskRequest) => void;
    onCancel: () => void;
    isLoading?: boolean;
}

export const TaskForm: React.FC<TaskFormProps> = ({ task, onSubmit, onCancel, isLoading = false }) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateTaskRequest>({
        defaultValues: task ? {
            title: task.title,
            description: task.description || '',
            status: task.status,
            dueDate: new Date(task.dueDate).toISOString().slice(0, 16),
        } : {
            title: '',
            description: '',
            status: TaskStatus.PENDING,
            dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
        },
    });

    const handleFormSubmit = (data: CreateTaskRequest) => {
        onSubmit(data);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
            <div className="glass rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slideIn">
                <div className="p-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-white mb-3">
                            {task ? '✏️ Edit Task' : '✨ Create New Task'}
                        </h2>
                        <p className="text-blue-100 text-base">
                            {task ? 'Update your task details' : 'Add a new task to your workflow'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
                        <div className="form-group">
                            <label htmlFor="title" className="form-label">
                                📝 Title *
                            </label>
                            <input
                                type="text"
                                id="title"
                                {...register('title', { required: 'Title is required' })}
                                className="form-input"
                                placeholder="Enter task title..."
                            />
                            {errors.title && (
                                <p className="form-error">
                                    <span>⚠️</span> {errors.title.message}
                                </p>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="description" className="form-label">
                                📄 Description
                            </label>
                            <textarea
                                id="description"
                                rows={3}
                                {...register('description')}
                                className="form-textarea"
                                placeholder="Add a description..."
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="status" className="form-label">
                                🏷️ Status *
                            </label>
                            <select
                                id="status"
                                {...register('status', { required: 'Status is required' })}
                                className="form-select"
                            >
                                <option value={TaskStatus.PENDING}>🟡 Pending</option>
                                <option value={TaskStatus.IN_PROGRESS}>🔵 In Progress</option>
                                <option value={TaskStatus.COMPLETED}>🟢 Completed</option>
                                <option value={TaskStatus.CANCELLED}>🔴 Cancelled</option>
                            </select>
                            {errors.status && (
                                <p className="form-error">
                                    <span>⚠️</span> {errors.status.message}
                                </p>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="dueDate" className="form-label">
                                📅 Due Date *
                            </label>
                            <input
                                type="datetime-local"
                                id="dueDate"
                                {...register('dueDate', { required: 'Due date is required' })}
                                className="form-input"
                            />
                            {errors.dueDate && (
                                <p className="form-error">
                                    <span>⚠️</span> {errors.dueDate.message}
                                </p>
                            )}
                        </div>

                        <div className="form-actions pt-2">
                            <button
                                type="button"
                                onClick={onCancel}
                                className="btn-secondary flex-1"
                                disabled={isLoading}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn-primary flex-1"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <span className="flex items-center gap-2 justify-center">
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Saving...
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-2 justify-center">
                                        {task ? '💾 Update' : '✨ Create'}
                                    </span>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};