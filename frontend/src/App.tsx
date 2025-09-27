import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';
import { TaskList } from './components/TaskList';
import { TaskForm } from './components/TaskForm';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from './hooks/useTasks';
import { Task, CreateTaskRequest, UpdateTaskRequest } from './types/Task';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 2,
            staleTime: 5 * 60 * 1000,
        },
    },
});

const AppContent: React.FC = () => {
    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const { data: tasks = [], isLoading, error } = useTasks();
    const createTaskMutation = useCreateTask();
    const updateTaskMutation = useUpdateTask();
    const deleteTaskMutation = useDeleteTask();

    const handleCreateTask = () => {
        setEditingTask(null);
        setShowForm(true);
    };

    const handleEditTask = (task: Task) => {
        setEditingTask(task);
        setShowForm(true);
    };

    const handleFormSubmit = async (data: CreateTaskRequest | UpdateTaskRequest) => {
        try {
            if (editingTask) {
                await updateTaskMutation.mutateAsync({
                    id: editingTask.id,
                    updates: data as UpdateTaskRequest
                });
            } else {
                await createTaskMutation.mutateAsync(data as CreateTaskRequest);
            }
            setShowForm(false);
            setEditingTask(null);
        } catch (error) {
            console.error('Error saving task:', error);
        }
    };

    const handleDeleteTask = async (id: string) => {
        try {
            await deleteTaskMutation.mutateAsync(id);
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditingTask(null);
    };

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center p-8">
                    <div className="text-8xl mb-6">⚠️</div>
                    <div className="glass rounded-3xl p-8 max-w-md mx-auto">
                        <h1 className="text-2xl font-bold text-white mb-4">Oops! Something went wrong</h1>
                        <p className="text-blue-200 mb-6">We couldn't load your tasks right now. Please check your connection and try again.</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="btn-primary"
                        >
                            🔄 Refresh Page
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 opacity-80"></div>
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-custom"></div>
                    <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-custom animation-delay-2000"></div>
                    <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-custom animation-delay-4000"></div>
                </div>

                <div className="relative container mx-auto px-4 py-12">
                    <div className="text-center mb-12 animate-slideIn">
                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">
                            Task Management
                        </h1>
                        <p className="text-xl md:text-2xl text-blue-100 font-light">Organize your work with style</p>
                    </div>

                    <div className="flex justify-center mb-8">
                        <button
                            onClick={handleCreateTask}
                            className="btn-primary animate-bounce-custom group"
                        >
                            <span className="flex items-center gap-2">
                                <svg className="w-5 h-5 group-hover:rotate-45 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                Create New Task
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Tasks Section */}
            <div className="relative">
                <div className="container mx-auto px-4 py-8">
                    <TaskList
                        tasks={tasks}
                        onEditTask={handleEditTask}
                        onDeleteTask={handleDeleteTask}
                        isLoading={isLoading}
                    />
                </div>
            </div>

            {showForm && (
                <TaskForm
                    task={editingTask || undefined}
                    onSubmit={handleFormSubmit}
                    onCancel={handleCloseForm}
                    isLoading={createTaskMutation.isLoading || updateTaskMutation.isLoading}
                />
            )}
        </div>
    );
};

const App: React.FC = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <AppContent />
        </QueryClientProvider>
    );
};

export default App;