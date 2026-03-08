import { useState, useEffect, useCallback } from 'react';
import { fetchTodosApi, addTodoApi, updateTodoApi, deleteTodoApi, Todo } from '../api/todos';

export function useTodos() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadTodos = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchTodosApi();
            setTodos(data);
        } catch (err: any) {
            setError(err.message || 'Error fetching todos');
            console.error('Error fetching todos:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadTodos();
    }, [loadTodos]);

    const addTodo = async (title: string): Promise<boolean> => {
        if (!title.trim()) return false;
        try {
            const addedTodo = await addTodoApi(title);
            setTodos(prev => [...prev, addedTodo]);
            return true;
        } catch (err) {
            console.error('Error adding todo:', err);
            return false;
        }
    };

    const toggleTodo = async (id: number, currentStatus: boolean): Promise<void> => {
        try {
            const updatedTodo = await updateTodoApi(id, !currentStatus);
            setTodos(prev => prev.map((t) => (t.id === id ? updatedTodo : t)));
        } catch (err) {
            console.error('Error toggling todo:', err);
        }
    };

    const deleteTodo = async (id: number): Promise<void> => {
        try {
            await deleteTodoApi(id);
            setTodos(prev => prev.filter((t) => t.id !== id));
        } catch (err) {
            console.error('Error deleting todo:', err);
        }
    };

    return {
        todos,
        loading,
        error,
        addTodo,
        toggleTodo,
        deleteTodo,
        refreshTodos: loadTodos
    };
}
