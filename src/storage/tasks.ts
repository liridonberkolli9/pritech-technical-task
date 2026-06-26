import AsyncStorage from '@react-native-async-storage/async-storage';

export type Task = {
    id: string;
    title: string;
    description: string;
    status: 'PENDING' | 'COMPLETED';
    date: Date;
};

export const TASKS_KEY = 'tasks';
const SAMPLE_TASKS_SEEDED_KEY = 'sampleTasksSeeded';

type PlaceholderTodo = {
    id: number;
    title: string;
    completed: boolean;
};

const fetchSampleTasks = async (): Promise<Task[]> => {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');

    if (!response.ok) {
        throw new Error('Failed to fetch sample tasks');
    }

    const items: PlaceholderTodo[] = await response.json();

    return items.map((item) => ({
        id: `sample-${item.id}`,
        title: item.title.charAt(0).toUpperCase() + item.title.slice(1),
        description: 'Sample task loaded for demo purposes.',
        status: item.completed ? 'COMPLETED' : 'PENDING',
        date: new Date(),
    }));
};

export const seedSampleTasksIfEmpty = async (): Promise<void> => {
    const alreadySeeded = await AsyncStorage.getItem(SAMPLE_TASKS_SEEDED_KEY);
    if (alreadySeeded) return;

    const tasks = await getTasks();
    if (tasks.length > 0) {
        await AsyncStorage.setItem(SAMPLE_TASKS_SEEDED_KEY, 'true');
        return;
    }

    try {
        const sampleTasks = await fetchSampleTasks();
        await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(sampleTasks));
    } catch {
        console.error('Failed to fetch sample tasks');
    } finally {
        await AsyncStorage.setItem(SAMPLE_TASKS_SEEDED_KEY, 'true');
    }
};

export const getTasks = async (): Promise<Task[]> => {
    const tasks = await AsyncStorage.getItem(TASKS_KEY);
    if (!tasks) return [];

    return JSON.parse(tasks).map((task: Omit<Task, 'date'> & { date: string }) => ({
        ...task,
        date: new Date(task.date),
    }));
};

export const addTask = async (task: Task): Promise<void> => {
    const tasks = await getTasks();
    const newTasks = [...tasks, task];
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(newTasks));
};

export const updateTaskStatus = async (
    id: string,
    status: Task['status']
): Promise<void> => {
    const tasks = await getTasks();
    const updatedTasks = tasks.map((task) =>
        task.id === id ? { ...task, status } : task
    );
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks));
};

export const deleteTask = async (id: string): Promise<void> => {
    const tasks = await getTasks();
    const updatedTasks = tasks.filter((task) => task.id !== id);
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks));
};

export const deleteTasks = async (ids: string[]): Promise<void> => {
    if (ids.length === 0) return;

    const idsToDelete = new Set(ids);
    const tasks = await getTasks();
    const updatedTasks = tasks.filter((task) => !idsToDelete.has(task.id));
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updatedTasks));
};