export interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

const API_URL = 'https://todo-list-go-production.up.railway.app/todos';

export const fetchTodosApi = async (): Promise<Todo[]> => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch todos');
    return response.json();
};

export const addTodoApi = async (title: string): Promise<Todo> => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
    });
    if (!response.ok) throw new Error('Failed to add todo');
    return response.json();
};

export const updateTodoApi = async (id: number, completed: boolean): Promise<Todo> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed }),
    });
    if (!response.ok) throw new Error('Failed to update todo');
    return response.json();
};

export const deleteTodoApi = async (id: number): Promise<boolean> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete todo');
    return true;
};
