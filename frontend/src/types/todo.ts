export interface Todo {
    id: number;
    title: string;
    description?: string;
    is_completed: boolean;
    created_at: string;
    updated_at: string;
}